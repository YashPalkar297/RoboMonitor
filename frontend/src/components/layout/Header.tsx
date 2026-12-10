
import { useLocation } from 'react-router-dom'
import { Menu, Bell } from 'lucide-react'

type HeaderProps = {
  onToggleSidebar: () => void
}

function Header({ onToggleSidebar }: HeaderProps) {
  const location = useLocation()

  const pageTitles: Record<string, string> = {
    '/': 'Overview',
    '/robot-status': 'Robot Status',
    '/telemetry': 'Telemetry',
    '/activity-logs': 'Activity Logs',
    '/settings': 'Settings',
  }

  const pageTitle = pageTitles[location.pathname] ?? 'Overview'

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-8">
      {/* Left section */}
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition-all duration-200 hover:bg-slate-100 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          aria-label="Toggle sidebar"
        >
          <Menu size={20} />
        </button>

        <div>
          <h1 className="text-xl font-bold text-slate-800">
            {pageTitle}
          </h1>
          <p className="text-xs text-slate-500">
            Welcome to RoboMonitor
          </p>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-6">
        {/* Robot information */}
        <div className="flex flex-col items-end gap-1">
          <span className="text-sm font-semibold text-slate-700">
            ROBO-01
          </span>

          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            <span className="text-xs font-medium text-green-600">
              Connected
            </span>
          </div>
        </div>

        {/* Notifications */}
        <button
          className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100"
          aria-label="Notifications"
        >
          <Bell size={21} />
        </button>

        {/* User profile */}
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
          Y
        </div>
      </div>
    </header>
  )
}

export default Header
