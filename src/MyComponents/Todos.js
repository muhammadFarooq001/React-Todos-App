import React from 'react'
import {TodoItem} from './TodoItem'
import AddTodo from './AddTodo';
export const Todos = (props) => {
  return (
    <div className='container'>
      <AddTodo onAdd={props.onAdd} />
      {/* <input type="text" placeholder='Add a todo' onKeyPress={(e) => {
          if (e.key === 'Enter') {
            props.onAdd(e.target.value);
            e.target.value = '';
          }
        }} /> */}
        <h2 style={{ textAlign: 'center' }}>Todos List</h2>
        
        {props.Todos.map((todo) => {
            return <TodoItem key={todo.id} todo={todo} onDelete={props.onDelete} changeStatus={props.changeStatus} />
        })}
        

    </div>

  )
}
