import { FiPlus } from "react-icons/fi";
import { MdOutlineTaskAlt } from "react-icons/md";
import TaskCard from "../component/TaskCard";
import { useEffect, useState } from "react";
import axios from "axios";
import AddTaskModal from "../component/AddTaskModal";
import toast from "react-hot-toast";

const initialFormData = {
  title: "",
  description: "",
  status: "Pending",
  priority: "medium",
  dueDate: "",
};

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [editedTask, setEditedTask] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.dueDate) newErrors.dueDate = "Due date is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error("Please fix form errors");
      return;
    }

    try {
      const { data } =
        editedTask !== null
          ? await axios.put(
              `${import.meta.env.VITE_API_URL}/task/${editedTask._id}`,
              formData
            )
          : await axios.post(`${import.meta.env.VITE_API_URL}/task`, formData);

      if (data?.success) {
        toast.success(
          editedTask
            ? "Task edited successfully 🎉"
            : "Task added successfully 🎉"
        );
        fetchTasks();
        setIsModalOpen(false);
        setEditedTask(null);
        setFormData(initialFormData);
        setErrors({});
      }
    } catch (error) {
      toast.error("Failed to add task");
      console.log(error);
    }
  };

  const handleEditTask = async (currentTask) => {
    console.log(currentTask);
    setEditedTask(currentTask);
    setFormData({
      title: currentTask.title,
      description: currentTask.description,
      status: currentTask.status,
      priority: currentTask.priority,
      dueDate: currentTask.dueDate.split("T")[0],
    });
    setIsModalOpen(true);
  };

  const handleDeleteTask = async (currentTaskId) => {
    try {
      const { data } = await axios.delete(
        `${import.meta.env.VITE_API_URL}/task/${currentTaskId}`
      );
      if (data?.success) {
        fetchTasks();
        toast.success("Task deleted successfully 🎉");
      }
    } catch (error) {
      toast.error("Failed to delete task");
      console.log(error);
    }
  };

  async function fetchTasks() {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/task`);

      if (data?.success) {
        setTasks(data.tasks);
      }
    } catch (error) {
      setError(error.message);
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <>
      <main className="w-full h-full bg-slate-100  px-4 py-12 lg:py-20">
        <div className="container mx-auto">
          <div className="flex items-center justify-between gap-4 mb-8">
            <h2 className="flex items-center gap-2 text-2xl lg:text-3xl font-semibold text-slate-800">
              <MdOutlineTaskAlt className="text-sky-500 text-2xl" />
              Task List
            </h2>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 cursor-pointer bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-md text-sm transition"
            >
              <FiPlus className="text-lg" />
              Add Task
            </button>
          </div>

          {/* tasklist */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {loading ? (
              <div className="col-span-full flex items-center justify-center py-12">
                <div className="w-8 h-8 border-4 border-sky-500 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : error ? (
              <div className="col-span-full flex items-center justify-center py-12">
                <p className="text-red-500 bg-red-50 px-4 py-2 rounded-md text-sm">
                  ⚠️ {error}
                </p>
              </div>
            ) : tasks.length === 0 ? (
              <p className="col-span-full text-center text-slate-500">
                No Task found
              </p>
            ) : (
              tasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onDeleteTask={handleDeleteTask}
                  onEditTask={handleEditTask}
                />
              ))
            )}
          </div>
        </div>
      </main>
      <AddTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        errors={errors}
        onChange={handleChange}
        editedTask={editedTask}
      />
    </>
  );
}
