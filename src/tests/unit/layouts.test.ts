import { applyTreeLayout } from '@/modules/mindmap/layout/treeLayout';
import { applyRadialLayout } from '@/modules/mindmap/layout/radialLayout';
import { applyHorizontalLayout } from '@/modules/mindmap/layout/horizontalLayout';
import { MindmapNode, MindmapEdge } from '@/types/mindmap';
import { defaultNodeStyle } from '@/utils/mindmapHelpers';

describe('Layout Algorithms', () => {
    const nodes: MindmapNode[] = [
        { id: 'root', type: 'mindmapNode', position: { x: 0, y: 0 }, data: { label: 'Root', style: defaultNodeStyle, collapsed: false, parentId: null } },
        { id: 'child1', type: 'mindmapNode', position: { x: 0, y: 0 }, data: { label: 'Child 1', style: defaultNodeStyle, collapsed: false, parentId: 'root' } },
        { id: 'child2', type: 'mindmapNode', position: { x: 0, y: 0 }, data: { label: 'Child 2', style: defaultNodeStyle, collapsed: false, parentId: 'root' } },
    ];

    const edges: MindmapEdge[] = [
        { id: 'e1', source: 'root', target: 'child1', type: 'mindmapEdge' },
        { id: 'e2', source: 'root', target: 'child2', type: 'mindmapEdge' },
    ];

    it('should apply tree layout', () => {
        const positioned = applyTreeLayout([...nodes], edges);
        expect(positioned).toHaveLength(3);
        // Root should be at the top center-ish
        const root = positioned.find(n => n.id === 'root');
        const c1 = positioned.find(n => n.id === 'child1');
        const c2 = positioned.find(n => n.id === 'child2');

        expect(root!.position.y).toBeLessThan(c1!.position.y);
        expect(root!.position.y).toBeLessThan(c2!.position.y);
        expect(c1!.position.x).not.toBe(c2!.position.x);
    });

    it('should apply horizontal layout', () => {
        const positioned = applyHorizontalLayout([...nodes], edges);
        expect(positioned).toHaveLength(3);
        const root = positioned.find(n => n.id === 'root');
        const c1 = positioned.find(n => n.id === 'child1');
        const c2 = positioned.find(n => n.id === 'child2');

        expect(root!.position.x).toBeLessThan(c1!.position.x);
        expect(root!.position.x).toBeLessThan(c2!.position.x);
        expect(c1!.position.y).not.toBe(c2!.position.y);
    });

    it('should apply radial layout', () => {
        const positioned = applyRadialLayout([...nodes], edges);
        expect(positioned).toHaveLength(3);
        const root = positioned.find(n => n.id === 'root');
        const c1 = positioned.find(n => n.id === 'child1');
        const c2 = positioned.find(n => n.id === 'child2');

        // In radial layout, children should be at some distance from root
        const dist1 = Math.sqrt(Math.pow(c1!.position.x - root!.position.x, 2) + Math.pow(c1!.position.y - root!.position.y, 2));
        const dist2 = Math.sqrt(Math.pow(c2!.position.x - root!.position.x, 2) + Math.pow(c2!.position.y - root!.position.y, 2));

        expect(dist1).toBeGreaterThan(100);
        expect(dist2).toBeGreaterThan(100);
    });
});
