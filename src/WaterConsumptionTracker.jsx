import { useRef, useEffect, useState } from 'react'
import './WaterConsumptionTracker.css'

const WaterConsumptionTracker = () => {
  const [currentValue, setCurrentValue] = useState(750)
  const [animationTime, setAnimationTime] = useState(0)
  const wave1Ref = useRef(null)
  const wave2Ref = useRef(null)
  const wave3Ref = useRef(null)
  const animationRef = useRef(null)
  const baseRef = useRef(350)
  const indexRef = useRef(0)

  const gallonsValues = [720, 750, 780, 825, 760, 790, 810, 745]

  const s = (x, a = 1) => Math.sin(x) * a

  const wavePath = (baseY, amp, kx, phase) => {
    const left = 357, right = 757, w = right - left
    const steps = 24
    const dx = w / steps

    let top = `M${left},${baseY}`
    for (let i = 1; i <= steps; i++) {
      const x = left + i * dx
      const t = (i / steps) * Math.PI * 2
      const y = baseY + s(t * kx + phase, amp)
      top += ` L${x.toFixed(2)},${y.toFixed(2)}`
    }
    top += ` L${right},${baseY + 490} L${left},${baseY + 490} Z`
    return top
  }


  const updateConsumption = () => {
    const newValue = gallonsValues[indexRef.current % gallonsValues.length]
    setCurrentValue(newValue)

    const minVal = 700, maxVal = 850
    const clamped = Math.max(minVal, Math.min(maxVal, newValue))
    const pct = (clamped - minVal) / (maxVal - minVal)
    const yTop = 520 - pct * 310

    const start = baseRef.current
    const end = yTop
    const dur = 900
    const startTime = performance.now()

    const tween = (now) => {
      const k = Math.min(1, (now - startTime) / dur)
      const e = 1 - Math.pow(1 - k, 3)
      baseRef.current = start + (end - start) * e
      if (k < 1) requestAnimationFrame(tween)
    }
    requestAnimationFrame(tween)

    indexRef.current++
  }

  useEffect(() => {
    const animateLoop = () => {
      setAnimationTime(t => t + 0.016)
      const t = animationTime

      const bob = Math.sin(t * 0.9) * 4

      const p1 = {
        baseY: baseRef.current + bob + Math.sin(t * 0.6) * 3,
        amp: 10,
        kx: 1.0,
        phase: t * 1.4
      }
      const p2 = {
        baseY: baseRef.current + bob + Math.sin(t * 0.8 + 1.5) * 2,
        amp: 6,
        kx: 1.6,
        phase: t * 2.0 + 1.2
      }
      const p3 = {
        baseY: baseRef.current + bob + Math.sin(t * 1.0 + 0.6) * 1.5,
        amp: 4,
        kx: 2.2,
        phase: t * 2.6 + 2.4
      }

      if (wave1Ref.current) wave1Ref.current.setAttribute('d', wavePath(p1.baseY, p1.amp, p1.kx, p1.phase))
      if (wave2Ref.current) wave2Ref.current.setAttribute('d', wavePath(p2.baseY, p2.amp, p2.kx, p2.phase))
      if (wave3Ref.current) wave3Ref.current.setAttribute('d', wavePath(p3.baseY, p3.amp, p3.kx, p3.phase))

      animationRef.current = requestAnimationFrame(animateLoop)
    }

    animationRef.current = requestAnimationFrame(animateLoop)
    const interval = setInterval(updateConsumption, 3000)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      clearInterval(interval)
    }
  }, [])

  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 800 600" 
      aria-labelledby="title desc" 
      role="img"
      style={{ width: '100%', height: '100vh', display: 'block' }}
    >
      <title id="title">AI Water Consumption</title>
      <desc id="desc">A vertical tube with animated layered liquid waves indicating changing water consumption values for data center usage.</desc>
      
      <defs>
        <linearGradient id="liquidGrad" x1="557" y1="150" x2="557" y2="546" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#cfe6ff"/>
          <stop offset="0.5" stopColor="#6eb6ff"/>
          <stop offset="1" stopColor="#1e40af"/>
        </linearGradient>

        <linearGradient id="sparkleGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgba(255,255,255,0.35)" />
          <stop offset="1" stopColor="rgba(255,255,255,0)" />
        </linearGradient>

        <rect id="tube" x="357" y="150" width="86" height="400" rx="43" ry="43"/>
        <clipPath id="tubeClip"><use href="#tube"/></clipPath>

        <path id="waveBase" d="M757,552v490H357V552c50,0,50,20,100,20s50-20,100-20,50,20,100,20S707,552,757,552Z" />
        <mask id="gradMask">
          <use href="#waveBase" className="liquidLayer" fill="#ffffff"/>
          <use href="#waveBase" className="liquidLayer" fill="#dddddd" opacity="0.65"/>
        </mask>
      </defs>

      <text className="title" x="400" y="60">AI Water Consumption</text>
      <text className="subtitle" x="400" y="90">Tracking Data Center Usage</text>

      <g className="whole" transform="translate(0,-40)">
        <use href="#tube" fill="#d1e7ff" opacity="0.85"/>

        <g className="indicator" transform="translate(-6,0)">
          <circle cx="294" cy="390" r="36" fill="#1e40af" />
          <text className="label" x="294" y="401">{currentValue}</text>
        </g>

        <g clipPath="url(#tubeClip)">
          <rect x="357" y="150" width="86" height="400" rx="43" ry="43" fill="url(#liquidGrad)" />
          <path ref={wave1Ref} fill="rgba(255,255,255,0.35)"/>
          <path ref={wave2Ref} fill="rgba(255,255,255,0.22)"/>
          <path ref={wave3Ref} fill="rgba(255,255,255,0.12)"/>
          <rect x="357" y="150" width="86" height="400" rx="43" ry="43" fill="url(#sparkleGrad)" style={{mixBlendMode: 'soft-light'}} />
        </g>

        <line 
          className="tubeShine" 
          x1="371" y1="200" x2="371" y2="443"
          fill="none" 
          stroke="#FFFFFF" 
          strokeLinecap="round" 
          strokeMiterlimit="10"
          strokeWidth="8" 
          opacity="0.21" 
          strokeDasharray="153 30" 
          strokeDashoffset="-20"
        />

        <g className="measurements" fill="none" stroke="#7aa7d9" strokeWidth="2" strokeLinecap="round" opacity="0.85">
          <line x1="358" y1="196" x2="370" y2="196" />
          <line x1="358" y1="234" x2="370" y2="234" />
          <line x1="358" y1="273" x2="370" y2="273" />
          <line x1="358" y1="311" x2="370" y2="311" />
          <line x1="358" y1="350" x2="370" y2="350" />
          <line x1="358" y1="388" x2="370" y2="388" />
          <line x1="358" y1="426" x2="370" y2="426" />
          <line x1="358" y1="465" x2="370" y2="465" />
          <line x1="358" y1="503" x2="370" y2="503" />
        </g>

        <text className="gallons-label" x="400" y="600">{currentValue} Gallons</text>
        <text className="subtitle" x="400" y="620">Daily AI Processing</text>
      </g>
    </svg>
  )
}

export default WaterConsumptionTracker