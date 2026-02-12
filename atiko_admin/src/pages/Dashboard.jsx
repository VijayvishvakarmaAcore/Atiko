
// // src/pages/Dashboard.jsx
// import { useState } from 'react';
// import { 
//   Users, 
//   UserCheck, 
//   Package, 
//   IndianRupee, 
//   Search, 
//   Bell, 
//   ChevronDown, 
//   Activity, 
//   TrendingUp, 
//   Clock 
// } from 'lucide-react';

// import { useAppSelector, useAppDispatch } from '../hooks/reduxHooks';
// import { logout } from '../features/auth/authSlice';

// const Dashboard = () => {
//   const admin = useAppSelector((state) => state.auth.admin);
//   const dispatch = useAppDispatch();
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [rememberMe, setRememberMe] = useState(false);

// // this is for logout  
//   const handleLogout = () => {
//   dispatch(logout());
// };


 

//   // Sample data
//   const stats = [
//     { id: 1, title: 'Total Customers', value: '1,248', icon: Users, color: 'from-blue-400 to-blue-600' },
//     { id: 2, title: 'Active Caregivers', value: '386', icon: UserCheck, color: 'from-green-400 to-green-600' },
//     { id: 3, title: 'Pending Orders', value: '42', icon: Package, color: 'from-yellow-400 to-yellow-600' },
//     { id: 4, title: 'Total Earnings', value: '₹8,42,500', icon: IndianRupee, color: 'from-purple-400 to-purple-600' },
//   ];

//   const recentActivities = [
//     { id: 1, user: 'Rajesh Kumar', avatar: 'RK', activity: 'Booked nursing service', time: '2 hours ago' },
//     { id: 2, user: 'Priya Sharma', avatar: 'PS', activity: 'Placed pharmacy order', time: '4 hours ago' },
//     { id: 3, user: 'Amit Patel', avatar: 'AP', activity: 'KYC approved', time: '6 hours ago' },
//     { id: 4, user: 'Sneha Reddy', avatar: 'SR', activity: 'Scheduled lab test', time: '1 day ago' },
//     { id: 5, user: 'Vikram Singh', avatar: 'VS', activity: 'Completed physiotherapy session', time: '2 days ago' },
//   ];

//   return (
//     <div className="flex flex-col h-full bg-gradient-to-br from-blue-50 via-white to-blue-100">
//       {/* Top Header Bar - NO PADDING ON SIDES */}
//       <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between sticky top-0 z-40">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
//         </div>

//         <div className="flex items-center space-x-4">
//           <div className="relative">
//             <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
//             <input
//               type="text"
//               placeholder="Search..."
//               className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all w-64"
//             />
//           </div>

//           <button className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
//             <Bell className="w-6 h-6 text-gray-600" />
//             <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
//           </button>

//           {/* <div className="flex items-center space-x-3 ml-4 border-l border-gray-200 pl-4">
//             <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold text-lg">
//               SA
//             </div>
//             <div className="hidden md:block">
//               <p className="text-sm font-semibold text-gray-800">Super Admin</p>
//               <p className="text-xs text-gray-500">admin@supercare.com</p>
//             </div>
//             <ChevronDown className="w-4 h-4 text-gray-500" />
//           </div> */}

//           <div className="relative group">
//   <div className="flex items-center space-x-3 ml-4 border-l border-gray-200 pl-4 cursor-pointer">
//     <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold text-lg">
//       {admin?.name
//         ? admin.name
//             .split(' ')
//             .map((n) => n[0])
//             .join('')
//             .toUpperCase()
//         : 'A'}
//     </div>

//     <div className="hidden md:block">
//       <p className="text-sm font-semibold text-gray-800">
//         {admin?.name}
//       </p>
//       <p className="text-xs text-gray-500">
//         {admin?.email}
//       </p>
//     </div>

//     <ChevronDown className="w-4 h-4 text-gray-500" />
//   </div>

//   {/* Dropdown */}
//   {/* <div className="absolute right-0 mt-2 w-32 bg-white border rounded-md shadow-md opacity-0 group-hover:opacity-100 transition">
//     <button
//       onClick={handleLogout}
//       className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
//     >
//       Logout
//     </button>
//   </div> */}

//   <div className="absolute right-0 mt-3 w-44 bg-white border border-gray-100 rounded-xl shadow-lg
//                 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100
//                 transition-all duration-200 origin-top-right z-50">

//   <button
//     onClick={handleLogout}
//     className="flex items-center gap-3 w-full px-4 py-3 text-sm font-medium
//                text-red-600 hover:bg-red-50 active:bg-red-100
//                transition-colors rounded-xl"
//   >
//     {/* Optional icon */}
//     <svg
//       xmlns="http://www.w3.org/2000/svg"
//       className="w-4 h-4"
//       fill="none"
//       viewBox="0 0 24 24"
//       stroke="currentColor"
//       strokeWidth={2}
//     >
//       <path
//         strokeLinecap="round"
//         strokeLinejoin="round"
//         d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H7a2 2 0 01-2-2V7a2 2 0 012-2h4a2 2 0 012 2v1"
//       />
//     </svg>

//     Logout
//   </button>
// </div>

// </div>

//         </div>
//       </header>

//       {/* Main Content Area - PADDING ONLY INSIDE */}
//       <main className="flex-1 overflow-y-auto p-6">
//         {/* Stats Cards Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           {stats.map((stat) => {
//             const Icon = stat.icon;
//             return (
//               <div
//                 key={stat.id}
//                 className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-100"
//               >
//                 <div className="flex items-start justify-between">
//                   <div>
//                     <p className="text-sm text-gray-500 mb-2">{stat.title}</p>
//                     <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
//                   </div>
//                   <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color}`}>
//                     <Icon className="w-6 h-6 text-white" />
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         {/* Charts and Activities Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
//           {/* Sales Overview Card */}
//           <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//             <div className="flex items-center justify-between mb-6">
//               <h2 className="text-xl font-bold text-gray-800">Sales Overview</h2>
//               <div className="flex space-x-2">
//                 <button className="px-3 py-1 text-xs font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
//                   Week
//                 </button>
//                 <button className="px-3 py-1 text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
//                   Month
//                 </button>
//                 <button className="px-3 py-1 text-xs font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
//                   Year
//                 </button>
//               </div>
//             </div>

