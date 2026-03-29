import { toPng, toSvg } from 'html-to-image';

export async function exportPng(element: HTMLElement): Promise<void> {
    const dataUrl = await toPng(element, { quality: 1, pixelRatio: 2, backgroundColor: '#0f172a' });
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `mindmap-${Date.now()}.png`;
    a.click();
}

export async function exportSvg(element: HTMLElement): Promise<void> {
    const dataUrl = await toSvg(element, { backgroundColor: '#0f172a' });
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `mindmap-${Date.now()}.svg`;
    a.click();
}
