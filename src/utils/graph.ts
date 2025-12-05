import type { Node, Edge } from 'reactflow';

export function serialize(nodes: Node[], edges: Edge[]) { return { nodes, edges }; }

export function validateGraph(nodes: Node[], edges: Edge[]) {
  const errors: string[] = [];
  const hasStart = nodes.some(n => n.type === 'start');
  if(!hasStart) errors.push('Start node required');

  const adj: Record<string,string[]> = {};
  edges.forEach(e => { adj[e.source] = adj[e.source] || []; adj[e.source].push(e.target); });

  const visited = new Set<string>();
  const rec = new Set<string>();
  let hasCycle = false;
  const nodeIds = nodes.map(n=>n.id);
  const nodeSet = new Set(nodeIds);

  function dfs(id: string) {
    if(hasCycle) return;
    visited.add(id); rec.add(id);
    (adj[id] || []).forEach(nid => {
      if(!nodeSet.has(nid)) return;
      if(!visited.has(nid)) dfs(nid);
      else if(rec.has(nid)) { hasCycle = true; }
    });
    rec.delete(id);
  }

  nodeIds.forEach(id => { if(!visited.has(id)) dfs(id); });
  if(hasCycle) errors.push('Cycle detected');

  const connected = new Set<string>();
  edges.forEach(e => { connected.add(e.source); connected.add(e.target); });
  const isolated = nodes.filter(n => !connected.has(n.id));
  if(isolated.length) errors.push(`Isolated nodes: ${isolated.map(n=>n.id).join(', ')}`);

  return { valid: errors.length === 0, errors };
}
