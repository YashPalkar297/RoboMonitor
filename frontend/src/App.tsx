import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/layout/Sidebar'
import Header from './components/layout/Header'
import Overview from './pages/Overview'
import Telemetry from './pages/Telemetry'
import RobotStatus from './pages/RobotStatus'
import ActivityLogs from './pages/ActivityLogs'
import Settings from './pages/Settings'


function App() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-slate-50">
        <Sidebar
          isCollapsed={isCollapsed}
          isMobileOpen={isMobileOpen}
          onCloseMobile={() => setIsMobileOpen(false)}
        />

        <main className="min-w-0 flex-1">
          <Header
            isMobile={true}
            onToggleSidebar={() => {
              setIsMobileOpen((previous) => !previous)
              setIsCollapsed((previous) => !previous)
            }}
          />

          <div className="p-4 sm:p-6">
            <Routes>
              <Route path="/" element={<Overview />} />
              <Route path="/robot-status" element={<RobotStatus />} />
              <Route path="/telemetry" element={<Telemetry />} />
              <Route path="/activity-logs" element={<ActivityLogs />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  )
}


export default App
