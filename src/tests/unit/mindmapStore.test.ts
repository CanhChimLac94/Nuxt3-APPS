import { useMindmapStore } from '@/store/mindmapStore';
import { act } from '@testing-library/react';

describe('Mindmap Store', () => {
    beforeEach(() => {
        // Reset store before each test if necessary
        // Since we don't have a reset method, we can just reload a default mindmap
        const { loadMindmap } = useMindmapStore.getState();
        loadMindmap([], []); 
    });

    it('should add a root node', () => {
        const { addNode } = useMindmapStore.getState();
        let id: string = '';
        act(() => {
            id = addNode(null);
        });

        const { nodes } = useMindmapStore.getState();
        expect(nodes).toHaveLength(1);
        expect(nodes[0].id).toBe(id);
        expect(nodes[0].data.label).toBe('New Topic');
    });

    it('should add a child node and connect with an edge', () => {
        const { addNode } = useMindmapStore.getState();
        let rootId: string = '';
        let childId: string = '';

        act(() => {
            rootId = addNode(null);
            childId = addNode(rootId);
        });

        const { nodes, edges } = useMindmapStore.getState();
        expect(nodes).toHaveLength(2);
        expect(edges).toHaveLength(1);
        expect(edges[0].source).toBe(rootId);
        expect(edges[0].target).toBe(childId);
    });

    it('should delete a node and its descendants recursively', () => {
        const { addNode, deleteNode } = useMindmapStore.getState();
        let rootId = '';
        let childId = '';
        let grandchildId = '';

        act(() => {
            rootId = addNode(null);
            childId = addNode(rootId);
            grandchildId = addNode(childId);
        });

        expect(useMindmapStore.getState().nodes).toHaveLength(3);

        act(() => {
            deleteNode(childId);
        });

        const { nodes, edges } = useMindmapStore.getState();
        expect(nodes).toHaveLength(1); // Only root remains
        expect(nodes[0].id).toBe(rootId);
        expect(edges).toHaveLength(0);
    });

    it('should handle undo and redo', () => {
        const { addNode, updateNodeLabel, undo, redo } = useMindmapStore.getState();
        let nodeId = '';

        act(() => {
            nodeId = addNode(null);
            updateNodeLabel(nodeId, 'Updated Label');
        });

        expect(useMindmapStore.getState().nodes[0].data.label).toBe('Updated Label');

        act(() => {
            undo();
        });

        expect(useMindmapStore.getState().nodes[0].data.label).toBe('New Topic');

        act(() => {
            redo();
        });

        expect(useMindmapStore.getState().nodes[0].data.label).toBe('Updated Label');
    });

    it('should update node style', () => {
        const { addNode, updateNodeStyle } = useMindmapStore.getState();
        let nodeId = '';

        act(() => {
            nodeId = addNode(null);
            updateNodeStyle(nodeId, { backgroundColor: '#ff0000' });
        });

        const node = useMindmapStore.getState().nodes.find(n => n.id === nodeId);
        expect(node?.data.style.backgroundColor).toBe('#ff0000');
    });
});
