import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import "./Summary.css";

ChartJS.register(ArcElement, Tooltip, Legend);

function Summary(props) {

  const completed = props.todos.filter(todo => {
    const statusText = typeof todo.status === "string"
      ? todo.status
      : (todo.completed ? "Completed" : "Pending");
    return statusText === "Completed";
  }).length;
  const remaining = props.todos.length - completed;

  const data = {
    labels: ["Completed", "Remaining"],
    datasets: [
      {
        label: "Todo Status",
        data: [completed, remaining],
        backgroundColor: [
          
          "rgba(2, 121, 2)",
          "rgb(253, 0, 0)"
        ],
        borderColor: [
         
          "rgb(5, 66, 20)",
          "rgb( 146, 72, 72)"
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <main className="summary-wrap reveal-up">
      <div className="summary-head">
        <h2>Productivity Summary</h2>
        <p>Snapshot of completed vs pending tasks.</p>
      </div>

      <section className="summary-stats">
        <article className="stat-card">
          <span>Total Tasks</span>
          <strong>{props.todos.length}</strong>
        </article>
        <article className="stat-card">
          <span>Completed</span>
          <strong>{completed}</strong>
        </article>
        <article className="stat-card">
          <span>Pending</span>
          <strong>{remaining}</strong>
        </article>
      </section>

      <section className="summary-chart-card">
        <div className="chart-box">
          <Pie data={data} />
        </div>
      </section>

      <section className="summary-table-card">
        <table className="summary-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Description</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {props.todos.map((todo, index) => {
              const statusText = typeof todo.status === "string"
                ? todo.status
                : (todo.completed ? "Completed" : "Pending");
              const title = todo.title ?? todo.text;
              const description = todo.description ?? todo.descrition;

              return (
                <tr key={todo.id ?? index}>
                  <td>{index + 1}</td>
                  <td>{title}</td>
                  <td>{description}</td>
                  <td>{statusText}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </main>
  );
}

export default Summary;