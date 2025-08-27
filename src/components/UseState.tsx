import React, { useState } from 'react'

export default function UseState() {
    //   return[1,ham moi dung de cap nhat gia tri]
      //  const numbers:number[]=[1,2,3,4,5]
      //  const [a,b,c,d,e]=numbers;
    const a= useState<number>(100);
      console.log("gia tri cua a:",a);
      const [number,setNumber]=a;
      const [name,setName]=useState<string>("Minh Thu")
  return (
    <div>
      UseState
      <p>Ten sinh vien:{name}</p>
    </div>
  )
}
