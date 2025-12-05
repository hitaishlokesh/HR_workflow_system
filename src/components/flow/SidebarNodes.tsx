import React from 'react';
import { v4 as uuid } from 'uuid';
import { useReactFlow } from 'reactflow';
import { NODE_DEFAULTS, NODE_TYPES } from '../../constants/nodeDefaults';

export default function SidebarNodes() {
  const rf = useReactFlow();

  const addNode = (type: string) => {
    const id = uuid();
    const node = {
      id,
      type,
      data: NODE_DEFAULTS[type].data,
      position: { x: Math.random() * 400 + 50, y: Math.random() * 300 + 50 }
    };
    rf.setNodes((nds) => [...nds, node]);
  };

  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
    // Visual feedback during drag
    const target = event.currentTarget as HTMLElement;
    target.style.cursor = 'grabbing';
    target.style.opacity = '0.5';
  };

  const onDragEnd = (event: React.DragEvent) => {
    // Reset visual feedback after drag
    const target = event.currentTarget as HTMLElement;
    target.style.cursor = 'grab';
    target.style.opacity = '1';
  };

  return (
    <div className="sidebar" style={{position: 'absolute', left: 10, top: 10, zIndex: 4, background: 'white', padding: '10px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
      <div style={{fontWeight: 600, marginBottom: 8, fontSize: 14}}>Add Nodes</div>
      {NODE_TYPES.map(t => (
        <div key={t} style={{marginBottom: 8}}>
          <div
            draggable
            onDragStart={(e) => onDragStart(e, t)}
            onDragEnd={onDragEnd}
            onClick={() => addNode(t)}
            style={{
              display: 'block',
              padding: '8px 12px',
              cursor: 'grab',
              border: '1px solid #ddd',
              borderRadius: '4px',
              backgroundColor: '#f8f9fa',
              transition: 'all 0.2s',
              userSelect: 'none'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#e9ecef';
              e.currentTarget.style.cursor = 'grab';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#f8f9fa';
            }}
          >
            + {t}
          </div>
        </div>
      ))}
      <div style={{fontSize: 11, color: '#666', marginTop: 8, fontStyle: 'italic'}}>
        Drag to canvas or click to add
      </div>
    </div>
  );
}

