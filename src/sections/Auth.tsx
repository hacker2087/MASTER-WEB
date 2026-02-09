import { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { Mail, Lock, ShieldCheck, LogOut, UserRound, User, Sparkles } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL as string | undefined;

type Mode = 'login' | 'register' | 'reset_request' | 'reset_confirm';

type Profile = {
  id: string;
  email: string | null;
  username: string | null;
  interest: string | null;
  created_at: string | null;
};

const normalizeEmail = (value: string) => value.trim().toLowerCase();
const isValidEmail = (value: string) => /.+@.+\..+/.test(value);
const isValidUsername = (value: string) => /^[A-Za-z0-9]{3,20}$/.test(value);

export function Auth() {
  const [mode, setMode] = useState<Mode>('login');
  const [username, setUsername] = useState('');
  const [interest, setInterest] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [sessionEmail, setSessionEmail] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSessionEmail(data.session?.user?.email ?? null);
      if (data.session?.user?.id) {
        void loadProfile(data.session.user.id);
      }
    });

    const { data: subscription } = supabase.auth.onAuthStateChange((event, session) => {
      setSessionEmail(session?.user?.email ?? null);
      if (session?.user?.id) {
        void loadProfile(session.user.id);
      } else {
        setProfile(null);
      }

      if (event === 'PASSWORD_RECOVERY') {
        setMode('reset_confirm');
      }
    });

    return () => {
      subscription.subscription.unsubscribe();
    };
  }, []);

  const isAdmin = useMemo(() => !!ADMIN_EMAIL && sessionEmail === ADMIN_EMAIL, [sessionEmail]);

  const loadProfile = async (userId: string) => {
    const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle();
    if (error) return;
    setProfile(data as Profile);
  };

  const handleLogin = async () => {
    const normalizedEmail = normalizeEmail(email);
    if (!normalizedEmail || !password) {
      toast.error('Completa correo y contrasena.');
      return;
    }
    if (!isValidEmail(normalizedEmail)) {
      toast.error('Correo invalido.');
      return;
    }
    const { error } = await supabase.auth.signInWithPassword({
      email: normalizedEmail,
      password,
    });
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success('Sesion iniciada.');
  };

  const handleRegister = async () => {
    const normalizedEmail = normalizeEmail(email);
    if (!normalizedEmail || !password) {
      toast.error('Completa correo y contrasena.');
      return;
    }
    if (!isValidEmail(normalizedEmail)) {
      toast.error('Correo invalido.');
      return;
    }
    if (password !== confirm) {
      toast.error('Las contrasenas no coinciden.');
      return;
    }
    if (!acceptedTerms) {
      toast.error('Debes aceptar los terminos de privacidad.');
      return;
    }
    if (!isValidUsername(username)) {
      toast.error('Usuario invalido. Usa 3 a 20 letras o numeros, sin espacios.');
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email: normalizedEmail,
      password,
      options: {
        data: {
          username,
          interest,
        },
      },
    });
    if (error) {
      toast.error(error.message);
      return;
    }
    const userId = data.user?.id;
    if (userId) {
      await supabase.from('profiles').update({ username, interest }).eq('id', userId);
    }
    toast.success('Cuenta creada. Revisa tu correo para confirmar.');
  };

  const handleResetRequest = async () => {
    const normalizedEmail = normalizeEmail(email);
    if (!normalizedEmail) {
      toast.error('Completa tu correo.');
      return;
    }
    if (!isValidEmail(normalizedEmail)) {
      toast.error('Correo invalido.');
      return;
    }

    const { error } = await supabase.auth.resetPasswordForEmail(normalizedEmail, {
      redirectTo: window.location.origin,
    });
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success('Correo de recuperacion enviado. Revisa tu inbox.');
  };

  const handleResetConfirm = async () => {
    if (!password || password !== confirm) {
      toast.error('Las contrasenas no coinciden.');
      return;
    }
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success('Contrasena actualizada.');
    setPassword('');
    setConfirm('');
    setMode('login');
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    try {
      if (mode === 'login') await handleLogin();
      if (mode === 'register') await handleRegister();
      if (mode === 'reset_request') await handleResetRequest();
      if (mode === 'reset_confirm') await handleResetConfirm();
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    await supabase.auth.signOut();
    setLoading(false);
    toast.success('Sesion cerrada.');
  };

  return (
    <section id="acceso" className="section relative overflow-hidden bg-black py-32">
      <div className="absolute inset-0">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-white/5 blur-[160px]" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-sky-600/10 blur-[140px]" />
      </div>

      <div className="container relative z-10 px-6">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-3 px-6 py-2 cinematic-glass rounded-full mb-6">
            <ShieldCheck className="w-4 h-4 text-white/70" />
            <span className="text-xs font-black uppercase tracking-[0.4em] text-white/50">
              Acceso Seguro
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter">
            Inicia <span className="crystal-text">Sesion</span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto mt-4">
            Confirmacion por enlace y recuperacion por correo.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-3xl shadow-[0_50px_140px_rgba(0,0,0,0.7)] overflow-hidden">
            <div className="flex flex-wrap">
              <button
                className={`flex-1 py-5 text-xs font-black uppercase tracking-[0.3em] transition-all ${mode === 'login'
                  ? 'bg-white text-black'
                  : 'text-white/50 hover:text-white'
                  }`}
                onClick={() => setMode('login')}
              >
                Contrasena
              </button>
              <button
                className={`flex-1 py-5 text-xs font-black uppercase tracking-[0.3em] transition-all ${mode === 'register'
                  ? 'bg-white text-black'
                  : 'text-white/50 hover:text-white'
                  }`}
                onClick={() => setMode('register')}
              >
                Registrarse
              </button>
              <button
                className={`flex-1 py-5 text-xs font-black uppercase tracking-[0.3em] transition-all ${mode === 'reset_request' || mode === 'reset_confirm'
                  ? 'bg-white text-black'
                  : 'text-white/50 hover:text-white'
                  }`}
                onClick={() => setMode('reset_request')}
              >
                Recuperar
              </button>
            </div>

            <div className="p-10 md:p-14">
              <div className="mb-6 p-4 rounded-2xl bg-white/5 border border-white/10 text-white/60 text-sm">
                Si no ves el correo, revisa spam.
              </div>

              {sessionEmail ? (
                <div className="flex flex-col items-center text-center gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center">
                    <UserRound className="w-7 h-7 text-white/70" />
                  </div>
                  <div>
                    <div className="text-sm text-white/50 uppercase tracking-[0.3em] font-black">Sesion activa</div>
                    <div className="text-2xl font-black text-white mt-2">{sessionEmail}</div>
                    {profile?.username && (
                      <div className="text-xs text-white/40 mt-2">@{profile.username}</div>
                    )}
                  </div>
                  <button
                    onClick={handleLogout}
                    disabled={loading}
                    className="px-8 py-4 bg-white text-black rounded-[1.2rem] font-black tracking-[0.2em] transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
                  >
                    <LogOut className="w-5 h-5" />
                    CERRAR SESION
                  </button>
                  {isAdmin && (
                    <a
                      href="#admin"
                      className="text-xs font-black uppercase tracking-[0.3em] text-white/60 hover:text-white transition-colors"
                    >
                      Ir al panel admin
                    </a>
                  )}
                  <div className="flex items-center gap-2 text-xs text-white/40">
                    <Sparkles className="w-4 h-4" />
                    Contrasena protegida (no visible).
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {mode === 'register' && (
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50">
                        Usuario (sin espacios)
                      </label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                        <input
                          type="text"
                          name="username"
                          autoComplete="username"
                          value={username}
                          onChange={(e) => setUsername(e.target.value.replace(/[^A-Za-z0-9]/g, ''))}
                          placeholder="usuario"
                          className="w-full pl-12 pr-4 py-4 rounded-2xl bg-black/40 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-white/30 transition-all"
                        />
                      </div>
                      <p className="text-xs text-white/40">Solo letras y numeros, 3-20 caracteres.</p>
                    </div>
                  )}

                  {mode === 'register' && (
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50">
                        Interes principal
                      </label>
                      <div className="relative">
                        <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                        <input
                          type="text"
                          name="interest"
                          value={interest}
                          onChange={(e) => setInterest(e.target.value)}
                          placeholder="IA, diseno, programacion, etc."
                          className="w-full pl-12 pr-4 py-4 rounded-2xl bg-black/40 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-white/30 transition-all"
                        />
                      </div>
                    </div>
                  )}

                  {(mode === 'login' || mode === 'register' || mode === 'reset_request') && (
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50">
                        Correo
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                        <input
                          type="email"
                          name="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="tucorreo@email.com"
                          className="w-full pl-12 pr-4 py-4 rounded-2xl bg-black/40 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-white/30 transition-all"
                        />
                      </div>
                    </div>
                  )}

                  {(mode === 'login' || mode === 'register') && (
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50">
                        Contrasena
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                        <input
                          type="password"
                          name={mode === 'login' ? 'password' : 'new-password'}
                          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="********"
                          className="w-full pl-12 pr-4 py-4 rounded-2xl bg-black/40 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-white/30 transition-all"
                        />
                      </div>
                    </div>
                  )}

                  {mode === 'register' && (
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50">
                        Confirmar Contrasena
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                        <input
                          type="password"
                          name="confirm-password"
                          autoComplete="new-password"
                          value={confirm}
                          onChange={(e) => setConfirm(e.target.value)}
                          placeholder="********"
                          className="w-full pl-12 pr-4 py-4 rounded-2xl bg-black/40 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-white/30 transition-all"
                        />
                      </div>
                    </div>
                  )}

                  {mode === 'reset_confirm' && (
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50">
                        Nueva contrasena
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                        <input
                          type="password"
                          name="new-password"
                          autoComplete="new-password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="********"
                          className="w-full pl-12 pr-4 py-4 rounded-2xl bg-black/40 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-white/30 transition-all"
                        />
                      </div>
                    </div>
                  )}

                  {mode === 'reset_confirm' && (
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50">
                        Confirmar contrasena
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                        <input
                          type="password"
                          name="confirm-password"
                          autoComplete="new-password"
                          value={confirm}
                          onChange={(e) => setConfirm(e.target.value)}
                          placeholder="********"
                          className="w-full pl-12 pr-4 py-4 rounded-2xl bg-black/40 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-white/30 transition-all"
                        />
                      </div>
                    </div>
                  )}

                  {mode === 'register' && (
                    <label className="flex items-start gap-3 text-sm text-white/60">
                      <input
                        type="checkbox"
                        checked={acceptedTerms}
                        onChange={(e) => setAcceptedTerms(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-white/30 bg-black/40 text-blue-500 focus:ring-blue-500"
                      />
                      <span>
                        Acepto los{' '}
                        <a href="#privacidad" className="text-blue-400 hover:text-blue-300 underline">
                          terminos de privacidad
                        </a>
                        .
                      </span>
                    </label>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full px-6 py-4 bg-white text-black rounded-[1.5rem] font-black tracking-[0.2em] transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    {mode === 'login' && 'INICIAR SESION'}
                    {mode === 'register' && 'CREAR CUENTA'}
                    {mode === 'reset_request' && 'ENVIAR RECUPERACION'}
                    {mode === 'reset_confirm' && 'ACTUALIZAR CONTRASENA'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