//             <div className="h-80 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl flex items-center justify-center relative overflow-hidden">
//               <div className="absolute inset-0 flex items-end justify-center px-8 py-6">
//                 <div className="flex space-x-1 w-full">
//                   {[...Array(12)].map((_, i) => (
//                     <div
//                       key={i}
//                       className="flex-1 bg-blue-500 rounded-t-lg transition-all duration-300 hover:bg-blue-600"
//                       style={{ height: `${Math.random() * 80 + 20}%` }}
//                     ></div>
//                   ))}
//                 </div>
//               </div>
              
//               <div className="absolute inset-0 grid grid-cols-12 grid-rows-5 gap-1 px-8 py-6">
//                 {[...Array(60)].map((_, i) => (
//                   <div key={i} className="border border-dashed border-blue-200"></div>
//                 ))}
//               </div>

//               <div className="relative z-10 text-center">
//                 <Activity className="w-16 h-16 text-blue-400 opacity-50" />
//                 <p className="text-gray-500 mt-2">Revenue Analytics Visualization</p>
//               </div>
//             </div>

//             <div className="mt-6 grid grid-cols-4 gap-4">
//               <div className="text-center p-3 bg-blue-50 rounded-lg">
//                 <p className="text-sm text-gray-500">Today</p>
//                 <p className="text-lg font-bold text-blue-600">₹24,500</p>
//               </div>
//               <div className="text-center p-3 bg-green-50 rounded-lg">
//                 <p className="text-sm text-gray-500">This Week</p>
//                 <p className="text-lg font-bold text-green-600">₹1,58,200</p>
//               </div>
//               <div className="text-center p-3 bg-purple-50 rounded-lg">
//                 <p className="text-sm text-gray-500">This Month</p>
//                 <p className="text-lg font-bold text-purple-600">₹4,25,800</p>
//               </div>
//               <div className="text-center p-3 bg-orange-50 rounded-lg">
//                 <p className="text-sm text-gray-500">Growth</p>
//                 <p className="text-lg font-bold text-orange-600">+28.5%</p>
//               </div>
//             </div>
//           </div>

//           {/* Recent Activities Card */}
//           <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//             <div className="flex items-center justify-between mb-6">
//               <h2 className="text-xl font-bold text-gray-800">Recent Activities</h2>
//               <button className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors">
//                 View All
//               </button>
//             </div>

//             <div className="space-y-4">
//               {recentActivities.map((activity) => (
//                 <div key={activity.id} className="flex items-start space-x-3 pb-4 border-b border-gray-100 last:border-0">
//                   <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold text-sm flex-shrink-0">
//                     {activity.avatar}
//                   </div>
//                   <div className="flex-1 min-w-0">
//                     <div className="flex items-start justify-between">
//                       <p className="font-semibold text-gray-800">{activity.user}</p>
//                       <span className="text-xs text-gray-400 whitespace-nowrap">{activity.time}</span>
//                     </div>
//                     <p className="text-sm text-gray-600 mt-1">{activity.activity}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Bottom Row - Charts */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           {/* Booking Stats Card */}
//           <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//             <div className="flex items-center justify-between mb-6">
//               <h2 className="text-xl font-bold text-gray-800">Booking Stats</h2>
//               <div className="flex space-x-2">
//                 <button className="px-3 py-1 text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
//                   2026
//                 </button>
//               </div>
//             </div>

//             <div className="h-64 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl flex items-end justify-center px-6 py-4 relative overflow-hidden">
//               <div className="absolute inset-0 flex items-end justify-around px-4">
//                 <div className="flex flex-col items-center">
//                   <div className="w-3 bg-blue-500 rounded-t-lg h-40 mb-2"></div>
//                   <span className="text-xs text-gray-600">Jan</span>
//                 </div>
//                 <div className="flex flex-col items-center">
//                   <div className="w-3 bg-blue-400 rounded-t-lg h-32 mb-2"></div>
//                   <span className="text-xs text-gray-600">Feb</span>
//                 </div>
//                 <div className="flex flex-col items-center">
//                   <div className="w-3 bg-blue-300 rounded-t-lg h-48 mb-2"></div>
//                   <span className="text-xs text-gray-600">Mar</span>
//                 </div>
//                 <div className="flex flex-col items-center">
//                   <div className="w-3 bg-blue-500 rounded-t-lg h-56 mb-2"></div>
//                   <span className="text-xs text-gray-600">Apr</span>
//                 </div>
//                 <div className="flex flex-col items-center">
//                   <div className="w-3 bg-blue-400 rounded-t-lg h-44 mb-2"></div>
//                   <span className="text-xs text-gray-600">May</span>
//                 </div>
//                 <div className="flex flex-col items-center">
//                   <div className="w-3 bg-blue-600 rounded-t-lg h-64 mb-2"></div>
//                   <span className="text-xs text-gray-600">Jun</span>
//                 </div>
//                 <div className="flex flex-col items-center">
//                   <div className="w-3 bg-blue-500 rounded-t-lg h-52 mb-2"></div>
//                   <span className="text-xs text-gray-600">Jul</span>
//                 </div>
//               </div>
              
//               <div className="absolute inset-0 grid grid-rows-5 gap-1 px-4">
//                 {[...Array(5)].map((_, i) => (
//                   <div key={i} className="border border-dashed border-blue-200"></div>
//                 ))}
//               </div>
//             </div>

//             <div className="mt-6 grid grid-cols-4 gap-4">
//               <div>
//                 <p className="text-sm text-gray-500">Total Bookings</p>
//                 <p className="text-xl font-bold text-gray-800">1,248</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Completed</p>
//                 <p className="text-xl font-bold text-green-600">986</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Cancelled</p>
//                 <p className="text-xl font-bold text-red-600">52</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Pending</p>
//                 <p className="text-xl font-bold text-yellow-600">210</p>
//               </div>
//             </div>
//           </div>

