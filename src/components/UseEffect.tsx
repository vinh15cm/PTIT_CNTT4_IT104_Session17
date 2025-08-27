import React, { useEffect } from 'react'

export default function UseEffect() {
    useEffect(()=>{
        console.log("UseEffect duoc goi");
        
    })
    console.log("111111");
    
  return (
    <div>
      <h1>Hook useEffect</h1>
    </div>
  )
}
