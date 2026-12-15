import robotlogo from '../../assets/robomonitor.webp'
import { useLocation } from 'react-router-dom'
import { Menu, Bell } from 'lucide-react'

type HeaderProps = {
  onToggleSidebar: () => void
  isMobile: boolean
}

function Header({ onToggleSidebar, isMobile }: HeaderProps) {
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
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
      {/* Left section */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-600 transition-all duration-200 hover:bg-slate-100 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          aria-label={isMobile ? 'Open navigation menu' : 'Toggle sidebar'}
        >
          <Menu size={20} />
        </button>
<div className="flex min-w-0 items-center gap-2">
  {/* Logo visible on mobile */}
  <img
    src={robotlogo}
    alt="RoboMonitor"
    className="h-8 w-8 shrink-0 rounded-full object-cover md:hidden"
  />

  <div className="min-w-0">
    <h1 className="truncate text-lg font-bold text-slate-800 sm:text-xl">
      {pageTitle}
    </h1>

    <p className="hidden text-xs text-slate-500 sm:block">
      Welcome to RoboMonitor
    </p>
  </div>
</div>
      </div>

      {/* Right section */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-4 lg:gap-6">
        <div className="flex flex-col items-end gap-1">
          <span className="text-xs font-semibold text-slate-700 sm:text-sm">
            ROBO-01
          </span>

          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            <span className="hidden text-xs font-medium text-green-600 sm:inline">
              Connected
            </span>
          </div>
        </div>

        <button
          className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100"
          aria-label="Notifications"
        >
          <Bell size={20} />
        </button>

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
          Y
        </div>
      </div>
    </header>
  )
}

export default Header