//           {/* Service Distribution Card */}
//           <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
//             <div className="flex items-center justify-between mb-6">
//               <h2 className="text-xl font-bold text-gray-800">Service Breakdown</h2>
//               <button className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors">
//                 Details
//               </button>
//             </div>

//             <div className="flex flex-col md:flex-row items-center gap-8">
//               <div className="relative w-56 h-56 flex-shrink-0">
//                 <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-blue-600" style={{ clipPath: 'polygon(50% 0%, 100% 0%, 100% 50%, 50% 50%)' }}></div>
//                 <div className="absolute inset-0 rounded-full bg-gradient-to-r from-green-400 to-green-600" style={{ clipPath: 'polygon(50% 50%, 100% 50%, 100% 100%, 50% 100%)' }}></div>
//                 <div className="absolute inset-0 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600" style={{ clipPath: 'polygon(0% 50%, 50% 50%, 50% 100%, 0% 100%)' }}></div>
//                 <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-400 to-purple-600" style={{ clipPath: 'polygon(0% 0%, 50% 0%, 50% 50%, 0% 50%)' }}></div>
                
//                 <div className="absolute inset-4 bg-white rounded-full flex items-center justify-center">
//                   <div className="text-center">
//                     <p className="text-2xl font-bold text-gray-800">1,248</p>
//                     <p className="text-xs text-gray-500">Total</p>
//                   </div>
//                 </div>
//               </div>

//               <div className="flex-1 space-y-3">
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center space-x-2">
//                     <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
//                     <span className="text-sm text-gray-700">Pharmacy</span>
//                   </div>
//                   <span className="text-sm font-semibold text-gray-800">42%</span>
//                 </div>
                
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center space-x-2">
//                     <div className="w-3 h-3 bg-green-500 rounded-full"></div>
//                     <span className="text-sm text-gray-700">Lab Tests</span>
//                   </div>
//                   <span className="text-sm font-semibold text-gray-800">28%</span>
//                 </div>
                
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center space-x-2">
//                     <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
//                     <span className="text-sm text-gray-700">Nursing</span>
//                   </div>
//                   <span className="text-sm font-semibold text-gray-800">18%</span>
//                 </div>
                
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center space-x-2">
//                     <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
//                     <span className="text-sm text-gray-700">Physiotherapy</span>
//                   </div>
//                   <span className="text-sm font-semibold text-gray-800">8%</span>
//                 </div>
                
//                 <div className="flex items-center justify-between">
//                   <div className="flex items-center space-x-2">
//                     <div className="w-3 h-3 bg-red-500 rounded-full"></div>
//                     <span className="text-sm text-gray-700">Elder Care</span>
//                   </div>
//                   <span className="text-sm font-semibold text-gray-800">4%</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Dashboard;

