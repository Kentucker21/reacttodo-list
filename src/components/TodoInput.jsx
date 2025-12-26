import { useState } from "react"

export default function TodoInput(props
){
    const{ handleAddTodo, settodoValue,todoValue }=props
    
    return( 
        <header>

        <input type="text" value={todoValue} onChange={(e)=>{
            settodoValue(e.target.value)
        }} placeholder="enter todo" />
        <button onClick={()=>{
            handleAddTodo(todoValue)
            settodoValue("")
        }}>Add</button>
        </header>
    )
}