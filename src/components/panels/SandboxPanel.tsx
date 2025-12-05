import React, { useState } from 'react';
import { serialize, validateGraph } from '../../utils/graph';
import { simulateWorkflow } from '../../api/client';
import styles from './SandboxPanel.module.css';

export default function SandboxPanel() {
  const [logs, setLogs] = useState<any[]>([]);
  const [running, setRunning] = useState(false);
  const [summary, setSummary] = useState<{ steps?: number } | null>(null);

  const getState = () => {
    const s = (window as any).getFlowState?.() || { nodes: [], edges: [] };
    return s;
  };

  const runSim = async () => {
    setLogs([]);
    setSummary(null);
    const { nodes, edges } = getState();
    const v = validateGraph(nodes, edges);
    if (!v.valid) { 
      setLogs(v.errors.map(e => ({level:'error', text:e}))); 
      return; 
    }
    setRunning(true);
    try {
      const payload = serialize(nodes, edges);
      const res = await simulateWorkflow(payload);
      if (res.error) {
        setLogs([{level:'error', text:res.error}]);
      } else {
        setLogs(res.logs.map((l: any) => ({level:'info', text:`${l.title} — ${l.status}`})));
        if (res.summary) {
          setSummary(res.summary);
        }
      }
    } catch (error) {
      setLogs([{level:'error', text: 'Failed to run simulation'}]);
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className={`panel ${styles.container}`}>
      <div className={styles.header}>
        <h4 className={styles.title}>
          🧪 Sandbox
        </h4>
        {running && (
          <div className={styles.runningIndicator}>
            <div className={styles.spinner} />
            Running...
          </div>
        )}
      </div>

      <button 
        onClick={runSim} 
        disabled={running}
        className={styles.runButton}
      >
        {running ? (
          <span className={styles.buttonContent}>
            <span className={styles.buttonSpinner} />
            Running Simulation...
          </span>
        ) : (
          '▶ Run Simulation'
        )}
      </button>

      {summary && (
        <div className={styles.summary}>
          <div className={styles.summaryTitle}>
            ✓ Simulation Complete
          </div>
          <div className={styles.summaryText}>
            {summary.steps ? `Executed ${summary.steps} step${summary.steps !== 1 ? 's' : ''}` : 'Workflow executed successfully'}
          </div>
        </div>
      )}

      <div className={styles.logsContainer}>
        {logs.length === 0 ? (
          <div className={styles.emptyState}>
            No simulation logs yet. Click "Run Simulation" to test your workflow.
          </div>
        ) : (
          <div className={styles.logsList}>
            {logs.map((l, i) => (
              <div 
                key={i} 
                className={`${styles.logEntry} ${l.level === 'error' ? styles.logEntryError : styles.logEntryInfo}`}
              >
                <span className={styles.logIcon}>
                  {l.level === 'error' ? '❌' : '✓'}
                </span>
                <span className={styles.logText}>{l.text}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

