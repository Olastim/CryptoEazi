'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bot, LayoutDashboard, Newspaper, Wallet } from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
} from '@/components/ui/sidebar';
import { CryptoEaziLogo } from '@/components/icons';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, tooltip: 'Dashboard' },
  { href: '/portfolio', label: 'Portfolio', icon: Wallet, tooltip: 'Portfolio' },
  { href: '/news', label: 'News', icon: Newspaper, tooltip: 'News' },
  { href: '/predict', label: 'AI Predict', icon: Bot, tooltip: 'AI Price Prediction' },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Do not render layout for the landing page
  if (pathname === '/') {
    return <>{children}</>;
  }

  return (
    <SidebarProvider>
      <Sidebar collapsible='icon'>
        <SidebarHeader className="group-data-[collapsible=icon]:-ml-1">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg text-sidebar-foreground">
            <CryptoEaziLogo className="w-8 h-8 text-primary" />
            <span className="group-data-[collapsible=icon]:hidden">CryptoEazi</span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith(item.href)}
                  tooltip={{ children: item.tooltip }}
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
