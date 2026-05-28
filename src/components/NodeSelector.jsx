import React from 'react'

function NodeSelector() {
  return (
    <div style={{marginTop: '20px'}}>
      <label>选择节点: </label>
      <select>
        <option>中国</option>
        <option>韩国</option>
        <option>美国</option>
      </select>
    </div>
  )
}

export default NodeSelector
