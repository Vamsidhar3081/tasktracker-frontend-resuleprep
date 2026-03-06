
import { useEffect, useState } from "react";
import API from "../api/api";
import Layout from "../components/Layout";

export default function Dashboard() {

    const [tasks, setTasks] = useState([]);

    useEffect(() => {

        load();

    }, [])

    const load = async () => {
        const res = await API.get("/tasks");
        setTasks(res.data);
    }

    const total = tasks.length;
    const completed = tasks.filter(
        t => t.status?.toLowerCase() === "completed"
    ).length;

    const pending = tasks.filter(
        t => t.status?.toLowerCase() === "pending"
    ).length;

    return (

        <Layout>

            <div className="grid grid-cols-3 gap-6 mb-8">

                <div className="bg-white p-6 shadow rounded">
                    <p>Total Tasks</p>
                    <h2 className="text-2xl font-bold">{total}</h2>
                </div>

                <div className="bg-white p-6 shadow rounded">
                    <p>Completed</p>
                    <h2 className="text-2xl font-bold">{completed}</h2>
                </div>

                <div className="bg-white p-6 shadow rounded">
                    <p>Pending</p>
                    <h2 className="text-2xl font-bold">{pending}</h2>
                </div>

            </div>

            <div className="bg-white shadow rounded  h-[calc(100vh-260px)] overflow-y-auto overflow-x-auto">

                <table className="w-full min-w-[700px] text-center">

                    <thead className="border-b bg-gray-100 sticky top-0 z-10">

                        <tr>

                            <th className="p-3 sticky">Title</th>
                            <th className="p-3">Description</th>
                            <th className="p-3">Status</th>

                        </tr>

                    </thead>

                    <tbody>

                        {tasks.map(task => (

                            <tr key={task.id} className="border-b">

                                <td className="p-3 w-[200px] sticky left-0 bg-white truncate">{task.title}</td>

                                <td className="p-3">{task.description}</td>

                                <td className="p-3">

                                    <span className={
                                        task.status === "completed"
                                            ? "text-green-600 font-semibold"
                                            : "text-yellow-600 font-semibold"
                                    }>
                                        {task.status?.toLowerCase()}
                                    </span>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </Layout>

    )

}