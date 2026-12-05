import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import IconMinimal from './IconMinimal';
import { generateLiquidGlassReceipt } from '../utils/receiptGenerator';
import { playSoftPop, playSuccessChime } from '../utils/soundEffects';

export default function OrderCartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onClearCart,
  deliveryOptions,
  contact,
}) {
  const [activeTab, setActiveTab] = useState('gojek'); // 'gojek' | 'pickup'
  const [gojekService, setGojekService] = useState(
    deliveryOptions?.gojekServices?.[0] || 'Gojek (GoSend Instant)'
  );
  const [pickupSpot, setPickupSpot] = useState(
    deliveryOptions?.pickupLocations?.[0] ||
      'Workshop Utama — Jl. Mekar II Blk. E II Kav.D8/No.46, Pemogan, Denpasar Selatan'
  );
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [orderNotes, setOrderNotes] = useState('');

  const [generating, setGenerating] = useState(false);
  const [receiptModal, setReceiptModal] = useState(null);
  // receiptModal: { dataUrl, blob, orderId, waUrl, waText, copiedToClipboard }

  const parsePrice = (item) => {
    if (typeof item.priceNum === 'number') return item.priceNum;
    const digits = String(item.price || '').replace(/[^0-9]/g, '');
    return digits ? Number(digits) : 0;
  };

  const subtotal = cart.reduce(
    (sum, item) => sum + parsePrice(item) * item.qty,
    0
  );

  const formatRupiah = (num) => `Rp ${num.toLocaleString('id-ID')}`;

  const buildWhatsAppMarkdown = (orderId, dateStr) => {
    const itemLines = cart.map(
      (item, idx) =>
        `${idx + 1}. *${item.productName}* (${item.size}) × ${item.qty} = *${formatRupiah(
          parsePrice(item) * item.qty
        )}*`
    );

    const methodTitle =
      activeTab === 'gojek'
        ? 'Pengantaran Gojek / Kurir Instan'
        : 'Ambil di Tempat (Pickup)';
    const serviceChosen = activeTab === 'gojek' ? gojekService : pickupSpot;
    const locationLine =
      activeTab === 'gojek'
        ? `*Alamat Pengantaran:* ${customerAddress || '-'}`
        : `*Titik Pengambilan:* ${pickupSpot}`;

    const parts = [
      `Halo *Amezyme Dewata*, saya ingin memesan:`,
      ``,
      `*STRUK PESANAN #${orderId}*`,
      `Tanggal: ${dateStr}`,
      `--------------------------------`,
      ...itemLines,
      `--------------------------------`,
      `*Total Produk: ${formatRupiah(subtotal)}*`,
      ``,
      `*DATA PEMESAN & PENGIRIMAN*`,
      `• *Nama:* ${customerName || '-'}`,
      `• *No. Telepon:* ${customerPhone || '-'}`,
      `• *Metode:* ${methodTitle}`,
      `• *Opsi:* ${serviceChosen}`,
      `• ${locationLine}`,
      orderNotes ? `• *Catatan:* ${orderNotes}` : '',
      ``,
      `_(Gambar struk pesanan resmi terlampir bersama pesan ini)_`,
      `Mohon konfirmasi pesanan saya ya. Terima kasih!`,
    ].filter((line) => line !== '');

    return parts.join('\n');
  };

  const handleCreateReceiptAndOrder = async () => {
    if (cart.length === 0 || generating) return;
    setGenerating(true);

    try {
      const now = new Date();
      const rand = Math.floor(1000 + Math.random() * 9000);
      const orderId = `AMZ-${String(now.getDate()).padStart(2, '0')}${String(
        now.getMonth() + 1
      ).padStart(2, '0')}-${rand}`;
      const dateStr = now.toLocaleString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });

      const serviceDetail = activeTab === 'gojek' ? gojekService : 'Ambil Sendiri';
      const locationText =
        activeTab === 'gojek' ? customerAddress || '-' : pickupSpot;

      const { dataUrl, blob } = await generateLiquidGlassReceipt({
        orderId,
        dateStr,
        customerName,
        customerPhone,
        fulfillmentType: activeTab,
        serviceDetail,
        locationText,
        notesText: orderNotes,
        cart,
        subtotal,
        contact,
      });

      const waText = buildWhatsAppMarkdown(orderId, dateStr);
      const waUrl = `https://wa.me/${contact.whatsappRaw}?text=${encodeURIComponent(
        waText
      )}`;

      // 1. Auto-copy Receipt PNG to Clipboard (supaya tinggal Paste / Ctrl+V di chat WA tujuan!)
      let copiedToClipboard = false;
      if (blob && navigator.clipboard && window.ClipboardItem) {
        try {
          await navigator.clipboard.write([
            new window.ClipboardItem({ 'image/png': blob }),
          ]);
          copiedToClipboard = true;
        } catch {
          copiedToClipboard = false;
        }
      }

      // 2. Auto-download Receipt PNG file so buyer also has the file saved automatically
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `Struk-Amezyme-${orderId}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      playSuccessChime();

      setReceiptModal({
        dataUrl,
        blob,
        orderId,
        waUrl,
        waText,
        copiedToClipboard,
      });

      // 3. Langsung arahkan ke chat nomor WhatsApp tujuan dengan isi pesan lengkap
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } finally {
      setGenerating(false);
    }
  };

  const handleCopyImageAgain = async () => {
    if (!receiptModal?.blob || !navigator.clipboard || !window.ClipboardItem) return;
    try {
      await navigator.clipboard.write([
        new window.ClipboardItem({ 'image/png': receiptModal.blob }),
      ]);
      playSoftPop(1.15);
      setReceiptModal((prev) => ({ ...prev, copiedToClipboard: true }));
    } catch {
      // ignore
    }
  };

  const handleNativeShareWithFile = async () => {
    if (!receiptModal?.blob || !navigator.share) return;
    try {
      const file = new File(
        [receiptModal.blob],
        `Struk-Amezyme-${receiptModal.orderId}.png`,
        { type: 'image/png' }
      );
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `Struk Pesanan ${receiptModal.orderId}`,
          text: receiptModal.waText,
        });
      }
    } catch {
      // user cancelled share
    }
  };

  const canNativeFileShare =
    typeof navigator !== 'undefined' && typeof navigator.canShare === 'function';

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(2, 8, 4, 0.56)',
                backdropFilter: 'blur(6px)',
                zIndex: 90,
              }}
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 32 }}
              className="liquid-glass-strong no-print"
              style={{
                position: 'fixed',
                top: '10px',
                right: '10px',
                bottom: '10px',
                width: 'min(450px, calc(100vw - 20px))',
                borderRadius: '26px',
                zIndex: 95,
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
              }}
            >
              {/* Header */}
              <div
                style={{
                  padding: '18px 20px',
                  borderBottom: '1px solid var(--border-glass)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '0.72rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: 'var(--accent-text)',
                      fontWeight: 700,
                    }}
                  >
                    Amezyme Dewata
                  </div>
                  <h3
                    style={{
                      fontSize: '1.15rem',
                      fontWeight: 700,
                      color: 'var(--text-heading)',
                    }}
                  >
                    Buat Pesanan & Struk Resmi
                  </h3>
                </div>

                <button
                  onClick={onClose}
                  aria-label="Tutup"
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    background: 'var(--row-bg)',
                    border: '1px solid var(--border-glass)',
                    color: 'var(--text-heading)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <IconMinimal name="x" size={16} />
                </button>
              </div>

              <div
                style={{
                  flex: 1,
                  overflowY: 'auto',
                  padding: '18px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                }}
              >
                {cart.length === 0 ? (
                  <div
                    style={{
                      textAlign: 'center',
                      padding: '44px 16px',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <IconMinimal
                      name="bag"
                      size={34}
                      style={{ color: 'var(--text-muted)', marginBottom: '12px' }}
                    />
                    <div
                      style={{
                        fontSize: '0.96rem',
                        fontWeight: 700,
                        color: 'var(--text-heading)',
                      }}
                    >
                      Belum ada produk dipilih
                    </div>
                    <p style={{ fontSize: '0.84rem', marginTop: '6px' }}>
                      Pilih ukuran 500 ml, 1000 ml, atau 5000 ml pada bagian produk lalu klik
                      &ldquo;Buat Pesanan&rdquo;.
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Item List */}
                    {cart.map((item) => (
                      <div
                        key={`${item.productId}-${item.size}`}
                        className="liquid-glass"
                        style={{
                          borderRadius: '18px',
                          padding: '12px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                        }}
                      >
                        <img
                          src={item.image}
                          alt={item.productName}
                          style={{
                            width: '52px',
                            height: '52px',
                            borderRadius: '12px',
                            objectFit: 'cover',
                            flexShrink: 0,
                          }}
                        />
                        <div style={{ flex: 1 }}>
                          <div
                            style={{
                              fontSize: '0.88rem',
                              fontWeight: 700,
                              color: 'var(--text-heading)',
                            }}
                          >
                            {item.productName}
                          </div>
                          <div
                            style={{
                              fontSize: '0.78rem',
                              color: 'var(--accent-text)',
                              fontWeight: 700,
                            }}
                          >
                            {item.size} · {item.price}
                          </div>
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            background: 'var(--row-bg)',
                            border: '1px solid var(--border-glass)',
                            borderRadius: '999px',
                            padding: '4px 8px',
                          }}
                        >
                          <button
                            onClick={() =>
                              onUpdateQty(item.productId, item.size, item.qty - 1)
                            }
                            style={qtyBtn}
                            aria-label="Kurangi"
                          >
                            <IconMinimal name="minus" size={13} />
                          </button>
                          <span
                            style={{
                              fontSize: '0.85rem',
                              fontWeight: 700,
                              minWidth: '16px',
                              textAlign: 'center',
                              color: 'var(--text-heading)',
                            }}
                          >
                            {item.qty}
                          </span>
                          <button
                            onClick={() =>
                              onUpdateQty(item.productId, item.size, item.qty + 1)
                            }
                            style={qtyBtn}
                            aria-label="Tambah"
                          >
                            <IconMinimal name="plus" size={13} />
                          </button>
                        </div>
                      </div>
                    ))}

                    {/* Subtotal */}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '12px 16px',
                        borderRadius: '14px',
                        background: 'var(--accent-badge-bg)',
                        border: '1px solid var(--accent-badge-border)',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          color: 'var(--text-primary)',
                        }}
                      >
                        Total Harga Produk
                      </span>
                      <span
                        style={{
                          fontSize: '1.08rem',
                          fontWeight: 800,
                          color: 'var(--accent-text)',
                        }}
                      >
                        {formatRupiah(subtotal)}
                      </span>
                    </div>

                    {/* Data Pemesan */}
                    <div
                      style={{
                        paddingTop: '12px',
                        borderTop: '1px solid var(--border-glass)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '9px',
                      }}
                    >
                      <div
                        style={{
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          color: 'var(--text-heading)',
                        }}
                      >
                        Data Pembeli
                      </div>
                      <input
                        type="text"
                        placeholder="Nama Lengkap Pembeli"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        style={fieldStyle}
                      />
                      <input
                        type="tel"
                        placeholder="Nomor Telepon / WhatsApp Pembeli"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        style={fieldStyle}
                      />
                    </div>

                    {/* Tab Tambahan: Opsi Pengantaran Gojek / Tempat Pengambilan + Dropdown */}
                    <div
                      style={{
                        paddingTop: '12px',
                        borderTop: '1px solid var(--border-glass)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px',
                      }}
                    >
                      <div
                        style={{
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          color: 'var(--text-heading)',
                        }}
                      >
                        Opsi Pengantaran / Pengambilan
                      </div>

                      {/* Morphing Segmented Tabs */}
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '1fr 1fr',
                          gap: '6px',
                          padding: '5px',
                          borderRadius: '14px',
                          background: 'var(--row-bg)',
                          border: '1px solid var(--border-glass)',
                        }}
                      >
                        {[
                          { id: 'gojek', label: 'Pengantaran Gojek', icon: 'truck' },
                          { id: 'pickup', label: 'Tempat Pengambilan', icon: 'pin' },
                        ].map((tab) => {
                          const active = activeTab === tab.id;
                          return (
                            <button
                              key={tab.id}
                              type="button"
                              onClick={() => setActiveTab(tab.id)}
                              style={{
                                position: 'relative',
                                padding: '9px 10px',
                                borderRadius: '10px',
                                border: 'none',
                                background: 'transparent',
                                color: active ? '#041005' : 'var(--text-heading)',
                                fontSize: '0.78rem',
                                fontWeight: active ? 800 : 600,
                                cursor: 'pointer',
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '6px',
                                zIndex: 1,
                              }}
                            >
                              {active && (
                                <motion.span
                                  layoutId="deliveryTabMorph"
                                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                                  style={{
                                    position: 'absolute',
                                    inset: 0,
                                    borderRadius: '10px',
                                    background:
                                      'linear-gradient(135deg, #8ae83b 0%, #62c319 100%)',
                                    zIndex: -1,
                                  }}
                                />
                              )}
                              <IconMinimal name={tab.icon} size={14} />
                              <span>{tab.label}</span>
                            </button>
                          );
                        })}
                      </div>

                      {activeTab === 'gojek' ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
                          <select
                            value={gojekService}
                            onChange={(e) => setGojekService(e.target.value)}
                            style={fieldStyle}
                          >
                            {(deliveryOptions?.gojekServices || []).map((srv) => (
                              <option
                                key={srv}
                                value={srv}
                                style={{ background: '#0b1c0e', color: '#ffffff' }}
                              >
                                {srv}
                              </option>
                            ))}
                          </select>

                          <textarea
                            rows={2}
                            placeholder="Alamat Lengkap Pengantaran (Titik Gojek)"
                            value={customerAddress}
                            onChange={(e) => setCustomerAddress(e.target.value)}
                            style={{ ...fieldStyle, resize: 'vertical' }}
                          />

                          <div
                            style={{
                              fontSize: '0.75rem',
                              color: 'var(--text-muted)',
                              lineHeight: 1.45,
                            }}
                          >
                            *Ongkos kirim Gojek ditanggung pembeli menyesuaikan jarak dari
                            Pemogan, Denpasar Selatan.
                          </div>
                        </div>
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
                          <select
                            value={pickupSpot}
                            onChange={(e) => setPickupSpot(e.target.value)}
                            style={fieldStyle}
                          >
                            {(deliveryOptions?.pickupLocations || []).map((spot) => (
                              <option
                                key={spot}
                                value={spot}
                                style={{ background: '#0b1c0e', color: '#ffffff' }}
                              >
                                {spot}
                              </option>
                            ))}
                          </select>

                          <div
                            className="liquid-pill"
                            style={{
                              borderRadius: '12px',
                              padding: '10px 12px',
                              fontSize: '0.78rem',
                              lineHeight: 1.5,
                              color: 'var(--text-secondary)',
                            }}
                          >
                            <strong style={{ color: 'var(--text-heading)' }}>
                              Lokasi Pengambilan:
                            </strong>
                            <br />
                            {pickupSpot}
                          </div>
                        </div>
                      )}

                      <input
                        type="text"
                        placeholder="Catatan Tambahan / Jam Pengambilan (Opsional)"
                        value={orderNotes}
                        onChange={(e) => setOrderNotes(e.target.value)}
                        style={fieldStyle}
                      />
                    </div>
                  </>
                )}
              </div>

              {cart.length > 0 && (
                <div
                  style={{
                    padding: '16px 20px',
                    borderTop: '1px solid var(--border-glass)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '9px',
                  }}
                >
                  <button
                    onClick={handleCreateReceiptAndOrder}
                    disabled={generating}
                    className="btn-apple-primary"
                    style={{ width: '100%' }}
                  >
                    <IconMinimal name="receipt" size={16} />
                    {generating
                      ? 'Membuat Struk Liquid Glass...'
                      : 'Buat Struk & Kirim ke WhatsApp'}
                  </button>
                  <button
                    onClick={onClearCart}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-muted)',
                      fontSize: '0.78rem',
                      cursor: 'pointer',
                    }}
                  >
                    Kosongkan Daftar Pesanan
                  </button>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* =========================================================
          MODAL STRUK LIQUID GLASS SIAP KIRIM KE WHATSAPP
         ========================================================= */}
      <AnimatePresence>
        {receiptModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setReceiptModal(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 120,
              background: 'rgba(3, 10, 5, 0.82)',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '16px',
            }}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 310, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass-strong"
              style={{
                maxWidth: '460px',
                width: '100%',
                maxHeight: '92vh',
                borderRadius: '28px',
                padding: '18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                overflowY: 'auto',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      color: 'var(--accent-text)',
                    }}
                  >
                    Struk Berhasil Dibuat · #{receiptModal.orderId}
                  </div>
                  <div
                    style={{
                      fontSize: '1rem',
                      fontWeight: 700,
                      color: 'var(--text-heading)',
                    }}
                  >
                    Lampirkan Struk Ini di Chat WhatsApp
                  </div>
                </div>

                <button
                  onClick={() => setReceiptModal(null)}
                  aria-label="Tutup Struk"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'var(--row-bg)',
                    border: '1px solid var(--border-glass)',
                    color: 'var(--text-heading)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <IconMinimal name="x" size={15} />
                </button>
              </div>

              {/* Info Panduan Instan */}
              <div
                style={{
                  padding: '10px 13px',
                  borderRadius: '14px',
                  background: 'var(--accent-badge-bg)',
                  border: '1px solid var(--accent-badge-border)',
                  fontSize: '0.79rem',
                  lineHeight: 1.5,
                  color: 'var(--text-heading)',
                }}
              >
                {receiptModal.copiedToClipboard ? (
                  <>
                    <strong>Gambar struk sudah disalin & diunduh otomatis!</strong> Saat
                    chat WhatsApp terbuka, cukup tekan <strong>Tempel (Ctrl + V)</strong>{' '}
                    atau lampirkan gambar struk dari Unduhan/Galeri bersama isi chat.
                  </>
                ) : (
                  <>
                    <strong>Gambar struk sudah diunduh otomatis!</strong> Lampirkan file
                    gambar struk ini bersamaan dengan teks pesanan di chat WhatsApp tujuan.
                  </>
                )}
              </div>

              {/* Preview Gambar Struk Liquid Glass */}
              <div
                style={{
                  borderRadius: '18px',
                  overflow: 'hidden',
                  border: '1px solid var(--border-glass)',
                  maxHeight: '46vh',
                  overflowY: 'auto',
                }}
              >
                <img
                  src={receiptModal.dataUrl}
                  alt={`Struk ${receiptModal.orderId}`}
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <a
                  href={receiptModal.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-apple-primary"
                  style={{ width: '100%', padding: '12px 18px', fontSize: '0.88rem' }}
                >
                  <IconMinimal name="phone" size={16} />
                  Buka Chat WhatsApp Tujuan Sekarang
                </a>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <button
                    onClick={handleCopyImageAgain}
                    className="btn-apple-glass"
                    style={{ padding: '10px 12px', fontSize: '0.78rem' }}
                  >
                    <IconMinimal name="copy" size={14} />
                    Salin Gambar Struk
                  </button>

                  {canNativeFileShare ? (
                    <button
                      onClick={handleNativeShareWithFile}
                      className="btn-apple-glass"
                      style={{ padding: '10px 12px', fontSize: '0.78rem' }}
                    >
                      <IconMinimal name="share" size={14} />
                      Share Struk + Teks
                    </button>
                  ) : (
                    <a
                      href={receiptModal.dataUrl}
                      download={`Struk-Amezyme-${receiptModal.orderId}.png`}
                      className="btn-apple-glass"
                      style={{ padding: '10px 12px', fontSize: '0.78rem' }}
                    >
                      <IconMinimal name="download" size={14} />
                      Simpan Ulang Struk
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

const qtyBtn = {
  width: '24px',
  height: '24px',
  borderRadius: '50%',
  border: 'none',
  background: 'var(--accent-badge-bg)',
  color: 'var(--text-heading)',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
};

const fieldStyle = {
  width: '100%',
  padding: '10px 13px',
  borderRadius: '12px',
  border: '1px solid var(--border-glass)',
  background: 'var(--input-bg)',
  color: 'var(--text-heading)',
  fontSize: '0.85rem',
  fontFamily: 'inherit',
  outline: 'none',
};
