import { MindmapNode, MindmapEdge } from '@/types/mindmap';
import { parseMarkdownToMindmap } from '@/utils/mindmapHelpers';

export function importMarkdown(
    markdown: string
): { nodes: MindmapNode[]; edges: MindmapEdge[] } {
    return parseMarkdownToMindmap(markdown);
}

export async function importMarkdownFile(
    file: File
): Promise<{ nodes: MindmapNode[]; edges: MindmapEdge[] }> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = e => {
            try {
                resolve(importMarkdown(e.target?.result as string));
            } catch {
                reject(new Error('Failed to parse markdown'));
            }
        };
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.readAsText(file);
    });
}
