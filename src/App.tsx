
import { useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import {
  supabase,
  isSupabaseConfigured,
} from '@/lib/supabase';

import { forumSections, infoPages, type Topic } from '@/config';
import { Header, NavBar, Footer } from '@/components/Chrome';
import { ForumIndex } from '@/components/ForumIndex';

import {
  TopicView,
  InfoPage,
  PlaceholderPage,
  AuthPage,
} from '@/components/Pages';

export default function App() {
  const [page, setPage] = useState('home');
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(
    isSupabaseConfigured
  );

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setAuthLoading(false);
      return;
    }

    let mounted = true;

    supabase.auth.getSession()
      .then(({ data, error }) => {
        if (!mounted) return;

        if (error) {
          console.error('Session error:', error.message);
        }

        setUser(data.session?.user ?? null);
        setAuthLoading(false);
      })
      .catch((error) => {
        console.error('Supabase error:', error);
        if (mounted) {
          setAuthLoading(false);
        }
      });

    const { data: listener } =
      supabase.auth.onAuthStateChange(
        (_event, session) => {
          if (!mounted) return;

          setUser(session?.user ?? null);
          setAuthLoading(false);
        }
      );

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const navigate = (target: string) => {
    setPage(target);
    window.scrollTo(0, 0);
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert(error.message);
      return;
    }

    navigate('home');
  };

  const openTopic = (topic: Topic) => {
    const section = forumSections.find((section) =>
      section.topics.some((item) => item.id === topic.id)
    );

    setPage(
      'topic:' + (section?.id ?? '') + ':' + topic.id
    );

    window.scrollTo(0, 0);
  };

  let content;

  if (page === 'home') {
    content = (
      <ForumIndex
        onOpenTopic={openTopic}
        onNavigate={navigate}
      />
    );
  } else if (page.startsWith('topic:')) {
    const found = forumSections
      .flatMap((section) =>
        section.topics.map((topic) => ({
          section,
          topic,
        }))
      )
      .find(
        (item) =>
          page ===
          'topic:' + item.section.id + ':' + item.topic.id
      );

    content = found ? (
      <TopicView
        topic={found.topic}
        sectionName={found.section.name}
        onBack={() => navigate('home')}
        onNavigate={navigate}
      />
    ) : (
      <PlaceholderPage
        title="Topic not found"
        message="This topic does not exist or has been removed."
        onNavigate={navigate}
      />
    );
  } else if (page === 'login' || page === 'register') {
    content = (
      <AuthPage
        mode={page}
        onNavigate={navigate}
      />
    );
  } else {
    const infoPage = infoPages.find(
      (item) => item.id === page
    );

    content = infoPage ? (
      <InfoPage
        title={infoPage.title}
        blocks={infoPage.blocks}
        onNavigate={navigate}
      />
    ) : (
      <PlaceholderPage
        title="Page not found"
        message="The page you requested does not exist."
        onNavigate={navigate}
      />
    );
  }

  return (
    <div className="min-h-screen page-bg py-6 px-2">
      <div className="mx-auto w-full max-w-[860px]">
        <Header />

        <NavBar onNavigate={navigate} />

        {user && !authLoading && (
          <div className="bg-[#E7E4D2] border border-[#C9C6B3] border-t-0 px-3 py-2 flex justify-between items-center gap-2">
            <span className="text-[11px] text-[#5c5a4e]">
              Logged in as{' '}
              <strong className="text-[#29451F]">
                {user.user_metadata?.username || user.email}
              </strong>
            </span>

            <button
              onClick={handleLogout}
              className="text-[11px] text-[#41668A] hover:underline"
            >
              Log out
            </button>
          </div>
        )}

        <main className="border border-[#C9C6B3] border-t-0 bg-[#F1EFDF] p-3 sm:p-4">
          {authLoading ? (
            <p className="text-center text-[12px] text-[#777568] py-6">
              Loading account...
            </p>
          ) : (
            content
          )}
        </main>

        <Footer />
      </div>
    </div>
  );
}
