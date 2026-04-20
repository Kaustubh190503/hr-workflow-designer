'use client';
import { useState, useEffect } from 'react';
import { AutomationAction } from '@/types/workflow';

export function useAutomations() {
  const [automations, setAutomations] = useState<AutomationAction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchAutomations() {
      try {
        const res = await fetch('/api/automations');
        if (!res.ok) throw new Error('Failed to fetch automations');
        const data = await res.json();
        setAutomations(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    }
    fetchAutomations();
  }, []);

  return { automations, loading, error };
}
