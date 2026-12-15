import CameraView from '../components/dashboard/CameraView'
import RobotLocation from '../components/dashboard/RobotLocation'
import {
  BatteryCharging,
  Gauge,
  Route,
  Thermometer,
} from 'lucide-react'

const metrics = [
  {
    title: 'Battery Level',
    value: '82%',
    description: 'Battery remaining',
    icon: BatteryCharging,
    color: 'text-blue-700',
   
  },
  {
    title: 'Speed',
    value: '1.2 m/s',
    description: 'Current movement speed',
    icon: Gauge,
    color: 'text-blue-700',
   
  },
  {
    title: 'Distance',
    value: '245 m',
    description: 'Distance travelled today',
    icon: Route,
    color: 'text-blue-700',
    
    
  },
  {
    title: 'Temperature',
    value: '38°C',
    description: 'Current robot temperature',
    icon: Thermometer,
    color: 'text-blue-700',
    
  },
]

function Overview() {
  return (
    <div className="space-y-6">
       <div className="grid grid-cols-1 gap-5 lg:grid-cols-[65fr_35fr]">
  <CameraView />
  <RobotLocation />
</div>
     

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon

          return (
            <div
              key={metric.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-md font-semibold text-slate-800">
                  {metric.title}
                </p>

                <div className={`rounded-xl p-3 ${metric.color} bg-opacity-10`}>
                  <Icon size={22} className={metric.color} />
                </div>
              </div>

              <h2 className="mt-5 text-2xl font-bold text-slate-800">
                {metric.value}
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                {metric.description}
              </p>
             
            </div>
            
          )
          
        })}
       
      </div>
    
    </div>
    
  )
}

export default Overview
