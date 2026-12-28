import { HttpError } from "./http";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import * as pdfWorker from "pdfjs-dist/legacy/build/pdf.worker.mjs";

type GlobalWithPdf = typeof globalThis & { pdfjsWorker?: unknown };
const globalWithPdf = globalThis as GlobalWithPdf;
// Use PDF.js's in-process worker protocol; deployed Workers cannot fetch a
// browser-style worker script from a relative URL.
globalWithPdf.pdfjsWorker = pdfWorker;

interface PdfPage {
  getTextContent(): Promise<{ items: Array<{ str?: string }> }>;
}
interface PdfDocument {
  numPages: number;
  getPage(page: number): Promise<PdfPage>;
  destroy(): Promise<void>;
}

export async function pdfToText(raw: ArrayBuffer): Promise<string> {
  const task = getDocument({
    data: new Uint8Array(raw),
    isEvalSupported: false,
    disableFontFace: true,
    useSystemFonts: true,
    verbosity: 0,
  });
  let document: PdfDocument | null = null;
  try {
    document = await task.promise as unknown as PdfDocument;
    const pages: string[] = [];
    for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber += 1) {
      const page = await document.getPage(pageNumber);
      const content = await page.getTextContent();
      pages.push(content.items.map((item) => item.str ?? "").join(" "));
    }
    const text = pages.join("\n").trim();
    if (!text) throw new HttpError(422, "could not read PDF: no extractable text");
    return text;
  } catch (error) {
    if (error instanceof HttpError) throw error;
    throw new HttpError(422, "could not read PDF");
  } finally {
    try {
      if (document) await document.destroy();
      else await task.destroy();
    } catch {
      // The parse error/response is more useful than a cleanup failure.
    }
  }
}

export function stripTranscriptTimestamps(text: string): string {
  return text
    .replace(/^\d{2}:\d{2}:\d{2}[.,]\d{3}\s+-->\s+\d{2}:\d{2}:\d{2}[.,]\d{3}.*$/gm, "")
    .replace(/^\d+$/gm, "")
    .replace(/\n{2,}/g, "\n")
    .trim();
}
