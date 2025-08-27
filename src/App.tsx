import React from 'react'
import UseState from './components/UseState'
import UseEffect from './components/UseEffect'
import UseRef from './components/UseRef'
import Btth from './components/Btth'
import Ex1 from './components/PTIT_CNTT4_IT104_SESSION17_Bai1/Ex1'
import Ex2 from './components/PTIT_CNTT4_IT104_SESSION17_Bai2/Ex2'
import ChangeColor from './components/PTIT_CNTT4_IT104_SESSION17_Bai3/ChangeColor'
import Hidden from './components/PTIT_CNTT4_IT104_SESSION17_Bai4/Toggle'
import Form from './components/PTIT_CNTT4_IT104_SESSION17_Bai5/Form'
import CounText from './components/PTIT_CNTT4_IT104_SESSION17_Bai6/CounterText'
import Bai8 from './components/PTIT_CNTT4_IT104_SESSION17_Bai8/Bai8'
import ToDoList from './components/PTIT_CNTT4_IT104_SESSION17_Bai9/TodoList'
import Select from './components/PTIT_CNTT4_IT104_SESSION17_Bai7/Select'

export default function App()  {
  /**
   * Hook la ham
   * khi dung ham nho
   * 1, dau vao ket qua nhan la gi
   * 2, ket qua tra ve cua ham
   */
  

    return (
      <div>Hook
        <UseState></UseState>
        <UseEffect></UseEffect>
        <UseRef></UseRef>
        <Btth></Btth>
        <Ex1></Ex1>
        <Ex2></Ex2>
        <ChangeColor></ChangeColor>
        <Hidden></Hidden>
        <Form></Form>
        <CounText></CounText>
        <Select></Select>
        <Bai8></Bai8>
        <ToDoList></ToDoList>

      </div>
      
    )
}
