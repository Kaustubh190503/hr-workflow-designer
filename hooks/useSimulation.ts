'use client';
import { useState, useCallback } from 'react';
import { Node, Edge } from '@xyflow/react';
import { WorkflowNodeData, SimulationResult } from '@/types/workflow';

export function useSimulation() {
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runSimulation = useCallback(async (nodes: Node<WorkflowNodeData>[], edges: Edge[]) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const workflow = {
        nodes: nodes.map(n => ({ id: n.id, type: n.type, data: n.data })),
        edges: edges.map(e => ({ source: e.source, target: e.target })),
      };

      const res = await fetch('/api/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(workflow),
      });

      if (!res.ok) throw new Error('Simulation request failed');
      const data: SimulationResult = await res.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  return { result, loading, error, runSimulation, reset };
}
