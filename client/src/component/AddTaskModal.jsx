import { FiX } from "react-icons/fi";

export default function AddTaskModal({
  isOpen,
  onClose,
  formData,
  onSubmit,
  errors,
  onChange,
  editedTask,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-slate-500 hover:text-slate-800"
        >
          <FiX size={20} />
        </button>

        <h2 className="text-xl font-semibold mb-4">
          {editedTask ? "Edit Task" : "Add Task"}
        </h2>

        <form onSubmit={onSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium mb-1">Title*</label>
            <input
              type="text"
              className={`w-full border px-3 py-2 rounded ${
                errors.title ? "border-red-500" : "border-slate-300"
              }`}
              name="title"
              value={formData.title}
              onChange={onChange}
            />
            {errors.title && (
              <p className="text-red-500 text-xs mt-1">{errors.title}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Description
            </label>
            <textarea
              className="w-full border border-slate-300 px-3 py-2 rounded"
              name="description"
              value={formData.description}
              onChange={onChange}
            ></textarea>
          </div>

          {/* Status & Priority */}
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">Status</label>
              <select
                className="w-full border border-slate-300 px-3 py-2 rounded"
                name="status"
                value={formData.status}
                onChange={onChange}
              >
                <option>Pending</option>
                <option>Completed</option>
              </select>
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">Priority</label>
              <select
                className="w-full border border-slate-300 px-3 py-2 rounded"
                name="priority"
                value={formData.priority}
                onChange={onChange}
              >
                <option>low</option>
                <option>medium</option>
                <option>high</option>
              </select>
            </div>
          </div>

          {/* Due Date */}
          <div>
            <label className="block text-sm font-medium mb-1">Due Date*</label>
            <input
              type="date"
              className={`w-full border px-3 py-2 rounded ${
                errors.dueDate ? "border-red-500" : "border-slate-300"
              }`}
              name="dueDate"
              value={formData.dueDate}
              onChange={onChange}
            />
            {errors.dueDate && (
              <p className="text-red-500 text-xs mt-1">{errors.dueDate}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full px-4 py-2 rounded-md transition bg-sky-500 hover:bg-sky-600 text-white"
          >
            {editedTask ? "Save Task" : "Add Task"}
          </button>
        </form>
      </div>
    </div>
  );
}
