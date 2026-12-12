import { siteSettings, navigationLinks, userLinks, footerMessage } from '@/config';

// This file renders the header, navigation bar, breadcrumbs and footer.
// All text comes from the settings file — no wording is hard-coded here.

export function Header() {
  return (
    <div className="border border-[#1d3315] bg-[#29451F] border-b-4 border-b-[#1d3315] px-4 py-4">
      <div>
        <h1 className="font-bold text-[20px] leading-tight text-[#F1EFDF] tracking-tight">
          {siteSettings.siteName}
        </h1>
        <p className="text-[11px] text-[#9DB184] mt-0.5">
          {siteSettings.siteSubtitle}
        </p>
      </div>
    </div>
  );
}

export function NavBar({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <nav className="flex items-center justify-between bg-[#526B37] border border-[#1d3315] border-t-0 px-3 py-1.5">
      <ul className="flex items-center gap-4 flex-wrap">
        {navigationLinks.map((link) => (
          <li key={link.page + link.label}>
            <button
              onClick={() => onNavigate(link.page)}
              className="text-[11px] text-[#EFE9C8] hover:text-white hover:underline"
            >
              {link.label}
            </button>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-3">
        <button
          onClick={() => onNavigate('login')}
          className="text-[11px] text-[#EFE9C8] hover:text-white hover:underline"
        >
          {userLinks.loginLabel}
        </button>
        <button
          onClick={() => onNavigate('register')}
          className="text-[11px] text-[#EFE9C8] hover:text-white hover:underline"
        >
          {userLinks.registerLabel}
        </button>
      </div>
    </nav>
  );
}

export function Breadcrumbs({
  trail,
  onNavigate,
}: {
  trail: { label: string; page: string | null }[];
  onNavigate: (page: string) => void;
}) {
  return (
    <div className="text-[11px] text-[#777568] py-1.5">
      {trail.map((item, i) => (
        <span key={i}>
          {i > 0 && <span className="mx-1 text-[#C9C6B3]">&raquo;</span>}
          {item.page ? (
            <button
              onClick={() => onNavigate(item.page as string)}
              className="text-[#41668A] hover:underline"
            >
              {item.label}
            </button>
          ) : (
            <span>{item.label}</span>
          )}
        </span>
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <div className="border border-[#C9C6B3] border-t-0 bg-[#E7E4D2] px-4 py-3 text-center">
      <p className="text-[10px] leading-relaxed text-[#777568]">
        {footerMessage}
      </p>
      <p className="text-[10px] text-[#9a988c] mt-1">
        Powered by the community &middot; All times are UTC
      </p>
    </div>
  );
}
