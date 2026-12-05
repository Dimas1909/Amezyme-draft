/**
 * Liquid Glass Receipt Image Generator (HTML5 High-DPI Canvas)
 * ------------------------------------------------------------
 * Membuat gambar struk pesanan resmi bergaya Liquid Glass Emerald Dewata
 * lengkap dengan rincian item, total harga, opsi Gojek/Ambil di Tempat,
 * kode struk, dan barcode dekoratif.
 */

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapTextLines(ctx, text, maxWidth) {
  const words = String(text || '-').split(/\s+/);
  const lines = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines.length ? lines : ['-'];
}

export async function generateLiquidGlassReceipt({
  orderId,
  dateStr,
  customerName,
  customerPhone,
  fulfillmentType, // 'gojek' | 'pickup'
  serviceDetail,
  locationText,
  notesText,
  cart,
  subtotal,
  contact,
}) {
  const W = 900;
  // Pre-measure dynamic height based on cart items and wrapped address
  const tempCanvas = document.createElement('canvas');
  const tCtx = tempCanvas.getContext('2d');
  tCtx.font = '500 22px Inter, Segoe UI, Arial, sans-serif';
  const locLines = wrapTextLines(tCtx, locationText || '-', 460);
  const noteLines = notesText ? wrapTextLines(tCtx, notesText, 460) : [];

  const baseHeight = 960;
  const itemsHeight = cart.length * 86;
  const extraMetaHeight =
    Math.max(0, locLines.length - 1) * 30 +
    (noteLines.length > 0 ? 42 + noteLines.length * 28 : 0);
  const H = baseHeight + itemsHeight + extraMetaHeight;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // 1. Deep Emerald Dewata Studio Background
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, '#07180a');
  bgGrad.addColorStop(0.5, '#0c2611');
  bgGrad.addColorStop(1, '#051207');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Ambient Liquid Glow Orbs behind glass card
  const orb1 = ctx.createRadialGradient(180, 210, 10, 180, 210, 320);
  orb1.addColorStop(0, 'rgba(118, 224, 42, 0.34)');
  orb1.addColorStop(1, 'rgba(118, 224, 42, 0)');
  ctx.fillStyle = orb1;
  ctx.fillRect(0, 0, W, H);

  const orb2 = ctx.createRadialGradient(730, H - 240, 10, 730, H - 240, 340);
  orb2.addColorStop(0, 'rgba(52, 211, 153, 0.24)');
  orb2.addColorStop(1, 'rgba(52, 211, 153, 0)');
  ctx.fillStyle = orb2;
  ctx.fillRect(0, 0, W, H);

  // 2. Main Frosted Liquid Glass Receipt Container
  const cardX = 54;
  const cardY = 52;
  const cardW = W - 108;
  const cardH = H - 104;

  ctx.save();
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 38);
  const glassGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + cardH);
  glassGrad.addColorStop(0, 'rgba(255, 255, 255, 0.13)');
  glassGrad.addColorStop(0.45, 'rgba(18, 46, 22, 0.72)');
  glassGrad.addColorStop(1, 'rgba(102, 198, 28, 0.11)');
  ctx.fillStyle = glassGrad;
  ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
  ctx.shadowBlur = 42;
  ctx.shadowOffsetY = 18;
  ctx.fill();
  ctx.restore();

  // Outer Specular Rim Highlight
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 38);
  const rimGrad = ctx.createLinearGradient(cardX, cardY, cardX, cardY + cardH);
  rimGrad.addColorStop(0, 'rgba(255, 255, 255, 0.42)');
  rimGrad.addColorStop(0.4, 'rgba(255, 255, 255, 0.14)');
  rimGrad.addColorStop(1, 'rgba(138, 232, 58, 0.34)');
  ctx.strokeStyle = rimGrad;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Inner Hairline Glass Sheen
  drawRoundedRect(ctx, cardX + 10, cardY + 10, cardW - 20, cardH - 20, 30);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.lineWidth = 1;
  ctx.stroke();

  let curY = cardY + 46;

  // 3. Brand Logo & Store Receipt Header
  const logoImg = await loadImage('/assets/logo-transparent.png');
  if (logoImg) {
    const logoH = 112;
    const logoW = (logoImg.width / logoImg.height) * logoH;
    ctx.drawImage(logoImg, (W - logoW) / 2, curY, logoW, logoH);
    curY += logoH + 22;
  } else {
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 38px Segoe UI, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('AMEZYME DEWATA', W / 2, curY + 44);
    curY += 72;
  }

  // Receipt Pill Badge
  const pillW = 290;
  const pillH = 38;
  drawRoundedRect(ctx, (W - pillW) / 2, curY, pillW, pillH, 19);
  ctx.fillStyle = 'rgba(102, 198, 28, 0.18)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(138, 232, 58, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#c6f89b';
  ctx.font = '700 17px Segoe UI, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('STRUK PESANAN RESMI', W / 2, curY + 25);
  curY += 62;

  ctx.fillStyle = 'rgba(225, 240, 223, 0.8)';
  ctx.font = '400 19px Segoe UI, Arial, sans-serif';
  ctx.fillText('Jl. Mekar II Blk. E II Kav.D8/No.46, Pemogan, Denpasar Selatan', W / 2, curY);
  curY += 28;
  ctx.fillText(
    `WA: ${contact?.whatsappDisplay || '0817-9021-974'}  ·  IG: @${contact?.instagram || 'amezyme.dewata'}`,
    W / 2,
    curY
  );
  curY += 34;

  // Helper for dashed receipt perforation line
  const drawDashedLine = (yPos) => {
    ctx.save();
    ctx.setLineDash([8, 8]);
    ctx.strokeStyle = 'rgba(215, 242, 208, 0.28)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(cardX + 44, yPos);
    ctx.lineTo(cardX + cardW - 44, yPos);
    ctx.stroke();
    ctx.restore();
  };

  drawDashedLine(curY);
  curY += 38;

  // 4. Customer & Delivery Metadata Block
  const leftCol = cardX + 48;
  const rightCol = cardX + cardW - 48;

  const drawMetaRow = (label, val, highlight = false) => {
    ctx.textAlign = 'left';
    ctx.font = '600 20px Segoe UI, Arial, sans-serif';
    ctx.fillStyle = 'rgba(205, 226, 202, 0.68)';
    ctx.fillText(label, leftCol, curY);

    ctx.textAlign = 'right';
    ctx.font = highlight
      ? '700 21px Segoe UI, Arial, sans-serif'
      : '600 21px Segoe UI, Arial, sans-serif';
    ctx.fillStyle = highlight ? '#b7f284' : '#ffffff';
    ctx.fillText(val || '-', rightCol, curY);
    curY += 36;
  };

  drawMetaRow('No. Struk', orderId, true);
  drawMetaRow('Tanggal', dateStr);
  drawMetaRow('Nama Pembeli', customerName || '-');
  drawMetaRow('No. Telepon', customerPhone || '-');
  drawMetaRow(
    'Metode Terima',
    fulfillmentType === 'gojek' ? 'Pengantaran Gojek / Instan' : 'Ambil di Tempat (Pickup)',
    true
  );
  drawMetaRow('Layanan / Opsi', serviceDetail || '-');

  // Wrapped Location / Address
  ctx.textAlign = 'left';
  ctx.font = '600 20px Segoe UI, Arial, sans-serif';
  ctx.fillStyle = 'rgba(205, 226, 202, 0.68)';
  ctx.fillText(
    fulfillmentType === 'gojek' ? 'Alamat Tujuan' : 'Lokasi Ambil',
    leftCol,
    curY
  );

  ctx.textAlign = 'right';
  ctx.font = '500 21px Segoe UI, Arial, sans-serif';
  ctx.fillStyle = '#ffffff';
  locLines.forEach((ln, i) => {
    ctx.fillText(ln, rightCol, curY + i * 30);
  });
  curY += locLines.length * 30 + 10;

  if (noteLines.length > 0) {
    ctx.textAlign = 'left';
    ctx.font = '600 20px Segoe UI, Arial, sans-serif';
    ctx.fillStyle = 'rgba(205, 226, 202, 0.68)';
    ctx.fillText('Catatan', leftCol, curY);

    ctx.textAlign = 'right';
    ctx.font = '500 20px Segoe UI, Arial, sans-serif';
    ctx.fillStyle = '#e5f5e0';
    noteLines.forEach((ln, i) => {
      ctx.fillText(ln, rightCol, curY + i * 28);
    });
    curY += noteLines.length * 28 + 10;
  }

  curY += 8;
  drawDashedLine(curY);
  curY += 36;

  // 5. Itemized Order Table Header
  ctx.textAlign = 'left';
  ctx.font = '700 18px Segoe UI, Arial, sans-serif';
  ctx.fillStyle = '#a8df74';
  ctx.fillText('RINCIAN PRODUK', leftCol, curY);
  ctx.textAlign = 'right';
  ctx.fillText('SUBTOTAL', rightCol, curY);
  curY += 26;

  const formatRp = (n) => `Rp ${Number(n || 0).toLocaleString('id-ID')}`;

  cart.forEach((item) => {
    const unitPrice =
      typeof item.priceNum === 'number'
        ? item.priceNum
        : Number(String(item.price || '').replace(/[^0-9]/g, '')) || 0;
    const lineTotal = unitPrice * item.qty;

    // Subtle glass row box
    drawRoundedRect(ctx, leftCol - 12, curY, cardW - 72, 72, 16);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.055)';
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.font = '700 22px Segoe UI, Arial, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`${item.productName} (${item.size})`, leftCol + 4, curY + 30);

    ctx.font = '500 19px Segoe UI, Arial, sans-serif';
    ctx.fillStyle = 'rgba(215, 236, 212, 0.78)';
    ctx.fillText(`${item.qty} x ${formatRp(unitPrice)}`, leftCol + 4, curY + 56);

    ctx.textAlign = 'right';
    ctx.font = '800 23px Segoe UI, Arial, sans-serif';
    ctx.fillStyle = '#d7ffaf';
    ctx.fillText(formatRp(lineTotal), rightCol - 4, curY + 44);

    curY += 86;
  });

  curY += 8;
  drawDashedLine(curY);
  curY += 32;

  // 6. Grand Total Highlight Box
  drawRoundedRect(ctx, leftCol - 12, curY, cardW - 72, 86, 20);
  const totalGrad = ctx.createLinearGradient(leftCol, curY, rightCol, curY + 86);
  totalGrad.addColorStop(0, 'rgba(102, 198, 28, 0.24)');
  totalGrad.addColorStop(1, 'rgba(52, 211, 153, 0.14)');
  ctx.fillStyle = totalGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(138, 232, 58, 0.5)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.font = '700 22px Segoe UI, Arial, sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText('TOTAL PRODUK', leftCol + 12, curY + 51);

  ctx.textAlign = 'right';
  ctx.font = '900 34px Segoe UI, Arial, sans-serif';
  ctx.fillStyle = '#9ef056';
  ctx.fillText(formatRp(subtotal), rightCol - 12, curY + 55);

  curY += 112;

  if (fulfillmentType === 'gojek') {
    ctx.textAlign = 'center';
    ctx.font = 'italic 18px Segoe UI, Arial, sans-serif';
    ctx.fillStyle = 'rgba(215, 236, 212, 0.78)';
    ctx.fillText(
      '*Belum termasuk ongkos kirim kurir instan sesuai jarak pengantaran.',
      W / 2,
      curY
    );
    curY += 32;
  } else {
    ctx.textAlign = 'center';
    ctx.font = 'italic 18px Segoe UI, Arial, sans-serif';
    ctx.fillStyle = 'rgba(215, 236, 212, 0.78)';
    ctx.fillText(
      '*Silakan tunjukkan struk ini saat pengambilan pesanan di lokasi.',
      W / 2,
      curY
    );
    curY += 32;
  }

  // 7. Decorative Barcode & Thank You Footer
  const barWidthTotal = 340;
  const barStartX = (W - barWidthTotal) / 2;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
  let bx = barStartX;
  const pattern = [4, 2, 6, 3, 2, 5, 2, 3, 7, 2, 4, 3, 2, 6, 3, 2, 5, 4, 2, 3, 6, 2, 4, 3, 5];
  pattern.forEach((pw, idx) => {
    if (idx % 2 === 0) {
      ctx.fillRect(bx, curY, pw, 36);
    }
    bx += pw + 5;
  });

  curY += 60;
  ctx.textAlign = 'center';
  ctx.font = '700 18px Segoe UI, Arial, sans-serif';
  ctx.fillStyle = '#a8df74';
  ctx.fillText('TERIMA KASIH TELAH MEMILIH PRODUK ALAMI RAMAH LINGKUNGAN', W / 2, curY);

  const dataUrl = canvas.toDataURL('image/png');
  const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'));

  return { dataUrl, blob };
}
