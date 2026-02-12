
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { useState } from "react";
// import Sidebar from "./components/Sidebar";
// import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";
// import Customers from "./pages/Customers";
// import Caregivers from "./pages/Caregivers";
// import Appointments from "./pages/Appointments";
// import Pharmacy from "./pages/Pharmacy";
// import Reports from "./pages/Reports";
// import Orders from "./pages/Orders";
// import Payments from "./pages/Payments";
// import Settings from "./pages/Settings";


// function App() {
//   const [isSidebarOpen, setIsSidebarOpen] = useState(true);

//   return (
//     <Router>
//       <Routes>
//         {/* Login Page */}
//         <Route path="/login" element={<Login />} />

//         {/* Protected Layout */}
//         <Route
//           path="/*"
//           element={
//             <div className="flex h-screen w-screen overflow-hidden">
              
//               {/* Sidebar */}
//               <Sidebar
//                 isExpanded={isSidebarOpen}
//                 onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
//               />

//               {/* Main Content */}
//               <div className="flex-1 h-full overflow-auto bg-gray-100">
//                 <Routes>
//                   <Route path="/" element={<Dashboard />} />
//                   <Route path="/customers" element={<Customers />} />
//                   <Route path="/caregivers" element={<Caregivers />} />
//                   <Route path="/appointments" element={<Appointments />} />
//                   <Route path="/pharmacy" element ={<Pharmacy/>}/>
//                    <Route path="/reports" element ={<Reports/>}/>
//                    <Route path="/orders" element={<Orders />} />
//                     <Route path="/payments" element={<Payments />} />
//                       <Route path="/settings" element={<Settings />} />
                 
                   
//                 </Routes>
//               </div>

//             </div>
//           }
//         />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

// this commented code for login page put in front 


import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import { useAppSelector } from './hooks/reduxHooks';
import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import Caregivers from "./pages/Caregivers";
import Appointments from "./pages/Appointments";
import Pharmacy from "./pages/Pharmacy";
import Reports from "./pages/Reports";
import Orders from "./pages/Orders";
import Payments from "./pages/Payments";
import Settings from "./pages/Settings";
import LabManagement from "./pages/LabManagement";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

 

const token = useAppSelector((state) => state.auth.token);
const isLoggedIn = !!token;


  return (
    <Router>
     <Routes>
  {/* Default route */}
  <Route
    path="/"
    element={<Navigate to={isLoggedIn ? "/dashboard" : "/login"} />}
  />

  {/* Login */}
  <Route
    path="/login"
    element={isLoggedIn ? <Navigate to="/dashboard" /> : <Login />}
  />

  {/* Protected area */}
  <Route
    path="/*"
    element={
      isLoggedIn ? (
        <div className="flex h-screen w-screen overflow-hidden">
          <Sidebar
            isExpanded={isSidebarOpen}
            onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
          />

          <div className="flex-1 h-full overflow-auto bg-gray-100">
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/caregivers" element={<Caregivers />} />
              <Route path="/appointments" element={<Appointments />} />
              <Route path="/pharmacy" element={<Pharmacy />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/payments" element={<Payments />} />
              <Route path="/labs" element={<LabManagement />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </div>
        </div>
      ) : (
        <Navigate to="/login" />
      )
    }
  />
</Routes>

    </Router>
  );
}

export default App;

