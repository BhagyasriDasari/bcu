import React from "react";

const tasks = {
  todo: [
    { id: 1, title: "Brainstorming", priority: "Low", comments: 12, files: 0 },
    { id: 2, title: "Research", priority: "High", comments: 10, files: 3 },
    { id: 3, title: "Wireframes", priority: "High", comments: 15, files: 5 },
  ],
  progress: [
    { id: 4, title: "Brainstorming", priority: "Low", comments: 12, files: 0 },
    { id: 5, title: "Brainstorming", priority: "Low", comments: 9, files: 2 },
    { id: 6, title: "Brainstorming", priority: "Low", comments: 9, files: 2 },
  ],
  done: [
    { id: 7, title: "Brainstorming", priority: "Low", comments: 12, files: 0 },
    { id: 8, title: "Brainstorming", priority: "Low", comments: 12, files: 0 },
    { id: 9, title: "Design System", priority: "Completed", comments: 8, files: 1 },
  ],
};

function TaskCard({ task }) {
  return (
    <div className="bg-white rounded-xl p-4 shadow mb-4">
      <span
        className={`text-xs px-2 py-1 rounded ${
          task.priority === "High"
            ? "bg-red-100 text-red-600"
            : task.priority === "Completed"
            ? "bg-green-100 text-green-600"
            : "bg-yellow-100 text-yellow-600"
        }`}
      >
        {task.priority}
      </span>
      <h3 className="font-semibold mt-2">{task.title}</h3>
      <div className="flex justify-between text-sm text-gray-500 mt-3">
        <span>{task.comments} comments</span>
        <span>{task.files} files</span>
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
      {/* To Do */}
      <div>
        <h2 className="font-bold mb-3">To Do</h2>
        {tasks.todo.map((t) => (
          <TaskCard key={t.id} task={t} />
        ))}
      </div>

      {/* In Progress */}
      <div>
        <h2 className="font-bold mb-3">On Progress</h2>
        {tasks.progress.map((t) => (
          <TaskCard key={t.id} task={t} />
        ))}
      </div>

      {/* Done */}
      <div>
        <h2 className="font-bold mb-3">Done</h2>
        {tasks.done.map((t) => (
          <TaskCard key={t.id} task={t} />
        ))}
      </div>
    </div>
  );
}
