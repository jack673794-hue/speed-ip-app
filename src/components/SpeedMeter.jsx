import React, { useState } from 'react'

function SpeedMeter() {
  const [speed, setSpeed] = useState(null)
  const [testing, setTesting] = useState(false)

  const testSpeed = async () => {
    setTesting(true)
    const start = performance.now()
    const response = await fetch('https://upload.wikimedia.org/wikipedia/commons/3/3f/Fronalpstock_big.jpg')
    const blob = await response.blob()
    const end = performance.now()
    const duration = (end - start) / 1000
    const bitsLoaded = blob.size * 8
    const mbps = (bitsLoaded / duration / 1024 / 1024).toFixed(2)
    setSpeed(mbps)
    setTesting(false)
  }

  return (
    <div style={{marginTop: '30px'}}>
      <button onClick={testSpeed} disabled={testing} style={{padding: '10px 20px', fontSize: '16px'}}>
        {testing ? '测速中...' : '开始测速'}
      </button>
      {speed && <p>下载速度：{speed} Mbps</p>}
    </div>
  )
}

export default SpeedMeter
