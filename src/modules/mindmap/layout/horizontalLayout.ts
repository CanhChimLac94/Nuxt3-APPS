import { MindmapNode, MindmapEdge } from '@/types/mindmap';
import { buildTree } from '@/utils/mindmapHelpers';

const H_GAP = 220;
const V_GAP = 70;

/**
 * Horizontal layout: root on the left, branches expand right.
 */
export function applyHorizontalLayout(nodes: MindmapNode[], edges: MindmapEdge[]): MindmapNode[] {
    if (nodes.length === 0) return nodes;

    const tree = buildTree(nodes, edges);
    const positioned = new Map<string, { x: number; y: number }>();

    const root = nodes.find(n => n.data.parentId === null || n.id === 'root');
    if (!root) return nodes;

    // Compute subtree leaf count for vertical spacing
    const leafCount = new Map<string, number>();
    function calcLeaves(id: string): number {
        const children = tree.get(id) || [];
        if (children.length === 0) {
            leafCount.set(id, 1);
            return 1;
        }
        const total = children.reduce((s, c) => s + calcLeaves(c), 0);
        leafCount.set(id, total);
        return total;
    }
    calcLeaves(root.id);

    const totalHeight = (leafCount.get(root.id) || 1) * V_GAP;

    function layout(id: string, depth: number, startY: number) {
        const x = 80 + depth * H_GAP;
        const height = (leafCount.get(id) || 1) * V_GAP;
        const y = startY + height / 2;
        positioned.set(id, { x, y });

        const children = tree.get(id) || [];
        let childY = startY;
        children.forEach(childId => {
            const childHeight = (leafCount.get(childId) || 1) * V_GAP;
            layout(childId, depth + 1, childY);
            childY += childHeight;
        });
    }

    layout(root.id, 0, 40);

    return nodes.map(n => ({
        ...n,
        position: positioned.get(n.id) || n.position,
    }));
}
