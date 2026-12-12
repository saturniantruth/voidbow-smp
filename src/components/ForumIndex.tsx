import { MessageSquare, Lock } from 'lucide-react';
import { forumSections, announcements, siteSettings, type Topic } from '@/config';
import { Breadcrumbs } from '@/components/Chrome';

function AnnouncementBox() {
  return (
    <div className="border border-[#C9C6B3] bg-[#E7E4D2] p-3 mb-3">
      <div className="text-[12px] leading-relaxed text-[#5c5a4e]">
        {siteSettings.welcomeMessage}
      </div>

      {announcements.length > 0 && (
        <ul className="mt-3 pt-2 border-t border-[#C9C6B3] space-y-1">
          {announcements.map((a, i) => (
            <li key={i} className="text-[11px] leading-snug">
              <span className="font-bold text-[#8a4a2a]">{a.title}</span>
              <span className="text-[#777568]"> — {a.date}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function ForumIndex({
  onOpenTopic,
  onNavigate,
}: {
  onOpenTopic: (topic: Topic) => void;
  onNavigate: (page: string) => void;
}) {
  return (
    <div>
      <Breadcrumbs
        trail={[{ label: 'Forum Index', page: null }]}
        onNavigate={onNavigate}
      />
      <AnnouncementBox />

      {forumSections.map((section) => (
        <div key={section.id} className="mb-4">
          <div className="bg-[#29451F] border border-[#1d3315] border-b-0 px-3 py-1.5">
            <h2 className="text-[12px] font-bold text-[#F1EFDF]">
              {section.name}
            </h2>
            <p className="text-[10px] text-[#9DB184]">{section.description}</p>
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
                <th className="border border-[#C9C6B3] px-2 py-1 w-56 text-left font-normal">
                  Last Post
                </th>
              </tr>
            </thead>
            <tbody>
              {section.topics.map((topic, i) => (
                <tr key={topic.id} className={i % 2 === 0 ? 'bg-[#F1EFDF]' : 'bg-[#E7E4D2]'}>
                  <td className="border border-[#C9C6B3] px-2 py-1.5 text-center align-middle">
                    {topic.locked ? (
                      <Lock size={14} className="inline text-[#8a6a2a]" />
                    ) : (
                      <MessageSquare
                        size={14}
                        className="inline text-[#667C49]"
                      />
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
                      {topic.replies} replies &middot; {topic.views} views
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
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
