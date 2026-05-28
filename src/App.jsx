import React from 'react'
import SpeedMeter from './components/SpeedMeter'
import NodeSelector from './components/NodeSelector'

function App() {
  return (
    <div style={{textAlign: 'center', paddingTop: '50px', fontFamily: 'Arial'}}>
      <h1>高级版测速网站 v2</h1>
      <NodeSelector />
      <SpeedMeter />
    </div>
  )
}

export default App
