import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { createDemoDatabase } from '../services/seed.js';
import { storage } from '../services/storage.js';
import { supabase, supabaseConfigured } from '../services/supabase.js';

const AppContext = createContext(null);

function messageFor(error) {
  if (error?.code === '42501') return 'Bu işlem için ekip düzenleme yetkisi gerekiyor.';
  if (error?.code === '23505') return 'Kayıt başka bir cihazda oluşturuldu. Güncel verileri yenileyip tekrar deneyin.';
  return error?.message || 'İşlem tamamlanamadı. Bağlantıyı kontrol edip tekrar deneyin.';
}

export function AppProvider({ children }) {
  const [db, setDb] = useState(() => (supabaseConfigured ? null : storage.init()));
  const [dbLoading, setDbLoading] = useState(supabaseConfigured);
  const [dbError, setDbError] = useState('');
  const [authUser, setAuthUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(supabaseConfigured);
  const [authError, setAuthError] = useState('');
  const [editorLoading, setEditorLoading] = useState(supabaseConfigured);
  const [isEditor, setIsEditor] = useState(!supabaseConfigured);
  const revisionRef = useRef(null);
  const hasLoadedRef = useRef(false);

  const loadRemote = useCallback(async ({ silent = false } = {}) => {
    if (!supabaseConfigured) return;
    if (!silent) setDbLoading(true);

    try {
      const { data, error } = await supabase
        .from('inventory_state')
        .select('data, revision')
        .eq('id', 1)
        .maybeSingle();

      if (error) throw error;

      const revision = data?.revision ?? null;
      if (!hasLoadedRef.current || revision !== revisionRef.current) {
        revisionRef.current = revision;
        hasLoadedRef.current = true;
        setDb(data ? data.data : createDemoDatabase());
      }
      setDbError('');
    } catch (error) {
      setDbError(`Ortak veriler yüklenemedi: ${messageFor(error)}`);
    } finally {
      setDbLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!supabaseConfigured) return undefined;

    let active = true;
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) {
        setAuthUser(session?.user || null);
        setAuthLoading(false);
        setAuthError('');
      }
    });

    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) setAuthError(`Oturum kontrol edilemedi: ${messageFor(error)}`);
      setAuthUser(data.session?.user || null);
      setAuthLoading(false);
    }).catch((error) => {
      if (active) {
        setAuthError(`Oturum kontrol edilemedi: ${messageFor(error)}`);
        setAuthLoading(false);
      }
    });

    return () => {
      active = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!supabaseConfigured) return undefined;
    let active = true;

    if (!authUser?.email) {
      setIsEditor(false);
      setEditorLoading(false);
      return undefined;
    }

    setEditorLoading(true);
    supabase
      .from('inventory_editors')
      .select('email')
      .eq('email', authUser.email.toLowerCase())
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) return;
        setIsEditor(Boolean(data));
        setEditorLoading(false);
        if (error) setAuthError(`Düzenleme yetkisi doğrulanamadı: ${messageFor(error)}`);
      })
      .catch((error) => {
        if (active) {
          setIsEditor(false);
          setEditorLoading(false);
          setAuthError(`Düzenleme yetkisi doğrulanamadı: ${messageFor(error)}`);
        }
      });

    return () => {
      active = false;
    };
  }, [authUser]);

  useEffect(() => {
    if (!supabaseConfigured) return undefined;
    loadRemote();

    const refreshIfVisible = () => {
      if (document.visibilityState === 'visible') loadRemote({ silent: true });
    };
    const timer = window.setInterval(refreshIfVisible, 5000);
    document.addEventListener('visibilitychange', refreshIfVisible);

    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refreshIfVisible);
    };
  }, [loadRemote]);

  const signIn = useCallback(async (email, password) => {
    if (!supabaseConfigured) return false;
    setAuthError('');
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password
      });
      if (error) {
        setAuthError('Giriş yapılamadı. E-posta ve şifreyi kontrol edin.');
        return false;
      }
      return true;
    } catch (error) {
      setAuthError(`Giriş yapılamadı: ${messageFor(error)}`);
      return false;
    }
  }, []);

  const signOut = useCallback(async () => {
    if (!supabaseConfigured) return;
    try {
      const { error } = await supabase.auth.signOut();
      if (error) setAuthError(`Oturum kapatılamadı: ${messageFor(error)}`);
    } catch (error) {
      setAuthError(`Oturum kapatılamadı: ${messageFor(error)}`);
    }
  }, []);

  const saveDb = useCallback(async (nextDb) => {
    if (!supabaseConfigured) {
      setDb(storage.write(nextDb));
      setDbError('');
      return true;
    }

    if (!isEditor) {
      setDbError('Kayıtları değiştirmek için ekip girişi ve düzenleme yetkisi gerekiyor.');
      return false;
    }

    const revision = revisionRef.current;
    const payload = {
      data: nextDb,
      revision: (revision ?? 0) + 1,
      updated_at: new Date().toISOString()
    };

    try {
      let result;
      if (revision === null) {
        result = await supabase
          .from('inventory_state')
          .insert({ id: 1, ...payload })
          .select('revision')
          .single();
      } else {
        result = await supabase
          .from('inventory_state')
          .update(payload)
          .eq('id', 1)
          .eq('revision', revision)
          .select('revision')
          .maybeSingle();
      }

      if (result.error) {
        if (result.error.code === '23505') {
          await loadRemote({ silent: true });
          setDbError('Kayıt başka bir cihazda oluşturuldu. Güncel veriler yüklendi; işlemi tekrar deneyin.');
          return false;
        }
        throw result.error;
      }

      if (!result.data) {
        await loadRemote({ silent: true });
        setDbError('Kayıt başka bir cihazda değişti. Güncel veriler yüklendi; işlemi tekrar deneyin.');
        return false;
      }

      revisionRef.current = result.data.revision;
      hasLoadedRef.current = true;
      setDb(nextDb);
      setDbError('');
      return true;
    } catch (error) {
      setDbError(`Değişiklik kaydedilemedi: ${messageFor(error)}`);
      return false;
    }
  }, [isEditor, loadRemote]);

  const value = useMemo(() => ({
    authError,
    authLoading,
    authUser,
    backendConfigured: supabaseConfigured,
    db,
    dbError,
    dbLoading,
    editorLoading,
    isEditor,
    loadRemote,
    saveDb,
    signIn,
    signOut
  }), [
    authError,
    authLoading,
    authUser,
    db,
    dbError,
    dbLoading,
    editorLoading,
    isEditor,
    loadRemote,
    saveDb,
    signIn,
    signOut
  ]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
}
