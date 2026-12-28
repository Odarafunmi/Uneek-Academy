declare module "pdfjs-dist/legacy/build/pdf.mjs" {
  export function getDocument(options: Record<string, unknown>): {
    promise: Promise<unknown>;
    destroy(): Promise<void>;
  };
}

declare module "pdfjs-dist/legacy/build/pdf.worker.mjs" {
  const worker: unknown;
  export = worker;
}
