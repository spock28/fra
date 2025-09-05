import { useState } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { cn } from "@/lib/utils"
import { Button } from "./ui/button"
import { ThemeToggle } from "./ui/theme-toggle"
import { useAuth } from "@/contexts/AuthContext"
import {
  Home,
  Map,
  FileText,
  BookOpen,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Globe,
  Users,
  BarChart3
} from "lucide-react"

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'FRA Atlas Map', href: '/atlas', icon: Map },
  { name: 'Reports & Data', href: '/reports', icon: FileText },
  { name: 'Schemes', href: '/schemes', icon: BookOpen },
  { name: 'Admin Panel', href: '/admin', icon: Settings, adminOnly: true },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const { logout, user } = useAuth()

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  const isAdmin = user?.role === 'Admin'

  return (
    <div className={cn(
      "fixed left-0 top-0 z-50 h-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-r border-slate-200/50 dark:border-slate-700/50 transition-all duration-300",
      collapsed ? "w-16" : "w-64"
    )}>
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="flex h-16 items-center justify-between px-4 border-b border-slate-200/50 dark:border-slate-700/50">
          {!collapsed && (
            <div className="flex items-center space-x-2">
              <Globe className="h-8 w-8 text-emerald-600" />
              <span className="text-lg font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
                FRA Atlas
              </span>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed(!collapsed)}
            className="h-8 w-8"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 p-4">
          {navigation.map((item) => {
            if (item.adminOnly && !isAdmin) return null
            
            const isActive = location.pathname === item.href
            const Icon = item.icon
            
            return (
              <Button
                key={item.name}
                variant={isActive ? "default" : "ghost"}
                className={cn(
                  "w-full justify-start h-12 transition-all duration-200",
                  collapsed ? "px-2" : "px-4",
                  isActive 
                    ? "bg-gradient-to-r from-emerald-500 to-blue-500 text-white shadow-lg" 
                    : "hover:bg-slate-100 dark:hover:bg-slate-800"
                )}
                onClick={() => navigate(item.href)}
              >
                <Icon className={cn("h-5 w-5", collapsed ? "" : "mr-3")} />
                {!collapsed && <span>{item.name}</span>}
              </Button>
            )
          })}
        </nav>

        {/* User section */}
        <div className="border-t border-slate-200/50 dark:border-slate-700/50 p-4 space-y-2">
          {!collapsed && user && (
            <div className="px-2 py-3 rounded-lg bg-slate-50 dark:bg-slate-800/50">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{user.name}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{user.role}</p>
            </div>
          )}
          
          <div className="flex items-center space-x-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size={collapsed ? "icon" : "sm"}
              onClick={handleLogout}
              className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              <LogOut className="h-4 w-4" />
              {!collapsed && <span className="ml-2">Logout</span>}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}