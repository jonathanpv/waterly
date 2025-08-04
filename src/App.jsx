import { useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import WaterConsumptionTracker from './WaterConsumptionTracker'
import ScrollSnapSection from './ScrollSnapSection'
import './App.css'

function App() {
  const testValues = [720, 750, 780, 825, 760, 790, 810, 745]
  const [currentIndex, setCurrentIndex] = useState(0)
  
  const handleSectionChange = (index) => {
    setCurrentIndex(index % testValues.length)
  }
  
  return (
    <div className="relative w-full h-screen overflow-hidden">
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <WaterConsumptionTracker currentValue={testValues[currentIndex]} />
      </div>
      <ScrollSnapSection onSectionChange={handleSectionChange} />
      <Analytics />
    </div>
  )
}

export default App
