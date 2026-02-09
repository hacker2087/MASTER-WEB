import { Toaster } from '@/components/ui/sonner';
import { useEffect, useState } from 'react';
import { Navigation } from '@/sections/Navigation';
import { YouTubeHero } from '@/sections/YouTubeHero';
import { VideoGallery } from '@/sections/VideoGallery';
import { History } from '@/sections/History';
import { HistoriaCompleta } from '@/sections/HistoriaCompleta';
import { Store } from '@/sections/Store';
import { ProgramacionNovatos } from '@/sections/ProgramacionNovatos';
import { LockedAI } from '@/sections/LockedAI';
import { Auth } from '@/sections/Auth';
import { AdminPanel } from '@/sections/AdminPanel';
import { Legal } from '@/sections/Legal';
import { Footer } from '@/sections/Footer';
import { AssistantOneChat } from '@/components/AssistantOneChat';
import './App.css';
import { supabase } from '@/lib/supabase';
import type { Session } from '@supabase/supabase-js';

function App() {
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session ?? null);
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => {
      sub.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!session?.user?.id) return;

    const channel = supabase.channel('online-users', {
      config: { presence: { key: session.user.id } },
    });

    channel.subscribe(async (status) => {
      if (status === 'SUBSCRIBED') {
        await channel.track({
          user_id: session.user.id,
          email: session.user.email,
        });
      }
    });

    const updateLastSeen = async () => {
      await supabase
        .from('profiles')
        .update({ last_seen: new Date().toISOString() })
        .eq('id', session.user.id);
    };

    updateLastSeen();
    const interval = window.setInterval(updateLastSeen, 30000);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        updateLastSeen();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibility);
      channel.untrack();
      supabase.removeChannel(channel);
    };
  }, [session?.user?.id]);

  if (!session) {
    return (
      <div className="min-h-screen bg-background">
        <Toaster
          position="top-center"
          richColors
          closeButton
          toastOptions={{
            style: {
              background: '#1a1a1a',
              color: '#fff',
              border: '1px solid #333',
            },
          }}
        />
        <main>
          <Auth />
          <Legal />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Toaster
        position="top-center"
        richColors
        closeButton
        toastOptions={{
          style: {
            background: '#1a1a1a',
            color: '#fff',
            border: '1px solid #333',
          },
        }}
      />

      <Navigation />

      <main>
        <YouTubeHero />
        <VideoGallery />
        <History />
        <HistoriaCompleta />
        <Store />
        <ProgramacionNovatos />
        <LockedAI />
        <Auth />
        <AdminPanel />
        <Legal />
      </main>

      <Footer />
      <AssistantOneChat />
    </div>
  );
}

export default App;