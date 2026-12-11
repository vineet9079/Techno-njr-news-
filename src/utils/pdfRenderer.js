import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

/**
 * Renders every page of an uploaded PDF File into real PNG data URLs
 * using PDF.js. Never fabricates placeholder pages.
 */
export async function renderPdfFileToPages(file, options = {}) {
  const { scale = 1.5, maxPages = 40, onProgress } = options;
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdf = await loadingTask.promise;
  const totalPages = Math.min(pdf.numPages, maxPages);
  const renderedPages = [];

  for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const viewport = page.getViewport({ scale });
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);

    await page.render({ canvasContext: ctx, viewport }).promise;

    let extractedText = '';
    try {
      const textContent = await page.getTextContent();
      extractedText = textContent.items.map((item) => item.str).join(' ').trim();
    } catch {
      extractedText = '';
    }

    renderedPages.push({
      pageNumber: pageNum,
      imageDataUrl: canvas.toDataURL('image/png'),
      width: canvas.width,
      height: canvas.height,
      extractedText,
      rotation: 0,
      annotations: [],
    });

    if (typeof onProgress === 'function') {
      onProgress(pageNum, totalPages);
    }
  }

  return {
    fileName: file.name,
    fileSize: file.size,
    totalPdfPages: pdf.numPages,
    renderedCount: renderedPages.length,
    pages: renderedPages,
  };
}
