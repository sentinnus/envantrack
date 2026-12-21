import React from 'react';
import { Layout, ShieldAlert, Clock, Package, Truck, AlertCircle, ArrowUpRight } from 'lucide-react';
import { maintenanceStatus, isCritical, formatDate, formatDateTime, MOVEMENT_LABELS } from '../lib/format.js';
import { useAppContext } from '../context/AppContext';

export default function DashboardPage() {
  const { db } = useAppContext();
  const assets = db.assets || [];
  const movements = db.movements || [];
  const criticalCount = assets.filter(isCritical).length;
  const maintenance = maintenanceStatusLogic(assets);
  const sonHareketler = movements.slice(-5).reverse();

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <p className="mb-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-teal-700">Envanter yönetimi</p>
          <h1 className="page-title">Ana Panel</h1>
          <p className="page-subtitle">Envanterin güncel durumu ve son işlemler</p>
        </div>
        <div className="flex items-center gap-2 self-start rounded-full border border-emerald-200/80 bg-emerald-50/80 px-3.5 py-2 text-xs font-semibold text-emerald-800 shadow-sm sm:self-auto">
          <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.14)]" />
          {formatDateTime(new Date().toISOString())}
        </div>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {statCard('Toplam Varlık', assets.length, Layout, 'teal')}
        {statCard('Kritik Stok', criticalCount, ShieldAlert, 'coral')}
        {statCard('Yaklaşan Bakım', maintenance.yaklasan, Clock, 'amber')}
        {statCard('Geciken Bakım', maintenance.gecmis, AlertCircle, 'coral')}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="card p-4 sm:p-6 lg:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-bold text-zinc-950">
              <Truck className="h-4 w-4 text-zinc-500" /> Son Hareketler
            </h2>
            <ArrowUpRight className="h-4 w-4 text-zinc-300" />
          </div>
          <div className="overflow-x-auto">
            <table className="data-table min-w-[620px]">
              <thead>
                <tr>
                  <th>Tarih</th>
                  <th>Varlık</th>
                  <th>İşlem</th>
                  <th>Miktar</th>
                  <th>Kullanıcı</th>
                </tr>
              </thead>
              <tbody>
                {sonHareketler.length === 0 ? (
                  <tr><td colSpan="5" className="py-8 text-center text-zinc-400">Henüz hareket yok</td></tr>
                ) : sonHareketler.map((m) => {
                  const asset = assets.find((item) => item.id === m.assetId);
                  const typeClass = m.tip === 'giris' ? 'bg-emerald-50 text-emerald-700' : m.tip === 'cikis' ? 'bg-zinc-100 text-zinc-700' : m.tip === 'ariza' ? 'bg-red-50 text-red-700' : 'bg-amber-50 text-amber-700';
                  return (
                    <tr key={m.id}>
                      <td className="whitespace-nowrap text-zinc-500">{formatDate(m.tarih)}</td>
                      <td className="font-semibold text-zinc-900">{asset ? asset.ad : '—'}</td>
                      <td><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${typeClass}`}>{MOVEMENT_LABELS[m.tip] || m.tip}</span></td>
                      <td className="font-mono font-bold">{m.miktar}</td>
                      <td className="text-zinc-500">{m.kullanici}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card p-5 sm:p-6">
          <h2 className="mb-5 text-base font-bold text-zinc-950">Durum Özeti</h2>
          <div className="space-y-2">
            {[
              { label: 'Aktif', value: assets.filter((a) => a.durum === 'aktif').length, dot: 'bg-emerald-500' },
              { label: 'Bakımda', value: assets.filter((a) => a.durum === 'bakımda').length, dot: 'bg-amber-500' },
              { label: 'Arızalı', value: assets.filter((a) => a.durum === 'arızalı').length, dot: 'bg-red-500' },
              { label: 'Kullanılmıyor', value: assets.filter((a) => a.durum === 'kullanılmıyor').length, dot: 'bg-zinc-400' }
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between rounded-xl border border-zinc-100 px-3 py-3">
                <span className="flex items-center gap-2.5 text-sm font-medium text-zinc-600"><span className={`h-2 w-2 rounded-full ${item.dot}`} />{item.label}</span>
                <span className="text-lg font-black text-zinc-950">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function statCard(title, value, Icon, color) {
  const iconClass = color === 'coral'
    ? 'bg-rose-50 text-rose-600 ring-1 ring-inset ring-rose-100'
    : color === 'amber'
      ? 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-100'
      : 'bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-100';
  return (
    <div className="card p-4 transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-22px_rgba(16,54,49,0.35)] sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-zinc-500 sm:text-sm">{title}</p>
          <h3 className="mt-2 text-2xl font-black tracking-tight text-zinc-950 sm:text-3xl">{value}</h3>
        </div>
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl sm:h-11 sm:w-11 ${iconClass}`}>
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
        </div>
      </div>
    </div>
  );
}

function maintenanceStatusLogic(assets) {
  let yaklasan = 0;
  let gecmis = 0;
  assets.forEach((asset) => {
    const status = maintenanceStatus(asset);
    if (status.kind === 'gecikmis') gecmis++;
    else if (status.kind === 'yaklasildi') yaklasan++;
  });
  return { yaklasan, gecmis };
}
