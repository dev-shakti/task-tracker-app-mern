import { FiEdit2, FiTrash2 } from "react-icons/fi";

export default function TaskCard({ task,onDeleteTask,onEditTask }) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-5 border border-slate-200 relative">
      <div className="absolute top-3 right-3 flex gap-3">
        <button
          //onClick={() => onEditTask(task)}
          className="text-slate-400 hover:text-sky-500 transition"
          title="Edit task"
        >
          <FiEdit2 size={16} />
        </button>

        <button
          onClick={() => onDeleteTask(task._id)}
          className="text-slate-400 hover:text-red-500 transition"
          title="Delete task"
        >
          <FiTrash2 size={16} />
        </button>
      </div>
      <h3 className="text-lg font-semibold text-slate-800 mb-2">
        {task?.title}
      </h3>
    
      <p className="text-sm text-slate-400 mb-2">
        Due: {new Date(task?.dueDate).toLocaleDateString()}
      </p>

      <p className="text-sm text-slate-600 mb-4">{task?.description}</p>

      <div className="flex items-center justify-between text-sm">
        <span
          className={`px-3 py-1 rounded-full ${
            task?.status === "Completed"
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {task?.status}
        </span>

        <span
          className={`px-3 py-1 rounded-full ${
            task?.priority === "high"
              ? "bg-red-100 text-red-700"
              : task?.priority === "Medium"
              ? "bg-blue-100 text-blue-700"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          {task?.priority}
        </span>
      </div>
    </div>
  );
}
