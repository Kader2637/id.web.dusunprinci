import QRCode from "qrcode";

export async function generateQrDataUrl(url: string): Promise<string> {
  return QRCode.toDataURL(url, {
    width: 320,
    margin: 2,
    errorCorrectionLevel: "H",
    color: {
      dark: "#14281C",
      light: "#FFFFFF",
    },
  });
}

/**
 * Render a print-ready QR code PNG on an offscreen canvas with subtle frame & ID label
 * so physical stickers at Taman Edukatif are immediately readable and scannable.
 */
export async function downloadPrintableQrPng(options: {
  url: string;
  code: string;
  title: string;
  filename: string;
}): Promise<void> {
  const { url, code, title, filename } = options;

  const qrDataUrl = await QRCode.toDataURL(url, {
    width: 720,
    margin: 2,
    errorCorrectionLevel: "H",
    color: {
      dark: "#14281C",
      light: "#FFFFFF",
    },
  });

  const canvas = document.createElement("canvas");
  const width = 880;
  const height = 1040;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Unable to create canvas context for QR download.");

  // Off-white warm paper card background
  ctx.fillStyle = "#F7F4EE";
  ctx.fillRect(0, 0, width, height);

  // Subtle forest border
  ctx.strokeStyle = "#1F3D2B";
  ctx.lineWidth = 4;
  ctx.strokeRect(28, 28, width - 56, height - 56);

  // Top label
  ctx.fillStyle = "#1F3D2B";
  ctx.font = "600 24px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.textAlign = "center";
  ctx.fillText("TAMAN EDUKATIF • DUSUN PRINCI", width / 2, 86);

  // White QR backing with crisp padding
  const qrSize = 660;
  const qrX = (width - qrSize) / 2;
  const qrY = 122;
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(qrX - 18, qrY - 18, qrSize + 36, qrSize + 36);

  const img = new window.Image();
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = (err) => reject(err);
    img.src = qrDataUrl;
  });

  ctx.drawImage(img, qrX, qrY, qrSize, qrSize);

  // Object ID Badge
  ctx.fillStyle = "#1F3D2B";
  ctx.font = "700 34px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText(code, width / 2, 868);

  // Object Title (truncated if very long)
  ctx.fillStyle = "#1C231E";
  ctx.font = "600 30px system-ui, -apple-system, sans-serif";
  const displayTitle = title.length > 34 ? `${title.slice(0, 32)}...` : title;
  ctx.fillText(displayTitle, width / 2, 920);

  // URL hint
  ctx.fillStyle = "#536056";
  ctx.font = "400 20px ui-monospace, SFMono-Regular, Menlo, monospace";
  const shortUrl = url.replace(/^https?:\/\//, "");
  ctx.fillText(shortUrl.length > 52 ? `${shortUrl.slice(0, 50)}...` : shortUrl, width / 2, 968);

  const link = document.createElement("a");
  link.download = filename.endsWith(".png") ? filename : `${filename}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}
