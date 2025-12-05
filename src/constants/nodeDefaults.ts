export const NODE_DEFAULTS: Record<string, { data: Record<string, any> }> = {
  start: { data: { title: 'Start' } },
  task: { data: { title: 'Task' } },
  approval: { data: { title: 'Approval' } },
  automated: { data: { title: 'Automated' } },
  end: { data: { endMessage: 'End' } }
};

export const NODE_TYPES = ['start', 'task', 'approval', 'automated', 'end'] as const;

