import React, { useCallback, useContext, useEffect } from 'react';
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  MarkerType,
  Node,
  useEdgesState,
  useNodesState,
  NodeTypes,
  OnConnect,
  Connection,
  Edge,
  ReactFlowProvider,
  useReactFlow
} from 'reactflow';
import { v4 as uuid } from 'uuid';
import { CustomNodes } from '../nodes/CustomNodes';
import SidebarNodes from './SidebarNodes';
import { SelectedNodeContext } from '../../contexts/SelectedNodeContext';
import { NODE_DEFAULTS } from '../../constants/nodeDefaults';

const initialNodes: Node[] = [];
const initialEdges: Edge[] = [];

const nodeTypes: NodeTypes = {
  start: CustomNodes.StartNode,
  task: CustomNodes.TaskNode,
  approval: CustomNodes.ApprovalNode,
  automated: CustomNodes.AutomatedNode,
  end: CustomNodes.EndNode,
};

export default function FlowCanvas() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const { selectedNode, setSelected } = useContext(SelectedNodeContext);

  useEffect(() => {
    (window as any).getFlowState = () => ({ nodes, edges });
  }, [nodes, edges]);

  useEffect(() => {
    const handler = (e: any) => {
      const { id, data } = e.detail;
      const normalizedData = normalizeData(data);
      setNodes((nds) => {
        const updatedNodes = nds.map(n => n.id === id ? { ...n, data: { ...n.data, ...normalizedData } } : n);
        // Update selected node if it's the one being edited
        if (selectedNode && selectedNode.id === id) {
          const updatedNode = updatedNodes.find(n => n.id === id);
          if (updatedNode) {
            setSelected(updatedNode);
          }
        }
        return updatedNodes;
      });
    };
    document.addEventListener('update-node', handler);
    return () => document.removeEventListener('update-node', handler);
  }, [setNodes, selectedNode, setSelected]);

  const normalizeData = (data: any) => {
    const out = { ...data };
    // Clean up any temporary form fields
    delete out.metadataPairs;
    delete out.customFieldsPairs;
    // Ensure metadata and customFields are objects if they exist
    if (out.metadata && !(out.metadata instanceof Object)) {
      delete out.metadata;
    }
    if (out.customFields && !(out.customFields instanceof Object)) {
      delete out.customFields;
    }
    if (out.actionParams && !(out.actionParams instanceof Object)) {
      delete out.actionParams;
    }
    return out;
  };

  const onConnect: OnConnect = useCallback((params: Edge | Connection) => {
    setEdges((eds) => addEdge({ ...params, animated: true, markerEnd: { type: MarkerType.Arrow } }, eds));
  }, [setEdges]);

  return (
    <ReactFlowProvider>
      <FlowCanvasInner 
        nodes={nodes}
        edges={edges}
        setNodes={setNodes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        setSelected={setSelected}
        nodeTypes={nodeTypes}
      />
    </ReactFlowProvider>
  );
}

function FlowCanvasInner({
  nodes,
  edges,
  setNodes,
  onNodesChange,
  onEdgesChange,
  onConnect,
  setSelected,
  nodeTypes
}: {
  nodes: Node[];
  edges: Edge[];
  setNodes: (nodes: Node[] | ((nodes: Node[]) => Node[])) => void;
  onNodesChange: any;
  onEdgesChange: any;
  onConnect: OnConnect;
  setSelected: (node: Node | null) => void;
  nodeTypes: NodeTypes;
}) {
  const { screenToFlowPosition } = useReactFlow();

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');
      if (!type) {
        return;
      }

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const id = uuid();
      const newNode: Node = {
        id,
        type,
        position,
        data: NODE_DEFAULTS[type].data,
      };

      setNodes((nds) => [...nds, newNode]);
    },
    [screenToFlowPosition, setNodes]
  );

  return (
    <div style={{width: '100%', height: '100%'}}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={(evt, node) => setSelected(node)}
        nodeTypes={nodeTypes}
        onDrop={onDrop}
        onDragOver={onDragOver}
        fitView
      >
        <Background />
        <Controls />
      </ReactFlow>
      <SidebarNodes />
    </div>
  );
}

