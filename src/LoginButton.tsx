import { useEffect, useState } from 'react';
import { supabase } from './supabase';
export default function LoginButton() {
  const [user, setUser] = useState<any>(null);
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data } = supabase.auth.onAuthStateChange((_e, session) => setUser(session?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);
  const login = () => supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin } });
  return (
    <div style={{ position: 'fixed', bottom: 104, right: 14, zIndex: 9999 }}>
      {user ? (
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(12px)', borderRadius: 999, padding: '6px 6px 6px 14px', boxShadow: '0 4px 20px rgba(0,0,0,0.15)', fontSize: 13, fontWeight: 700 }}>
          <span>Hi, {(user.user_metadata?.full_name || user.email || '').split(' ')[0]}</span>
          <button onClick={() => supabase.auth.signOut()} style={{ background: '#14532d', color: '#fff', border: 0, borderRadius: 999, padding: '6px 12px', fontWeight: 700, cursor: 'pointer' }}>Logout</button>
        </div>
      ) : (
        <button onClick={login} style={{ background: '#14532d', color: '#fff7e6', border: '1px solid rgba(255,255,255,0.5)', borderRadius: 999, padding: '8px 14px', fontWeight: 800, fontSize: 13, cursor: 'pointer', boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}>G&nbsp; Login</button>
      )}
    </div>
  );
}
