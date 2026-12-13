
import { useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { ArrowLeft, MessageSquare } from 'lucide-react';
import {
  admins,
  players,
  type Topic,
} from '@/config';
import { Breadcrumbs } from '@/components/Chrome';
import { supabase } from '@/lib/supabase';

const ADMIN_IDS = [
  'a059eb6d-b4e1-4434-b526-3069fc88ddc4',
];

const PLAYER_BUCKET = 'player-images';

type ForumReply = {
  id: string;
  topic_id: string;
  author: string;
  author_id: string;
  content: string;
  created_at: string;
};

export function TopicView({
  topic,
  sectionName,
  user,
  onBack,
  onNavigate,
  onReplyCreated,
}: {
  topic: Topic;
  sectionName: string;
  user: User | null;
  onBack: () => void;
  onNavigate: (page: string) => void;
  onReplyCreated: () => void;
}) {
  const [replies, setReplies] = useState<ForumReply[]>([]);
  const [replyText, setReplyText] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const loadReplies = async () => {
    const { data, error } = await supabase
      .from('forum_replies')
      .select('*')
      .eq('topic_id', topic.id)
      .order('created_at', { ascending: true });

    if (error) {
      setError('Could not load replies: ' + error.message);
    } else {
      setReplies(data || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    setLoading(true);
    setError('');
    loadReplies();
  }, [topic.id]);

  const handleReply = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!user) {
      onNavigate('login');
      return;
    }

    if (topic.locked) {
      setError('This topic is locked.');
      return;
    }

    const content = replyText.trim();

    if (!content) {
      setError('Please write a reply first.');
      return;
    }

    setSending(true);

    const username =
      user.user_metadata?.username ||
      user.email?.split('@')[0] ||
      'member';

    const { error } = await supabase.from('forum_replies').insert({
      topic_id: topic.id,
      author: username,
      author_id: user.id,
      content,
    });

    if (error) {
      setError('Could not publish reply: ' + error.message);
    } else {
      setReplyText('');
      await loadReplies();
      onReplyCreated();
    }

    setSending(false);
  };

  return (
    <div>
      <Breadcrumbs
        trail={[
          { label: 'Forum Index', page: 'home' },
          { label: sectionName, page: null },
          { label: topic.title, page: null },
        ]}
        onNavigate={onNavigate}
      />

      <div className="bg-[#29451F] border border-[#1d3315] px-3 py-1.5 flex items-center justify-between gap-2 flex-wrap">
        <h2 className="text-[12px] font-bold text-[#F1EFDF]">
          {topic.title}
        </h2>
        <button
          onClick={onBack}
          className="flex items-center gap-1 text-[11px] text-[#EFE9C8] hover:underline"
        >
          <ArrowLeft size={12} /> Back to forum index
        </button>
      </div>

      <table className="w-full border border-[#C9C6B3] border-collapse mt-2">
        <tbody>
          <tr className="bg-[#F1EFDF]">
            <td className="border border-[#C9C6B3] px-2 py-1.5 font-bold text-[#5c5a4e] w-40">
              Author
            </td>
            <td className="border border-[#C9C6B3] px-2 py-1.5 text-[12px] text-[#41668A]">
              {topic.author}
            </td>
          </tr>
          <tr className="bg-[#E7E4D2]">
            <td className="border border-[#C9C6B3] px-2 py-1.5 font-bold text-[#5c5a4e]">
              Posted
            </td>
            <td className="border border-[#C9C6B3] px-2 py-1.5 text-[12px] text-[#5c5a4e]">
              {topic.lastPostDate}
            </td>
          </tr>
        </tbody>
      </table>

      <div className="border border-[#C9C6B3] border-t-0 bg-[#F1EFDF] p-3 text-[12px] text-[#5c5a4e] whitespace-pre-wrap">
        {topic.description}
      </div>

      <div className="bg-[#29451F] border border-[#1d3315] px-3 py-1.5 mt-4">
        <h3 className="text-[12px] font-bold text-[#F1EFDF] flex items-center gap-2">
          <MessageSquare size={13} />
          Replies ({replies.length})
        </h3>
      </div>

      {loading ? (
        <p className="border border-[#C9C6B3] bg-[#F1EFDF] p-4 text-center text-[11px] text-[#777568]">
          Loading replies...
        </p>
      ) : replies.length === 0 ? (
        <p className="border border-[#C9C6B3] bg-[#F1EFDF] p-4 text-center text-[11px] text-[#777568]">
          No replies yet. Be the first to reply!
        </p>
      ) : (
        replies.map((reply, index) => (
          <div
            key={reply.id}
            className={`border border-t-0 border-[#C9C6B3] ${
              index % 2 === 0 ? 'bg-[#F1EFDF]' : 'bg-[#E7E4D2]'
            }`}
          >
            <div className="px-3 py-2 border-b border-[#C9C6B3] flex justify-between gap-2 flex-wrap">
              <span className="text-[11px] font-bold text-[#41668A]">
                {reply.author}
              </span>
              <span className="text-[10px] text-[#999]">
                {new Date(reply.created_at).toLocaleString()}
              </span>
            </div>
            <div className="p-3 text-[12px] text-[#5c5a4e] whitespace-pre-wrap break-words">
              {reply.content}
            </div>
          </div>
        ))
      )}

      {error && (
        <p role="alert" className="mt-3 text-[11px] text-red-700 bg-red-50 border border-red-200 p-2">
          {error}
        </p>
      )}

      <div className="bg-[#29451F] border border-[#1d3315] px-3 py-1.5 mt-4">
        <h3 className="text-[12px] font-bold text-[#F1EFDF]">
          Post a reply
        </h3>
      </div>

      {topic.locked ? (
        <div className="border border-[#C9C6B3] bg-[#E7E4D2] p-3 text-[11px] text-[#777568]">
          This topic is locked. New replies are not allowed.
        </div>
      ) : !user ? (
        <div className="border border-[#C9C6B3] bg-[#F1EFDF] p-3 text-[11px] text-[#5c5a4e]">
          You must be logged in to reply.{' '}
          <button
            onClick={() => onNavigate('login')}
            className="text-[#41668A] hover:underline"
          >
            Log in here
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleReply}
          className="border border-[#C9C6B3] bg-[#F1EFDF] p-3"
        >
          <p className="text-[10px] text-[#777568] mb-2">
            Replying as {user.user_metadata?.username || user.email}
          </p>

          <textarea
            value={replyText}
            onChange={(event) => setReplyText(event.target.value)}
            maxLength={10000}
            rows={5}
            placeholder="Write your reply..."
            className="w-full border border-[#C9C6B3] bg-white p-2 text-[12px] text-[#5c5a4e] outline-none focus:border-[#526B37] resize-y"
          />

          <button
            type="submit"
            disabled={sending || !replyText.trim()}
            className="mt-2 bg-[#526B37] border border-[#29451F] px-4 py-2 text-[11px] font-bold text-[#F1EFDF] hover:bg-[#29451F] disabled:opacity-50"
          >
            {sending ? 'Posting...' : 'Post Reply'}
          </button>
        </form>
      )}
    </div>
  );
}

