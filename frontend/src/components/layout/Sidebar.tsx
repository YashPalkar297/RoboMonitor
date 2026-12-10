import robotlogo from '../../assets/robomonitor.webp'  
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Bot,
  Activity,
  History,
  Settings,
} from 'lucide-react'

// Define the props that Sidebar receives
type SidebarProps = {
  isCollapsed: boolean
}

function Sidebar({ isCollapsed }: SidebarProps) {
  const navigation = [
    { name: 'Overview', path: '/', icon: LayoutDashboard },
    { name: 'Robot Status', path: '/robot-status', icon: Bot },
    { name: 'Telemetry', path: '/telemetry', icon: Activity },
    { name: 'Activity Logs', path: '/activity-logs', icon: History },
    { name: 'Settings', path: '/settings', icon: Settings },
  ]

  return (
    <aside
      className={`sticky top-0 flex h-screen shrink-0 flex-col border-r border-slate-200 bg-white transition-all duration-300 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Branding */}
      

<div
  className={`flex h-16 shrink-0 items-center border-b border-slate-100 ${
    isCollapsed ? 'justify-center px-2' : 'gap-3 px-5'
  }`}
>
  <img
    src={robotlogo}
    alt="RoboMonitor logo"
    className="h-10 w-10 shrink-0 rounded-full object-cover"
  />

  {!isCollapsed && (
    <h1 className="text-xl font-bold text-slate-800">
      Robo<span className="text-blue-600">Monitor</span>
    </h1>
  )}
</div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2.5 px-3 py-7">
        {navigation.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.name}
              to={item.path}
              title={isCollapsed ? item.name : undefined}
              className={({ isActive }) =>
             `flex min-h-11 w-full items-center gap-4 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`
              }
            >
              <Icon size={20} />
              {!isCollapsed && <span>{item.name}</span>}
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

          {!isCollapsed && (
            <div>
              <p className="text-sm font-semibold text-slate-800">
                Lab Operator
              </p>
              <p className="text-xs text-slate-500">
                Robotics Lab
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
