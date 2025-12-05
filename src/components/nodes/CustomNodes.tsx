import React from 'react';
import { Handle, Position } from 'reactflow';

export const CustomNodes = {
  StartNode: ({ data }: any) => (
    <div style={{padding: 8, borderRadius:8, background:'#f0f9ff', border:'1px solid #b6e0fe', minWidth:160}}>
      <div style={{fontWeight:600}}>{data.title || 'Start'}</div>
      <div style={{fontSize:12,color:'#666'}}>{data.metadata && Object.keys(data.metadata).length ? 'metadata' : ''}</div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  ),

  TaskNode: ({ data }: any) => (
    <div style={{padding: 8, borderRadius:8, background:'#fff', border:'1px solid #ddd', minWidth:180}}>
      <div style={{fontWeight:600}}>{data.title || 'Task'}</div>
      <div style={{fontSize:12,color:'#666'}}>{data.assignee || ''}</div>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  ),

  ApprovalNode: ({ data }: any) => (
    <div style={{padding: 8, borderRadius:8, background:'#fffef6', border:'1px solid #f5e1a4', minWidth:180}}>
      <div style={{fontWeight:600}}>{data.title || 'Approval'}</div>
      <div style={{fontSize:12}}>{data.approverRole || ''}</div>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  ),

  AutomatedNode: ({ data }: any) => (
    <div style={{padding:8,borderRadius:8,background:'#f6fffa', border:'1px solid #bdecc8', minWidth:180}}>
      <div style={{fontWeight:600}}>{data.title || 'Automated'}</div>
      <div style={{fontSize:12}}>{data.actionId || ''}</div>
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  ),

  EndNode: ({ data }: any) => (
    <div style={{padding:8,borderRadius:8,background:'#fff0f6', border:'1px solid #f4c6dc', minWidth:160}}>
      <div style={{fontWeight:600}}>{data.endMessage || 'End'}</div>
      <Handle type="target" position={Position.Top} />
    </div>
  )
};

