'use client';
import { useState } from 'react';
import { NodeSidebar } from '@/components/panels/NodeSidebar';
import { ConfigPanel } from '@/components/panels/ConfigPanel';
import { WorkflowCanvas } from '@/components/WorkflowCanvas';
import { SimulationPanel } from '@/components/panels/SimulationPanel';
import { Toolbar } from '@/components/panels/Toolbar';

export default function HomePage() {
  const [showSimulation, setShowSimulation] = useState(false);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-50">
      <Toolbar onSimulate={() => setShowSimulation(true)} />
      <div className="flex flex-1 overflow-hidden relative">
        <NodeSidebar />
        <WorkflowCanvas />
        <ConfigPanel />
        {showSimulation && (
          <SimulationPanel onClose={() => setShowSimulation(false)} />
        )}
      </div>
    </div>
  );
}
