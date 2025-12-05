import React from 'react';
import { v4 as uuid } from 'uuid';
import { useReactFlow } from 'reactflow';
import { NODE_DEFAULTS, NODE_TYPES } from '../../constants/nodeDefaults';
import styles from './SidebarNodes.module.css';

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
  };

  return (
    <div className={`sidebar ${styles.sidebar}`}>
      <div className={styles.title}>Add Nodes</div>
      {NODE_TYPES.map(t => (
        <div key={t} className={styles.nodeItem}>
          <div
            draggable
            onDragStart={(e) => onDragStart(e, t)}
            onClick={() => addNode(t)}
            className={styles.nodeButton}
          >
            + {t}
          </div>
        </div>
      ))}
      <div className={styles.helpText}>
        Drag to canvas or click to add
      </div>
    </div>
  );
}

