import { MindmapNode, MindmapEdge } from '@/types/mindmap';
import { serializeMindmap, parseMindmap } from '@/utils/mindmapHelpers';

export function exportJson(nodes: MindmapNode[], edges: MindmapEdge[]): void {
    const json = serializeMindmap(nodes, edges);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mindmap-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

export async function importJson(
    file: File
): Promise<{ nodes: MindmapNode[]; edges: MindmapEdge[] }> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = e => {
            try {
                const result = parseMindmap(e.target?.result as string);
                resolve(result);
            } catch {
                reject(new Error('Invalid mindmap JSON file'));
            }
        };
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.readAsText(file);
    });
}
