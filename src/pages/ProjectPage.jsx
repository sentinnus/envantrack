import React from 'react';
import { BookOpen, CheckCircle2, ExternalLink, QrCode, ShieldCheck, Wrench } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const risks = [
  {
    risk: 'Veri kaybı veya siber saldırı',
    response: 'Erişim kontrolü, yedekleme, güvenlik testleri ve olay müdahale planı.'
  },
  {
    risk: 'Yanlış veya eksik veri aktarımı',
    response: 'Aktarım öncesi veri temizliği, örnek kayıt kontrolü ve müşteri onayı.'
  },
  {
    risk: 'Yüksek kayıt hacminde performans düşüşü',
    response: 'Yük testleri, veri tabanı optimizasyonu ve kademeli ölçekleme.'
  },
  {
    risk: 'Uzun satış süreci ve tahsilat gecikmesi',
    response: 'Pilot müşterilerle başlama, kademeli işe alım ve nakit akışı takibi.'
  },
  {
    risk: 'Kritik personelin ayrılması',
    response: 'Kod dokümantasyonu, yedek görev dağılımı ve ekip içi bilgi paylaşımı.'
  }
];

const legalSources = [
  {
    label: 'KVKK — Veri güvenliğine ilişkin yükümlülükler',
    href: 'https://www.kvkk.gov.tr/Icerik/2040/Veri-Guvenligine-Iliskin-Yukumlulukler'
  },
  {
    label: 'KVKK — VERBİS kayıt yükümlülüğü ve istisnalar',
    href: 'https://www.kvkk.gov.tr/Icerik/8577/kisisel-verileri-koruma-kurulunun-04-09-2025-tarihli-ve-2025-1572-sayili-kararinin-uygulama-esaslarina-iliskin-kamuoyu-duyurusu'
  },
  {
    label: 'Ticaret Bakanlığı — MERSİS',
    href: 'https://icticaret.ticaret.gov.tr/bilgi-sistemleri/merkezi-sicil-kayit-sistemi-mersis'
  },
  {
    label: 'İstanbul Ticaret Odası — Limited şirketler',
    href: 'https://ito.org.tr/tr/hizmetler/ticaret-sicili-islemleri/tescil-islemleri/limited-sirketler'
  }
];

const teamMembers = [
  {
    name: 'İlayda Düşerge',
    role: 'Pazar araştırması',
    contribution: 'Rakip incelemesi, anket ve satış kanalları'
  },
  {
    name: 'Yağmur Can Albayrak',
    role: 'Finansal ve hukuki araştırma',
    contribution: 'Başlangıç bütçesi, gelir-gider dengesi ve mevzuat analizi'
  },
  {
    name: 'Alihan Ataş',
    role: 'Proje koordinasyonu ve iş fikri',
    contribution: 'İş fikri, hedef müşteri ve alternatif fikir analizi'
  },
  {
    name: 'Arda Işık',
    role: 'Teknik analiz, rapor düzeni ve risk',
    contribution: 'Teknik mimari, canlı web prototipi, risk ve son düzenleme'
  }
];

