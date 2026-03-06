// import { BrowserRouter,Routes,Route,Navigate } from "react-router-dom";

// import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";
// import Tasks from "./pages/Tasks";

// function App(){

// return(

// <BrowserRouter>

// <Routes>

// <Route path="/" element={<Navigate to="/login"/>}/>

// <Route path="/login" element={<Login/>}/>

// <Route path="/dashboard" element={<Dashboard/>}/>

// <Route path="/tasks" element={<Tasks/>}/>

// </Routes>

// </BrowserRouter>

// )

// }

// export default App;

import { BrowserRouter,Routes,Route,Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import ProtectedRoute from "./components/ProtectedRoute";

function App(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Navigate to="/login"/>}/>

<Route path="/login" element={<Login/>}/>

<Route path="/register" element={<Register/>}/>

<Route
path="/dashboard"
element={<ProtectedRoute><Dashboard/></ProtectedRoute>}
/>

<Route
path="/tasks"
element={<ProtectedRoute><Tasks/></ProtectedRoute>}
/>

</Routes>

</BrowserRouter>

)

}

export default App;