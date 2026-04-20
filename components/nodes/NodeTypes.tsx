'use client';
import { memo } from 'react';
import { NodeProps } from '@xyflow/react';
import { BaseNode } from './BaseNode';
import { StartNodeData, TaskNodeData, ApprovalNodeData, AutomatedNodeData, EndNodeData } from '@/types/workflow';

export const StartNode = memo(({ id, data, selected }: NodeProps) => {
  const d = data as unknown as StartNodeData;
  return (
    <BaseNode
      id={id} data={d} selected={selected}
      icon="🚀" label="Start"
      subtitle={d.metadata?.length ? `${d.metadata.length} metadata fields` : undefined}
      colorClass="bg-emerald-50 border-emerald-300 text-emerald-900"
      showTarget={false}
    />
  );
});
StartNode.displayName = 'StartNode';

export const TaskNode = memo(({ id, data, selected }: NodeProps) => {
  const d = data as unknown as TaskNodeData;
  return (
    <BaseNode
      id={id} data={d} selected={selected}
      icon="📋" label="Task"
      subtitle={d.assignee ? `→ ${d.assignee}` : 'Unassigned'}
      colorClass="bg-blue-50 border-blue-300 text-blue-900"
    />
  );
});
TaskNode.displayName = 'TaskNode';

export const ApprovalNode = memo(({ id, data, selected }: NodeProps) => {
  const d = data as unknown as ApprovalNodeData;
  return (
    <BaseNode
      id={id} data={d} selected={selected}
      icon="✅" label="Approval"
      subtitle={d.approverRole || 'Manager'}
      colorClass="bg-amber-50 border-amber-300 text-amber-900"
    />
  );
});
ApprovalNode.displayName = 'ApprovalNode';

export const AutomatedNode = memo(({ id, data, selected }: NodeProps) => {
  const d = data as unknown as AutomatedNodeData;
  return (
    <BaseNode
      id={id} data={d} selected={selected}
      icon="⚡" label="Automated"
      subtitle={d.actionId ? d.actionId.replace(/_/g, ' ') : 'No action selected'}
      colorClass="bg-purple-50 border-purple-300 text-purple-900"
    />
  );
});
AutomatedNode.displayName = 'AutomatedNode';

export const EndNode = memo(({ id, data, selected }: NodeProps) => {
  const d = data as unknown as EndNodeData;
  return (
    <BaseNode
      id={id} data={d} selected={selected}
      icon="🏁" label="End"
      colorClass="bg-rose-50 border-rose-300 text-rose-900"
      showSource={false}
    />
  );
});
EndNode.displayName = 'EndNode';
