import { AutomationAction, SimulationResult, SimulationStep } from '@/types/workflow';

export const MOCK_AUTOMATIONS: AutomationAction[] = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject', 'body'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'send_slack', label: 'Send Slack Message', params: ['channel', 'message'] },
  { id: 'create_ticket', label: 'Create JIRA Ticket', params: ['project', 'summary', 'priority'] },
  { id: 'update_hris', label: 'Update HRIS Record', params: ['employeeId', 'field', 'value'] },
  { id: 'schedule_meeting', label: 'Schedule Meeting', params: ['attendees', 'duration', 'agenda'] },
  { id: 'send_sms', label: 'Send SMS', params: ['to', 'message'] },
  { id: 'archive_docs', label: 'Archive Documents', params: ['folderId', 'documentIds'] },
];

export async function getAutomations(): Promise<AutomationAction[]> {
  await new Promise(r => setTimeout(r, 150));
  return MOCK_AUTOMATIONS;
}

interface WorkflowNode {
  id: string;
  type: string;
  data: {
    type: string;
    title?: string;
    endMessage?: string;
    assignee?: string;
    approverRole?: string;
    actionId?: string;
    autoApproveThreshold?: number;
  };
}

interface WorkflowEdge {
  source: string;
  target: string;
}

interface WorkflowGraph {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
}

export async function simulateWorkflow(workflow: WorkflowGraph): Promise<SimulationResult> {
  await new Promise(r => setTimeout(r, 800));

  const errors: string[] = [];
  const steps: SimulationStep[] = [];

  const startNodes = workflow.nodes.filter(n => n.data.type === 'start');
  const endNodes = workflow.nodes.filter(n => n.data.type === 'end');

  if (startNodes.length === 0) errors.push('Workflow must have exactly one Start node');
  if (startNodes.length > 1) errors.push('Workflow can only have one Start node');
  if (endNodes.length === 0) errors.push('Workflow must have at least one End node');

  const adjacency: Record<string, string[]> = {};
  workflow.nodes.forEach(n => { adjacency[n.id] = []; });
  workflow.edges.forEach(e => {
    if (adjacency[e.source]) adjacency[e.source].push(e.target);
  });

  const isolated = workflow.nodes.filter(n =>
    n.data.type !== 'start' && n.data.type !== 'end' &&
    !workflow.edges.some(e => e.target === n.id) &&
    !workflow.edges.some(e => e.source === n.id)
  );
  if (isolated.length > 0) {
    errors.push(`${isolated.length} node(s) are disconnected from the workflow`);
  }

  const visited = new Set<string>();
  const hasCycle = (nodeId: string, path: Set<string>): boolean => {
    if (path.has(nodeId)) return true;
    if (visited.has(nodeId)) return false;
    visited.add(nodeId);
    path.add(nodeId);
    for (const next of (adjacency[nodeId] || [])) {
      if (hasCycle(next, new Set(path))) return true;
    }
    return false;
  };
  startNodes.forEach(s => {
    if (hasCycle(s.id, new Set())) errors.push('Cycle detected in workflow graph');
  });

  if (errors.length > 0) {
    return { success: false, steps: [], errors, summary: 'Validation failed' };
  }

  const queue = [...startNodes.map(n => n.id)];
  const processed = new Set<string>();
  const now = new Date();

  while (queue.length > 0) {
    const nodeId = queue.shift()!;
    if (processed.has(nodeId)) continue;
    processed.add(nodeId);

    const node = workflow.nodes.find(n => n.id === nodeId);
    if (!node) continue;

    const ts = new Date(now.getTime() + steps.length * 1200);

    const stepBase = {
      nodeId,
      nodeType: node.data.type as SimulationStep['nodeType'],
      title: node.data.title || node.data.endMessage || `Node ${nodeId}`,
      timestamp: ts.toLocaleTimeString(),
    };

    switch (node.data.type) {
      case 'start':
        steps.push({ ...stepBase, status: 'success', message: 'Workflow initiated successfully' });
        break;
      case 'task':
        steps.push({ ...stepBase, status: 'success', message: `Task assigned to ${node.data.assignee || 'Unassigned'}. Awaiting completion.` });
        break;
      case 'approval': {
        const threshold = node.data.autoApproveThreshold ?? 0;
        const autoApproved = threshold > 0;
        steps.push({
          ...stepBase,
          status: autoApproved ? 'success' : 'warning',
          message: autoApproved
            ? `Auto-approved (score ${threshold}) by ${node.data.approverRole || 'Manager'}`
            : `Pending approval from ${node.data.approverRole || 'Manager'}`
        });
        break;
      }
      case 'automated': {
        const action = MOCK_AUTOMATIONS.find(a => a.id === node.data.actionId);
        steps.push({ ...stepBase, status: 'success', message: `Executed: ${action?.label || 'Unknown action'} — completed in 234ms` });
        break;
      }
      case 'end':
        steps.push({ ...stepBase, status: 'success', message: node.data.endMessage || 'Workflow completed' });
        break;
    }

    (adjacency[nodeId] || []).forEach(next => queue.push(next));
  }

  return {
    success: true,
    steps,
    errors: [],
    summary: `Workflow executed ${steps.length} steps successfully`,
  };
}
