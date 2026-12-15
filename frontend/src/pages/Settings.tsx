
import { useState } from 'react'
import {
  Bot,
  Bell,
  Monitor,
  Info,
} from 'lucide-react'

function Settings() {
  const [notifications, setNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  return (
    <div className="space-y-6">

   

      {/* Robot Configuration */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <Bot className="text-blue-600" size={24} />
          <h2 className="text-lg font-semibold text-slate-800">
            Robot Configuration
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-600">
              Robot ID
            </label>
            <input
              type="text"
              value="ROBO-01"
              readOnly
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-700 outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-600">
              Robot Name
            </label>
            <input
              type="text"
              defaultValue="Autonomous Robot"
              className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-slate-700 outline-none focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <Bell className="text-blue-600" size={24} />
          <div>
            <h2 className="text-lg font-semibold text-slate-800">
              Notifications
            </h2>
            <p className="text-sm text-slate-500">
              Manage robot alerts and notifications.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-medium text-slate-700">
              Enable Notifications
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Receive alerts about robot activity.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setNotifications(!notifications)}
            aria-pressed={notifications}
            className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
              notifications ? 'bg-blue-600' : 'bg-slate-300'
            }`}
          >
            <span
              className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                notifications ? 'translate-x-1' : 'translate-x--1'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Display Preferences */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <Monitor className="text-blue-600" size={24} />
          <div>
            <h2 className="text-lg font-semibold text-slate-800">
              Display Preferences
            </h2>
            <p className="text-sm text-slate-500">
              Customize your dashboard appearance.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-medium text-slate-700">
              Dark Mode
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Toggle your display preference.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-pressed={darkMode}
            className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
              darkMode ? 'bg-blue-600' : 'bg-slate-300'
            }`}
          >
            <span
              className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                darkMode ? 'translate-x-1' : 'translate-x--4'
              }`}
            />
          </button>
        </div>
      </div>

      {/* System Information */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-3">
          <Info className="text-blue-600" size={24} />
          <h2 className="text-lg font-semibold text-slate-800">
            System Information
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm text-slate-500">Application</p>
            <p className="mt-1 font-semibold text-slate-800">
              RoboMonitor
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Version</p>
            <p className="mt-1 font-semibold text-slate-800">
              1.0.0
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Robot ID</p>
            <p className="mt-1 font-semibold text-slate-800">
              ROBO-01
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Connection</p>
            <p className="mt-1 font-semibold text-green-600">
              Connected
            </p>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Settings

