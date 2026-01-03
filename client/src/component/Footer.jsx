export default function Footer() {
  return (
    <footer className="w-full bg-slate-900 text-slate-400 text-sm text-center py-4">
       <p>
        © {new Date().getFullYear()} Task Tasker • Built by{" "}
        <span className="text-slate-200 font-medium">
          Sakti Sumant Das
        </span>
      </p>
    </footer>
  );
}
