import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/layout/Sidebar'
import Header from './components/layout/Header'
import Overview from './pages/Overview'



function RobotStatus() {
  return <h1 className="text-2xl font-bold">Robot Status</h1>
}

function Telemetry() {
  return <h1 className="text-2xl font-bold">Telemetry</h1>
}

function ActivityLogs() {
  return <h1 className="text-2xl font-bold">Activity</h1>
}

function Settings() {
  return <h1 className="text-2xl font-bold">Settings</h1>
}

function App() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  return (
   <BrowserRouter>
  <div className="flex min-h-screen bg-slate-50">
    <Sidebar isCollapsed={isCollapsed} />

    <main className="min-w-0 flex-1">
      <Header
        onToggleSidebar={() => setIsCollapsed(!isCollapsed)}
      />

      <div className="p-6">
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
