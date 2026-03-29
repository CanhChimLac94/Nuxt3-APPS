// ─────────────────────────────────────────────
// Core Mindmap TypeScript Types
// ─────────────────────────────────────────────

export type LayoutType = 'radial' | 'tree' | 'horizontal';

export type NodeShape = 'rounded' | 'rectangle' | 'ellipse' | 'diamond';

export interface NodeStyle {
    backgroundColor: string;
    borderColor: string;
    borderWidth: number;
    borderStyle: 'solid' | 'dashed' | 'dotted';
    fontSize: number;
    fontWeight: 'normal' | 'bold';
    textColor: string;
    shape: NodeShape;
    icon?: string;
    emoji?: string;
}

export interface MindmapNodeData extends Record<string, unknown> {
    label: string;
    style: NodeStyle;
    collapsed: boolean;
    parentId: string | null;
}

export interface MindmapNode {
    id: string;
    type: 'mindmapNode';
    position: { x: number; y: number };
    data: MindmapNodeData;
}

export interface MindmapEdge {
    id: string;
    source: string;
    target: string;
    type: 'mindmapEdge';
    animated?: boolean;
}

// ─────────────────────────────────────────────
// History / Undo-Redo
// ─────────────────────────────────────────────

export type HistoryActionType =
    | 'ADD_NODE'
    | 'DELETE_NODE'
    | 'MOVE_NODE'
    | 'EDIT_NODE'
    | 'BATCH';

export interface HistoryAction {
    type: HistoryActionType;
    before: { nodes: MindmapNode[]; edges: MindmapEdge[] };
    after: { nodes: MindmapNode[]; edges: MindmapEdge[] };
    timestamp: number;
}

// ─────────────────────────────────────────────
// AI
// ─────────────────────────────────────────────

export interface AIGenerateRequest {
    topic: string;
}

export interface AIGenerateResponse {
    nodes: Omit<MindmapNode, 'type'>[];
    edges: Omit<MindmapEdge, 'type'>[];
}

// ─────────────────────────────────────────────
// Export formats
// ─────────────────────────────────────────────

export type ExportFormat = 'json' | 'png' | 'svg' | 'pdf';
