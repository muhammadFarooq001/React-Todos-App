import React from 'react'

export const TodoItem = (props) => {
  return (
    <div>
      <h4>{props.todo.text}</h4>
      <p>{props.todo.descrition}</p>
      <p>Status: {props.todo.completed ? 'Completed' : 'Pending'}</p>
      <button className='btn btn-sm btn-danger' onClick={() => props.onDelete(props.todo)}>Delete</button>
      <button className='btn btn-sm btn-primary mx-2' onClick={() => props.changeStatus(props.todo)}>{props.todo.completed ? 'Mark as Pending' : 'Mark as Completed'}</button>
    </div>
  )
}
