'use client';
import { useCallback } from 'react';
import { useWorkflowStore } from '@/hooks/useWorkflowStore';
import { useAutomations } from '@/hooks/useAutomations';
import {
  WorkflowNodeData, StartNodeData, TaskNodeData,
  ApprovalNodeData, AutomatedNodeData, EndNodeData, KeyValuePair
} from '@/types/workflow';

const inputCls = "w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition";
const labelCls = "block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1";

function KVEditor({ pairs, onChange }: { pairs: KeyValuePair[]; onChange: (p: KeyValuePair[]) => void }) {
  const add = () => onChange([...pairs, { key: '', value: '' }]);
  const remove = (i: number) => onChange(pairs.filter((_, idx) => idx !== i));
  const update = (i: number, field: 'key' | 'value', val: string) =>
    onChange(pairs.map((p, idx) => idx === i ? { ...p, [field]: val } : p));

  return (
    <div className="space-y-2">
      {pairs.map((pair, i) => (
        <div key={i} className="flex gap-2 items-center">
          <input className={`${inputCls} flex-1`} placeholder="Key" value={pair.key} onChange={e => update(i, 'key', e.target.value)} />
          <input className={`${inputCls} flex-1`} placeholder="Value" value={pair.value} onChange={e => update(i, 'value', e.target.value)} />
          <button onClick={() => remove(i)} className="text-rose-400 hover:text-rose-600 text-lg font-bold leading-none">×</button>
        </div>
      ))}
      <button onClick={add} className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1">
        <span className="text-base">+</span> Add field
      </button>
    </div>
  );
}

function StartForm({ data, nodeId }: { data: StartNodeData; nodeId: string }) {
  const update = useWorkflowStore(s => s.updateNodeData);
  return (
    <div className="space-y-4">
      <div>
        <label className={labelCls}>Start Title *</label>
        <input className={inputCls} value={data.title} onChange={e => update(nodeId, { title: e.target.value })} placeholder="e.g. Employee Onboarding Start" />
      </div>
      <div>
        <label className={labelCls}>Metadata Fields</label>
        <KVEditor pairs={data.metadata} onChange={m => update(nodeId, { metadata: m })} />
      </div>
    </div>
  );
}

function TaskForm({ data, nodeId }: { data: TaskNodeData; nodeId: string }) {
  const update = useWorkflowStore(s => s.updateNodeData);
  return (
    <div className="space-y-4">
      <div>
        <label className={labelCls}>Title *</label>
        <input className={inputCls} value={data.title} onChange={e => update(nodeId, { title: e.target.value })} placeholder="Task name" />
      </div>
      <div>
        <label className={labelCls}>Description</label>
        <textarea className={`${inputCls} resize-none`} rows={3} value={data.description} onChange={e => update(nodeId, { description: e.target.value })} placeholder="What needs to be done?" />
      </div>
      <div>
        <label className={labelCls}>Assignee</label>
        <input className={inputCls} value={data.assignee} onChange={e => update(nodeId, { assignee: e.target.value })} placeholder="e.g. HR Team, John Doe" />
      </div>
      <div>
        <label className={labelCls}>Due Date</label>
        <input className={inputCls} type="date" value={data.dueDate} onChange={e => update(nodeId, { dueDate: e.target.value })} />
      </div>
      <div>
        <label className={labelCls}>Custom Fields</label>
        <KVEditor pairs={data.customFields} onChange={cf => update(nodeId, { customFields: cf })} />
      </div>
    </div>
  );
}

