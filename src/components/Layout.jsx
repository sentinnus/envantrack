import React from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { Menu, Home, Package, Clock, QrCode, BookOpen, X } from 'lucide-react';
import AuthControl from './AuthControl';
import { useAppContext } from '../context/AppContext';

export default function LayoutComponent() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const location = useLocation();
  const { backendConfigured, db, dbError, dbLoading, isEditor, loadRemote } = useAppContext();

  const navItems = [
    { to: '/', label: 'Ana Panel', icon: Home },
    { to: '/varliklar', label: 'Varlıklar', icon: Package },
    { to: '/bakim', label: 'Bakım', icon: Clock },
    { to: '/qr', label: 'QR Merkezi', icon: QrCode },
    { to: '/proje', label: 'Proje', icon: BookOpen }
  ];

  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[linear-gradient(110deg,#10262e_0%,#12454c_58%,#176a63_100%)] text-white shadow-[0_8px_30px_-16px_rgba(8,40,39,0.62)] backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <NavLink to="/" className="flex items-center gap-3" aria-label="EnvanTrack ana sayfa">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/30 bg-[#c9eee0] text-sm font-black text-[#123b40] shadow-sm">E</div>
            <div>
              <div className="text-[15px] font-bold leading-none tracking-tight">EnvanTrack</div>
              <div className="mt-1 text-[10px] font-medium uppercase tracking-[0.16em] text-emerald-100/70">Varlık Yönetimi</div>
            </div>
          </NavLink>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Ana navigasyon">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition ${isActive ? 'bg-white/15 text-white shadow-sm ring-1 ring-inset ring-white/15' : 'text-white/70 hover:bg-white/10 hover:text-white'}`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:block">
            <AuthControl />
          </div>
          <div className="flex items-center gap-2 md:hidden">
            <AuthControl />
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-white/80 transition hover:bg-white/10 hover:text-white"
              onClick={() => setMobileMenuOpen(true)}
              title="Menüyü aç"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-black/45 backdrop-blur-sm md:hidden" onClick={() => setMobileMenuOpen(false)}>
          <aside className="h-full w-[280px] max-w-[82vw] bg-white p-4 shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <div className="mb-5 flex items-center justify-between border-b border-zinc-100 pb-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-700 text-sm font-bold text-white">E</div>
                <span className="font-bold text-zinc-950">EnvanTrack</span>
              </div>
              <button type="button" className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100" onClick={() => setMobileMenuOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="space-y-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${isActive ? 'bg-teal-50 text-teal-900' : 'text-zinc-600 hover:bg-teal-50/70 hover:text-teal-900'}`}
                >
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </aside>
        </div>
      )}

      <main className="pt-16 md:pt-16">
        <div className="mx-auto min-h-[calc(100vh-4rem)] max-w-[1600px]">
          <div className="px-4 pt-3 sm:px-6 lg:px-8">
            {!backendConfigured && (
              <div role="status" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900">
                Yerel demo modu: kayıtlar yalnızca bu tarayıcıda saklanır ve diğer cihazlarla eşitlenmez.
              </div>
            )}
            {backendConfigured && !isEditor && (
              <div role="status" className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-xs leading-5 text-blue-900">
                Görüntüleme herkese açık; kayıtları değiştirmek için yetkili ekip hesabıyla giriş yapın.
              </div>
            )}
            {dbError && (
              <div role="alert" className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 text-red-800">
                <span>{dbError}</span>
                <button type="button" onClick={() => loadRemote()} className="font-bold underline">Yeniden dene</button>
              </div>
            )}
          </div>
          {dbLoading && !db ? (
            <div className="mx-4 mt-6 rounded-2xl border border-zinc-200 bg-white p-8 text-center text-sm font-semibold text-zinc-500 sm:mx-6 lg:mx-8">
              Ortak envanter yükleniyor…
            </div>
          ) : db ? (
            <Outlet />
          ) : (
            <div className="mx-4 mt-6 rounded-2xl border border-zinc-200 bg-white p-8 text-center sm:mx-6 lg:mx-8">
              <h1 className="text-base font-bold text-zinc-900">Envanter şu anda yüklenemiyor</h1>
              <p className="mt-2 text-sm text-zinc-500">Bağlantıyı kontrol edip yeniden deneyin.</p>
            </div>
          )}
        </div>
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-zinc-200 bg-white/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-8px_30px_-20px_rgba(24,24,27,0.35)] backdrop-blur-xl md:hidden" aria-label="Mobil navigasyon">
        <div className="mx-auto flex max-w-md justify-around">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `flex min-w-[64px] flex-col items-center gap-1 rounded-xl px-2 py-1.5 transition ${isActive ? 'text-teal-800' : 'text-zinc-400'}`}
            >
              {({ isActive }) => (
                <>
                  <span className={`flex h-7 w-10 items-center justify-center rounded-full transition ${isActive ? 'bg-teal-700 text-white shadow-sm' : ''}`}>
                    <item.icon className="h-4 w-4" />
                  </span>
                  <span className="text-[10px] font-bold">{item.label.replace(' Merkezi', '')}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
