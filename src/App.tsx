
import { useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

import { forumSections, infoPages, type Topic } from '@/config';
import { Header, NavBar, Footer } from '@/components/Chrome';
import { ForumIndex } from '@/components/ForumIndex';

import {
  TopicView,
  InfoPage,
  PlaceholderPage,
  AuthPage,
  CreateTopicPage,
  PlayerListPage,
} from '@/components/Pages';

type StoredTopic = Topic & {
  sectionId: string;
};

export default function App() {
  const [page, setPage] = useState('home');
  const [user, setUser] = useState<User | null>(null);
  const [topics, setTopics] = useState<StoredTopic[]>([]);
  const [loadingTopics, setLoadingTopics] = useState(true);
  const [authLoading, setAuthLoading] = useState(isSupabaseConfigured);

  const loadTopics = async () => {
    const { data, error } = await supabase
      .from('forum_topics')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Could not load topics:', error.message);
      return;
    }

    setTopics((data || []).map((item) => ({
      id: item.id,
      title: item.title,
      description: item.description,
      author: item.author,
      replies: item.replies,
      views: item.views,
      lastPostBy: item.last_post_by,
      lastPostDate: new Date(item.created_at).toLocaleDateString(),
      sectionId: item.section_id,
    })));
  };

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setAuthLoading(false);
      setLoadingTopics(false);
      return;
    }

    let mounted = true;

    supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) return;
      if (error) console.error(error.message);
      setUser(data.session?.user ?? null);
      setAuthLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!mounted) return;
        setUser(session?.user ?? null);
        setAuthLoading(false);
      }
    );

    loadTopics().finally(() => {
      if (mounted) setLoadingTopics(false);
    });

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
    const section = forumSections.find((item) =>
      item.id === topics.find((stored) => stored.id === topic.id)?.sectionId
    );

    setPage('topic:' + (section?.id ?? '') + ':' + topic.id);
    window.scrollTo(0, 0);
  };

  const createTopic = async (
    sectionId: string,
    title: string,
    description: string
  ) => {
    if (!user) {
      navigate('login');
      return;
    }

    const username =
      user.user_metadata?.username ||
      user.email?.split('@')[0] ||
      'member';

    const { error } = await supabase.from('forum_topics').insert({
      section_id: sectionId,
      title: title.trim(),
      description: description.trim(),
      author: username,
      author_id: user.id,
      last_post_by: username,
    });

    if (error) {
      alert('Could not create topic: ' + error.message);
      return;
    }

    await loadTopics();
    navigate('home');
  };

  const sections = forumSections.map((section) => ({
    ...section,
    topics: [
      ...section.topics,
      ...topics
        .filter((topic) => topic.sectionId === section.id)
        .map(({ sectionId, ...topic }) => topic),
    ],
  }));

  let content;

  if (loadingTopics && page === 'home') {
    content = (
      <p className="py-6 text-center text-[12px] text-[#777568]">
        Loading topics...
      </p>
    );
  } else if (page === 'home') {
    content = (
      <ForumIndex
        sections={sections}
        canPost={!!user}
        onOpenTopic={openTopic}
        onNavigate={navigate}
        onCreateTopic={(sectionId) => navigate('create:' + sectionId)}
      />
    );
  } else if (page === 'players') {
    content = <PlayerListPage onNavigate={navigate} user={user} />;
  } else if (page.startsWith('create:')) {
    const sectionId = page.split(':')[1];
    const section = forumSections.find((item) => item.id === sectionId);

    content = section && user ? (
      <CreateTopicPage
        sectionName={section.name}
        onCancel={() => navigate('home')}
        onSubmit={(title, description) =>
          createTopic(sectionId, title, description)
        }
      />
    ) : (
      <PlaceholderPage
        title="Please log in"
        message="You must be logged in to create a topic."
        onNavigate={navigate}
      />
    );
  } else if (page.startsWith('topic:')) {
    const parts = page.split(':');
    const topic = topics.find((item) => item.id === parts[2]);
    const section = forumSections.find((item) => item.id === parts[1]);

    content = topic && section ? (
      <TopicView
        topic={topic}
        sectionName={section.name}
        user={user}
        onBack={() => navigate('home')}
        onNavigate={navigate}
        onReplyCreated={loadTopics}
      />
    ) : (
      <PlaceholderPage
        title="Topic not found"
        message="This topic does not exist or has been removed."
        onNavigate={navigate}
      />
    );
  } else if (page === 'login' || page === 'register') {
    content = <AuthPage mode={page} onNavigate={navigate} />;
  } else {
    const infoPage = infoPages.find((item) => item.id === page);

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
            <p className="py-6 text-center text-[12px] text-[#777568]">
              Loading account...
            </p>
          ) : content}
        </main>

        <Footer />
      </div>
    </div>
  );
}
