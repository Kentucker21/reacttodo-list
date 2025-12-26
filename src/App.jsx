import TodoInput from "./components/Todoinput"
import TodoList from "./components/todolist"
import { useEffect, useState } from "react"


function App() {
 
const [todoValue,settodoValue]=useState("")
  const [todos,setTodos]=useState([])



function persistData(newList){
  localStorage.setItem('todos',JSON.stringify({todos:newList}) )

}

  function handleAddTodo(newTodo){
    const newTodos=[...todos,newTodo]
    persistData(newTodos);
    setTodos(newTodos)
  }


  function handleDeleteTodo(Index){
   const newTodos=todos.filter((todo,todoindex)=>{
    return todoindex!==Index;
   })

   persistData(newTodos);
   setTodos(newTodos)
  }

  function handleEditTodo(index){
    const valuetoedit=todos[index]
    settodoValue(valuetoedit)

    handleDeleteTodo(index);
  }


  useEffect(()=>{
    if(!localStorage){
      return
    }

    let localTodos=localStorage.getItem('todos')
    
    if(!localTodos){
      return
    }

    localTodos=JSON.parse(localTodos).todos
    setTodos(localTodos);

  },[])


  return (
    <>
      <>
        
        <TodoInput handleAddTodo={handleAddTodo} settodoValue={settodoValue} todoValue={todoValue}/>

        <TodoList handleDeleteTodo={handleDeleteTodo} todos={todos} todoValue={todoValue} handleEditTodo={handleEditTodo} settodoValue={settodoValue} />
       
      </>
    </>
  )
}

export default App
