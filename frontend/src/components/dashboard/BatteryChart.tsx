
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

// Temporary simulated battery data
const batteryData = [
  { time: '09:00', battery: 100 },
  { time: '10:00', battery: 96 },
  { time: '11:00', battery: 91 },
  { time: '12:00', battery: 85 },
  { time: '13:00', battery: 79 },
  { time: '14:00', battery: 74 },
  { time: '15:00', battery: 68 },
]

function BatteryChart() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div>
        <h2 className="text-lg font-semibold text-slate-800">
          Battery History
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Track how the robot's battery level changes throughout the day.
        </p>
      </div>

      <div className="mt-6 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={batteryData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />

            <XAxis
              dataKey="time"
              tick={{ fill: '#64748b', fontSize: 12 }}
            />

            <YAxis
              domain={[0, 100]}
              tick={{ fill: '#64748b', fontSize: 12 }}
              unit="%"
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="battery"
              stroke="#16a34a"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

export default BatteryChart
