'use client';
import { create } from 'zustand';
import {
  Node, Edge, addEdge, applyNodeChanges, applyEdgeChanges,
  Connection, NodeChange, EdgeChange,
} from '@xyflow/react';
import { WorkflowNodeData, StartNodeData, TaskNodeData, ApprovalNodeData, AutomatedNodeData, EndNodeData } from '@/types/workflow';
import { v4 as uuidv4 } from 'uuid';

interface WorkflowStore {
  nodes: Node<WorkflowNodeData>[];
  edges: Edge[];
  selectedNodeId: string | null;
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  addNode: (type: WorkflowNodeData['type'], position?: { x: number; y: number }) => void;
  updateNodeData: (nodeId: string, data: Partial<WorkflowNodeData>) => void;
  deleteNode: (nodeId: string) => void;
  selectNode: (nodeId: string | null) => void;
  getSelectedNode: () => Node<WorkflowNodeData> | null;
}

const defaultNodeData: Record<WorkflowNodeData['type'], WorkflowNodeData> = {
  start: { type: 'start', title: 'Start', metadata: [] } as StartNodeData,
  task: { type: 'task', title: 'New Task', description: '', assignee: '', dueDate: '', customFields: [] } as TaskNodeData,
  approval: { type: 'approval', title: 'Approval Required', approverRole: 'Manager', autoApproveThreshold: 0 } as ApprovalNodeData,
  automated: { type: 'automated', title: 'Automated Step', actionId: '', actionParams: {} } as AutomatedNodeData,
  end: { type: 'end', endMessage: 'Workflow Complete', showSummary: true } as EndNodeData,
};

let nodeCount = 0;

export const useWorkflowStore = create<WorkflowStore>((set, get) => ({
  nodes: [
    {
      id: 'start-default',
      type: 'startNode',
      position: { x: 300, y: 80 },
      data: { type: 'start', title: 'Workflow Start', metadata: [] },
    },
  ],
  edges: [],
  selectedNodeId: null,

  onNodesChange: (changes) =>
    set(state => ({ nodes: applyNodeChanges(changes, state.nodes) as Node<WorkflowNodeData>[] })),

  onEdgesChange: (changes) =>
    set(state => ({ edges: applyEdgeChanges(changes, state.edges) })),

  onConnect: (connection) =>
    set(state => ({ edges: addEdge({ ...connection, animated: true, style: { stroke: '#6366f1', strokeWidth: 2 } }, state.edges) })),

  addNode: (type, position) => {
    nodeCount++;
    const id = `${type}-${uuidv4().slice(0, 8)}`;
    const newNode: Node<WorkflowNodeData> = {
      id,
      type: `${type}Node`,
      position: position || { x: 250 + (nodeCount % 3) * 80, y: 200 + nodeCount * 60 },
      data: { ...defaultNodeData[type] },
    };
    set(state => ({ nodes: [...state.nodes, newNode], selectedNodeId: id }));
  },

  updateNodeData: (nodeId, data) =>
    set(state => ({
      nodes: state.nodes.map(n =>
        n.id === nodeId ? { ...n, data: { ...n.data, ...data } as WorkflowNodeData } : n
      ),
    })),

  deleteNode: (nodeId) =>
    set(state => ({
      nodes: state.nodes.filter(n => n.id !== nodeId),
      edges: state.edges.filter(e => e.source !== nodeId && e.target !== nodeId),
      selectedNodeId: state.selectedNodeId === nodeId ? null : state.selectedNodeId,
    })),

  selectNode: (nodeId) => set({ selectedNodeId: nodeId }),

  getSelectedNode: () => {
    const { nodes, selectedNodeId } = get();
    return nodes.find(n => n.id === selectedNodeId) || null;
  },
}));
