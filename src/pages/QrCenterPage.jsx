import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Printer,
  QrCode,
  Camera,
  CameraOff,
  Upload,
  Search,
  Download,
  CheckSquare,
  Square,
  ScanLine
} from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';
import { Html5Qrcode } from 'html5-qrcode';
import { useAppContext } from '../context/AppContext';
import { assetDetailUrl, assetMaintenanceUrl, assetIdFromQr } from '../lib/qr.js';
import AssetThumbnail from '../components/AssetThumbnail';

export default function QrCenterPage() {
  const navigate = useNavigate();
  const { db } = useAppContext();
  const [selected, setSelected] = useState(() => new Set());
  const [query, setQuery] = useState('');
  const [scanning, setScanning] = useState(false);
  const [scanMessage, setScanMessage] = useState('');
  const [manualCode, setManualCode] = useState('');
  const [printScope, setPrintScope] = useState('all');
  const scannerRef = useRef(null);

  const assets = db.assets || [];

  const filteredAssets = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return assets;
    return assets.filter((asset) => (
      String(asset.ad || '').toLowerCase().includes(q) ||
      String(asset.kod || '').toLowerCase().includes(q) ||
      String(asset.seriNo || '').toLowerCase().includes(q) ||
      String(asset.konum || '').toLowerCase().includes(q)
    ));
  }, [assets, query]);

  useEffect(() => {
    return () => {
      const scanner = scannerRef.current;
      scannerRef.current = null;
      if (scanner) {
        try {
          scanner.stop().catch(() => {});
          scanner.clear();
        } catch (error) {
          // yoksay
        }
      }
    };
  }, []);

  const stopScan = async () => {
    const scanner = scannerRef.current;
    scannerRef.current = null;
    if (scanner) {
      try {
        await scanner.stop();
      } catch (error) {
        // zaten durmuş olabilir
      }
      try {
        scanner.clear();
      } catch (error) {
        // yoksay
      }
    }
    setScanning(false);
  };

  const handleDecoded = async (text) => {
    const code = String(text || '').trim();
    const qrAssetId = assetIdFromQr(code);
    const asset = assets.find((item) => (
      item.id === qrAssetId || item.qrData === code || item.kod === code
    ));
    await stopScan();
    if (asset) {
      navigate(`/bakim?varlik=${encodeURIComponent(asset.id)}`);
    } else {
      setScanMessage(`"${code}" koduyla eşleşen varlık bulunamadı.`);
    }
  };

  const startScan = async () => {
    if (scanning || scannerRef.current) return;
    setScanMessage('');
    setScanning(true);
    await new Promise((resolve) => setTimeout(resolve, 180));
    try {
      const scanner = new Html5Qrcode('qr-reader');
      scannerRef.current = scanner;
      await scanner.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 220, height: 220 }, aspectRatio: 1 },
        (decodedText) => {
          handleDecoded(decodedText);
        },
        () => {}
      );
    } catch (error) {
      scannerRef.current = null;
      setScanning(false);
      setScanMessage('Kamera başlatılamadı. Kamera iznini kontrol edin veya görsel yükleyerek okutun.');
    }
  };

  const handleFileScan = async (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    setScanMessage('');
    await stopScan();
    const scanner = new Html5Qrcode('qr-file-reader');
    try {
      const result = await scanner.scanFile(file, false);
      await scanner.clear();
      await handleDecoded(result);
    } catch (error) {
      try {
        scanner.clear();
      } catch (clearError) {
        // yoksay
      }
      setScanMessage('Görselde okunabilir bir QR kod bulunamadı.');
    } finally {
      event.target.value = '';
    }
  };

  const handleManual = async (event) => {
    event.preventDefault();
    const code = manualCode.trim();
    if (!code) return;
    setManualCode('');
    await handleDecoded(code);
  };

  const toggleSelect = (id) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const allVisibleSelected = filteredAssets.length > 0 && filteredAssets.every((asset) => selected.has(asset.id));
  const toggleSelectAll = () => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (allVisibleSelected) {
        filteredAssets.forEach((asset) => next.delete(asset.id));
      } else {
        filteredAssets.forEach((asset) => next.add(asset.id));
      }
      return next;
    });
  };

  const doPrint = (scope) => {
    if (scope === 'selected' && selected.size === 0) return;
    setPrintScope(scope);
    setTimeout(() => window.print(), 80);
  };

  const downloadQr = (asset) => {
    const wrapper = document.querySelector(`[data-qr-id="${asset.id}"]`);
    const canvas = wrapper ? wrapper.querySelector('canvas') : null;
    if (!canvas) return;
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = `${asset.kod}-qr.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="page-shell">
      <div className="page-header no-print">
        <div>
          <h1 className="page-title">QR Kod Merkezi</h1>
          <p className="page-subtitle">QR etiketleri oluştur, yazdır, indir ve kamera ile varlık okut</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => doPrint('selected')}
            disabled={selected.size === 0}
            className="btn-secondary disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Printer className="h-4 w-4" /> Seçilenleri Yazdır ({selected.size})
          </button>
          <button type="button" onClick={() => doPrint('all')} className="btn-primary">
            <Printer className="h-4 w-4" /> Tümünü Yazdır
          </button>
        </div>
      </div>

      <div className="no-print mb-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="card p-4 sm:p-5">
          <div className="mb-4 flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-100 text-zinc-800">
              <ScanLine className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-zinc-950">QR Kod Okut</h2>
              <p className="text-xs text-zinc-500">Kamera, görsel veya kod ile varlığa git</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {scanning ? (
              <button type="button" onClick={stopScan} className="btn-secondary">
                <CameraOff className="h-4 w-4" /> Kamerayı Durdur
              </button>
            ) : (
              <button type="button" onClick={startScan} className="btn-primary">
                <Camera className="h-4 w-4" /> Kamerayı Başlat
              </button>
            )}
            <label className="btn-secondary cursor-pointer">
              <Upload className="h-4 w-4" /> Görsel Yükle
              <input type="file" accept="image/*" className="hidden" onChange={handleFileScan} />
            </label>
          </div>

          <div className={scanning ? 'mt-4 overflow-hidden rounded-xl border border-zinc-200 bg-black' : 'hidden'}>
            <div id="qr-reader" className="w-full" />
          </div>
          <div id="qr-file-reader" className="h-0 w-0 overflow-hidden" />

          <form onSubmit={handleManual} className="mt-4 flex gap-2">
            <div className="relative min-w-0 flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                className="field pl-9"
                placeholder="Örn: EVT-001"
                value={manualCode}
                onChange={(event) => setManualCode(event.target.value)}
              />
            </div>
            <button type="submit" className="btn-secondary shrink-0">Bul</button>
          </form>

          {scanMessage && (
            <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800">
              {scanMessage}
            </p>
          )}
        </div>

        <div className="card p-4 sm:p-5">
          <div className="mb-4 flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-100 text-zinc-800">
              <QrCode className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-zinc-950">Etiket Listesi</h2>
              <p className="text-xs text-zinc-500">{assets.length} varlık · {selected.size} seçili</p>
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative min-w-0 flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                className="field pl-9"
                placeholder="Varlık, kod, seri no veya konum ara"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
            <button type="button" onClick={toggleSelectAll} className="btn-secondary shrink-0">
              {allVisibleSelected ? <CheckSquare className="h-4 w-4" /> : <Square className="h-4 w-4" />}
              {allVisibleSelected ? 'Seçimi Kaldır' : 'Tümünü Seç'}
            </button>
          </div>
          <p className="mt-3 text-xs leading-5 text-zinc-500">
            Etiketleri seçip yalnızca seçilenleri yazdırabilir veya her etiketi PNG olarak indirebilirsiniz.
          </p>
        </div>
      </div>

      <div className="card p-4 sm:p-6">
        <div className="no-print mb-5 flex items-center gap-2 border-b border-zinc-100 pb-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-100 text-zinc-800">
            <QrCode className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-zinc-950">Varlık QR Etiketleri</h3>
            <p className="text-xs text-zinc-500">{filteredAssets.length} etiket görüntüleniyor</p>
          </div>
        </div>

        {filteredAssets.length === 0 ? (
          <div className="py-16 text-center text-sm text-zinc-400">
            {assets.length === 0 ? 'Yazdırılacak varlık bulunamadı.' : 'Aramayla eşleşen varlık bulunamadı.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredAssets.map((asset) => {
              const isSelected = selected.has(asset.id);
              const hideInPrint = printScope === 'selected' && !isSelected;
              return (
                <div
                  key={asset.id}
                  className={`print-label rounded-2xl border bg-white p-4 shadow-sm transition ${hideInPrint ? 'print-hide' : ''} ${isSelected ? 'border-zinc-900 ring-2 ring-zinc-900/10' : 'border-zinc-200'}`}
                >
                  <div className="no-print mb-3 flex items-center justify-between gap-2">
                    <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-zinc-600">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelect(asset.id)}
                        className="h-4 w-4 accent-zinc-900"
                      />
                      {isSelected ? 'Seçili' : 'Seç'}
                    </label>
                    <button
                      type="button"
                      onClick={() => downloadQr(asset)}
                      className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2 py-1 text-[11px] font-bold text-zinc-600 transition hover:border-zinc-300 hover:text-zinc-950"
                    >
                      <Download className="h-3 w-3" /> PNG
                    </button>
                  </div>

                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div className="flex min-w-0 gap-2.5">
                      <AssetThumbnail asset={asset} className="h-12 w-12 shrink-0" />
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-bold text-zinc-950">{asset.ad}</h3>
                        <p className="mt-1 font-mono text-xs font-bold text-zinc-500">{asset.kod}</p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-zinc-100 px-2 py-1 text-[10px] font-bold text-zinc-600">{asset.kategori}</span>
                  </div>

                  <div data-qr-id={asset.id} className="flex justify-center rounded-xl border border-zinc-100 bg-zinc-50 p-3">
                    <QRCodeCanvas value={assetMaintenanceUrl(asset.id)} size={140} level="M" includeMargin />
                  </div>

                  <p className="mt-3 text-center text-xs text-zinc-500">{asset.konum}</p>
                  <p className="mt-2 rounded-lg bg-amber-50 px-2 py-1.5 text-center text-xs font-bold text-amber-800">
                    Zimmet: {asset.zimmetSahibi || '—'}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
