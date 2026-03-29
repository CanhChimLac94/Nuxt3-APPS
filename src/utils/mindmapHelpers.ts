import { MindmapNode, MindmapEdge, NodeStyle } from '@/types/mindmap';

let counter = 0;
export function generateId(): string {
    return `node-${Date.now()}-${++counter}`;
}

export const defaultNodeStyle: NodeStyle = {
    backgroundColor: '#1e293b',
    borderColor: '#6366f1',
    borderWidth: 2,
    borderStyle: 'solid',
    fontSize: 14,
    fontWeight: 'normal',
    textColor: '#f1f5f9',
    shape: 'rounded',
};

export const lightNodeStyle: NodeStyle = {
    backgroundColor: '#ffffff',
    borderColor: '#6366f1',
    borderWidth: 2,
    borderStyle: 'solid',
    fontSize: 14,
    fontWeight: 'normal',
    textColor: '#1e293b',
    shape: 'rounded',
};

/**
 * Get all descendant node IDs (including self)
 */
export function getDescendants(nodeId: string, nodes: MindmapNode[]): string[] {
    const result: string[] = [nodeId];
    const queue = [nodeId];
    while (queue.length > 0) {
        const current = queue.shift()!;
        nodes.forEach(n => {
            if (n.data.parentId === current) {
                result.push(n.id);
                queue.push(n.id);
            }
        });
    }
    return result;
}

/**
 * Get children of a node
 */
export function getChildren(nodeId: string, nodes: MindmapNode[]): MindmapNode[] {
    return nodes.filter(n => n.data.parentId === nodeId);
}

/**
 * Get all nodes that are hidden because an ancestor is collapsed
 */
export function getHiddenNodeIds(nodes: MindmapNode[]): Set<string> {
    const hidden = new Set<string>();
    nodes.forEach(node => {
        if (node.data.collapsed) {
            const desc = getDescendants(node.id, nodes);
            desc.slice(1).forEach(id => hidden.add(id));
        }
    });
    return hidden;
}

/**
 * Build adjacency for layout
 */
export function buildTree(nodes: MindmapNode[], _edges: MindmapEdge[]): Map<string, string[]> {
    const tree = new Map<string, string[]>();
    nodes.forEach(n => { tree.set(n.id, []); });
    nodes.forEach(n => {
        if (n.data.parentId && tree.has(n.data.parentId)) {
            tree.get(n.data.parentId)!.push(n.id);
        }
    });
    return tree;
}

/**
 * Serialize mindmap to JSON string
 */
export function serializeMindmap(nodes: MindmapNode[], edges: MindmapEdge[]): string {
    return JSON.stringify({ version: '1.0', nodes, edges }, null, 2);
}

/**
 * Parse mindmap from JSON string
 */
export function parseMindmap(json: string): { nodes: MindmapNode[]; edges: MindmapEdge[] } {
    const parsed = JSON.parse(json);
    return { nodes: parsed.nodes || [], edges: parsed.edges || [] };
}

/**
 * Parse markdown headings into a flat node/edge list
 */
export function parseMarkdownToMindmap(
    markdown: string
): { nodes: MindmapNode[]; edges: MindmapEdge[] } {
    const lines = markdown.split('\n').filter(l => l.trim().startsWith('#'));
    const nodes: MindmapNode[] = [];
    const edges: MindmapEdge[] = [];
    const stack: { id: string; level: number }[] = [];
    let idx = 0;

    lines.forEach(line => {
        const match = line.match(/^(#+)\s+(.*)/);
        if (!match) return;
        const level = match[1].length;
        const label = match[2].trim();
        const id = idx === 0 ? 'root' : generateId();
        idx++;

        // Pop stack until parent level found
        while (stack.length > 0 && stack[stack.length - 1].level >= level) stack.pop();

        const parentId = stack.length > 0 ? stack[stack.length - 1].id : null;
        nodes.push({
            id,
            type: 'mindmapNode',
            position: { x: level * 200, y: nodes.length * 80 },
            data: { label, style: { ...defaultNodeStyle }, collapsed: false, parentId },
        });
        if (parentId) {
            edges.push({ id: `e-${parentId}-${id}`, source: parentId, target: id, type: 'mindmapEdge' });
        }
        stack.push({ id, level });
    });

    return { nodes, edges };
}
