import { MindmapNode, MindmapEdge } from '@/types/mindmap';
import { buildTree } from '@/utils/mindmapHelpers';

const RADIUS_BASE = 180;
const RADIUS_INCREMENT = 160;

/**
 * Radial layout: root at center, children arranged in arcs.
 */
export function applyRadialLayout(nodes: MindmapNode[], edges: MindmapEdge[]): MindmapNode[] {
    if (nodes.length === 0) return nodes;

    const tree = buildTree(nodes, edges);
    const positioned = new Map<string, { x: number; y: number }>();

    const root = nodes.find(n => n.data.parentId === null || n.id === 'root');
    if (!root) return nodes;

    const CENTER_X = 600;
    const CENTER_Y = 400;

    positioned.set(root.id, { x: CENTER_X, y: CENTER_Y });

    function layout(
        id: string,
        depth: number,
        startAngle: number,
        endAngle: number
    ) {
        const children = tree.get(id) || [];
        if (children.length === 0) return;

        const angleStep = (endAngle - startAngle) / children.length;
        const radius = RADIUS_BASE + depth * RADIUS_INCREMENT;

        children.forEach((childId, i) => {
            const angle = startAngle + angleStep * (i + 0.5);
            const x = CENTER_X + radius * Math.cos(angle);
            const y = CENTER_Y + radius * Math.sin(angle);
            positioned.set(childId, { x, y });
            layout(childId, depth + 1, startAngle + angleStep * i, startAngle + angleStep * (i + 1));
        });
    }

    layout(root.id, 1, 0, 2 * Math.PI);

    return nodes.map(n => ({
        ...n,
        position: positioned.get(n.id) || n.position,
    }));
}
