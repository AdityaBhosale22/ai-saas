"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useClerk, useUser } from "@clerk/nextjs";
import {
  LogOutIcon,
  MenuIcon,
  LayoutDashboardIcon,
  Share2Icon,
  UploadIcon,
  ImageIcon,
} from "lucide-react";

const sidebarItems = [
  { href: "/home", icon: LayoutDashboardIcon, label: "Home Page" },
  { href: "/social-share", icon: Share2Icon, label: "Social Share" },
  { href: "/video-upload", icon: UploadIcon, label: "Video Upload" },
  { href: "/product-studio", icon: ImageIcon, label: "Product Studio" },
];

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { signOut } = useClerk();
  const { user } = useUser();

  const handleLogoClick = () => {
    router.push("/");
  };

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <div className="drawer lg:drawer-open">
      <input
        id="sidebar-drawer"
        type="checkbox"
        className="drawer-toggle"
        checked={sidebarOpen}
        onChange={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* MAIN CONTENT AREA */}
      <div className="drawer-content flex flex-col min-h-screen bg-base-200">
        
        {/* TOP NAVIGATION BAR */}
        <header className="w-full bg-base-100 navbar shadow-sm sticky top-0 z-30 px-4 sm:px-6 lg:px-8 h-16">
          <div className="flex-none lg:hidden">
            <label
              htmlFor="sidebar-drawer"
              className="btn btn-square btn-ghost"
            >
              <MenuIcon className="w-6 h-6" />
            </label>
          </div>
          
          <div className="flex-1 px-4 lg:hidden">
            <Link href="/" onClick={handleLogoClick}>
              <span className="font-bold text-lg tracking-tight">PixelPrep</span>
            </Link>
          </div>

          <div className="flex-1 hidden lg:flex justify-end items-center gap-4">
            {/* Desktop Header Content (User Profile) */}
            {user && (
              <div className="flex items-center gap-3">
                 <div className="text-right hidden md:block">
                    <p className="text-sm font-semibold text-base-content leading-none">
                        {user.fullName || user.username}
                    </p>
                    <p className="text-xs text-base-content/60 mt-1">
                        {user.primaryEmailAddress?.emailAddress}
                    </p>
                 </div>
                <div className="dropdown dropdown-end">
                  <div
                    tabIndex={0}
                    role="button"
                    className="btn btn-ghost btn-circle avatar ring ring-base-200 ring-offset-2"
                  >
                    <div className="w-10 rounded-full">
                      <img
                        src={user.imageUrl}
                        alt="User Avatar"
                      />
                    </div>
                  </div>
                  <ul
                    tabIndex={0}
                    className="mt-3 z-[1] p-2 shadow-lg menu menu-sm dropdown-content bg-base-100 rounded-box w-52 border border-base-200"
                  >
                    <li>
                      <button onClick={handleSignOut} className="text-error hover:bg-error/10">
                        <LogOutIcon className="h-4 w-4 mr-2" />
                        Sign Out
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-grow p-6 lg:p-10 max-w-7xl mx-auto w-full">
            {/* We add a subtle fade-in animation to all page transitions */}
            <div className="animate-in fade-in zoom-in-95 duration-300">
                {children}
            </div>
        </main>
      </div>

      {/* SIDEBAR (Drawer Side) */}
      <div className="drawer-side z-40">
        <label htmlFor="sidebar-drawer" className="drawer-overlay"></label>
        
        <aside className="bg-neutral text-neutral-content w-72 h-full flex flex-col">
          
          {/* Sidebar Logo Area */}
          <div className="h-16 flex items-center px-6 bg-neutral-focus/50 border-b border-white/10">
            <div onClick={handleLogoClick} className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
               <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-content">
                    <ImageIcon className="w-5 h-5" />
               </div>
               <span className="text-xl font-bold tracking-wide text-white">PixelPrep</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex-grow py-6 px-4 overflow-y-auto">
             <div className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-4 px-2">
                Menu
             </div>
            <ul className="menu space-y-1">
              {sidebarItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                        isActive
                          ? "bg-primary text-white shadow-md font-medium"
                          : "text-neutral-content/70 hover:bg-white/10 hover:text-white"
                      }`}
                      onClick={() => setSidebarOpen(false)}
                    >
                      <item.icon className={`w-5 h-5 ${isActive ? "text-white" : "group-hover:text-white transition-colors"}`} />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          
          {/* Sidebar Footer */}
          <div className="p-4 border-t border-white/10 bg-black/20">
             <Link 
                href="/video-upload" 
                className="btn btn-outline btn-primary w-full gap-2 group"
                onClick={() => setSidebarOpen(false)}
             >
                <UploadIcon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                New Upload
             </Link>
          </div>

        </aside>
      </div>
    </div>
  );
}