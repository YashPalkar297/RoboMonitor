
import {
  Wifi,
  Play,
  Square,
  AlertTriangle,
  BatteryCharging,
  Radio,
} from 'lucide-react'

function ActivityLogs() {
  return (
    <div className="space-y-6">

     
      {/* Activity List */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-800">
            Recent Activities
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Latest events from ROBO-01
          </p>
        </div>

        <div className="space-y-6">

          {/* Connected */}
          <div className="flex gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full ">
              <Wifi className="text-blue-700" size={20} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap justify-between gap-2">
                <h3 className="font-semibold text-slate-800">
                  Robot Connected
                </h3>
                <span className="text-xs text-slate-400">10:45 AM</span>
              </div>
              <p className="mt-1 text-sm text-slate-500">
                ROBO-01 successfully connected to the dashboard.
              </p>
              <span className="mt-2 inline-block rounded-full bg-purple-50 px-2.5 py-1 text-xs font-medium text-600">
                Success
              </span>
            </div>
          </div>

          {/* Movement Started */}
          <div className="flex gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
              <Play className="text-blue-700" size={20} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap justify-between gap-2">
                <h3 className="font-semibold text-slate-800">
                  Movement Started
                </h3>
                <span className="text-xs text-slate-400">10:42 AM</span>
              </div>
              <p className="mt-1 text-sm text-slate-500">
                Robot started its movement sequence.
              </p>
              <span className="mt-2 inline-block rounded-full bg-purple-50 px-2.5 py-1 text-xs font-medium text-600">
                Information
              </span>
            </div>
          </div>

          {/* Obstacle Detected */}
          <div className="flex gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full ">
              <AlertTriangle className="text-blue-700" size={20} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap justify-between gap-2">
                <h3 className="font-semibold text-slate-800">
                  Obstacle Detected
                </h3>
                <span className="text-xs text-slate-400">10:40 AM</span>
              </div>
              <p className="mt-1 text-sm text-slate-500">
                An object was detected 45 cm away from the robot.
              </p>
              <span className="mt-2 inline-block rounded-full bg-purple-50 px-2.5 py-1 text-xs font-medium text-600">
                Warning
              </span>
            </div>
          </div>

          {/* Battery Update */}
          <div className="flex gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full ">
              <BatteryCharging className="text-blue-700" size={20} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap justify-between gap-2">
                <h3 className="font-semibold text-slate-800">
                  Battery Level Updated
                </h3>
                <span className="text-xs text-slate-400">10:35 AM</span>
              </div>
              <p className="mt-1 text-sm text-slate-500">
                Current battery level is 82%.
              </p>
              <span className="mt-2 inline-block rounded-full bg-purple-50 px-2.5 py-1 text-xs font-medium text-600">
                Information
              </span>
            </div>
          </div>

          {/* Sensor Update */}
          <div className="flex gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
              <Radio className="text-blue-700" size={20} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap justify-between gap-2">
                <h3 className="font-semibold text-slate-800">
                  Sensor Reading Updated
                </h3>
                <span className="text-xs text-slate-400">10:30 AM</span>
              </div>
              <p className="mt-1 text-sm text-slate-500">
                Distance sensor reported a reading of 45 cm.
              </p>
              <span className="mt-2 inline-block rounded-full bg-purple-100 px-2.5 py-1 text-xs font-medium text-600">
                Information
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default ActivityLogs
