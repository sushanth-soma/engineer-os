"use client";

import Link from "next/link"
import {
  LayoutDashboard,
  Settings,
  BookOpen,
  Brain,
  Code2,
  Layers,
  Target,
  BarChart3,
  Users,
  PlaySquare,
  MessageSquare,
  GraduationCap,
  ShieldCheck,
  Rocket,
  LogOut,
  Menu,
  X,
  Search,
  ChevronRight,
} from "lucide-react"

import { cn } from "@/lib/utils"

const navItems = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "My Roadmap", href: "/roadmap", icon: Layers },
  { title: "Learn", href: "/learn", icon: BookOpen },
  { title: "DSA Practice", href: "/practice", icon: Code2 },
  { title: "LLD Studio", href: "/lld", icon: Brain },
  { title: "System Design Lab", href: "/system-design", icon: Layers },
  { title: "CS Fundamentals", href: "/cs-fundamentals", icon: GraduationCap },
  { title: "Engineering Thinking", href: "/engineering-thinking", icon: Target },
  { title: "Projects", href: "/projects", icon: Rocket },
  { title: "Revision Center", href: "/revision", icon: ShieldCheck },
  { title: "Resource Library", href: "/resources", icon: BookOpen },
  { title: "Interview Prep", href: "/interview-prep", icon: MessageSquare },
  { title: "Analytics", href: "/analytics", icon: BarChart3 },
]

export function Sidebar({ className }: { className?: string }) {
  return (
    <nav
      className={cn(
        "sticky top-0 z-40 flex h-full w-72 flex-col border-r border-input bg-background/50 backdrop-blur-lg px-4 pt-6",
        className
      )}
      aria-label="Main navigation"
    >
      <div className="flex flex-col gap-1 mb-4">
        <Link href="/dashboard" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-accent-foreground bg-accent">
          <LayoutDashboard className="h-5 w-5" />
          <span>Dashboard</span>
        </Link>
        {navItems.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            <item.icon className="h-5 w-5" />
            <span>{item.title}</span>
          </Link>
        ))}
      </div>

      <div className="mt-auto border-t border-input pt-4">
        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
        >
          <Settings className="h-5 w-5" />
          <span>Settings</span>
        </Link>
        <button className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors" onClick={() => {}}>
          <LogOut className="h-5 w-5" />
          <span>Sign out</span>
        </button>
      </div>
    </nav>
  )
}

export function MobileSidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 bg-background/80 backdrop-blur-md transition-opacity",
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 h-full w-[256px] transform transition-transform bg-background border-r border-input shadow-2xl",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between px-4 py-4 border-b border-input">
          <h2 className="text-lg font-semibold">ENGINEER OS</h2>
          <button
            onClick={onClose}
            className="rounded-md p-1 text-muted-foreground hover:bg-accent"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex flex-col gap-1 p-4">
          {[
            { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
            ...navItems,
          ].map((item) => (
            <Link
              key={item.title}
              href={item.href}
              onClick={onClose}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <item.icon className="h-5 w-5" />
              <span>{item.title}</span>
            </Link>
          ))}
        </div>
        <div className="mt-auto border-t border-input p-4">
          <Link
            href="/settings"
            onClick={onClose}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            <Settings className="h-5 w-5" />
            <span>Settings</span>
          </Link>
        </div>
      </div>
    </>
  )
}

export function Topbar({ user, onMenuClick, onSearchClick }: { user?: any; onMenuClick?: () => void; onSearchClick?: () => void }) {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b border-input bg-background/80 backdrop-blur-md px-4">
      <button
        onClick={onMenuClick}
        className="rounded-md p-2 text-muted-foreground hover:bg-accent"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search lessons, notes, resources…"
            className="h-9 w-full rounded-md border border-input bg-background px-3 pl-9 text-sm ring-offset-background focus:ring-1 focus:ring-ring"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onSearchClick}
          className="rounded-md p-2 text-muted-foreground hover:bg-accent"
          aria-label="Search"
        >
          <Search className="h-4 w-4" />
        </button>
        <div className="relative">
          <button className="flex h-9 w-9 items-center justify-center rounded-full border border-input bg-background text-sm font-medium text-muted-foreground hover:bg-accent">
            {user?.email ? user.email[0].toUpperCase() : "U"}
          </button>
        </div>
      </div>
    </header>
  )
}
