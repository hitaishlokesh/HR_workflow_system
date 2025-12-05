export type NodeType = 'start' | 'task' | 'approval' | 'automated' | 'end';

export interface BaseNodeData { 
  title?: string; 
  metadata?: Record<string, string>; 
}

export interface StartNodeData extends BaseNodeData { 
  title: string; 
  metadata?: Record<string, string>; 
}

export interface TaskNodeData extends BaseNodeData { 
  title: string; 
  description?: string; 
  assignee?: string; 
  dueDate?: string; 
  customFields?: Record<string, string>; 
}

export interface ApprovalNodeData extends BaseNodeData { 
  title: string; 
  approverRole?: string; 
  autoApproveThreshold?: number; 
}

export interface AutomatedNodeData extends BaseNodeData { 
  title: string; 
  actionId?: string; 
  actionParams?: Record<string, string>; 
}

export interface EndNodeData extends BaseNodeData { 
  endMessage?: string; 
  summary?: boolean; 
}

export type NodeData = StartNodeData | TaskNodeData | ApprovalNodeData | AutomatedNodeData | EndNodeData;

// Automation API types
export interface Automation {
  id: string;
  label: string;
  params: string[];
}
