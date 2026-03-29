import { MindmapNode, MindmapEdge } from '@/types/mindmap';
import { buildTree } from '@/utils/mindmapHelpers';

const H_GAP = 200;
const V_GAP = 80;

/**
 * Top-down tree layout.
 * Root at top, children spread below.
 */
export function applyTreeLayout(nodes: MindmapNode[], edges: MindmapEdge[]): MindmapNode[] {
    if (nodes.length === 0) return nodes;

    const tree = buildTree(nodes, edges);
    const nodeMap = new Map(nodes.map(n => [n.id, n]));
    const positioned = new Map<string, { x: number; y: number }>();

    const root = nodes.find(n => n.data.parentId === null || n.id === 'root');
    if (!root) return nodes;

    // Compute subtree widths
    const subtreeWidth = new Map<string, number>();
    function calcWidth(id: string): number {
        const children = tree.get(id) || [];
        if (children.length === 0) {
            subtreeWidth.set(id, 1);
            return 1;
        }
        const total = children.reduce((sum, c) => sum + calcWidth(c), 0);
        subtreeWidth.set(id, total);
        return total;
    }
    calcWidth(root.id);

    function layout(id: string, depth: number, centerX: number) {
        positioned.set(id, { x: centerX, y: depth * (V_GAP + 60) });
        const children = tree.get(id) || [];
        if (children.length === 0) return;
        const totalWidth = children.reduce((s, c) => s + (subtreeWidth.get(c) || 1), 0);
        let currentX = centerX - (totalWidth * H_GAP) / 2;
        children.forEach(childId => {
            const w = subtreeWidth.get(childId) || 1;
            layout(childId, depth + 1, currentX + (w * H_GAP) / 2);
            currentX += w * H_GAP;
        });
    }

    layout(root.id, 0, 600);

    return nodes.map(n => ({
        ...n,
        position: positioned.get(n.id) || n.position,
    }));
}
