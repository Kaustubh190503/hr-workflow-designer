'use client';
import { useWorkflowStore } from '@/hooks/useWorkflowStore';

interface ToolbarProps {
  onSimulate: () => void;
}

export function Toolbar({ onSimulate }: ToolbarProps) {
  const { nodes, edges } = useWorkflowStore();

  const exportWorkflow = () => {
    const workflow = { nodes: nodes.map(n => ({ id: n.id, type: n.type, position: n.position, data: n.data })), edges };
    const json = JSON.stringify(workflow, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'workflow.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <header className="h-14 shrink-0 bg-white border-b border-gray-100 flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center text-white text-sm font-bold shadow-sm">H</div>
          <span className="font-bold text-gray-900 text-sm">HR Workflow Designer</span>
        </div>
        <span className="text-gray-200">|</span>
        <div className="flex items-center gap-1.5 text-xs text-gray-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
          {nodes.length} nodes · {edges.length} edges
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={exportWorkflow}
          className="px-3 py-1.5 rounded-lg text-xs font-medium border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors flex items-center gap-1.5"
        >
          <span>⬇</span> Export JSON
        </button>
        <button
          onClick={onSimulate}
          className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition-colors flex items-center gap-1.5 shadow-sm"
        >
          <span>▶</span> Test Workflow
        </button>
      </div>
    </header>
  );
}
