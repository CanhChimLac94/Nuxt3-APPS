import { toPng } from 'html-to-image';
import jsPDF from 'jspdf';

export async function exportPdf(element: HTMLElement): Promise<void> {
    const dataUrl = await toPng(element, { quality: 1, pixelRatio: 2, backgroundColor: '#0f172a' });

    const img = new Image();
    img.src = dataUrl;
    await new Promise<void>(res => { img.onload = () => res(); });

    const aspectRatio = img.width / img.height;
    const pdfWidth = 297; // A4 landscape mm
    const pdfHeight = pdfWidth / aspectRatio;

    const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidth, Math.min(pdfHeight, 210));
    pdf.save(`mindmap-${Date.now()}.pdf`);
}
