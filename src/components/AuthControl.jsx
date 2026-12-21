import React, { useState } from 'react';
import { LogIn, LogOut, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function AuthControl() {
  const {
    authError,
    authLoading,
    authUser,
    backendConfigured,
    editorLoading,
    isEditor,
    signIn,
    signOut
  } = useAppContext();
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    const success = await signIn(email, password);
    setSubmitting(false);
    if (success) {
      setPassword('');
      setOpen(false);
    }
  };

  if (!backendConfigured) {
    return (
      <span className="rounded-lg border border-amber-300/30 bg-amber-300/10 px-2.5 py-2 text-[11px] font-bold text-amber-200 sm:px-3 sm:text-xs">
        Bu cihazda demo
      </span>
    );
  }

  if (authLoading || (authUser && editorLoading)) {
    return <span className="text-xs font-semibold text-zinc-400">Oturum kontrol ediliyor</span>;
  }

  if (isEditor) {
    return (
      <button type="button" onClick={signOut} className="btn-secondary min-h-9 px-3 text-xs">
        <LogOut className="h-3.5 w-3.5" /> Çıkış
      </button>
    );
  }

  if (authUser) {
    return (
      <div className="flex items-center gap-2">
        <span className="hidden text-xs font-semibold text-zinc-400 sm:inline">Salt okunur</span>
        <button type="button" onClick={signOut} className="btn-secondary min-h-9 px-3 text-xs">
          <LogOut className="h-3.5 w-3.5" /> Çıkış
        </button>
      </div>
    );
  }

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="btn-secondary min-h-9 px-3 text-xs">
        <LogIn className="h-3.5 w-3.5" /> Ekip girişi
      </button>
      {open && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <button
            type="button"
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
            aria-label="Giriş penceresini kapat"
            onClick={() => setOpen(false)}
          />
          <section className="relative w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl" aria-labelledby="team-login-title">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100"
              aria-label="Kapat"
            >
              <X className="h-4 w-4" />
            </button>
            <h2 id="team-login-title" className="text-lg font-bold text-zinc-950">Ekip girişi</h2>
            <p className="mt-1 text-sm text-zinc-500">Düzenleme yetkisi olan hesabınızla giriş yapın.</p>
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="input-label" htmlFor="team-email">E-posta</label>
                <input
                  id="team-email"
                  type="email"
                  autoComplete="username"
                  className="field"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </div>
              <div>
                <label className="input-label" htmlFor="team-password">Şifre</label>
                <input
                  id="team-password"
                  type="password"
                  autoComplete="current-password"
                  className="field"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
              </div>
              {authError && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">{authError}</p>}
              <button type="submit" className="btn-primary w-full" disabled={submitting}>
                {submitting ? 'Giriş yapılıyor…' : 'Giriş yap'}
              </button>
            </form>
          </section>
        </div>
      )}
    </>
  );
}
