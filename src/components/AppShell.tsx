"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BrandMark } from "@/components/Illustrations";
import DemoBanner from "@/components/DemoBanner";
import { useDemo } from "@/lib/demoStore";

type NavItem = {
  href: string;
  label: string;
  icon: React.ReactNode;
  mobile: boolean;
  badge?: boolean;
};

function Icon({ name }: { name: string }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (name) {
    case "home":
      return (
        <svg {...common}>
          <path d="M3 11l9-8 9 8" />
          <path d="M5 10v10h14V10" />
        </svg>
      );
    case "leaf":
      return (
        <svg {...common}>
          <path d="M11 20A7 7 0 0 1 4 13c0-5 4-9 13-11 0 9-4 13-9 18Z" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 10h18M8 3v4M16 3v4" />
        </svg>
      );
    case "chat":
      return (
        <svg {...common}>
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    case "bell":
      return (
        <svg {...common}>
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      );
    case "user":
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
        </svg>
      );
    default:
      return null;
  }
}

export default function AppShell({
  children,
  hasNotification,
}: {
  children: React.ReactNode;
  hasNotification: boolean;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useDemo();

  const items: NavItem[] = [
    { href: "/", label: "ホーム", icon: <Icon name="home" />, mobile: true },
    {
      href: "/plants",
      label: "植物一覧",
      icon: <Icon name="leaf" />,
      mobile: true,
    },
    {
      href: "/calendar",
      label: "カレンダー",
      icon: <Icon name="calendar" />,
      mobile: false,
    },
    {
      href: "/notifications",
      label: "お知らせ",
      icon: <Icon name="bell" />,
      mobile: true,
      badge: true,
    },
    {
      href: "/chat",
      label: "AI園芸管理人",
      icon: <Icon name="chat" />,
      mobile: false,
    },
    {
      href: "/mypage",
      label: "マイページ",
      icon: <Icon name="user" />,
      mobile: false,
    },
  ];

  function handleLogout() {
    logout();
    router.push("/login");
  }

  return (
    <div className="app-shell">
      <header className="top-header">
        <Link href="/" className="brand">
          <span className="brand-mark">
            <BrandMark size={34} />
          </span>
          <span className="brand-title">葉音（体験版）</span>
        </Link>
        <div className="header-right">
          <button
            type="button"
            className="bell-btn"
            onClick={handleLogout}
            title="ログアウト"
            aria-label="ログアウト"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <path d="M16 17l5-5-5-5" />
              <path d="M21 12H9" />
            </svg>
          </button>
        </div>
      </header>

      <nav className="sidebar">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={
              "nav-item" +
              (pathname === item.href ? " active" : "")
            }
          >
            {item.icon}
            <span>{item.label}</span>
            {item.badge && hasNotification && <span className="dot-badge" />}
          </Link>
        ))}
      </nav>

      <main id="app-main">
        <div className="page">
          <DemoBanner />
          {children}
        </div>
      </main>

      <nav className="bottom-nav">
        {items
          .filter((i) => i.mobile)
          .map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                "nav-item" +
                (pathname === item.href ? " active" : "")
              }
            >
              {item.icon}
              <span>{item.label}</span>
              {item.badge && hasNotification && <span className="dot-badge" />}
            </Link>
          ))}
      </nav>
    </div>
  );
}
