import React from 'react'
import {TodoItem} from './TodoItem'
import AddTodo from './AddTodo';
import './Todos.css';
export const Todos = (props) => {
  return (
    <main className='page-wrap'>
      <AddTodo onAdd={props.onAdd} />

      <section className='tasks-section reveal-up delay-1'>
        <div className='section-head'>
          <h2>Today&apos;s Tasks</h2>
          <span className='task-count'>{props.Todos?.length || 0} total</span>
        </div>

        {props.Todos && props.Todos.length > 0 ? (
          <div className='tasks-grid'>
            {props.Todos.map((todo) => {
              return <TodoItem key={todo.id} todo={todo} onDelete={props.onDelete} changeStatus={props.changeStatus} />
            })}
          </div>
        ) : (
          <div className='empty-state'>
            <h3>No tasks yet</h3>
            <p>Add your first task above to start tracking progress.</p>
          </div>
        )}
      </section>
    </main>

  )
}
