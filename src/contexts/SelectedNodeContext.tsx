import React from 'react';
import type { Node } from 'reactflow';

export const SelectedNodeContext = React.createContext({
  selectedNode: null as Node | null,
  setSelected: (n: Node | null) => {}
});

