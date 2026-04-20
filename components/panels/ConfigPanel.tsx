'use client';
import { useWorkflowStore } from '@/hooks/useWorkflowStore';
import { NodeConfigForm } from '@/components/forms/NodeConfigForm';

const NODE_LABELS: Record<string, { label: string; icon: string }> = {
  start: { label: 'Start Node', icon: '🚀' },
  task: { label: 'Task Node', icon: '📋' },
  approval: { label: 'Approval Node', icon: '✅' },
  automated: { label: 'Automated Step', icon: '⚡' },
  end: { label: 'End Node', icon: '🏁' },
};

export function ConfigPanel() {
  const selectedNode = useWorkflowStore(s => s.getSelectedNode());
  const deleteNode = useWorkflowStore(s => s.deleteNode);
  const selectNode = useWorkflowStore(s => s.selectNode);

  if (!selectedNode) {
    return (
      <aside className="w-72 shrink-0 h-full bg-white border-l border-gray-100 flex flex-col items-center justify-center p-6 text-center">
        <div className="text-4xl mb-3">🎯</div>
        <h3 className="font-semibold text-gray-700 mb-1">No node selected</h3>
        <p className="text-sm text-gray-400">Click a node on the canvas to configure it, or add a new one from the sidebar.</p>
      </aside>
    );
  }

  const meta = NODE_LABELS[selectedNode.data.type] || { label: 'Node', icon: '⬡' };

  return (
    <aside className="w-72 shrink-0 h-full bg-white border-l border-gray-100 flex flex-col overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <span className="text-lg">{meta.icon}</span>
          <div>
            <div className="text-sm font-bold text-gray-800">{meta.label}</div>
            <div className="text-xs text-gray-400 font-mono">{selectedNode.id}</div>
          </div>
        </div>
        <button
          onClick={() => selectNode(null)}
          className="text-gray-400 hover:text-gray-600 text-xl leading-none"
        >
          ×
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <NodeConfigForm nodeId={selectedNode.id} data={selectedNode.data} />
      </div>

      <div className="border-t border-gray-100 p-4">
        <button
          onClick={() => deleteNode(selectedNode.id)}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-rose-200 text-rose-600 text-sm font-medium hover:bg-rose-50 transition-colors"
        >
          <span>🗑️</span> Delete Node
        </button>
      </div>
    </aside>
  );
}
