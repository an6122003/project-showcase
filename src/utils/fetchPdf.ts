/** Reads the answer piece by piece, and tells how many bytes are in. */
async function read(res: Response, onProgress: (bytes: number) => void): Promise<Blob> {
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const type = 'application/pdf';
  if (!res.body) return new Blob([await res.arrayBuffer()], { type });
  const reader = res.body.getReader();
  const pieces: BlobPart[] = [];
  let bytes = 0;
  for (let next = await reader.read(); !next.done; next = await reader.read()) {
    pieces.push(next.value);
    bytes += next.value.length;
    onProgress(bytes);
  }
  return new Blob(pieces, { type });
}

/**
 * Downloads a PDF.
 *
 * - In development: uses the POST /api/asset/ endpoint to bypass IDM
 * - In production (GitHub Pages): fetches the static file directly via GET
 */
export async function fetchPdf(pdfPath: string, onProgress: (bytes: number) => void): Promise<Blob> {
  if (import.meta.env.DEV) {
    return read(await fetch(`/api/asset${pdfPath}`, {
      method: 'POST',
      headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'Accept': 'application/octet-stream',
      },
    }), onProgress);
  }
  return read(await fetch(`${import.meta.env.BASE_URL}${pdfPath.replace(/^\//, '')}`), onProgress);
}
