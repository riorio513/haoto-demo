"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import AppShell from "@/components/AppShell";
import { useDemo } from "@/lib/demoStore";

export default function AppGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { loggedIn } = useDemo();
  const router = useRouter();

  useEffect(() => {
    if (!loggedIn) router.replace("/login");
  }, [loggedIn, router]);

  if (!loggedIn) return null;

  return <AppShell hasNotification={false}>{children}</AppShell>;
}
