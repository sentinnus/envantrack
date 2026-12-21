import React from 'react';
import { Link } from 'react-router-dom';
import { Layout, ShieldAlert, Clock, Truck, AlertCircle, ArrowUpRight, Wrench } from 'lucide-react';
import { maintenanceStatus, periodLabel, isCritical, formatDate, formatDateTime, MOVEMENT_LABELS } from '../lib/format.js';
import { useAppContext } from '../context/AppContext';
import AssetThumbnail from '../components/AssetThumbnail';

export default function DashboardPage() {
  const { db } = useAppContext();
  const assets = db.assets || [];
  const movements = db.movements || [];
  const criticalCount = assets.filter(isCritical).length;
  const maintenance = maintenanceStatusLogic(assets);
  const sonHareketler = [...movements]
    .sort((a, b) => String(b.tarih || '').localeCompare(String(a.tarih || '')))
    .slice(0, 15);
  const maintenancePreview = assets
    .map((asset) => ({ asset, status: maintenanceStatus(asset) }))
    .filter(({ status }) => status.kind === 'gecikmiş' || status.kind === 'yaklaşıldı')
    .sort((a, b) => a.status.days - b.status.days)
    .slice(0, 4);

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <p className="mb-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-zinc-500">Envanter yönetimi</p>
          <h1 className="page-title">Ana Panel</h1>
          <p className="page-subtitle">Envanterin güncel durumu ve son işlemler</p>
        </div>
        <div className="flex items-center gap-2 self-start rounded-full border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-600 shadow-sm sm:self-auto">
          <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.14)]" />
          {formatDateTime(new Date().toISOString())}
        </div>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {statCard('Toplam Varlık', assets.length, Layout)}
        {statCard('Kritik Stok', criticalCount, ShieldAlert, 'danger')}
        {statCard('Yaklaşan Bakım', maintenance.yaklasan, Clock, 'warning')}
        {statCard('Geciken Bakım', maintenance.gecmis, AlertCircle, 'danger')}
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
                  const typeClass = m.tip === 'ariza'
                    ? 'bg-red-50 text-red-700'
                    : m.tip === 'giris' || m.tip === 'bakim'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-zinc-100 text-zinc-700';
                  return (
                    <tr key={m.id}>
                      <td className="whitespace-nowrap text-zinc-500">{formatDate(m.tarih)}</td>
                      <td>
                        {asset ? (
                          <div className="flex items-center gap-2.5">
                            <AssetThumbnail asset={asset} className="h-10 w-10 shrink-0" />
                            <span className="font-semibold text-zinc-900">{asset.ad}</span>
                          </div>
                        ) : '—'}
                      </td>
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
              { label: 'Kullanılmıyor', value: assets.filter((a) => a.durum === 'kullanılmıyor').length, dot: 'bg-zinc-300' }
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between rounded-xl border border-zinc-100 px-3 py-3">
                <span className="flex items-center gap-2.5 text-sm font-medium text-zinc-600"><span className={`h-2 w-2 rounded-full ${item.dot}`} />{item.label}</span>
                <span className="text-lg font-black text-zinc-950">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="card mt-6 p-4 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3 border-b border-zinc-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-zinc-800">
              <Wrench className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-zinc-950">Bakım Takibi</h2>
              <p className="text-xs text-zinc-500">Geciken ve yaklaşan bakım örnekleri</p>
            </div>
          </div>
          <Link to="/bakim" className="text-xs font-bold text-zinc-600 underline-offset-4 hover:text-zinc-950 hover:underline">
            Tüm planlar
          </Link>
        </div>
        {maintenancePreview.length === 0 ? (
          <p className="py-5 text-center text-sm text-zinc-500">Yaklaşan veya geciken bakım bulunmuyor.</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {maintenancePreview.map(({ asset, status }) => (
              <Link
                key={asset.id}
                to={`/varlik/${asset.id}`}
                className="rounded-2xl border border-zinc-200/80 bg-[linear-gradient(145deg,#fafafa,#f4f4f5)] p-4 transition duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:bg-white hover:shadow-[0_14px_30px_-20px_rgba(24,24,27,0.32)]"
              >
                <div className="flex items-start gap-3">
                  <AssetThumbnail asset={asset} className="h-12 w-12 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-zinc-900">{asset.ad}</p>
                    <p className="mt-1 text-xs text-zinc-500">{asset.kod}</p>
                  </div>
                  <span className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-bold ${status.kind === 'gecikmiş' ? 'bg-red-50 text-red-700' : 'bg-amber-50 text-amber-800'}`}>
                    {status.label}
                  </span>
                </div>
                <p className="mt-2 text-xs text-zinc-500">{periodLabel(asset.periyot)} bakım · {asset.konum}</p>
                <p className="mt-1 text-xs font-semibold text-zinc-700">
                  Sonraki bakım: {status.due ? formatDate(status.due.toISOString().slice(0, 10)) : '—'}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function statCard(title, value, Icon, tone = 'neutral') {
  const iconTone = tone === 'danger'
    ? 'bg-red-50 text-red-700 ring-1 ring-inset ring-red-100'
    : tone === 'warning'
      ? 'bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-100'
      : 'bg-zinc-100 text-zinc-800';

  return (
    <div className="dashboard-stat card p-4 transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-22px_rgba(24,24,27,0.32)] sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-zinc-500 sm:text-sm">{title}</p>
          <h3 className="mt-2 text-2xl font-black tracking-tight text-zinc-950 sm:text-3xl">{value}</h3>
        </div>
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl sm:h-11 sm:w-11 ${iconTone}`}>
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
    if (status.kind === 'gecikmiş') gecmis++;
    else if (status.kind === 'yaklaşıldı') yaklasan++;
  });
  return { yaklasan, gecmis };
}
