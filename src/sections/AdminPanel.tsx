import { useEffect, useMemo, useState } from 'react';
import { RefreshCw, Shield, Signal, UserCheck, UserMinus, Users } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL as string | undefined;

type ProfileRow = {
  id: string;
  email: string | null;
  username: string | null;
  interest: string | null;
  created_at: string | null;
  last_seen: string | null;
};

type PresenceState = Record<string, Array<{ user_id?: string; email?: string }>>;

const formatDate = (value: string | null) => {
  if (!value) return '---';
  const date = new Date(value);
  return date.toLocaleString('es-DO');
};

export function AdminPanel() {
  const [sessionEmail, setSessionEmail] = useState<string | null>(null);
  const [profiles, setProfiles] = useState<ProfileRow[]>([]);
  const [onlineIds, setOnlineIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);

  const isAdmin = useMemo(() => !!ADMIN_EMAIL && sessionEmail === ADMIN_EMAIL, [sessionEmail]);

  const fetchProfiles = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('profiles')
      .select('id,email,username,interest,created_at,last_seen')
      .order('created_at', { ascending: false });
    if (!error && data) {
      setProfiles(data as ProfileRow[]);
    }
    setLoading(false);
  };

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSessionEmail(data.session?.user?.email ?? null);
    });

    const { data: authSub } = supabase.auth.onAuthStateChange((_event, session) => {
      setSessionEmail(session?.user?.email ?? null);
    });

    return () => {
      authSub.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!isAdmin) return;
    void fetchProfiles();

    const channel = supabase
      .channel('profiles-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'profiles' },
        () => {
          void fetchProfiles();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [isAdmin]);

  useEffect(() => {
    if (!isAdmin) return;

    const presenceChannel = supabase.channel('online-users', {
      config: { presence: { key: 'admin-panel' } },
    });

    presenceChannel.on('presence', { event: 'sync' }, () => {
      const state = presenceChannel.presenceState() as PresenceState;
      const ids = new Set<string>();
      Object.values(state).forEach((entries) => {
        entries.forEach((entry) => {
          if (entry.user_id) ids.add(entry.user_id);
        });
      });
      setOnlineIds(ids);
    });

    presenceChannel.subscribe();

    return () => {
      supabase.removeChannel(presenceChannel);
    };
  }, [isAdmin]);

  if (!isAdmin) return null;

  const total = profiles.length;
  const online = profiles.filter((profile) => onlineIds.has(profile.id)).length;
  const offline = total - online;

  return (
    <section id="admin" className="section relative overflow-hidden bg-black py-32">
      <div className="absolute inset-0">
        <div className="absolute -top-40 right-1/2 translate-x-1/2 w-[900px] h-[900px] bg-emerald-500/10 blur-[160px]" />
      </div>

      <div className="container relative z-10 px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 px-6 py-2 cinematic-glass rounded-full mb-6">
            <Shield className="w-4 h-4 text-emerald-300" />
            <span className="text-xs font-black uppercase tracking-[0.4em] text-white/50">
              Panel Admin Real-Time
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter">
            Usuarios Registrados
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto mt-4">
            Vista en tiempo real: activos, offline y ultima actividad.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-3xl shadow-[0_50px_140px_rgba(0,0,0,0.7)] overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-4 px-8 py-6 border-b border-white/10">
              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-white/50 font-black">
                  <Users className="w-4 h-4 text-white/30" />
                  Total: {total}
                </div>
                <div className="flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-emerald-300 font-black">
                  <UserCheck className="w-4 h-4" />
                  Online: {online}
                </div>
                <div className="flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-white/40 font-black">
                  <UserMinus className="w-4 h-4" />
                  Offline: {offline}
                </div>
              </div>
              <button
                onClick={fetchProfiles}
                disabled={loading}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-xs font-black tracking-[0.3em] hover:bg-white/20 transition-all"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                Actualizar
              </button>
            </div>
            <div className="p-8">
              {profiles.length === 0 ? (
                <div className="text-white/50 text-sm">No hay usuarios registrados todavia.</div>
              ) : (
                <div className="grid gap-4">
                  {profiles.map((profile) => {
                    const isOnline = onlineIds.has(profile.id);
                    return (
                      <div
                        key={profile.id}
                        className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 p-4 rounded-2xl bg-black/40 border border-white/10"
                      >
                        <div className="flex items-center gap-4">
                          <div
                            className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                              isOnline ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/5 text-white/40'
                            }`}
                          >
                            <Signal className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-white font-black tracking-tight">
                              {profile.username ?? 'sin-usuario'}
                            </div>
                            <div className="text-white/50 text-sm">{profile.email ?? 'sin-email'}</div>
                            <div className="text-xs text-white/40 mt-1">Interes: {profile.interest ?? '---'}</div>
                          </div>
                        </div>
                        <div className="text-xs text-white/50">
                          Registro: {formatDate(profile.created_at)}
                        </div>
                        <div className="text-xs text-white/50">
                          Ultima actividad: {formatDate(profile.last_seen)}
                        </div>
                        <div
                          className={`text-xs font-black uppercase tracking-[0.3em] ${
                            isOnline ? 'text-emerald-300' : 'text-white/40'
                          }`}
                        >
                          {isOnline ? 'Online' : 'Offline'}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}