// src/pages/Dashboard.jsx
import { useState, useEffect } from 'react';
import { 
  Users, 
  UserCheck, 
  Package, 
  IndianRupee, 
  Search, 
  Bell, 
  ChevronDown, 
  Activity, 
  TrendingUp, 
  Clock,
  AlertCircle,
  CheckCircle,
  XCircle,
  Server,
  Database,
  CreditCard,
  Globe,
  FileText,
  Truck,
  FlaskConical,
  Home,
  UserPlus,
  AlertTriangle,
  Shield,
  Calendar,
  ShoppingCart,
  Pill,
  Thermometer,
  Heart,
  Eye,
  MoreVertical,
  Filter,
  Download,
  RefreshCw,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

import { useAppSelector, useAppDispatch } from '../hooks/reduxHooks';
import { logout } from '../features/auth/authSlice';

const Dashboard = () => {
  const admin = useAppSelector((state) => state.auth.admin);
  const dispatch = useAppDispatch();
  
  // ============ REAL-TIME STATE MANAGEMENT ============
  
  // Loading States
  const [loading, setLoading] = useState({
    kpi: false,
    alerts: false,
    orders: false,
    schedule: false
  });
  
  // Error States
  const [error, setError] = useState(null);
  
  // Filter States
  const [dateRange, setDateRange] = useState('today');
  const [selectedService, setSelectedService] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // ============ DYNAMIC DATA STATES ============
  
  // 📊 KPI Stats - Real-time updatable
  const [stats, setStats] = useState([
    { id: 1, title: 'Total Customers', value: '1,248', previousValue: '1,114', change: '+12%', icon: Users, color: 'from-blue-400 to-blue-600', trend: 'up' },
    { id: 2, title: 'Active Caregivers', value: '86', previousValue: '79', change: '+8%', icon: UserCheck, color: 'from-green-400 to-green-600', trend: 'up' },
    { id: 3, title: "Today's Bookings", value: '89', previousValue: '85', change: '+5%', icon: Calendar, color: 'from-orange-400 to-orange-600', trend: 'up' },
    { id: 4, title: 'Total Revenue', value: '₹45.2L', previousValue: '₹38.3L', change: '+18%', icon: IndianRupee, color: 'from-purple-400 to-purple-600', trend: 'up' },
  ]);

  // 🖥️ System Health - Clickable & Real-time
  const [systemHealth, setSystemHealth] = useState([
    { id: 1, name: 'API Services', status: 'Operational', icon: Server, color: 'text-green-500', bgColor: 'bg-green-100', uptime: '99.9%', responseTime: '234ms' },
    { id: 2, name: 'Database', status: 'Connected', icon: Database, color: 'text-green-500', bgColor: 'bg-green-100', connections: '45', latency: '12ms' },
    { id: 3, name: 'Payment Gateway', status: 'Active', icon: CreditCard, color: 'text-green-500', bgColor: 'bg-green-100', provider: 'Razorpay', today: '₹1.2L' },
    { id: 4, name: 'Server', status: '99.9% Uptime', icon: Globe, color: 'text-green-500', bgColor: 'bg-green-100', cpu: '45%', memory: '62%' },
    { id: 5, name: 'SMS Gateway', status: '85% Limit Left', icon: AlertCircle, color: 'text-yellow-500', bgColor: 'bg-yellow-100', sent: '12,450', limit: '15,000' },
    { id: 6, name: 'FCM', status: 'Working', icon: Bell, color: 'text-green-500', bgColor: 'bg-green-100', active: '1.2K', rate: '100%' },
  ]);

  // 🚨 Real-time Alerts - Clickable
  const [alerts, setAlerts] = useState([
    { id: 1, type: 'warning', message: 'Prescriptions pending verification', count: 12, icon: FileText, color: 'yellow', time: '5 min ago', priority: 'high', read: false },
    { id: 2, type: 'warning', message: 'Caregiver KYC pending approval', count: 5, icon: UserPlus, color: 'yellow', time: '15 min ago', priority: 'medium', read: false },
    { id: 3, type: 'warning', message: 'Refund requests', count: 2, icon: IndianRupee, color: 'yellow', time: '30 min ago', priority: 'high', read: false },
    { id: 4, type: 'success', message: 'All systems normal', count: 8, icon: CheckCircle, color: 'green', time: '1 hour ago', priority: 'low', read: true },
  ]);

  // 📝 Pending Verifications - Clickable
  const [pendingVerifications, setPendingVerifications] = useState([
    { type: 'Prescriptions', count: 12, icon: FileText, color: 'yellow', link: '/prescriptions', priority: 'urgent' },
    { type: 'KYC Documents', count: 5, icon: Shield, color: 'yellow', link: '/caregivers?tab=kyc', priority: 'high' },
    { type: 'Lab Reports', count: 8, icon: FlaskConical, color: 'blue', link: '/lab-tests?tab=pending', priority: 'medium' },
    { type: 'Refund Requests', count: 2, icon: IndianRupee, color: 'red', link: '/payments?tab=refunds', priority: 'high' },
  ]);

  // 📅 Today's Schedule - Clickable Rows
  const [todaysSchedule, setTodaysSchedule] = useState([
    { id: 1, time: '10:30 AM', patient: 'Rajesh K.', patientId: 'CUST001', service: 'Doctor Consultation', provider: 'Dr. Sharma', providerId: 'DOC001', status: 'Confirmed', statusColor: 'green', amount: '₹500', action: 'view' },
    { id: 2, time: '11:00 AM', patient: 'Priya M.', patientId: 'CUST002', service: 'Physiotherapy', provider: 'Ravi V.', providerId: 'CG002', status: 'Ongoing', statusColor: 'blue', amount: '₹800', action: 'track' },
    { id: 3, time: '12:00 PM', patient: 'Amit S.', patientId: 'CUST003', service: 'Lab Test', provider: 'Thyrocare', providerId: 'LAB001', status: 'Pending', statusColor: 'yellow', amount: '₹1,200', action: 'assign' },
    { id: 4, time: '02:00 PM', patient: 'Sunita G.', patientId: 'CUST004', service: 'Nursing', provider: 'Anita D.', providerId: 'CG003', status: 'Confirmed', statusColor: 'green', amount: '₹2,500', action: 'view' },
    { id: 5, time: '04:30 PM', patient: 'Vikram S.', patientId: 'CUST005', service: 'Elder Care', provider: 'Neha S.', providerId: 'CG004', status: 'Pending', statusColor: 'yellow', amount: '₹1,800', action: 'assign' },
  ]);

  // 🛒 Recent Orders - Clickable
  const [recentOrders, setRecentOrders] = useState([
    { id: 1, orderId: '#ORD101', patient: 'Rajesh K.', items: 'Paracetamol 10 tabs', amount: '₹120', status: 'Delivered', statusColor: 'green', time: '10:30 AM', payment: 'UPI', action: 'track' },
    { id: 2, orderId: '#ORD102', patient: 'Priya M.', items: 'BP Monitor', amount: '₹2,450', status: 'Out for Delivery', statusColor: 'blue', time: '10:45 AM', payment: 'Card', action: 'track' },
    { id: 3, orderId: '#ORD103', patient: 'Amit S.', items: 'Diabetes Kit', amount: '₹899', status: 'Processing', statusColor: 'yellow', time: '11:15 AM', payment: 'UPI', action: 'verify' },
    { id: 4, orderId: '#ORD104', patient: 'Sunita G.', items: 'Vitamin D3, B12', amount: '₹650', status: 'Pending', statusColor: 'purple', time: '11:30 AM', payment: 'COD', action: 'verify' },
    { id: 5, orderId: '#ORD105', patient: 'Vikram S.', items: 'Azithromycin 500mg', amount: '₹450', status: 'Pending', statusColor: 'purple', time: '11:45 AM', payment: 'Wallet', action: 'verify' },
  ]);

  // ⚠️ Low Stock Alerts - Clickable
  const [lowStockAlerts, setLowStockAlerts] = useState([
    { id: 1, product: 'Paracetamol 500mg', stock: 45, threshold: 50, status: 'Low Stock', statusColor: 'yellow', category: 'Medicine', supplier: 'MedPlus', action: 'restock' },
    { id: 2, product: 'Azithromycin 500mg', stock: 12, threshold: 30, status: 'Critical', statusColor: 'red', category: 'Antibiotic', supplier: 'Apollo', action: 'urgent' },
    { id: 3, product: 'Vitamin D3 60K', stock: 28, threshold: 40, status: 'Low Stock', statusColor: 'yellow', category: 'Supplement', supplier: 'MedPlus', action: 'restock' },
    { id: 4, product: 'Cetirizine 10mg', stock: 8, threshold: 50, status: 'Critical', statusColor: 'red', category: 'Antihistamine', supplier: 'Apollo', action: 'urgent' },
    { id: 5, product: 'Glucometer Strips', stock: 15, threshold: 100, status: 'Critical', statusColor: 'red', category: 'Equipment', supplier: 'HealthKart', action: 'urgent' },
  ]);

  // 👨‍⚕️ Caregiver Availability - Clickable
  const [caregiverAvailability, setCaregiverAvailability] = useState([
    { id: 1, name: 'Priya Shah', service: 'Nurse', status: 'Online', rating: 4.9, jobs: 89, avatar: 'PS', experience: '5 yrs', phone: '98765****' },
    { id: 2, name: 'Ravi Verma', service: 'Physio', status: 'Online', rating: 4.8, jobs: 67, avatar: 'RV', experience: '4 yrs', phone: '98765****' },
    { id: 3, name: 'Neha Singh', service: 'Elder Care', status: 'Offline', rating: 4.9, jobs: 54, avatar: 'NS', experience: '3 yrs', phone: '98765****' },
    { id: 4, name: 'Anita Devi', service: 'Nurse', status: 'On Duty', rating: 4.7, jobs: 45, avatar: 'AD', experience: '6 yrs', phone: '98765****' },
  ]);

  // 📊 Service Distribution
  const [serviceDistribution, setServiceDistribution] = useState([
    { name: 'Doctor Consultation', percentage: 32, color: 'bg-blue-500', icon: Heart, value: 1245, growth: '+12%' },
    { name: 'Pharmacy', percentage: 28, color: 'bg-green-500', icon: Pill, value: 1089, growth: '+8%' },
    { name: 'Lab Tests', percentage: 18, color: 'bg-purple-500', icon: FlaskConical, value: 698, growth: '+15%' },
    { name: 'Nursing', percentage: 12, color: 'bg-yellow-500', icon: Activity, value: 467, growth: '+5%' },
    { name: 'Physiotherapy', percentage: 7, color: 'bg-orange-500', icon: TrendingUp, value: 272, growth: '+3%' },
    { name: 'Elder Care', percentage: 3, color: 'bg-red-500', icon: Home, value: 116, growth: '+1%' },
  ]);

  // 📈 Sales Data
  const [salesData, setSalesData] = useState({
    today: '₹24,500',
    week: '₹1,58,200',
    month: '₹4,25,800',
    growth: '+28.5%',
    chartData: [65, 72, 68, 85, 92, 88, 95, 102, 98, 105, 112, 108]
  });

  // ⏰ Recent Activities
  const [recentActivities, setRecentActivities] = useState([
    { id: 1, user: 'Rajesh Kumar', avatar: 'RK', activity: 'Booked nursing service', time: '2 hours ago', type: 'booking', priority: 'normal' },
    { id: 2, user: 'Priya Sharma', avatar: 'PS', activity: 'Placed pharmacy order', time: '4 hours ago', type: 'order', priority: 'normal' },
    { id: 3, user: 'Amit Patel', avatar: 'AP', activity: 'KYC approved', time: '6 hours ago', type: 'kyc', priority: 'high' },
    { id: 4, user: 'Sneha Reddy', avatar: 'SR', activity: 'Scheduled lab test', time: '1 day ago', type: 'booking', priority: 'normal' },
    { id: 5, user: 'Vikram Singh', avatar: 'VS', activity: 'Completed physiotherapy session', time: '2 days ago', type: 'service', priority: 'normal' },
    { id: 6, user: 'Anita Devi', avatar: 'AD', activity: 'Caregiver joined', time: '2 days ago', type: 'onboarding', priority: 'medium' },
  ]);

  // ============ REAL-TIME SIMULATION ============
  
  // Simulate Real-time Updates
  useEffect(() => {
    // Update every 30 seconds
    const interval = setInterval(() => {
      refreshData();
    }, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const refreshData = () => {
    // Update KPI Stats
    setStats(prevStats => 
      prevStats.map(stat => ({
        ...stat,
        value: stat.id === 1 ? '1,256' : 
               stat.id === 2 ? '89' : 
               stat.id === 3 ? '94' : 
               '₹46.8L',
        change: stat.id === 1 ? '+13%' : 
                stat.id === 2 ? '+11%' : 
                stat.id === 3 ? '+8%' : 
                '+21%'
      }))
    );

    // Update Alerts Count
    setAlerts(prevAlerts =>
      prevAlerts.map(alert =>
        alert.id === 1 ? { ...alert, count: 14 } :
        alert.id === 2 ? { ...alert, count: 6 } :
        alert.id === 3 ? { ...alert, count: 3 } :
        alert
      )
    );

    setPendingVerifications(prev =>
      prev.map(item =>
        item.type === 'Prescriptions' ? { ...item, count: 14 } :
        item.type === 'KYC Documents' ? { ...item, count: 6 } :
        item.type === 'Refund Requests' ? { ...item, count: 3 } :
        item
      )
    );

    // Update Sales Data
    setSalesData(prev => ({
      ...prev,
      today: '₹26,200',
      growth: '+30.2%'
    }));
  };

  // ============ CLICK HANDLERS - REAL-TIME ACTIONS ============

  // 📊 KPI Card Click Handler
  const handleKPIClick = (stat) => {
    switch(stat.title) {
      case 'Total Customers':
        window.location.href = '/customers';
        break;
      case 'Active Caregivers':
        window.location.href = '/caregivers?status=active';
        break;
      case "Today's Bookings":
        window.location.href = '/appointments?date=today';
        break;
      case 'Total Revenue':
        window.location.href = '/payments';
        break;
      default:
        break;
    }
  };

  // 🚨 Alert Click Handler
  const handleAlertClick = (alert) => {
    // Mark as read
    setAlerts(prevAlerts =>
      prevAlerts.map(a =>
        a.id === alert.id ? { ...a, read: true } : a
      )
    );

    // Navigate based on alert type
    if (alert.message.includes('Prescriptions')) {
      window.location.href = '/prescriptions?status=pending';
    } else if (alert.message.includes('KYC')) {
      window.location.href = '/caregivers?tab=kyc';
    } else if (alert.message.includes('Refund')) {
      window.location.href = '/payments?tab=refunds';
    }
  };

  // 📝 Pending Verification Click Handler
  const handleVerificationClick = (item) => {
    switch(item.type) {
      case 'Prescriptions':
        window.location.href = '/prescriptions?status=pending';
        break;
      case 'KYC Documents':
        window.location.href = '/caregivers?tab=kyc';
        break;
      case 'Lab Reports':
        window.location.href = '/lab-tests?tab=pending';
        break;
      case 'Refund Requests':
        window.location.href = '/payments?tab=refunds';
        break;
      default:
        break;
    }
  };

  // 📅 Schedule Row Click Handler
  const handleScheduleClick = (appointment) => {
    window.location.href = `/appointments/${appointment.id}`;
  };

  // 🛒 Order Click Handler
  const handleOrderClick = (order) => {
    window.location.href = `/orders/${order.orderId.replace('#', '')}`;
  };

  // ⚠️ Stock Alert Click Handler
  const handleStockClick = (item) => {
    window.location.href = `/pharmacy/inventory?product=${item.product}`;
  };

  // 👨‍⚕️ Caregiver Click Handler
  const handleCaregiverClick = (caregiver) => {
    window.location.href = `/caregivers/${caregiver.id}`;
  };

  // 🔔 Notification Bell Click
  const handleNotificationClick = () => {
    window.location.href = '/notifications';
  };

  // 🎯 View All Click Handlers
  const handleViewAll = (type) => {
    switch(type) {
      case 'schedule':
        window.location.href = '/appointments';
        break;
      case 'orders':
        window.location.href = '/orders';
        break;
      case 'inventory':
        window.location.href = '/pharmacy/inventory';
        break;
      case 'caregivers':
        window.location.href = '/caregivers';
        break;
      case 'activities':
        window.location.href = '/activities';
        break;
      default:
        break;
    }
  };

  // 🎯 Action Button Handler
  const handleAction = (action, data) => {
    switch(action) {
      case 'track':
        window.location.href = `/tracking/${data.orderId || data.id}`;
        break;
      case 'verify':
        window.location.href = `/prescriptions/verify?order=${data.orderId}`;
        break;
      case 'assign':
        window.location.href = `/appointments/${data.id}/assign`;
        break;
      case 'restock':
        window.location.href = `/pharmacy/orders/create?product=${data.product}`;
        break;
      case 'urgent':
        window.location.href = `/pharmacy/inventory/urgent?product=${data.product}`;
        break;
      default:
        break;
    }
  };

  // 🔄 Refresh Handler
  const handleRefresh = () => {
    setLoading({ ...loading, kpi: true });
    setTimeout(() => {
      refreshData();
      setLoading({ ...loading, kpi: false });
    }, 500);
  };

  // 📊 Date Range Filter Handler
  const handleDateRangeChange = (range) => {
    setDateRange(range);
    // Simulate data refresh based on date range
    refreshData();
  };

  // ============ RENDER COMPONENTS ============

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* ========== HEADER WITH REAL-TIME ACTIONS ========== */}
      <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between sticky top-0 z-40">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">
            Welcome back, {admin?.name || 'Admin'}! 
            <span className="ml-2 text-green-600 bg-green-50 px-2 py-0.5 rounded-full text-xs">
              {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
          </p>
        </div>

        <div className="flex items-center space-x-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search patients, orders, caregivers..."
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all w-80"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Date Range Filter */}
          <div className="flex items-center space-x-1 bg-gray-100 p-1 rounded-lg">
            <button 
              onClick={() => handleDateRangeChange('today')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                dateRange === 'today' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:bg-gray-200'
              }`}
            >
              Today
            </button>
            <button 
              onClick={() => handleDateRangeChange('week')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                dateRange === 'week' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:bg-gray-200'
              }`}
            >
              Week
            </button>
            <button 
              onClick={() => handleDateRangeChange('month')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                dateRange === 'month' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:bg-gray-200'
              }`}
            >
              Month
            </button>
          </div>

          {/* Refresh Button */}
          <button 
            onClick={handleRefresh}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            disabled={loading.kpi}
          >
            <RefreshCw className={`w-5 h-5 text-gray-600 ${loading.kpi ? 'animate-spin' : ''}`} />
          </button>

          {/* Notification Bell - Clickable */}
          <button 
            onClick={handleNotificationClick}
            className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <Bell className="w-6 h-6 text-gray-600" />
            {alerts.filter(a => !a.read).length > 0 && (
              <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs flex items-center justify-center rounded-full">
                {alerts.filter(a => !a.read).length}
              </span>
            )}
          </button>

          {/* User Menu */}
          <div className="relative group">
            <div className="flex items-center space-x-3 ml-4 border-l border-gray-200 pl-4 cursor-pointer">
              <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold text-lg">
                {admin?.name
                  ? admin.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .toUpperCase()
                  : 'A'}
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-semibold text-gray-800">{admin?.name || 'Admin'}</p>
                <p className="text-xs text-gray-500">{admin?.email || 'admin@supercare.com'}</p>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-500" />
            </div>
            <div className="absolute right-0 mt-3 w-44 bg-white border border-gray-100 rounded-xl shadow-lg opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 origin-top-right z-50">
              <button
                onClick={() => dispatch(logout())}
                className="flex items-center gap-3 w-full px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 active:bg-red-100 transition-colors rounded-xl"
              >
                <XCircle className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ========== MAIN CONTENT ========== */}
      <main className="flex-1 overflow-y-auto p-6">
        
        {/* ===== SECTION 1: KPI STATS CARDS - CLICKABLE ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                onClick={() => handleKPIClick(stat)}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 border border-gray-100 cursor-pointer transform hover:scale-105"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">{stat.title}</p>
                    <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                    <div className="flex items-center mt-2">
                      <span className={`text-xs font-medium ${
                        stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                      } bg-${stat.trend === 'up' ? 'green' : 'red'}-50 px-2 py-0.5 rounded-full`}>
                        {stat.change}
                      </span>
                      <span className="text-xs text-gray-400 ml-2">vs last month</span>
                    </div>
                  </div>
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color}`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ===== SECTION 2: SYSTEM HEALTH + REAL-TIME ALERTS ===== */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* System Health Snapshot - Clickable Cards */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <Server className="w-5 h-5 text-blue-600" />
                System Health Snapshot
              </h2>
              <div className="flex items-center gap-2">
                <span className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full font-medium">
                  Last Updated: Just now
                </span>
                <button className="p-1 hover:bg-gray-100 rounded-lg">
                  <RefreshCw className="w-4 h-4 text-gray-500" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {systemHealth.map((item) => {
                const Icon = item.icon;
                return (
                  <div 
                    key={item.id} 
                    className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-colors cursor-pointer"
                    onClick={() => window.location.href = `/system/${item.name.toLowerCase().replace(' ', '-')}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${item.bgColor}`}>
                        <Icon className={`w-5 h-5 ${item.color}`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-gray-500">{item.name}</p>
                        <p className={`text-sm font-semibold ${item.color}`}>{item.status}</p>
                        {item.responseTime && (
                          <p className="text-xs text-gray-400 mt-1">Resp: {item.responseTime}</p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Real-time Alerts - Clickable */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
                Real-time Alerts
              </h2>
              <span className="text-xs bg-red-100 text-red-800 px-3 py-1 rounded-full font-medium">
                {alerts.filter(a => !a.read).length} New
              </span>
            </div>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {alerts.filter(a => !a.read).length > 0 ? (
                alerts.filter(a => !a.read).map((alert) => {
                  const Icon = alert.icon;
                  return (
                    <div 
                      key={alert.id} 
                      onClick={() => handleAlertClick(alert)}
                      className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
                    >
                      <div className={`p-2 rounded-lg bg-${alert.color}-100`}>
                        <Icon className={`w-4 h-4 text-${alert.color}-600`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-700">{alert.message}</p>
                        <div className="flex items-center justify-between mt-1">
                          <p className={`text-lg font-bold text-${alert.color}-600`}>{alert.count}</p>
                          <span className="text-xs text-gray-400">{alert.time}</span>
                        </div>
                      </div>
                      {alert.priority === 'high' && (
                        <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-8">
                  <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-2" />
                  <p className="text-gray-500">No new alerts</p>
                </div>
              )}
            </div>
            <button 
              onClick={() => window.location.href = '/alerts'}
              className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium text-center py-2 border-t border-gray-100 pt-4"
            >
              View All Alerts →
            </button>
          </div>
        </div>

        {/* ===== SECTION 3: PENDING VERIFICATIONS + TODAY'S SCHEDULE ===== */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Pending Verifications - Clickable */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5 text-yellow-600" />
              Pending Verifications
            </h2>
            <div className="space-y-4">
              {pendingVerifications.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div 
                    key={index} 
                    onClick={() => handleVerificationClick(item)}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg bg-${item.color}-100`}>
                        <Icon className={`w-5 h-5 text-${item.color}-600`} />
                      </div>
                      <div>
                        <span className="text-sm font-medium text-gray-700">{item.type}</span>
                        {item.priority === 'urgent' && (
                          <span className="ml-2 text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full">Urgent</span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 bg-${item.color}-100 text-${item.color}-700 rounded-full text-sm font-bold`}>
                        {item.count}
                      </span>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                  </div>
                );
              })}
            </div>
            <button 
              onClick={() => window.location.href = '/verifications'}
              className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium text-center py-2"
            >
              View All Verifications →
            </button>
          </div>

          {/* Today's Schedule - Clickable Rows */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Today's Schedule
              </h2>
              <button 
                onClick={() => handleViewAll('schedule')}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                View All
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 text-xs text-gray-500 uppercase">
                  <tr>
                    <th className="px-4 py-3 text-left">Time</th>
                    <th className="px-4 py-3 text-left">Patient</th>
                    <th className="px-4 py-3 text-left">Service</th>
                    <th className="px-4 py-3 text-left">Provider</th>
                    <th className="px-4 py-3 text-left">Status</th>
                    <th className="px-4 py-3 text-left">Amount</th>
                    <th className="px-4 py-3 text-left">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {todaysSchedule.map((item) => (
                    <tr 
                      key={item.id} 
                      className="hover:bg-gray-50 cursor-pointer transition-colors"
                      onClick={() => handleScheduleClick(item)}
                    >
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">{item.time}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{item.patient}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{item.service}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{item.provider}</td>
                      <td className="px-4 py-3">
                        <span className={`px-3 py-1 bg-${item.statusColor}-100 text-${item.statusColor}-700 rounded-full text-xs font-medium`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm font-medium text-gray-900">{item.amount}</td>
                      <td className="px-4 py-3">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAction(item.action, item);
                          }}
                          className="text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors"
                        >
                          {item.action === 'track' ? 'Track' : 
                           item.action === 'assign' ? 'Assign' : 
                           'View'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ===== SECTION 4: RECENT ORDERS + LOW STOCK ALERTS ===== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Recent Orders - Clickable */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-green-600" />
                Recent Pharmacy Orders
              </h2>
              <button 
                onClick={() => handleViewAll('orders')}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                View All
              </button>
            </div>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {recentOrders.map((order) => (
                <div 
                  key={order.id} 
                  onClick={() => handleOrderClick(order)}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-gray-800">{order.orderId}</p>
                      <span className="text-xs text-gray-500">{order.time}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{order.patient} • {order.items}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`px-2 py-0.5 bg-${order.statusColor}-100 text-${order.statusColor}-700 rounded-full text-xs font-medium`}>
                        {order.status}
                      </span>
                      <span className="text-xs text-gray-400">{order.payment}</span>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-3">
                    <p className="text-sm font-bold text-gray-900">{order.amount}</p>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAction(order.action, order);
                      }}
                      className="text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors"
                    >
                      {order.action === 'track' ? 'Track' : 'Verify'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Low Stock Alerts - Clickable */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <Package className="w-5 h-5 text-red-600" />
                Low Stock Alerts
              </h2>
              <span className="text-xs bg-red-100 text-red-800 px-3 py-1 rounded-full font-medium">
                Critical: {lowStockAlerts.filter(i => i.status === 'Critical').length}
              </span>
            </div>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {lowStockAlerts.map((item) => (
                <div 
                  key={item.id} 
                  onClick={() => handleStockClick(item)}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-gray-800">{item.product}</p>
                      <span className={`px-2 py-0.5 bg-${item.statusColor}-100 text-${item.statusColor}-700 rounded-full text-xs font-medium`}>
                        {item.status}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Stock: {item.stock} units • Threshold: {item.threshold} • {item.category}
                    </p>
                  </div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAction(item.action, item);
                    }}
                    className={`text-xs px-3 py-1.5 rounded-lg transition-colors ${
                      item.action === 'urgent' 
                        ? 'bg-red-50 text-red-600 hover:bg-red-100' 
                        : 'bg-yellow-50 text-yellow-600 hover:bg-yellow-100'
                    }`}
                  >
                    {item.action === 'urgent' ? 'Reorder Now' : 'Restock'}
                  </button>
                </div>
              ))}
            </div>
            <button 
              onClick={() => handleViewAll('inventory')}
              className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium text-center py-2 border-t border-gray-100 pt-4"
            >
              Manage Inventory →
            </button>
          </div>
        </div>

        {/* ===== SECTION 5: CAREGIVER AVAILABILITY + SERVICE DISTRIBUTION ===== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Caregiver Availability - Clickable */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-blue-600" />
                Caregiver Availability
              </h2>
              <button 
                onClick={() => handleViewAll('caregivers')}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                View All
              </button>
            </div>
            <div className="space-y-4">
              {caregiverAvailability.map((caregiver) => (
                <div 
                  key={caregiver.id} 
                  onClick={() => handleCaregiverClick(caregiver)}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">
                      {caregiver.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{caregiver.name}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <p className="text-xs text-gray-500">{caregiver.service}</p>
                        <span className="text-xs text-yellow-500">⭐ {caregiver.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 ${
                      caregiver.status === 'Online' ? 'bg-green-100 text-green-700' : 
                      caregiver.status === 'On Duty' ? 'bg-blue-100 text-blue-700' : 
                      'bg-gray-100 text-gray-700'
                    } rounded-full text-xs font-medium`}>
                      {caregiver.status}
                    </span>
                    <p className="text-xs text-gray-500 mt-1">{caregiver.jobs} jobs</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Service Distribution - Interactive */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <Activity className="w-5 h-5 text-purple-600" />
                Service Distribution
              </h2>
              <select 
                className="text-xs border border-gray-200 rounded-lg px-2 py-1"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
              >
                <option value="all">All Services</option>
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
              </select>
            </div>
            <div className="space-y-4">
              {serviceDistribution.map((service, index) => {
                const Icon = service.icon;
                return (
                  <div 
                    key={index} 
                    className="flex items-center gap-3 hover:bg-gray-50 p-2 rounded-lg transition-colors cursor-pointer"
                    onClick={() => window.location.href = `/services/${service.name.toLowerCase().replace(' ', '-')}`}
                  >
                    <div className={`w-8 h-8 ${service.color} bg-opacity-20 rounded-lg flex items-center justify-center`}>
                      <Icon className={`w-4 h-4 ${service.color.replace('bg', 'text')}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <div>
                          <span className="text-sm text-gray-700">{service.name}</span>
                          <span className="text-xs text-gray-400 ml-2">{service.value} bookings</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-gray-900">{service.percentage}%</span>
                          <span className="text-xs text-green-600 bg-green-50 px-1.5 py-0.5 rounded">
                            {service.growth}
                          </span>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className={`${service.color} h-2 rounded-full transition-all duration-500`} 
                             style={{ width: `${service.percentage}%` }}>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ===== SECTION 6: SALES OVERVIEW + RECENT ACTIVITIES ===== */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sales Overview - Interactive Chart */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                Sales Overview
              </h2>
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => handleDateRangeChange('week')}
                  className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors ${
                    dateRange === 'week' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  Week
                </button>
                <button 
                  onClick={() => handleDateRangeChange('month')}
                  className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors ${
                    dateRange === 'month' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  Month
                </button>
                <button 
                  onClick={() => handleDateRangeChange('year')}
                  className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors ${
                    dateRange === 'year' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  Year
                </button>
                <button className="p-1 hover:bg-gray-100 rounded-lg">
                  <Download className="w-4 h-4 text-gray-500" />
                </button>
              </div>
            </div>
            <div className="h-64 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-4">
              <div className="relative h-full flex items-end justify-between">
                {salesData.chartData.map((height, index) => (
                  <div key={index} className="flex flex-col items-center group">
                    <div 
                      className="w-8 bg-blue-500 rounded-t-lg cursor-pointer transition-all duration-300 group-hover:bg-blue-600 group-hover:scale-105"
                      style={{ height: `${height}px` }}
                      onClick={() => console.log(`Day ${index + 1}: ${height}`)}
                    >
                      <div className="relative">
                        <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          ₹{height * 100}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-gray-600 mt-2">D{index + 1}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6 grid grid-cols-4 gap-4">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <p className="text-xs text-gray-500">Today</p>
                <p className="text-lg font-bold text-blue-600">{salesData.today}</p>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <p className="text-xs text-gray-500">This Week</p>
                <p className="text-lg font-bold text-green-600">{salesData.week}</p>
              </div>
              <div className="text-center p-3 bg-purple-50 rounded-lg">
                <p className="text-xs text-gray-500">This Month</p>
                <p className="text-lg font-bold text-purple-600">{salesData.month}</p>
              </div>
              <div className="text-center p-3 bg-orange-50 rounded-lg">
                <p className="text-xs text-gray-500">Growth</p>
                <p className="text-lg font-bold text-orange-600">{salesData.growth}</p>
              </div>
            </div>
          </div>

          {/* Recent Activities - Clickable */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <Clock className="w-5 h-5 text-gray-600" />
                Recent Activities
              </h2>
              <button 
                onClick={() => handleViewAll('activities')}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                View All
              </button>
            </div>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {recentActivities.map((activity) => (
                <div 
                  key={activity.id} 
                  className="flex items-start space-x-3 pb-4 border-b border-gray-100 last:border-0 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
                  onClick={() => window.location.href = `/activities/${activity.id}`}
                >
                  <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold text-sm flex-shrink-0">
                    {activity.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <p className="font-semibold text-gray-800">{activity.user}</p>
                      <span className="text-xs text-gray-400 whitespace-nowrap">{activity.time}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{activity.activity}</p>
                    {activity.priority === 'high' && (
                      <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full mt-1 inline-block">
                        High Priority
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;