function ApprovalForm({ data, nodeId }: { data: ApprovalNodeData; nodeId: string }) {
  const update = useWorkflowStore(s => s.updateNodeData);
  const roles = ['Manager', 'HRBP', 'Director', 'VP', 'C-Suite', 'Legal'];
  return (
    <div className="space-y-4">
      <div>
        <label className={labelCls}>Title</label>
        <input className={inputCls} value={data.title} onChange={e => update(nodeId, { title: e.target.value })} placeholder="Approval step name" />
      </div>
      <div>
        <label className={labelCls}>Approver Role</label>
        <select className={inputCls} value={data.approverRole} onChange={e => update(nodeId, { approverRole: e.target.value })}>
          {roles.map(r => <option key={r} value={r}>{r}</option>)}
        </select>
      </div>
      <div>
        <label className={labelCls}>Auto-Approve Threshold</label>
        <input
          className={inputCls}
          type="number"
          min={0}
          max={100}
          value={data.autoApproveThreshold}
          onChange={e => update(nodeId, { autoApproveThreshold: Number(e.target.value) })}
          placeholder="0 = manual approval required"
        />
        <p className="text-xs text-gray-400 mt-1">Set to 0 for manual approval. Any positive number triggers auto-approval.</p>
      </div>
    </div>
  );
}

function AutomatedForm({ data, nodeId }: { data: AutomatedNodeData; nodeId: string }) {
  const update = useWorkflowStore(s => s.updateNodeData);
  const { automations, loading } = useAutomations();

  const selectedAction = automations.find(a => a.id === data.actionId);

  const handleActionChange = useCallback((actionId: string) => {
    update(nodeId, { actionId, actionParams: {} });
  }, [nodeId, update]);

  return (
    <div className="space-y-4">
      <div>
        <label className={labelCls}>Title</label>
        <input className={inputCls} value={data.title} onChange={e => update(nodeId, { title: e.target.value })} />
      </div>
      <div>
        <label className={labelCls}>Action *</label>
        <select
          className={inputCls}
          value={data.actionId}
          onChange={e => handleActionChange(e.target.value)}
          disabled={loading}
        >
          <option value="">{loading ? 'Loading actions...' : '— Select an action —'}</option>
          {automations.map(a => <option key={a.id} value={a.id}>{a.label}</option>)}
        </select>
      </div>
      {selectedAction && selectedAction.params.length > 0 && (
        <div className="space-y-3 bg-gray-50 rounded-lg p-3">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Action Parameters</p>
          {selectedAction.params.map(param => (
            <div key={param}>
              <label className={labelCls}>{param.replace(/_/g, ' ')}</label>
              <input
                className={inputCls}
                value={data.actionParams[param] || ''}
                onChange={e => update(nodeId, { actionParams: { ...data.actionParams, [param]: e.target.value } })}
                placeholder={`Enter ${param}`}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function EndForm({ data, nodeId }: { data: EndNodeData; nodeId: string }) {
  const update = useWorkflowStore(s => s.updateNodeData);
  return (
    <div className="space-y-4">
      <div>
        <label className={labelCls}>End Message</label>
        <input className={inputCls} value={data.endMessage} onChange={e => update(nodeId, { endMessage: e.target.value })} placeholder="e.g. Onboarding Complete!" />
      </div>
      <div className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-3">
        <div>
          <p className="text-sm font-medium text-gray-700">Show Summary</p>
          <p className="text-xs text-gray-400">Display a summary report upon completion</p>
        </div>
        <button
          onClick={() => update(nodeId, { showSummary: !data.showSummary })}
          className={`relative w-11 h-6 rounded-full transition-colors ${data.showSummary ? 'bg-indigo-500' : 'bg-gray-200'}`}
        >
          <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform shadow ${data.showSummary ? 'translate-x-6' : 'translate-x-1'}`} />
        </button>
      </div>
    </div>
  );
}

export function NodeConfigForm({ nodeId, data }: { nodeId: string; data: WorkflowNodeData }) {
  switch (data.type) {
    case 'start': return <StartForm data={data} nodeId={nodeId} />;
    case 'task': return <TaskForm data={data} nodeId={nodeId} />;
    case 'approval': return <ApprovalForm data={data} nodeId={nodeId} />;
    case 'automated': return <AutomatedForm data={data} nodeId={nodeId} />;
    case 'end': return <EndForm data={data} nodeId={nodeId} />;
  }
}
