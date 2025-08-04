import { useState } from 'react'
import WaterConsumptionTracker from './WaterConsumptionTracker'
import './App.css'

function App() {
  const testValues = [720, 750, 780, 825, 760, 790, 810, 745]
  const [currentIndex, setCurrentIndex] = useState(0)
  
  const handleNextValue = () => {
    setCurrentIndex((prev) => (prev + 1) % testValues.length)
  }
  
  return (
    <div className="flex flex-col items-center">
      <WaterConsumptionTracker currentValue={testValues[currentIndex]} />
      <button 
        onClick={handleNextValue}
        className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
      >
        Next Value ({testValues[currentIndex]} gallons)
      </button>
    </div>
  )
}

export default App