export function PlayerListPage({
  onNavigate,
  user,
}: {
  onNavigate: (page: string) => void;
  user: User | null;
}) {
  const isAdmin = !!user && ADMIN_IDS.includes(user.id);

  const [imageUrls, setImageUrls] = useState<Record<string, string>>({});
  const [uploading, setUploading] = useState('');
  const [uploadError, setUploadError] = useState('');

  const allPlayers = [...players, ...admins];

  useEffect(() => {
    const urls: Record<string, string> = {};

    allPlayers.forEach((member) => {
      const path = `players/${member.username}`;
      const { data } = supabase.storage
        .from(PLAYER_BUCKET)
        .getPublicUrl(path);

      urls[member.username] = data.publicUrl;
    });

    setImageUrls(urls);
  }, []);

  const uploadImage = async (
    event: React.ChangeEvent<HTMLInputElement>,
    username: string
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';

    if (!file) return;

    if (!isAdmin) {
      setUploadError('You are not allowed to upload player images.');
      return;
    }

    if (!file.type.startsWith('image/')) {
      setUploadError('Please select an image file.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError('Images must be smaller than 5 MB.');
      return;
    }

    setUploading(username);
    setUploadError('');

    const path = `players/${username}`;

    const { error } = await supabase.storage
      .from(PLAYER_BUCKET)
      .upload(path, file, {
        upsert: true,
        contentType: file.type,
        cacheControl: '3600',
      });

    if (error) {
      setUploadError('Could not upload image: ' + error.message);
    } else {
      const { data } = supabase.storage
        .from(PLAYER_BUCKET)
        .getPublicUrl(path);

      setImageUrls((current) => ({
        ...current,
        [username]: `${data.publicUrl}?updated=${Date.now()}`,
      }));
    }

    setUploading('');
  };

  const renderPlayer = (
    member: { username: string; nickname?: string },
    administrator: boolean
  ) => (
    <div
      key={member.username}
      className={`border ${
        administrator ? 'border-[#9DB184]' : 'border-[#C9C6B3]'
      } bg-[#F1EFDF] p-3 flex flex-col items-center text-center`}
    >
      <div className="w-full h-36 flex items-center justify-center bg-[#E7E4D2] border border-[#C9C6B3] overflow-hidden">
        {imageUrls[member.username] ? (
          <img
            src={imageUrls[member.username]}
            alt={`${member.username} player image`}
            className="w-full h-full object-contain"
            onError={(event) => {
              event.currentTarget.style.display = 'none';
            }}
          />
        ) : (
          <span className="text-[10px] text-[#777568]">
            No image uploaded
          </span>
        )}
      </div>

      <p
        className={`text-[11px] font-bold mt-2 break-all ${
          administrator ? 'text-[#29451F]' : 'text-[#41668A]'
        }`}
      >
        {member.nickname?.trim() || member.username}
      </p>

      <p className="text-[9px] text-[#777568] break-all">
        @{member.username}
      </p>

      <span
        className={`text-[9px] ${
          administrator ? 'font-bold text-[#526B37]' : 'text-[#777568]'
        }`}
      >
        {administrator ? 'Administrator' : 'Player'}
      </span>

      {isAdmin && (
        <label className="mt-3 cursor-pointer bg-[#526B37] border border-[#29451F] px-3 py-1.5 text-[10px] font-bold text-[#F1EFDF] hover:bg-[#29451F]">
          {uploading === member.username
            ? 'Uploading...'
            : imageUrls[member.username]
              ? 'Replace image'
              : 'Upload image'}

          <input
            type="file"
            accept="image/*"
            disabled={uploading === member.username}
            onChange={(event) => uploadImage(event, member.username)}
            className="hidden"
          />
        </label>
      )}
    </div>
  );

  return (
    <div>
      <Breadcrumbs
        trail={[
          { label: 'Forum Index', page: 'home' },
          { label: 'Player List', page: null },
        ]}
        onNavigate={onNavigate}
      />

      <div className="bg-[#29451F] border border-[#1d3315] px-3 py-1.5">
        <h2 className="text-[12px] font-bold text-[#F1EFDF]">
          Voidbow SMP Player List
        </h2>
      </div>

      <div className="border border-[#C9C6B3] border-t-0 bg-[#E7E4D2] p-3">
        <p className="text-[11px] text-[#777568]">
          Meet the members of the Voidbow SMP community!
        </p>
      </div>

      {uploadError && (
        <p
          role="alert"
          className="mt-3 text-[11px] text-red-700 bg-red-50 border border-red-200 p-2"
        >
          {uploadError}
        </p>
      )}

      <div className="bg-[#29451F] border border-[#1d3315] px-3 py-1.5 mt-4">
        <h3 className="text-[12px] font-bold text-[#F1EFDF]">
          Players ({players.length})
        </h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 p-2 border border-[#C9C6B3] bg-[#E7E4D2]">
        {players.map((player) => renderPlayer(player, false))}

        {players.length === 0 && (
          <p className="col-span-full text-center text-[11px] text-[#777568] p-4">
            No players have been added yet.
          </p>
        )}
      </div>

      <div className="bg-[#29451F] border border-[#1d3315] px-3 py-1.5 mt-4">
        <h3 className="text-[12px] font-bold text-[#F1EFDF]">
          Administrators ({admins.length})
        </h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 p-2 border border-[#C9C6B3] bg-[#E7E4D2]">
        {admins.map((admin) => renderPlayer(admin, true))}

        {admins.length === 0 && (
          <p className="col-span-full text-center text-[11px] text-[#777568] p-4">
            No administrators have been added yet.
          </p>
        )}
      </div>
    </div>
  );
}

export function InfoPage({
  title,
  blocks,
  onNavigate,
}: {
  title: string;
  blocks: { heading: string; text: string }[];
  onNavigate: (page: string) => void;
}) {
  return (
    <div>
      <Breadcrumbs trail={[{ label: 'Forum Index', page: 'home' }, { label: title, page: null }]} onNavigate={onNavigate} />
      <div className="bg-[#29451F] border border-[#1d3315] px-3 py-1.5">
        <h2 className="text-[12px] font-bold text-[#F1EFDF]">{title}</h2>
      </div>
      <div className="border border-[#C9C6B3] border-t-0 bg-[#F1EFDF] px-4 py-3">
        {blocks.map((block, i) => (
          <div key={i} className="mb-3">
            <h3 className="text-[12px] font-bold text-[#29451F] mb-1">{block.heading}</h3>
            <p className="text-[12px] leading-relaxed text-[#5c5a4e]">{block.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AuthPage({
  mode,
  onNavigate,
}: {
  mode: 'login' | 'register';
  onNavigate: (page: string) => void;
}) {
  const isRegister = mode === 'register';
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setMessage('');

    if (isRegister && username.trim().length < 3) {
      setError('Your username must be at least 3 characters long.');
      return;
    }
    if (isRegister && password !== confirmPassword) {
      setError('Your passwords do not match.');
      return;
    }
    if (password.length < 8) {
      setError('Your password must be at least 8 characters long.');
      return;
    }

    setLoading(true);
    try {
      if (isRegister) {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { username: username.trim() },
          },
        });
        if (error) throw error;

        if (data.session) {
          onNavigate('home');
        } else {
          setMessage('Account created! Check your email for a confirmation link before logging in.');
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) throw error;
        onNavigate('home');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Breadcrumbs
        trail={[
          { label: 'Forum Index', page: 'home' },
          { label: isRegister ? 'Register' : 'Login', page: null },
        ]}
        onNavigate={onNavigate}
      />
      <div className="bg-[#29451F] border border-[#1d3315] px-3 py-1.5">
        <h2 className="text-[12px] font-bold text-[#F1EFDF]">
          {isRegister ? 'Create an account' : 'Member Login'}
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="border border-[#C9C6B3] border-t-0 bg-[#F1EFDF] px-4 py-5 max-w-lg mx-auto">
        <p className="text-[12px] text-[#5c5a4e] mb-4">
          {isRegister ? 'Join the Voidbow SMP community.' : 'Sign in to your Voidbow SMP account.'}
        </p>

        {isRegister && (
          <label className="block text-[11px] font-bold text-[#5c5a4e] mb-3">
            Username
            <input
              required minLength={3} maxLength={24}
              value={username} onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              className="block w-full mt-1 border border-[#C9C6B3] bg-white p-2 font-normal text-[12px] outline-none focus:border-[#526B37]"
              placeholder="Choose a username"
            />
          </label>
        )}

        <label className="block text-[11px] font-bold text-[#5c5a4e] mb-3">
          Email address
          <input
            required type="email" value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            className="block w-full mt-1 border border-[#C9C6B3] bg-white p-2 font-normal text-[12px] outline-none focus:border-[#526B37]"
            placeholder="you@example.com"
          />
        </label>

        <label className="block text-[11px] font-bold text-[#5c5a4e] mb-3">
          Password
          <input
            required type="password" minLength={8} value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={isRegister ? 'new-password' : 'current-password'}
            className="block w-full mt-1 border border-[#C9C6B3] bg-white p-2 font-normal text-[12px] outline-none focus:border-[#526B37]"
            placeholder="At least 8 characters"
          />
        </label>

        {isRegister && (
          <label className="block text-[11px] font-bold text-[#5c5a4e] mb-3">
            Confirm password
            <input
              required type="password" value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
              className="block w-full mt-1 border border-[#C9C6B3] bg-white p-2 font-normal text-[12px] outline-none focus:border-[#526B37]"
              placeholder="Enter your password again"
            />
          </label>
        )}

        {error && <p role="alert" className="text-[11px] text-red-700 bg-red-50 border border-red-200 p-2 mb-3">{error}</p>}
        {message && <p role="status" className="text-[11px] text-[#29451F] bg-[#E7E4D2] border border-[#C9C6B3] p-2 mb-3">{message}</p>}

        <button
          type="submit" disabled={loading}
          className="bg-[#526B37] border border-[#29451F] px-4 py-2 text-[12px] font-bold text-[#F1EFDF] hover:bg-[#29451F] disabled:opacity-50"
        >
          {loading ? 'Please wait...' : isRegister ? 'Create account' : 'Log in'}
        </button>

        <p className="text-[11px] text-[#777568] mt-4">
          {isRegister ? 'Already have an account? ' : "Don't have an account? "}
          <button
            type="button"
            onClick={() => onNavigate(isRegister ? 'login' : 'register')}
            className="text-[#41668A] hover:underline"
          >
            {isRegister ? 'Log in' : 'Register'}
          </button>
        </p>
      </form>
    </div>
  );
}

export function PlaceholderPage({
  title,
  message,
  onNavigate,
}: {
  title: string;
  message: string;
  onNavigate: (page: string) => void;
}) {
  return (
    <div>
      <Breadcrumbs trail={[{ label: 'Forum Index', page: 'home' }, { label: title, page: null }]} onNavigate={onNavigate} />
      <div className="bg-[#29451F] border border-[#1d3315] px-3 py-1.5">
        <h2 className="text-[12px] font-bold text-[#F1EFDF]">{title}</h2>
      </div>
      <div className="border border-[#C9C6B3] border-t-0 bg-[#F1EFDF] px-4 py-6 text-center">
        <p className="text-[12px] text-[#777568] mb-4">{message}</p>
        <button onClick={() => onNavigate('home')} className="text-[12px] text-[#41668A] hover:underline">
          &laquo; Return to forum index
        </button>
      </div>
    </div>
  );
}

export function CreateTopicPage({
  sectionName,
  onCancel,
  onSubmit,
}: {
  sectionName: string;
  onCancel: () => void;
  onSubmit: (title: string, description: string) => Promise<void>;
}) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (title.trim().length < 3 || description.trim().length < 2) {
      setError('Please enter a title and message.');
      return;
    }

    setLoading(true);
    try {
      await onSubmit(title, description);
    } catch {
      setError('Your topic could not be published. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Breadcrumbs
        trail={[
          { label: 'Forum Index', page: 'home' },
          { label: sectionName, page: null },
          { label: 'New Topic', page: null },
        ]}
        onNavigate={onCancel}
      />

      <div className="bg-[#29451F] border border-[#1d3315] px-3 py-1.5">
        <h2 className="text-[12px] font-bold text-[#F1EFDF]">Create a new topic</h2>
      </div>

      <form onSubmit={handleSubmit} className="border border-[#C9C6B3] border-t-0 bg-[#F1EFDF] p-4">
        <p className="text-[11px] text-[#777568] mb-4">
          Posting in: <strong>{sectionName}</strong>
        </p>

        <label className="block text-[11px] font-bold text-[#5c5a4e] mb-3">
          Topic title
          <input
            required minLength={3} maxLength={100}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Enter your topic title..."
            className="block w-full mt-1 border border-[#C9C6B3] bg-white p-2 font-normal text-[12px] outline-none focus:border-[#526B37]"
          />
        </label>

        <label className="block text-[11px] font-bold text-[#5c5a4e] mb-4">
          Message
          <textarea
            required minLength={2} maxLength={10000} rows={8}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Write your post here..."
            className="block w-full mt-1 border border-[#C9C6B3] bg-white p-2 font-normal text-[12px] outline-none focus:border-[#526B37] resize-y"
          />
        </label>

        {error && (
          <p role="alert" className="text-[11px] text-red-700 bg-red-50 border border-red-200 p-2 mb-3">
            {error}
          </p>
        )}

        <div className="flex gap-2">
          <button
            type="submit" disabled={loading}
            className="bg-[#526B37] border border-[#29451F] px-4 py-2 text-[12px] font-bold text-[#F1EFDF] hover:bg-[#29451F] disabled:opacity-50"
          >
            {loading ? 'Publishing...' : 'Publish Topic'}
          </button>

          <button
            type="button" onClick={onCancel}
            className="border border-[#C9C6B3] px-4 py-2 text-[12px] text-[#5c5a4e] hover:bg-[#E7E4D2]"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
