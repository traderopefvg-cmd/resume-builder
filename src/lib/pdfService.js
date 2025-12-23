import html2pdf from 'html2pdf.js';

export const generatePDF = async (elementId, filename = 'resume.pdf') => {
    const element = document.getElementById(elementId);
    if (!element) return;

    const opt = {
        margin: 0,
        filename: filename,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    // Temporarily hide watermark if it exists (logic will be handled by caller usually, but helper can support)
    // For now, we assume the caller handles DOM state (removing watermark class) before calling this if user is paid.

    return html2pdf().set(opt).from(element).save();
};
