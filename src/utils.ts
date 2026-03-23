import dagre from 'dagre';
import { Position } from '@xyflow/react';
import type { Node, Edge } from '@xyflow/react';

export function parseMenuText(text: string, direction: 'TB' | 'LR' = 'TB'): { nodes: Node[], edges: Edge[] } {
  const lines = text.split('\n').filter(l => l.trim() !== '');
  const nodes: Node[] = [];
  const edges: Edge[] = [];
  
  const stack: { id: string, indent: number }[] = [];
  let idCounter = 0;

  lines.forEach(line => {
    const indentMatch = line.match(/^(\s*)/);
    const indent = indentMatch ? indentMatch[0].length : 0;
    const label = line.trim();
    
    if (!label) return;

    const id = `node_${idCounter++}`;
    
    nodes.push({
      id,
      type: 'brutalist',
      data: { label, level: stack.length },
      position: { x: 0, y: 0 }
    });

    while (stack.length > 0 && stack[stack.length - 1].indent >= indent) {
      stack.pop();
    }

    if (stack.length > 0) {
      const parentId = stack[stack.length - 1].id;
      edges.push({
        id: `e_${parentId}_${id}`,
        source: parentId,
        target: id,
        type: 'smoothstep',
        animated: true,
        style: { stroke: '#000', strokeWidth: 4 }
      });
    }

    stack.push({ id, indent });
  });

  return getLayoutedElements(nodes, edges, direction);
}

const dagreGraph = new dagre.graphlib.Graph();
dagreGraph.setDefaultEdgeLabel(() => ({}));

export function getLayoutedElements(nodes: Node[], edges: Edge[], direction = 'TB') {
  const isHorizontal = direction === 'LR';
  dagreGraph.setGraph({ rankdir: direction, nodesep: 300, ranksep: 400, edgesep: 150 });

  nodes.forEach((node) => {
    const isRoot = node.data.level === 0;
    const isPrimary = node.data.level === 1;
    let width = 180;
    let height = 60;
    if (isRoot) { width = 300; height = 100; }
    else if (isPrimary) { width = 220; height = 80; }
    dagreGraph.setNode(node.id, { width, height });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  nodes.forEach((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    node.targetPosition = isHorizontal ? Position.Left : Position.Top;
    node.sourcePosition = isHorizontal ? Position.Right : Position.Bottom;

    // Shift coordinate since dagre uses center
    node.position = {
      x: nodeWithPosition.x - 90,
      y: nodeWithPosition.y - 30,
    };
  });

  return { nodes, edges };
}
