import React from 'react'
import './TodoItem.css';

export const TodoItem = (props) => {
  const title = props.todo.title ?? props.todo.text;
  const description = props.todo.description ?? props.todo.descrition;
  const statusText = typeof props.todo.status === 'string'
    ? props.todo.status
    : (props.todo.completed ? 'Completed' : 'Pending');
  const nextStatus = statusText === 'Completed' ? 'Pending' : 'Completed';
  const isCompleted = statusText === 'Completed';

  return (
    <article className='task-card'>
      <div className='task-head'>
        <h4>{title}</h4>
        <span className={`status-pill ${isCompleted ? 'done' : 'pending'}`}>
          {statusText}
        </span>
      </div>

      <p className='task-desc'>{description}</p>

      <div className='task-actions'>
        <button className='danger-btn' onClick={() => props.onDelete(props.todo)}>Delete</button>
        <button className='secondary-btn' onClick={() => props.changeStatus(props.todo, nextStatus)}>
          {isCompleted ? 'Move to Pending' : 'Mark Completed'}
        </button>
      </div>
    </article>
  )
}
