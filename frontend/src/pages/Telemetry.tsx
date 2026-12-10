
import SpeedChart from '../components/dashboard/SpeedChart'
import BatteryChart from '../components/dashboard/BatteryChart'

function Telemetry() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Telemetry
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Monitor robot readings and track performance over time.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <SpeedChart />
        <BatteryChart />
      </div>
    </div>
  )
}

export default Telemetry
