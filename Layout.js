
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Box, Library, Pencil, Wind, Settings } from "lucide-react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from "@/components/ui/sidebar"; // Assuming these components are located here

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  
  const navItems = [
    { name: "Simulator", path: createPageUrl("Simulator"), icon: Box },
    { name: "Library", path: createPageUrl("Library"), icon: Library },
    { name: "Editor", path: createPageUrl("Editor"), icon: Pencil },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950">
        <style>{`
          :root {
            --primary: #3B82F6;
            --primary-dark: #2563EB;
            --accent: #06B6D4;
            --bg-dark: #0A1929;
            --bg-darker: #050B14;
            --glass: rgba(15, 23, 42, 0.7);
          }
          
          body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            overflow-x: hidden;
          }
          
          .glass-panel {
            background: var(--glass);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.1);
          }
          
          .glow {
            box-shadow: 0 0 30px rgba(59, 130, 246, 0.3);
          }
          
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
          
          .animate-float {
            animation: float 3s ease-in-out infinite;
          }

          @keyframes shimmer {
            0% { background-position: -1000px 0; }
            100% { background-position: 1000px 0; }
          }
        `}</style>

        <Sidebar className="border-r border-white/10 hidden md:flex">
          <SidebarHeader className="border-b border-white/10 p-6">
            <Link to={createPageUrl("Simulator")} className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500 blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
                <div className="relative w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                  <Wind className="w-7 h-7 text-white" />
                </div>
              </div>
              <div>
                <h2 className="text-xl font-bold text-white tracking-tight">OrigamiPhysics</h2>
                <p className="text-xs text-slate-400">3D Simulation Lab</p>
              </div>
            </Link>
          </SidebarHeader>
          
          <SidebarContent className="p-4">
            <SidebarGroup>
              <SidebarGroupLabel className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 py-2 mb-2">
                Navigation
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="space-y-2">
                  {navItems.map((item) => (
                    <SidebarMenuItem key={item.name}> {/* Corrected key from item.title to item.name */}
                      <SidebarMenuButton 
                        asChild 
                        className={`hover:bg-blue-500/10 hover:text-blue-400 transition-all duration-200 rounded-xl ${
                          isActive(item.path) ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30 shadow-lg' : 'text-slate-400'
                        }`}
                      >
                        <Link to={item.path} className="flex items-center gap-3 px-4 py-3">
                          <item.icon className="w-5 h-5" />
                          <span className="font-medium">{item.name}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup className="mt-6">
              <SidebarGroupLabel className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 py-2 mb-2">
                Features
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <div className="px-4 py-3 space-y-3 text-sm">
                  <div className="flex items-center gap-2 text-slate-400">
                    <div className="w-2 h-2 rounded-full bg-green-400" />
                    <span>Real-time Physics</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400">
                    <div className="w-2 h-2 rounded-full bg-blue-400" />
                    <span>3D Folding</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400">
                    <div className="w-2 h-2 rounded-full bg-purple-400" />
                    <span>Pattern Editor</span>
                  </div>
                </div>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="border-t border-white/10 p-4">
            <div className="px-4 py-3 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-white/10">
              <p className="text-xs text-slate-400 mb-1">Powered by</p>
              <p className="text-sm font-semibold text-white">Three.js & Physics Engine</p>
            </div>
          </SidebarFooter>
        </Sidebar>

        <main className="flex-1 flex flex-col min-w-0">
          <header className="md:hidden bg-slate-900/80 backdrop-blur-xl border-b border-white/10 px-4 py-3 sticky top-0 z-50">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="hover:bg-white/10 p-2 rounded-lg transition-colors duration-200" />
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                  <Wind className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-lg font-bold text-white">OrigamiPhysics</h1>
              </div>
            </div>
          </header>

          <div className="flex-1 overflow-auto">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
