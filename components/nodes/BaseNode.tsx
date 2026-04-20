'use client';
import { memo, ReactNode } from 'react';
import { Handle, Position } from '@xyflow/react';
import { useWorkflowStore } from '@/hooks/useWorkflowStore';
import { WorkflowNodeData } from '@/types/workflow';

interface BaseNodeProps {
  id: string;
  data: WorkflowNodeData;
  selected?: boolean;
  icon: ReactNode;
  label: string;
  subtitle?: string;
  colorClass: string;
  showSource?: boolean;
  showTarget?: boolean;
}

export const BaseNode = memo(({ id, data, selected, icon, label, subtitle, colorClass, showSource = true, showTarget = true }: BaseNodeProps) => {
  const selectNode = useWorkflowStore(s => s.selectNode);
  const title = 'title' in data ? (data as { title: string }).title : ('endMessage' in data ? (data as { endMessage: string }).endMessage : label);

  return (
    <div
      onClick={() => selectNode(id)}
      className={`
        relative min-w-[160px] max-w-[220px] rounded-xl border-2 transition-all duration-150 cursor-pointer
        ${selected ? 'ring-2 ring-indigo-400 ring-offset-2 shadow-lg scale-105' : 'hover:shadow-md hover:scale-[1.02]'}
        ${colorClass}
      `}
    >
      {showTarget && <Handle type="target" position={Position.Top} className="!w-3 !h-3 !bg-indigo-500 !border-2 !border-white" />}
      <div className="px-4 py-3">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-base">{icon}</span>
          <span className="text-[11px] font-semibold uppercase tracking-wider opacity-60">{label}</span>
        </div>
        <div className="font-semibold text-sm leading-tight truncate">{title}</div>
        {subtitle && <div className="text-xs opacity-60 mt-0.5 truncate">{subtitle}</div>}
      </div>
      {showSource && <Handle type="source" position={Position.Bottom} className="!w-3 !h-3 !bg-indigo-500 !border-2 !border-white" />}
    </div>
  );
});
BaseNode.displayName = 'BaseNode';
