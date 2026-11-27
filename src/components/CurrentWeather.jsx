import React from 'react'
import { Droplets, Sun, Wind } from 'lucide-react'

const CurrentWeather = ({weather}) => {

    if(!weather) return null

  return (
    <div className="w-full max-w-md p-6 rounded-2xl bg-slate-800/80 border border-slate-700 text-white">
      <div className='flex justify-between items-center'>
        <div>
            <h2 className='text-2xl mt-2 font-bold'>{weather.city}</h2>
            <p className='text-slate-400 mt-2 text-sm'>{weather.country}</p>
        </div>
        <Sun size={40} className="text-amber-400" />
      </div>

      <div>
        <span>{Math.round(weather.temp)}°C</span>
      </div>

      <div className="flex gap-6 mt-4 text-sm text-slate-300 border-t border-slate-700 pt-4">
        <div className="flex items-center gap-2">
            <Droplets size={16} className="text-sky-400" />
            <span>Humidity: {weather.humidity}%</span>
        </div>
        <div className="flex items-center gap-2">
            <Wind size={16} className='text-sky-400' />
            <span>Wind: {weather.wind} km/h</span>
        </div>
      </div>
    </div>
  )
}

export default CurrentWeather
// {/* <Droplets />
//       <Wind />
//       <Sun /> */}