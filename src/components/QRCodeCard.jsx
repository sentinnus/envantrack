import React from 'react';
import { QRCodeCanvas } from 'qrcode.react';

export default function QRCodeCard({ value, label, onPrint }) {
  return (
    <div className="border border-slate-200 rounded-xl p-4 bg-white print-label">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-bold text-navy-900 text-sm">{label}</h3>
          <p className="text-xs text-slate-500 font-mono">{value}</p>
        </div>
      </div>
      <div className="flex justify-center mb-2">
        <QRCodeCanvas value={value} size={120} level="M" />
      </div>
      <p className="text-xs text-center text-slate-600">Etiket Kartı</p>
      <button
        onClick={onPrint}
        className="mt-3 btn-secondary text-xs w-full"
      >
        Yazdır
      </button>
    </div>
  );
}
