'use client';
import { useWorkflowStore } from '@/hooks/useWorkflowStore';

const NODE_TYPES = [
  { type: 'start' as const, label: 'Start', icon: '🚀', description: 'Workflow entry point', color: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
  { type: 'task' as const, label: 'Task', icon: '📋', description: 'Human task step', color: 'bg-blue-50 border-blue-200 text-blue-700' },
  { type: 'approval' as const, label: 'Approval', icon: '✅', description: 'Manager/HR approval', color: 'bg-amber-50 border-amber-200 text-amber-700' },
  { type: 'automated' as const, label: 'Automated', icon: '⚡', description: 'System-triggered action', color: 'bg-purple-50 border-purple-200 text-purple-700' },
  { type: 'end' as const, label: 'End', icon: '🏁', description: 'Workflow completion', color: 'bg-rose-50 border-rose-200 text-rose-700' },
];

const TEMPLATES = [
  {
    name: 'Employee Onboarding',
    icon: '👤',
    description: 'Full onboarding flow with tasks, approvals & automation',
  },
  {
    name: 'Leave Approval',
    icon: '🏖️',
    description: 'Simple leave request and approval process',
  },
  {
    name: 'Document Verification',
    icon: '📄',
    description: 'Document collection and verification workflow',
  },
];

export function NodeSidebar() {
  const addNode = useWorkflowStore(s => s.addNode);

  return (
    <aside className="w-64 shrink-0 h-full flex flex-col bg-white border-r border-gray-100 overflow-y-auto">
      <div className="px-4 pt-4 pb-3 border-b border-gray-100">
        <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400">Node Types</h2>
        <p className="text-xs text-gray-400 mt-1">Click to add to canvas</p>
      </div>

      <div className="p-3 space-y-2">
        {NODE_TYPES.map(node => (
          <button
            key={node.type}
            onClick={() => addNode(node.type)}
            className={`w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-xl border transition-all hover:shadow-sm hover:scale-[1.01] active:scale-[0.99] ${node.color}`}
          >
            <span className="text-xl">{node.icon}</span>
            <div>
              <div className="font-semibold text-sm">{node.label}</div>
              <div className="text-xs opacity-70">{node.description}</div>
            </div>
          </button>
        ))}
      </div>

      <div className="px-4 pt-3 pb-2 border-t border-gray-100 mt-2">
        <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400">Quick Templates</h2>
      </div>
      <div className="px-3 pb-4 space-y-2">
        {TEMPLATES.map(t => (
          <button
            key={t.name}
            className="w-full text-left flex items-center gap-3 px-3 py-2 rounded-xl border border-dashed border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 transition-all group"
          >
            <span className="text-lg">{t.icon}</span>
            <div>
              <div className="text-xs font-semibold text-gray-600 group-hover:text-indigo-700">{t.name}</div>
              <div className="text-[11px] text-gray-400">{t.description}</div>
            </div>
          </button>
        ))}
      </div>
    </aside>
  );
}
