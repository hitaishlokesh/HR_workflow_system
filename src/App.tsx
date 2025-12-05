import React, { useState } from 'react';
import type { Node } from 'reactflow';
import FlowCanvas from './components/flow/FlowCanvas';
import NodeEditPanel from './components/panels/NodeEditPanel';
import SandboxPanel from './components/panels/SandboxPanel';
import { SelectedNodeContext } from './contexts/SelectedNodeContext';

export default function App() {
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  return (
    <SelectedNodeContext.Provider value={{ selectedNode, setSelected: setSelectedNode }}>
      <div style={{display:'flex', height:'100vh'}}>
        <div style={{flex:1}}>
          <FlowCanvas />
        </div>
        <div style={{width: 380, borderLeft: '1px solid #eee', padding: 12}}>
          <div style={{height: '60%'}}>
            <NodeEditPanel />
          </div>
          <div style={{height: '40%', marginTop: 8}}>
            <SandboxPanel />
          </div>
        </div>
      </div>
    </SelectedNodeContext.Provider>
  );
}