export default function ProjectPage() {
  const { backendConfigured } = useAppContext();

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-bold text-zinc-600">
            <BookOpen className="h-3.5 w-3.5" /> Proje dosyası
          </p>
          <h1 className="page-title">EnvanTrack fizibilite özeti</h1>
          <p className="page-subtitle">Kurumsal envanter ve bakım süreçleri için proje yaklaşımı, riskler ve kaynaklar</p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <section className="card p-5 sm:p-6 lg:col-span-2">
          <h2 className="text-lg font-bold text-zinc-950">İş fikri</h2>
          <p className="mt-3 text-sm leading-7 text-zinc-600">
            EnvanTrack; varlık, stok ve bakım kayıtlarını tek yerde toplamayı hedefleyen web tabanlı bir envanter yönetimi projesidir.
            Varlıkların konumu, durumu, sorumlusu ve işlem geçmişi izlenir; bakım ve kritik stok süreçleri görünür hale getirilir.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3">
              <p className="text-lg font-black text-zinc-950">15</p>
              <p className="text-xs text-zinc-500">Demo varlık kartı</p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3">
              <p className="text-lg font-black text-zinc-950">QR</p>
              <p className="text-xs text-zinc-500">Varlığa hızlı erişim</p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3">
              <p className="text-lg font-black text-zinc-950">Bakım</p>
              <p className="text-xs text-zinc-500">Plan ve kontrol geçmişi</p>
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {[
              ['Tek merkez', 'Varlık ve stok görünürlüğü'],
              ['Bakım takibi', 'Plan, kontrol listesi ve geçmiş'],
              ['QR erişimi', 'Etiketten varlık detayına hızlı geçiş']
            ].map(([title, detail]) => (
              <div key={title} className="rounded-xl border border-zinc-100 bg-zinc-50 p-3.5">
                <p className="text-sm font-bold text-zinc-900">{title}</p>
                <p className="mt-1 text-xs leading-5 text-zinc-500">{detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="card p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <QrCode className="h-4 w-4 text-zinc-700" />
            <h2 className="text-lg font-bold text-zinc-950">Demo akışı</h2>
          </div>
          <ol className="mt-4 space-y-3 text-sm text-zinc-600">
            <li className="flex gap-2"><span className="font-bold text-zinc-950">1.</span> Varlık için QR etiketi oluştur.</li>
            <li className="flex gap-2"><span className="font-bold text-zinc-950">2.</span> Telefon kamerasıyla etiketi okut.</li>
            <li className="flex gap-2"><span className="font-bold text-zinc-950">3.</span> Varlık detayından stok veya bakım işlemi yap.</li>
          </ol>
          <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
            {backendConfigured
              ? 'Envanter ortak veritabanında saklanır; telefon ve bilgisayar verileri birkaç saniye içinde eşitlenir.'
              : 'Çapraz cihazlarda ortak kayıt için Supabase bağlantısı gereklidir. Henüz yapılandırılmadı; mevcut prototip kayıtları bu tarayıcıda saklar.'}
          </p>
        </section>

        <section className="card p-5 sm:p-6 lg:col-span-2">
          <div className="flex items-center gap-2">
            <Wrench className="h-4 w-4 text-zinc-700" />
            <h2 className="text-lg font-bold text-zinc-950">Teknik yaklaşım</h2>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <InfoCard title="Varlık ve stok" text="Kategori, seri numarası, konum, sorumlu, miktar ve durum bilgilerinin izlenmesi." />
            <InfoCard title="Bakım yönetimi" text="Periyodik plan, kontrol listesi, arıza ve tamamlanan bakım geçmişi." />
            <InfoCard title="QR etiketleri" text="Her etiketten ilgili varlığın detay sayfasına doğrudan erişim." />
            <InfoCard title="Ölçeklenebilirlik" text="Yüksek kayıt hacmi iddiası; performans ve geri yükleme testleriyle doğrulanmalıdır." />
          </div>
          <div className="mt-5 rounded-xl border border-zinc-200 bg-zinc-50 p-4">
            <h3 className="text-sm font-bold text-zinc-900">Önerilen pilot</h3>
            <p className="mt-1 text-sm leading-6 text-zinc-600">
              Raporda 8 haftalık, 500–2.000 varlık ve 10–20 kullanıcı ölçeğinde bir pilot önerilmiştir.
              Bu değerler planlama varsayımıdır; gerçekleşmiş bir pilot sonucu değildir.
            </p>
          </div>
        </section>

        <section className="card p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-zinc-700" />
            <h2 className="text-lg font-bold text-zinc-950">Hukuki başlıklar</h2>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm leading-6 text-zinc-600">
            <li>İşlenen kişisel veriler, amaç ve saklama süresi belirlenmeli.</li>
            <li>Veri sorumlusu/veri işleyen rolleri ve erişim yetkileri değerlendirilmelidir.</li>
            <li>Şirket kuruluşu, sözleşmeler ve VERBİS yükümlülüğü uzmanla güncel olarak teyit edilmelidir.</li>
          </ul>
          <p className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs leading-5 text-zinc-600">
            Bu bölüm genel proje araştırması özetidir; hukuki danışmanlık veya hukuki mütalaa değildir.
          </p>
        </section>

        <section className="card p-5 sm:p-6 lg:col-span-3">
          <div className="mb-4 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-zinc-700" />
            <h2 className="text-lg font-bold text-zinc-950">Riskler ve önlemler</h2>
          </div>
          <div className="table-shell">
            <table className="data-table min-w-[620px]">
              <thead><tr><th>Risk</th><th>Önerilen önlem</th></tr></thead>
              <tbody>
                {risks.map((item) => (
                  <tr key={item.risk}>
                    <td className="font-semibold text-zinc-900">{item.risk}</td>
                    <td className="text-zinc-600">{item.response}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="card p-5 sm:p-6 lg:col-span-2">
          <h2 className="text-lg font-bold text-zinc-950">Ekip çalışması</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {teamMembers.map((member) => (
              <article key={member.name} className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
                <h3 className="font-bold text-zinc-950">{member.name}</h3>
                <p className="mt-1 text-xs font-semibold text-zinc-500">{member.role}</p>
                <p className="mt-2 text-xs leading-5 text-zinc-600">{member.contribution}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="card p-5 sm:p-6">
          <h2 className="text-lg font-bold text-zinc-950">Araştırma kaynakları</h2>
          <ul className="mt-3 space-y-2">
            {legalSources.map((source) => (
              <li key={source.href}>
                <a
                  href={source.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-start gap-1.5 text-xs leading-5 font-semibold text-blue-700 hover:underline"
                >
                  <ExternalLink className="mt-1 h-3 w-3 shrink-0" />
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <p className="mt-5 text-xs leading-5 text-zinc-500">
        Bu sayfa fizibilite raporunun sunum amaçlı özetidir. Finansal rakamlar ve pilot hedefleri rapordaki proje varsayımlarıdır;
        gerçekleşmiş sonuç veya garanti edilmiş pazar verisi olarak yorumlanmamalıdır.
      </p>
    </div>
  );
}

function InfoCard({ title, text }) {
  return (
    <div className="rounded-xl border border-zinc-100 bg-zinc-50 p-3.5">
      <h3 className="text-sm font-bold text-zinc-900">{title}</h3>
      <p className="mt-1 text-xs leading-5 text-zinc-600">{text}</p>
    </div>
  );
}
