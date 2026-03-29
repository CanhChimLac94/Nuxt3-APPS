import { describe, it, expect, beforeEach } from '@jest/globals';
import {
    generateId,
    getDescendants,
    getChildren,
    serializeMindmap,
    parseMindmap,
    parseMarkdownToMindmap,
    defaultNodeStyle,
} from '../../utils/mindmapHelpers';
import { MindmapNode, MindmapEdge } from '../../types/mindmap';

const makeNode = (id: string, parentId: string | null): MindmapNode => ({
    id,
    type: 'mindmapNode',
    position: { x: 0, y: 0 },
    data: { label: id, style: { ...defaultNodeStyle }, collapsed: false, parentId },
});

const makeEdge = (source: string, target: string): MindmapEdge => ({
    id: `e-${source}-${target}`,
    source,
    target,
    type: 'mindmapEdge',
});

describe('generateId', () => {
    it('generates unique IDs', () => {
        const ids = new Set(Array.from({ length: 100 }, () => generateId()));
        expect(ids.size).toBe(100);
    });
});

describe('getDescendants', () => {
    const nodes = [
        makeNode('root', null),
        makeNode('a', 'root'),
        makeNode('b', 'root'),
        makeNode('c', 'a'),
        makeNode('d', 'c'),
    ];

    it('returns self and all descendants', () => {
        const desc = getDescendants('a', nodes);
        expect(desc).toContain('a');
        expect(desc).toContain('c');
        expect(desc).toContain('d');
        expect(desc).not.toContain('b');
    });

    it('returns only self for leaf node', () => {
        const desc = getDescendants('d', nodes);
        expect(desc).toEqual(['d']);
    });
});

describe('getChildren', () => {
    const nodes = [
        makeNode('root', null),
        makeNode('a', 'root'),
        makeNode('b', 'root'),
        makeNode('c', 'a'),
    ];

    it('returns direct children only', () => {
        const kids = getChildren('root', nodes);
        expect(kids.map(n => n.id)).toEqual(['a', 'b']);
    });

    it('returns empty for leaf', () => {
        expect(getChildren('c', nodes)).toHaveLength(0);
    });
});

describe('serializeMindmap / parseMindmap', () => {
    const nodes = [makeNode('root', null), makeNode('a', 'root')];
    const edges = [makeEdge('root', 'a')];

    it('round-trips correctly', () => {
        const json = serializeMindmap(nodes, edges);
        const parsed = parseMindmap(json);
        expect(parsed.nodes).toHaveLength(2);
        expect(parsed.edges).toHaveLength(1);
        expect(parsed.nodes[0].id).toBe('root');
        expect(parsed.edges[0].source).toBe('root');
    });

    it('throws on invalid JSON', () => {
        expect(() => parseMindmap('not-json')).toThrow();
    });
});

describe('parseMarkdownToMindmap', () => {
    const md = `# Root Topic
## Branch A
### Detail 1
### Detail 2
## Branch B`;

    it('creates correct node count', () => {
        const { nodes } = parseMarkdownToMindmap(md);
        expect(nodes.length).toBe(5);
    });

    it('first node is root', () => {
        const { nodes } = parseMarkdownToMindmap(md);
        expect(nodes[0].id).toBe('root');
        expect(nodes[0].data.label).toBe('Root Topic');
        expect(nodes[0].data.parentId).toBeNull();
    });

    it('creates correct parent-child relationships', () => {
        const { nodes } = parseMarkdownToMindmap(md);
        const branchA = nodes.find(n => n.data.label === 'Branch A');
        expect(branchA?.data.parentId).toBe('root');

        const detail1 = nodes.find(n => n.data.label === 'Detail 1');
        expect(detail1?.data.parentId).toBe(branchA?.id);
    });

    it('creates edges for all parent-child pairs', () => {
        const { edges } = parseMarkdownToMindmap(md);
        expect(edges.length).toBe(4); // 5 nodes minus root = 4 edges
    });
});
