export default function Header() {
  return (
    <header className="w-full bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
      <h1 className="text-xl font-semibold tracking-wide">Task Tasker</h1>

      <div className="flex items-center gap-4">
        <span className="text-sm text-slate-300">Welcome, John Doe</span>

        <button className="bg-sky-500 hover:bg-sky-600 text-white text-sm px-4 py-1.5 rounded-md transition cursor-pointer">
          Login
        </button>
      </div>
    </header>
  );
}
