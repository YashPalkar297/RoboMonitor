
import {
  Wifi,
  Activity,
  Gauge,
  Thermometer,
  Radio,
  Info,
} from 'lucide-react'

function RobotStatus() {
  return (
    <div className="space-y-7">

      

      {/* Connection and Operating Status */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 ">

        {/* Connection Status */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <Wifi className="text-blue-700" size={24} />
            <h2 className="font-semibold text-slate-700">
              Connection Status
            </h2>
          </div>
          <p className="mt-4 text-2xl font-bold text-green-600">
            Connected
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Robot is communicating with the dashboard.
          </p>
        </div>

        {/* Operating Mode */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <Activity className="text-blue-700" size={24} />
            <h2 className="font-semibold text-slate-700">
              Operating Mode
            </h2>
          </div>
          <p className="mt-4 text-2xl font-bold text-green-600">
            Moving
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Robot is currently in motion.
          </p>
        </div>

      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[2fr_1fr]">

        {/* Left Column */}
        <div className="space-y-6">

          {/* Motor Status */}
          <div>
            <h2 className="mb-4 text-lg font-semibold text-slate-800">
              Motor Status
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              {/* Left Motor */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <Gauge className="text-blue-700" size={24} />
                  <h3 className="font-semibold text-slate-700">
                    Left Motor
                  </h3>
                </div>
                <p className="mt-4 text-xl font-bold text-green-600">
                  Running
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Motor is operating normally.
                </p>
              </div>

              {/* Right Motor */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <Gauge className="text-blue-700" size={24} />
                  <h3 className="font-semibold text-slate-700">
                    Right Motor
                  </h3>
                </div>
                <p className="mt-4 text-xl font-bold text-green-600">
                  Running
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Motor is operating normally.
                </p>
              </div>

            </div>
          </div>

          {/* Sensor Readings */}
          <div>
            <h2 className="mb-4 text-lg font-semibold text-slate-800">
              Sensor Readings
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              {/* Distance Sensor */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <Radio className="text-blue-700" size={24} />
                  <h3 className="font-semibold text-slate-700">
                    Distance Sensor
                  </h3>
                </div>
                <p className="mt-4 text-2xl font-bold text-slate-800">
                  45 cm
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Distance from nearest detected object.
                </p>
              </div>

              {/* Temperature Sensor */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <Thermometer className="text-blue-700" size={24} />
                  <h3 className="font-semibold text-slate-700">
                    Temperature
                  </h3>
                </div>
                <p className="mt-4 text-2xl font-bold text-slate-800">
                  38°C
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Current temperature reading.
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* Right Column - Robot Information */}
        <div className = "pt-10.5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          
             <Info className="text-blue-700" size={24} />

            <h2 className="mb-5 text-lg font-semibold text-slate-800">
              Robot Information
            </h2>

            <div className="grid grid-cols-2 gap-5 ">

              <div>
                <p className="text-sm text-slate-500">Robot ID</p>
                <p className="mt-1 font-semibold text-slate-800">
                  ROBO-01
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Hardware Type</p>
                <p className="mt-1 font-semibold text-slate-800">
                  Differential Drive Robot
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Operating Mode</p>
                <p className="mt-1 font-semibold text-slate-800">
                  Autonomous
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Last Updated</p>
                <p className="mt-1 font-semibold text-slate-800">
                  Just now
                </p>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  )
}

export default RobotStatus
