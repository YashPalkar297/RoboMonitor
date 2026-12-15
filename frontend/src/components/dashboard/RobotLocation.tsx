
import { Bot } from 'lucide-react'

function RobotLocation() {
  // Temporary simulated coordinates
  const robotX = 40
  const robotY = 60

  const coordinates = [0, 20, 40, 60, 80, 100]

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-slate-800">
          Robot Location
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Current position on the navigation grid
        </p>
      </div>

      {/* Grid and Axis Labels */}
      <div className="flex gap-2">

        {/* Y Axis Labels */}
        <div className="flex flex-col justify-between py-1 text-xs text-slate-500">
          {[100, 80, 60, 40, 20, 0].map((value) => (
            <span key={value}>{value}</span>
          ))}
        </div>

        {/* Coordinate Grid */}
        <div className="min-w-0 flex-1">
          <div
            className="relative aspect-square rounded-xl border border-slate-200 bg-slate-50"
            style={{
              backgroundImage: `
                linear-gradient(to right, #e2e8f0 1px, transparent 1px),
                linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)
              `,
              backgroundSize: '20% 20%',
            }}
          >
            {/* Robot Marker */}
            <div
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${robotX}%`,
                bottom: `${robotY}%`,
              }}
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-full border-4 border-blue-200 bg-blue-600 shadow-md">
                <Bot size={19} className="text-white" />
              </div>
            </div>
          </div>

          {/* X Axis Labels */}
          <div className="mt-2 flex justify-between text-xs text-slate-500">
            {coordinates.map((value) => (
              <span key={value}>{value}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Current Coordinates */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-slate-50 p-3">
          <p className="text-xs text-slate-500">X Coordinate</p>
          <p className="mt-1 text-lg font-semibold text-slate-800">
            {robotX}
          </p>
        </div>

        <div className="rounded-lg bg-slate-50 p-3">
          <p className="text-xs text-slate-500">Y Coordinate</p>
          <p className="mt-1 text-lg font-semibold text-slate-800">
            {robotY}
          </p>
        </div>
      </div>
    </div>
  )
}

export default RobotLocation
