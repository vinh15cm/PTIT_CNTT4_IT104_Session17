import React, { useRef } from 'react'

export default function UseRef() {
    const _useRef = useRef(1)
    console.log(1111,_useRef);
    const increase=()=>{
        _useRef.current=_useRef.current+1
    }
  return (
    <div>
      <h1>Hook UseRef</h1>
      <p>gia tri Count:{_useRef.current}</p>
      <button onClick={increase}>tang</button>
    </div>
  )
}
