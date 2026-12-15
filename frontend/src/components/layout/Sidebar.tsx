
import robotlogo from '../../assets/robomonitor.webp'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Bot,
  Activity,
  History,
  Settings,
  X,
} from 'lucide-react'

type SidebarProps = {
  isCollapsed: boolean
  isMobileOpen: boolean
  onCloseMobile: () => void
}

function Sidebar({
  isCollapsed,
  isMobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const navigation = [
    { name: 'Overview', path: '/', icon: LayoutDashboard },
    { name: 'Robot Status', path: '/robot-status', icon: Bot },
    { name: 'Telemetry', path: '/telemetry', icon: Activity },
    { name: 'Activity Logs', path: '/activity-logs', icon: History },
    { name: 'Settings', path: '/settings', icon: Settings },
  ]

  return (
    <>
      {/* Mobile backdrop */}
      {isMobileOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex h-screen flex-col
          border-r border-slate-200 bg-white
          transition-all duration-300
          md:sticky md:top-0 md:z-20 md:translate-x-0
          ${isCollapsed ? 'md:w-20' : 'md:w-64'}
          w-64
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        {/* Branding */}
        <div
          className={`flex h-16 shrink-0 items-center border-b border-slate-100 ${
            isCollapsed ? 'justify-center px-2' : 'justify-between gap-3 px-5'
          }`}
        >
          <div className="flex min-w-0 items-center gap-3">
            <img
              src={robotlogo}
              alt="RoboMonitor logo"
              className="h-10 w-10 shrink-0 rounded-full object-cover"
            />

            <h1 className={`${isCollapsed ? 'md:hidden' : ''} truncate text-xl font-bold text-slate-800`}>
              Robo<span className="text-blue-600">Monitor</span>
            </h1>
          </div>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 md:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2.5 overflow-y-auto px-3 py-7">
          {navigation.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.name}
                to={item.path}
                title={isCollapsed ? item.name : undefined}
                onClick={onCloseMobile}
                className={({ isActive }) =>
                  `flex min-h-11 w-full items-center gap-4 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`
                }
              >
                <Icon size={20} />
                <span className={isCollapsed ? 'md:hidden' : ''}>
                  {item.name}
                </span>
              </NavLink>
            )
          })}
        </nav>

        {/* Profile */}
        <div className="border-t border-slate-100 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
              Y
            </div>

            <div className={isCollapsed ? 'md:hidden' : ''}>
              <p className="text-sm font-semibold text-slate-800">
                Lab Operator
              </p>
              <p className="text-xs text-slate-500">
                Robotics Lab
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
