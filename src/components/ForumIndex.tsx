
import { MessageSquare, Lock } from 'lucide-react';
import type { Topic } from '@/config';
import { Breadcrumbs } from '@/components/Chrome';

type ForumSection = {
  id: string;
  name: string;
  description: string;
  topics: Topic[];
};

export function ForumIndex({
  sections,
  canPost,
  onOpenTopic,
  onNavigate,
  onCreateTopic,
}: {
  sections: ForumSection[];
  canPost: boolean;
  onOpenTopic: (topic: Topic) => void;
  onNavigate: (page: string) => void;
  onCreateTopic: (sectionId: string) => void;
}) {
  return (
    <div>
      <Breadcrumbs
        trail={[{ label: 'Forum Index', page: null }]}
        onNavigate={onNavigate}
      />

      <div className="border border-[#C9C6B3] bg-[#E7E4D2] p-3 mb-3">
        <div className="text-[12px] leading-relaxed text-[#5c5a4e]">
          Welcome to the voidbow smp community forums! Please read the rules before posting, be kind to fellow players, and have fun. Enjoy your stay!
        </div>
      </div>

      {sections.map((section) => (
        <div key={section.id} className="mb-4">
          <div className="bg-[#29451F] border border-[#1d3315] border-b-0 px-3 py-1.5 flex justify-between items-center gap-2">
            <div>
              <h2 className="text-[12px] font-bold text-[#F1EFDF]">
                {section.name}
              </h2>
              <p className="text-[10px] text-[#9DB184]">
                {section.description}
              </p>
            </div>

            {section.id !== 'announcements' && canPost && (
              <button
                onClick={() => onCreateTopic(section.id)}
                className="shrink-0 border border-[#9DB184] px-2 py-1 text-[10px] text-[#F1EFDF] hover:bg-[#526B37]"
              >
                + New Topic
              </button>
            )}

            {section.id !== 'announcements' && !canPost && (
              <button
                onClick={() => onNavigate('login')}
                className="shrink-0 text-[10px] text-[#EFE9C8] hover:underline"
              >
                Log in to post
              </button>
            )}
          </div>

          <table className="w-full border border-[#C9C6B3] border-collapse">
            <thead>
              <tr className="bg-[#d3d0bd] text-[10px] text-[#5c5a4e]">
                <th className="border border-[#C9C6B3] px-2 py-1 w-8 text-center font-normal">
                  &nbsp;
                </th>
                <th className="border border-[#C9C6B3] px-2 py-1 text-left font-normal">
                  Topics
                </th>
                <th className="border border-[#C9C6B3] px-2 py-1 w-12 text-center font-normal">
                  Posts
                </th>
                <th className="border border-[#C9C6B3] px-2 py-1 w-14 text-center font-normal">
                  Views
                </th>
                <th className="border border-[#C9C6B3] px-2 py-1 w-56 text-left font-normal hidden sm:table-cell">
                  Last Post
                </th>
              </tr>
            </thead>

            <tbody>
              {section.topics.length === 0 ? (
                <tr className="bg-[#F1EFDF]">
                  <td
                    colSpan={5}
                    className="border border-[#C9C6B3] px-2 py-4 text-center text-[11px] text-[#999]"
                  >
                    No topics yet. Be the first to post!
                  </td>
                </tr>
              ) : (
                section.topics.map((topic, i) => (
                  <tr
                    key={topic.id}
                    className={i % 2 === 0 ? 'bg-[#F1EFDF]' : 'bg-[#E7E4D2]'}
                  >
                    <td className="border border-[#C9C6B3] px-2 py-1.5 text-center align-middle">
                      {topic.locked ? (
                        <Lock size={14} className="inline text-[#8a6a2a]" />
                      ) : (
                        <MessageSquare size={14} className="inline text-[#667C49]" />
                      )}
                    </td>

                    <td className="border border-[#C9C6B3] px-2 py-1.5">
                      <button
                        onClick={() => onOpenTopic(topic)}
                        className="block text-left text-[12px] text-[#41668A] hover:underline"
                      >
                        {topic.title}
                      </button>
                      <span className="block text-[10px] text-[#777568] mt-0.5">
                        by {topic.author}
                      </span>
                      <span className="block text-[10px] text-[#999] mt-0.5 sm:hidden">
                        {topic.replies} replies · {topic.views} views
                      </span>
                    </td>

                    <td className="border border-[#C9C6B3] px-2 py-1.5 text-center text-[11px] text-[#5c5a4e] hidden sm:table-cell">
                      {topic.replies}
                    </td>

                    <td className="border border-[#C9C6B3] px-2 py-1.5 text-center text-[11px] text-[#5c5a4e] hidden sm:table-cell">
                      {topic.views}
                    </td>

                    <td className="border border-[#C9C6B3] px-2 py-1.5 text-[10px] text-[#777568] hidden sm:table-cell">
                      {topic.lastPostDate}
                      <span className="block text-[#41668A]">
                        by {topic.lastPostBy}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
