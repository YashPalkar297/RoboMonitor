
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

// Temporary simulated robot speed data
const speedData = [
  { time: '09:00', speed: 4 },
  { time: '10:00', speed: 8 },
  { time: '11:00', speed: 12 },
  { time: '12:00', speed: 9 },
  { time: '13:00', speed: 15 },
  { time: '14:00', speed: 11 },
  { time: '15:00', speed: 17 },
]

function SpeedChart() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div>
        <h2 className="text-lg font-semibold text-slate-800">
          Speed Over Time
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Track how the robot's movement speed changes throughout the day.
        </p>
      </div>

      <div className="mt-6 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={speedData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />

            <XAxis
              dataKey="time"
              tick={{ fill: '#64748b', fontSize: 12 }}
            />

            <YAxis
              tick={{ fill: '#64748b', fontSize: 12 }}
              unit=" m/s"
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="speed"
              stroke="#2563eb"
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

export default SpeedChart
