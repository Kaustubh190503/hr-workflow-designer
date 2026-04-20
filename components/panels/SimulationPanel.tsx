'use client';
import { useState } from 'react';
import { useWorkflowStore } from '@/hooks/useWorkflowStore';
import { useSimulation } from '@/hooks/useSimulation';
import { SimulationStep } from '@/types/workflow';

const statusConfig = {
  success: { icon: '✅', color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
  warning: { icon: '⚠️', color: 'text-amber-600 bg-amber-50 border-amber-200' },
  error: { icon: '❌', color: 'text-rose-600 bg-rose-50 border-rose-200' },
};

function StepRow({ step, index, delay }: { step: SimulationStep; index: number; delay: number }) {
  const cfg = statusConfig[step.status];
  return (
    <div
      className={`flex items-start gap-3 p-3 rounded-xl border text-sm animate-in fade-in slide-in-from-bottom-2 ${cfg.color}`}
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'both' }}
    >
      <div className="mt-0.5 flex flex-col items-center gap-1">
        <span className="text-base">{cfg.icon}</span>
        <span className="text-[10px] font-mono opacity-60">{step.timestamp}</span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-semibold truncate">{step.title}</div>
        <div className="opacity-80 text-xs mt-0.5 leading-relaxed">{step.message}</div>
      </div>
      <span className="text-[10px] font-mono opacity-50 shrink-0">#{index + 1}</span>
    </div>
  );
}

interface SimulationPanelProps {
  onClose: () => void;
}

export function SimulationPanel({ onClose }: SimulationPanelProps) {
  const { nodes, edges } = useWorkflowStore();
  const { result, loading, error, runSimulation, reset } = useSimulation();

  const handleRun = () => {
    reset();
    runSimulation(nodes, edges);
  };

  return (
    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-6">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg flex flex-col max-h-[80vh]">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <span className="text-xl">🧪</span>
            <div>
              <h2 className="font-bold text-gray-900">Workflow Sandbox</h2>
              <p className="text-xs text-gray-400">Simulate and validate your workflow</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl leading-none">×</button>
        </div>

        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex gap-4 text-sm text-gray-500">
            <span>📦 {nodes.length} nodes</span>
            <span>🔗 {edges.length} connections</span>
          </div>
          <button
            onClick={handleRun}
            disabled={loading}
            className="px-5 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
          >
            {loading ? (
              <>
                <span className="inline-block w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Simulating...
              </>
            ) : (
              <><span>▶</span> Run Simulation</>
            )}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-2">
          {!result && !loading && !error && (
            <div className="text-center py-12 text-gray-400">
              <div className="text-4xl mb-3">🔬</div>
              <p className="font-medium">Ready to simulate</p>
              <p className="text-sm mt-1">Click "Run Simulation" to execute your workflow</p>
            </div>
          )}

          {error && (
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 text-rose-700 text-sm">
              <strong>Error:</strong> {error}
            </div>
          )}

          {result && (
            <>
              <div className={`flex items-center gap-3 p-3 rounded-xl font-semibold text-sm border ${result.success ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-rose-50 border-rose-200 text-rose-700'}`}>
                <span className="text-lg">{result.success ? '🎉' : '🚫'}</span>
                {result.summary}
              </div>

              {result.errors.length > 0 && (
                <div className="space-y-2">
                  {result.errors.map((err, i) => (
                    <div key={i} className="flex items-start gap-2 p-3 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 text-sm">
                      <span>❌</span> {err}
                    </div>
                  ))}
                </div>
              )}

              {result.steps.map((step, i) => (
                <StepRow key={step.nodeId} step={step} index={i} delay={i * 100} />
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
