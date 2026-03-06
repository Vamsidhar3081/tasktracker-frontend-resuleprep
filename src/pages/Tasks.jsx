
import { useEffect,useState } from "react";
import API from "../api/api";
import Layout from "../components/Layout";

export default function Tasks(){

const [tasks,setTasks] = useState([]);

const [title,setTitle] = useState("");
const [description,setDescription] = useState("");

const [editing,setEditing] = useState(null);

useEffect(()=>{
load();
},[])

const load = async()=>{
const res = await API.get("/tasks");
setTasks(res.data);
}

const createTask = async()=>{

if(!title){
alert("Title required");
return;
}

await API.post("/tasks",{
title,
description,
status:"pending"
})

setTitle("");
setDescription("");

load();

}

const deleteTask = async(id)=>{
await API.delete(`/tasks/${id}`);
load();
}

const startEdit = (task)=>{
setEditing(task);
}

const updateTask = async()=>{

await API.put(`/tasks/${editing.id}`,{
  ...editing,
  status: editing.status.toLowerCase()
});

setEditing(null);

load();

}

return(

<Layout>

{/* CREATE TASK */}

<div className="bg-white p-6 shadow rounded mb-6">

<h2 className="text-lg font-semibold mb-4">
Create Task
</h2>

<div className="flex gap-3">

<input
className="border p-2 flex-1"
placeholder="Title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
/>

<input
className="border p-2 flex-1"
placeholder="Description"
value={description}
onChange={(e)=>setDescription(e.target.value)}
/>

<button
onClick={createTask}
className="bg-blue-600 text-white px-4 rounded"
>
Create
</button>

</div>

</div>


{/* TASK TABLE */}

<div className="bg-white shadow rounded overflow-x-auto max-h-[340px] overflow-auto">

<table className="w-full min-w-[700px]text-center">

<thead className="border-b bg-gray-100 sticky top-0 z-10">

<tr>

<th className="p-3">Title</th>
<th className="p-3">Description</th>
<th className="p-3">Status</th>
<th className="p-3">Actions</th>

</tr>

</thead>

<tbody>

{tasks.map(task=>(
<tr key={task.id} className="border-b">

<td className="p-3">{task.title}</td>

<td className="p-3">{task.description}</td>

<td className="p-3">

<span className={
task.status?.toLowerCase() === "completed"
? "text-green-600 font-semibold"
: "text-yellow-600 font-semibold"
}>
{task.status?.toLowerCase()}
</span>

</td>

<td className="p-3 flex justify-center gap-3">

<button
onClick={()=>startEdit(task)}
className="bg-green-500 text-white px-3 py-1 rounded"
>
Edit
</button>

<button
onClick={()=>deleteTask(task.id)}
className="bg-red-500 text-white px-3 py-1 rounded"
>
Delete
</button>

</td>

</tr>
))}

</tbody>

</table>

</div>


{/* EDIT MODAL */}

{editing && (

<div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">

<div className="bg-white p-6 rounded w-96">

<h3 className="text-lg font-semibold mb-4">
Edit Task
</h3>

<input
className="border p-2 w-full mb-3"
value={editing.title}
onChange={(e)=>setEditing({
...editing,
title:e.target.value
})}
/>

<textarea
className="border p-2 w-full mb-3"
value={editing.description}
onChange={(e)=>setEditing({
...editing,
description:e.target.value
})}
/>

<select
className="border p-2 w-full mb-4"
value={editing.status}
onChange={(e)=>setEditing({
...editing,
status:e.target.value
})}
>

<option value="pending">
Pending
</option>

<option value="completed">
Completed
</option>

</select>

<div className="flex justify-end gap-3">

<button
onClick={()=>setEditing(null)}
className="px-3 py-1 border"
>
Cancel
</button>

<button
onClick={updateTask}
className="bg-blue-600 text-white px-4 py-1 rounded"
>
Save
</button>

</div>

</div>

</div>

)}

</Layout>

)

}