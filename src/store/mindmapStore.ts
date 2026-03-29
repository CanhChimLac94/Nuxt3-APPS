import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import {
    MindmapNode,
    MindmapEdge,
    HistoryAction,
    NodeStyle,
    LayoutType,
} from '@/types/mindmap';
import { generateId, defaultNodeStyle } from '@/utils/mindmapHelpers';
import { applyLayout } from '@/modules/mindmap/layout/layoutEngine';

const MAX_HISTORY = 100;

const rootNode: MindmapNode = {
    id: 'root',
    type: 'mindmapNode',
    position: { x: 400, y: 300 },
    data: {
        label: 'Central Topic',
        style: { ...defaultNodeStyle, backgroundColor: '#6366f1', borderColor: '#4f46e5', textColor: '#ffffff', fontSize: 16, fontWeight: 'bold' },
        collapsed: false,
        parentId: null,
    },
};

function snapshot(nodes: MindmapNode[], edges: MindmapEdge[]) {
    return {
        nodes: nodes.map(n => ({ ...n, position: { ...n.position }, data: { ...n.data, style: { ...n.data.style } } })),
        edges: edges.map(e => ({ ...e })),
    };
}

export const useMindmapStore = defineStore('mindmap', () => {
    const nodes = ref<MindmapNode[]>([{ ...rootNode, position: { ...rootNode.position }, data: { ...rootNode.data, style: { ...rootNode.data.style } } }]);
    const edges = ref<MindmapEdge[]>([]);
    const selectedNodeId = ref<string | null>(null);
    const layout = ref<LayoutType>('radial');
    const past = ref<HistoryAction[]>([]);
    const future = ref<HistoryAction[]>([]);
    const theme = ref<'light' | 'dark'>('dark');

    const pushHistory = (type: HistoryAction['type'], beforeSnap: { nodes: MindmapNode[]; edges: MindmapEdge[] }) => {
        const afterSnap = snapshot(nodes.value, edges.value);
        const action: HistoryAction = { type, before: beforeSnap, after: afterSnap, timestamp: Date.now() };
        past.value = [...past.value.slice(-(MAX_HISTORY - 1)), action];
        future.value = [];
    };

    const addNode = (parentId: string | null = null) => {
        const beforeSnap = snapshot(nodes.value, edges.value);
        const id = generateId();
        const parent = parentId ? nodes.value.find(n => n.id === parentId) : null;
        const pos = parent
            ? { x: parent.position.x + 200 + Math.random() * 40, y: parent.position.y + Math.random() * 80 - 40 }
            : { x: 400 + Math.random() * 200, y: 300 + Math.random() * 200 };

        const newNode: MindmapNode = {
            id,
            type: 'mindmapNode',
            position: pos,
            data: {
                label: 'New Topic',
                style: { ...defaultNodeStyle },
                collapsed: false,
                parentId,
            },
        };
        
        nodes.value.push(newNode);
        if (parentId) {
            edges.value.push({ id: `e-${parentId}-${id}`, source: parentId, target: id, type: 'mindmapEdge' });
        }
        
        selectedNodeId.value = id;
        pushHistory('ADD_NODE', beforeSnap);
        return id;
    };

    const addSiblingNode = (nodeId: string) => {
        const node = nodes.value.find(n => n.id === nodeId);
        return addNode(node?.data.parentId ?? null);
    };

    const addChildNode = (nodeId: string) => {
        return addNode(nodeId);
    };

    const deleteNode = (id: string) => {
        if (id === 'root') return;
        const beforeSnap = snapshot(nodes.value, edges.value);
        
        const toDelete = new Set<string>([id]);
        let changed = true;
        while (changed) {
            changed = false;
            nodes.value.forEach(n => {
                if (n.data.parentId && toDelete.has(n.data.parentId) && !toDelete.has(n.id)) {
                    toDelete.add(n.id);
                    changed = true;
                }
            });
        }
        
        nodes.value = nodes.value.filter(n => !toDelete.has(n.id));
        edges.value = edges.value.filter(e => !toDelete.has(e.source) && !toDelete.has(e.target));
        
        if (selectedNodeId.value && toDelete.has(selectedNodeId.value)) {
            selectedNodeId.value = null;
        }
        
        pushHistory('DELETE_NODE', beforeSnap);
    };

    const deleteSelected = () => {
        if (selectedNodeId.value) deleteNode(selectedNodeId.value);
    };

    const updateNodeLabel = (id: string, label: string) => {
        const beforeSnap = snapshot(nodes.value, edges.value);
        const node = nodes.value.find(n => n.id === id);
        if (node) {
            node.data.label = label;
            pushHistory('EDIT_NODE', beforeSnap);
        }
    };

    const updateNodeStyle = (id: string, style: Partial<NodeStyle>) => {
        const node = nodes.value.find(n => n.id === id);
        if (node) {
            node.data.style = { ...node.data.style, ...style };
        }
    };

    const moveNode = (id: string, position: { x: number; y: number }) => {
        const node = nodes.value.find(n => n.id === id);
        if (node) {
            node.position = { ...position };
        }
    };

    const toggleCollapse = (id: string) => {
        const node = nodes.value.find(n => n.id === id);
        if (node) {
            node.data.collapsed = !node.data.collapsed;
        }
    };

    const duplicateNode = (id: string) => {
        const beforeSnap = snapshot(nodes.value, edges.value);
        const node = nodes.value.find(n => n.id === id);
        if (!node) return;
        
        const newId = generateId();
        const dup: MindmapNode = {
            ...node,
            id: newId,
            position: { x: node.position.x + 40, y: node.position.y + 40 },
            data: { ...node.data, style: { ...node.data.style } },
        };
        
        nodes.value.push(dup);
        if (node.data.parentId) {
            edges.value.push({
                id: `e-${node.data.parentId}-${newId}`,
                source: node.data.parentId,
                target: newId,
                type: 'mindmapEdge',
            });
        }
        
        pushHistory('ADD_NODE', beforeSnap);
    };

    const selectNode = (id: string | null) => {
        selectedNodeId.value = id;
    };

    const applyAutoLayout = () => {
        nodes.value = applyLayout(nodes.value, edges.value, layout.value);
    };

    const setLayout = (newLayout: LayoutType) => {
        layout.value = newLayout;
        applyAutoLayout();
    };

    const undo = () => {
        if (past.value.length === 0) return;
        const last = past.value[past.value.length - 1];
        past.value = past.value.slice(0, -1);
        future.value = [last, ...future.value].slice(0, MAX_HISTORY);
        nodes.value = snapshot(last.before.nodes, last.before.edges).nodes;
        edges.value = snapshot(last.before.nodes, last.before.edges).edges;
    };

    const redo = () => {
        if (future.value.length === 0) return;
        const next = future.value[0];
        future.value = future.value.slice(1);
        past.value = [...past.value, next].slice(-MAX_HISTORY);
        nodes.value = snapshot(next.after.nodes, next.after.edges).nodes;
        edges.value = snapshot(next.after.nodes, next.after.edges).edges;
    };

    const setNodes = (newNodes: MindmapNode[]) => {
        nodes.value = newNodes;
    };

    const setEdges = (newEdges: MindmapEdge[]) => {
        edges.value = newEdges;
    };

    const loadMindmap = (newNodes: MindmapNode[], newEdges: MindmapEdge[]) => {
        nodes.value = newNodes;
        edges.value = newEdges;
        past.value = [];
        future.value = [];
        selectedNodeId.value = null;
    };

    const setTheme = (newTheme: 'light' | 'dark') => {
        theme.value = newTheme;
        if (typeof document !== 'undefined') {
            document.body.setAttribute('data-theme', newTheme);
        }
    };

    return {
        nodes,
        edges,
        selectedNodeId,
        layout,
        past,
        future,
        theme,
        addNode,
        addSiblingNode,
        addChildNode,
        deleteNode,
        deleteSelected,
        updateNodeLabel,
        updateNodeStyle,
        moveNode,
        toggleCollapse,
        duplicateNode,
        selectNode,
        setLayout,
        applyAutoLayout,
        undo,
        redo,
        setNodes,
        setEdges,
        loadMindmap,
        setTheme,
    };
});
