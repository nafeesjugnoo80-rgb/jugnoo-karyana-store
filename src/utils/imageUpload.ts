export interface ImageUploadOptions {
  maxDimension?: number;
  quality?: number;
  preservePng?: boolean;
}

/**
 * Reads an image File using FileReader, compresses/resizes it via HTML5 Canvas,
 * and resolves with a compact Base64 Data URL safe for localStorage.
 */
export function processImageUpload(
  file: File,
  options: ImageUploadOptions = {}
): Promise<string> {
  const { maxDimension = 640, quality = 0.78, preservePng = false } = options;

  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please select a valid image file (JPG, PNG, WebP).'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));

    reader.onload = () => {
      const rawDataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!rawDataUrl) {
        reject(new Error('Image data is empty.'));
        return;
      }

      const img = new Image();
      img.onerror = () => {
        // Fallback to raw data URL if image decoding fails (e.g. uncommon format)
        resolve(rawDataUrl);
      };
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          const ratio = Math.min(maxDimension / width, maxDimension / height);
          width = Math.max(1, Math.round(width * ratio));
          height = Math.max(1, Math.round(height * ratio));
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(rawDataUrl);
          return;
        }

        // Fill white background for JPEGs so transparent PNG product shots look crisp
        const usePng = preservePng && file.type === 'image/png';
        if (!usePng) {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, width, height);
        }

        ctx.drawImage(img, 0, 0, width, height);
        try {
          const output = usePng
            ? canvas.toDataURL('image/png')
            : canvas.toDataURL('image/jpeg', quality);
          resolve(output);
        } catch {
          resolve(rawDataUrl);
        }
      };
      img.src = rawDataUrl;
    };

    reader.readAsDataURL(file);
  });
}

export function formatBytes(dataUrl: string): string {
  const bytes = Math.round((dataUrl.length * 3) / 4);
  if (bytes < 1024) return `${bytes} B`;
  return `${Math.round(bytes / 1024)} KB`;
}
