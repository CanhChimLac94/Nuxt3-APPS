import { MindmapNode, MindmapEdge, LayoutType } from '@/types/mindmap';
import { applyRadialLayout } from './radialLayout';
import { applyTreeLayout } from './treeLayout';
import { applyHorizontalLayout } from './horizontalLayout';

export function applyLayout(
    nodes: MindmapNode[],
    edges: MindmapEdge[],
    layout: LayoutType
): MindmapNode[] {
    switch (layout) {
        case 'radial':
            return applyRadialLayout(nodes, edges);
        case 'tree':
            return applyTreeLayout(nodes, edges);
        case 'horizontal':
            return applyHorizontalLayout(nodes, edges);
        default:
            return nodes;
    }
}
