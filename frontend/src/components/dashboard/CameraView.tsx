
import { Camera, WifiOff } from 'lucide-react'

function CameraView() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">
            Live Camera
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Real-time view from the robot camera
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full  px-3 py-1.5">
          <span className="h-2 w-2 rounded-full bg-red-500" />
          <span className="text-xs font-medium text-red-600">
            Disconnected
          </span>
        </div>
      </div>

      {/* Camera Preview */}
      <div className="flex aspect-video flex-col items-center justify-center rounded-xl bg-slate-900 text-white">
        <Camera size={42} className="mb-3 text-slate-400" />

        <p className="text-sm font-medium">
          Camera feed unavailable
        </p>

        <p className="mt-1 text-xs text-slate-400">
          Connect a camera source to start live viewing.
        </p>

        <div className="mt-4 flex items-center gap-2 rounded-lg bg-slate-800 px-3 py-2">
          <WifiOff size={15} className="text-slate-400" />
          <span className="text-xs text-slate-300">
            No camera source configured
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
        <span>Robot ID: ROBO-01</span>
        <span>Camera: Not available</span>
      </div>
    </div>
  )
}

export default CameraView
