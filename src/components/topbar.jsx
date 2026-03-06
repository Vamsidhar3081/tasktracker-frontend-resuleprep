import { useNavigate } from "react-router-dom";

export default function Topbar(){

const navigate = useNavigate();

const logout = ()=>{
localStorage.removeItem("token");
navigate("/login");
}

return(

<div className="flex justify-between items-center bg-white p-4 border-b">

<h3 className="font-semibold">
Dashboard
</h3>

<button
onClick={logout}
className="bg-red-500 text-white px-3 py-1 rounded"
>
Logout
</button>

</div>

)

}