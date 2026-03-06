
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/api";

export default function Login(){

const navigate = useNavigate();

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");
const [error,setError] = useState("");
const [loading,setLoading] = useState(false);

const handleSubmit = async(e)=>{

e.preventDefault();

if(!email || !password){
setError("All fields are required");
return;
}

try{

setLoading(true);

const res = await API.post("/auth/login",{email,password});

localStorage.setItem("token",res.data.token);

navigate("/dashboard");

}catch(err){

setError(
err.response?.data?.message || "Invalid credentials"
);

}finally{

setLoading(false);

}

};

return(

<div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

<div className="bg-white shadow-lg rounded-lg w-full max-w-md p-8">

<h2 className="text-2xl font-bold text-center mb-6">
Login
</h2>

<form onSubmit={handleSubmit} className="space-y-4">

<input
type="email"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
className="w-full border p-2 rounded"
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
className="w-full border p-2 rounded"
/>

{error && (
<p className="text-red-500 text-sm">
{error}
</p>
)}

<button
type="submit"
disabled={loading}
className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
>
{loading ? "Logging in..." : "Login"}
</button>

</form>

<p className="text-center text-sm mt-4">

Don't have an account?

<Link
to="/register"
className="text-blue-600 ml-1"
>
Register
</Link>

</p>

</div>

</div>

)

}