import { Link } from "react-router-dom";

export default function Sidebar() {

return(

<div className="w-64 h-screen bg-slate-900 text-white p-6">

<h2 className="text-xl font-bold mb-8">
TaskTracker
</h2>

<nav className="flex flex-col gap-4">

<Link to="/dashboard" className="hover:text-blue-400">
Dashboard
</Link>

<Link to="/tasks" className="hover:text-blue-400">
Tasks
</Link>

</nav>

</div>

);

}