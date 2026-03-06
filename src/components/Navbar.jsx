
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={{display:"flex",justifyContent:"space-between",padding:"10px",background:"#2563eb",color:"white"}}>
      <h3>Task Tracker</h3>
      <div style={{display:"flex",gap:"10px"}}>
        <button onClick={()=>navigate("/dashboard")}>Dashboard</button>
        <button onClick={()=>navigate("/tasks")}>Tasks</button>
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}