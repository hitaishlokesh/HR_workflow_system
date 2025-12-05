import React, { useState } from 'react';
import { serialize, validateGraph } from '../../utils/graph';
import { simulateWorkflow } from '../../api/client';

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
    <div className="panel" style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      overflow: 'hidden'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
        paddingBottom: 12,
        borderBottom: '2px solid #e9ecef'
      }}>
        <h4 style={{margin: 0, fontSize: 18, fontWeight: 600, color: '#212529'}}>
          🧪 Sandbox
        </h4>
        {running && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 12,
            color: '#007bff'
          }}>
            <div style={{
              width: 12,
              height: 12,
              border: '2px solid #007bff',
              borderTopColor: 'transparent',
              borderRadius: '50%',
              animation: 'spin 0.8s linear infinite'
            }} />
            Running...
          </div>
        )}
      </div>

      <button 
        onClick={runSim} 
        disabled={running}
        style={{
          width: '100%',
          padding: '12px 16px',
          backgroundColor: running ? '#6c757d' : '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: running ? 'not-allowed' : 'pointer',
          fontWeight: 500,
          fontSize: 14,
          transition: 'all 0.2s',
          boxShadow: running ? 'none' : '0 2px 4px rgba(0,123,255,0.2)',
          marginBottom: 16
        }}
        onMouseEnter={(e) => {
          if (!running) {
            e.currentTarget.style.backgroundColor = '#0056b3';
            e.currentTarget.style.transform = 'translateY(-1px)';
            e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,123,255,0.3)';
          }
        }}
        onMouseLeave={(e) => {
          if (!running) {
            e.currentTarget.style.backgroundColor = '#007bff';
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,123,255,0.2)';
          }
        }}
      >
        {running ? (
          <span style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8}}>
            <span style={{
              width: 14,
              height: 14,
              border: '2px solid white',
              borderTopColor: 'transparent',
              borderRadius: '50%',
              animation: 'spin 0.8s linear infinite',
              display: 'inline-block'
            }} />
            Running Simulation...
          </span>
        ) : (
          '▶ Run Simulation'
        )}
      </button>

      {summary && (
        <div style={{
          padding: '10px 12px',
          backgroundColor: '#d4edda',
          border: '1px solid #c3e6cb',
          borderRadius: '6px',
          marginBottom: 12,
          fontSize: 13
        }}>
          <div style={{fontWeight: 600, color: '#155724', marginBottom: 4}}>
            ✓ Simulation Complete
          </div>
          <div style={{color: '#155724'}}>
            {summary.steps ? `Executed ${summary.steps} step${summary.steps !== 1 ? 's' : ''}` : 'Workflow executed successfully'}
          </div>
        </div>
      )}

      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '8px 0',
        minHeight: 0
      }}>
        {logs.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '20px',
            color: '#6c757d',
            fontSize: 13,
            fontStyle: 'italic'
          }}>
            No simulation logs yet. Click "Run Simulation" to test your workflow.
          </div>
        ) : (
          <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
            {logs.map((l, i) => (
              <div 
                key={i} 
                style={{
                  padding: '10px 12px',
                  borderRadius: '6px',
                  fontSize: 13,
                  lineHeight: '1.5',
                  backgroundColor: l.level === 'error' ? '#f8d7da' : '#e7f3ff',
                  border: `1px solid ${l.level === 'error' ? '#f5c6cb' : '#b8daff'}`,
                  color: l.level === 'error' ? '#721c24' : '#004085',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 8
                }}
              >
                <span style={{
                  fontSize: 16,
                  lineHeight: '1',
                  flexShrink: 0
                }}>
                  {l.level === 'error' ? '❌' : '✓'}
                </span>
                <span style={{flex: 1}}>{l.text}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

