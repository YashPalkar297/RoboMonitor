
import SpeedChart from '../components/dashboard/SpeedChart'
import BatteryChart from '../components/dashboard/BatteryChart'

function Telemetry() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <SpeedChart />
        <BatteryChart />
      </div>
    </div>
  )
}

export default Telemetry
