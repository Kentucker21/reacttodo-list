import React from 'react'
import TodoCard from './todocard';

export default function TodoList(props) {
 

  const{todos}=props
  
  return (
    <ul className='todolist'>
      {todos.map((todo,todokey)=>{


    return(
     <TodoCard {...props} key={todokey} index={todokey}>
      <p>{todo}</p>
     </TodoCard>

      )
    
    }
      
      
      )}
    </ul>
  )
}
