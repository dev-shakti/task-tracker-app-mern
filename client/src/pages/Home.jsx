import { FiPlus } from "react-icons/fi";
import { MdOutlineTaskAlt } from "react-icons/md";
import TaskCard from "../component/TaskCard";
import { useEffect, useState } from "react";
import axios from "axios";
export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchTasks() {
      setLoading(true);
      setError(null);
      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/task`
        );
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
    fetchTasks();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error !== null) {
    return <div>{error}</div>;
  }

  return (
    <main className="w-full h-full bg-slate-100  px-4 py-12 lg:py-20">
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="flex items-center gap-2 text-2xl lg:text-3xl font-semibold text-slate-800">
            <MdOutlineTaskAlt className="text-sky-500 text-2xl" />
            Task List
          </h2>

          <button className="flex items-center gap-2 cursor-pointer bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-md text-sm transition">
            <FiPlus className="text-lg" />
            Add Task
          </button>
        </div>
        {/* tasklist */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tasks.length === 0 ? (
            <p>No Task found</p>
          ) : (
            tasks.map((task) => <TaskCard key={task._id} task={task} />)
          )}
        </div>
      </div>
    </main>
  );
}
