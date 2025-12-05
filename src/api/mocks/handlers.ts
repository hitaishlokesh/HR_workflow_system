import { setupWorker, rest } from 'msw';

const automations = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] }
];

export const handlers = [
  rest.get('/automations', (req, res, ctx) => res(ctx.status(200), ctx.json(automations))),

  rest.post('/simulate', async (req, res, ctx) => {
    const payload = await req.json();
    const { nodes = [], edges = [] } = payload || {};
    const adj: Record<string, string[]> = {};
    edges.forEach((e: any) => { 
      adj[e.source] = adj[e.source] || []; 
      adj[e.source].push(e.target); 
    });

    const start = nodes.find((n: any) => n.type === 'start');
    if (!start) return res(ctx.status(400), ctx.json({ error: 'No start node' }));

    const logs: any[] = [];
    const visited = new Set<string>();
    function dfs(id: string) {
      if (visited.has(id)) return; 
      visited.add(id);
      const node = nodes.find((n: any) => n.id === id);
      if (!node) return;
      logs.push({ id, title: node.data?.title || node.type, status: 'executed' });
      (adj[id] || []).forEach(child => dfs(child));
    }
    dfs(start.id);

    return res(ctx.status(200), ctx.json({ logs, summary: { steps: logs.length } }));
  })
];

export const worker = setupWorker(...handlers);

