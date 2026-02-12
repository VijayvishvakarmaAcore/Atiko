// import { useState, useEffect } from 'react';
// import { ChevronLeft, ChevronRight, Home, Users, Calendar, Settings, Shield, ShoppingBag, BarChart, FileText, User, CreditCard } from 'lucide-react';

// const Sidebar = () => {
//   const [isExpanded, setIsExpanded] = useState(true);
//   const [isHovered, setIsHovered] = useState(false);
//   const [isToggled, setIsToggled] = useState(false);

//   useEffect(() => {
//     // Initialize with user preference from localStorage
//     const savedState = localStorage.getItem('sidebarState');
//     if (savedState) {
//       setIsExpanded(JSON.parse(savedState));
//     }
//   }, []);

//   useEffect(() => {
//     // Save state to localStorage
//     localStorage.setItem('sidebarState', JSON.stringify(isExpanded));
//   }, [isExpanded]);

//   const toggleSidebar = () => {
//     setIsExpanded(!isExpanded);
//     setIsToggled(!isToggled);
//   };

//   const handleMouseEnter = () => {
//     if (!isToggled) {
//       setIsHovered(true);
//       setIsExpanded(true);
//     }
//   };

//   const handleMouseLeave = () => {
//     if (!isToggled) {
//       setIsHovered(false);
//       setIsExpanded(false);
//     }
//   };

//   const menuItems = [
//     { icon: Home, label: 'Dashboard' },
//     { icon: Users, label: 'Customers' },
//     { icon: User, label: 'Caregivers' },
//     { icon: Calendar, label: 'Appointments' },
//     { icon: ShoppingBag, label: 'Pharmacy' },
//     { icon: BarChart, label: 'Reports' },
//     { icon: FileText, label: 'Orders' },
//     { icon: CreditCard, label: 'Payments' },
//     { icon: Settings, label: 'Settings' },
//   ];

//   return (
//     <aside
//       className={`fixed left-0 top-0 h-full bg-blue-700 text-white transition-all duration-300 z-50
//         ${isExpanded ? 'w-64' : 'w-16'}
//         ${isToggled && !isHovered ? 'w-16' : ''}`}
//       onMouseEnter={handleMouseEnter}
//       onMouseLeave={handleMouseLeave}
//     >
//       {/* Logo Section */}
//       <div className="flex items-center h-16 px-4 border-b border-blue-600">
//         {isExpanded ? (
//           <div className="flex items-center">
//             <Shield className="w-8 h-8 text-blue-200" />
//             <span className="ml-3 text-xl font-bold">Admin Panel</span>
//           </div>
//         ) : (
//           <div className="flex justify-center w-full">
//             <Shield className="w-8 h-8 text-blue-200" />
//           </div>
//         )}
//       </div>

//       {/* Navigation Menu */}
//       <nav className="mt-4">
//         {menuItems.map((item, index) => (
//           <a
//             key={index}
//             href={`#${item.label.toLowerCase()}`}
//             className={`flex items-center px-4 py-3 hover:bg-blue-600 transition-colors duration-200
//               ${isExpanded ? 'justify-start' : 'justify-center'}`}
//           >
//             <item.icon className="w-5 h-5" />
//             {isExpanded && (
//               <span className="ml-3 whitespace-nowrap">{item.label}</span>
//             )}
//           </a>
//         ))}
//       </nav>

//       {/* Toggle Button */}
//       <div className="absolute bottom-0 w-full border-t border-blue-600">
//         <button
//           onClick={toggleSidebar}
//           className={`flex items-center w-full px-4 py-3 hover:bg-blue-600 transition-colors duration-200
//             ${isExpanded ? 'justify-end' : 'justify-center'}`}
//         >
//           {isExpanded ? (
//             <ChevronLeft className="w-5 h-5" />
//           ) : (
//             <ChevronRight className="w-5 h-5" />
//           )}
//           {isExpanded && <span className="ml-3 whitespace-nowrap">Collapse</span>}
//         </button>
//       </div>
//     </aside>
//   );
// };

// export default Sidebar;


// // src/components/Sidebar.jsx
// import { useState, useEffect } from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import { 
//   ChevronLeft, 
//   ChevronRight, 
//   Home, 
//   Users, 
//   Calendar, 
//   Settings, 
//   Shield, 
//   ShoppingBag, 
//   BarChart, 
//   FileText, 
//   User, 
//   CreditCard 
// } from 'lucide-react';

// const Sidebar = ({ isExpanded, onToggle }) => {
//   const location = useLocation();
  
//   // Hover state for auto-expand
//   const [isHovered, setIsHovered] = useState(false);
//   const [isToggled, setIsToggled] = useState(false);

//   useEffect(() => {
//     // Initialize with user preference from localStorage
//     const savedState = localStorage.getItem('sidebarState');
//     if (savedState) {
//       onToggle(); // If saved as collapsed, toggle it
//     }
//   }, []);

//   useEffect(() => {
//     // Save state to localStorage
//     localStorage.setItem('sidebarState', JSON.stringify(isExpanded));
//   }, [isExpanded]);

//   const toggleSidebar = () => {
//     onToggle();
//     setIsToggled(!isToggled);
//   };

//   const handleMouseEnter = () => {
//     if (!isToggled) {
//       setIsHovered(true);
//     }
//   };

//   const handleMouseLeave = () => {
//     if (!isToggled) {
//       setIsHovered(false);
//     }
//   };

//   const menuItems = [
//     { icon: Home, label: 'Dashboard', path: '/' },
//     { icon: Users, label: 'Customers', path: '/customers' },
//     { icon: User, label: 'Caregivers', path: '/caregivers' },
//     { icon: Calendar, label: 'Appointments', path: '/appointments' },
//     { icon: ShoppingBag, label: 'Pharmacy', path: '/pharmacy' },
//     { icon: BarChart, label: 'Reports', path: '/reports' },
//     { icon: FileText, label: 'Orders', path: '/orders' },
//     { icon: CreditCard, label: 'Payments', path: '/payments' },
//     { icon: Settings, label: 'Settings', path: '/settings' },
//   ];

//   return (
//     <aside
//       className={`fixed left-0 top-0 h-full bg-blue-700 text-white transition-all duration-300 z-50
//         ${isExpanded || isHovered ? 'w-64' : 'w-16'}`}
//       onMouseEnter={handleMouseEnter}
//       onMouseLeave={handleMouseLeave}
//     >
//       {/* Logo Section */}
//       <div className="flex items-center h-16 px-4 border-b border-blue-600">
//         {isExpanded || isHovered ? (
//           <div className="flex items-center">
//             <Shield className="w-8 h-8 text-blue-200" />
//             <span className="ml-3 text-xl font-bold">Admin Panel</span>
//           </div>
//         ) : (
//           <div className="flex justify-center w-full">
//             <Shield className="w-8 h-8 text-blue-200" />
//           </div>
//         )}
//       </div>

//       {/* Navigation Menu */}
//       <nav className="mt-4">
//         {menuItems.map((item, index) => {
//           const Icon = item.icon;
//           const isActive = location.pathname === item.path;
          
//           return (
//             <Link
//               key={index}
//               to={item.path}
//               className={`flex items-center px-4 py-3 hover:bg-blue-600 transition-colors duration-200
//                 ${isActive ? 'bg-blue-800 font-semibold' : ''}
//                 ${(isExpanded || isHovered) ? 'justify-start' : 'justify-center'}`}
//             >
//               <Icon className="w-5 h-5" />
//               {(isExpanded || isHovered) && (
//                 <span className="ml-3 whitespace-nowrap">{item.label}</span>
//               )}
//             </Link>
//           );
//         })}
//       </nav>

//       {/* Toggle Button */}
//       <div className="absolute bottom-0 w-full border-t border-blue-600">
//         <button
//           onClick={toggleSidebar}
//           className={`flex items-center w-full px-4 py-3 hover:bg-blue-600 transition-colors duration-200
//             ${(isExpanded || isHovered) ? 'justify-end' : 'justify-center'}`}
//         >
//           {(isExpanded || isHovered) ? (
//             <ChevronLeft className="w-5 h-5" />
//           ) : (
//             <ChevronRight className="w-5 h-5" />
//           )}
//           {(isExpanded || isHovered) && (
//             <span className="ml-3 whitespace-nowrap">
//               {isExpanded ? 'Collapse' : 'Expand'}
//             </span>
//           )}
//         </button>
//       </div>
//     </aside>
//   );
// };

// export default Sidebar;




// // src/components/Sidebar.jsx
// import { useState, useEffect } from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import { 
//   ChevronLeft, 
//   ChevronRight, 
//   Home, 
//   Users, 
//   Calendar, 
//   Settings, 
//   Shield, 
//   ShoppingBag, 
//   BarChart, 
//   FileText, 
//   User, 
//   CreditCard 
// } from 'lucide-react';

// const Sidebar = ({ isExpanded, onToggle }) => {
//   const location = useLocation();
  
//   const [isHovered, setIsHovered] = useState(false);
//   const [isToggled, setIsToggled] = useState(false);

//   useEffect(() => {
//     const savedState = localStorage.getItem('sidebarState');
//     if (savedState === 'false') {
//       onToggle();
//     }
//   }, []);

//   useEffect(() => {
//     localStorage.setItem('sidebarState', JSON.stringify(isExpanded));
//   }, [isExpanded]);

//   const toggleSidebar = () => {
//     onToggle();
//     setIsToggled(!isToggled);
//   };

//   const handleMouseEnter = () => {
//     if (!isToggled) {
//       setIsHovered(true);
//     }
//   };

//   const handleMouseLeave = () => {
//     if (!isToggled) {
//       setIsHovered(false);
//     }
//   };

//   const menuItems = [
//     { icon: Home, label: 'Dashboard', path: '/' },
//     { icon: Users, label: 'Customers', path: '/customers' },
//     { icon: User, label: 'Caregivers', path: '/caregivers' },
//     { icon: Calendar, label: 'Appointments', path: '/appointments' },
//     { icon: ShoppingBag, label: 'Pharmacy', path: '/pharmacy' },
//     { icon: BarChart, label: 'Reports', path: '/reports' },
//     { icon: FileText, label: 'Orders', path: '/orders' },
//     { icon: CreditCard, label: 'Payments', path: '/payments' },
//     { icon: Settings, label: 'Settings', path: '/settings' },
//   ];

//   return (
// <aside
//   className={`h-screen bg-blue-700 text-white transition-all duration-300
//     ${isExpanded || isHovered ? 'w-64' : 'w-16'}`}
//   onMouseEnter={handleMouseEnter}
//   onMouseLeave={handleMouseLeave}
// >


//       {/* Logo Section */}
//       <div className="flex items-center h-16 px-4 border-b border-blue-600">
//         {(isExpanded || isHovered) ? (
//           <div className="flex items-center">
//             <Shield className="w-8 h-8 text-blue-200" />
//             <span className="ml-3 text-xl font-bold">Admin Panel</span>
//           </div>
//         ) : (
//           <div className="flex justify-center w-full">
//             <Shield className="w-8 h-8 text-blue-200" />
//           </div>
//         )}
//       </div>

//       {/* Navigation Menu */}
//       <nav className="mt-4">
//         {menuItems.map((item, index) => {
//           const Icon = item.icon;
//           const isActive = location.pathname === item.path;
          
//           return (
//             <Link
//               key={index}
//               to={item.path}
//               className={`flex items-center px-4 py-3 hover:bg-blue-600 transition-colors duration-200
//                 ${isActive ? 'bg-blue-800 font-semibold' : ''}
//                 ${(isExpanded || isHovered) ? 'justify-start' : 'justify-center'}`}
//             >
//               <Icon className="w-5 h-5" />
//               {(isExpanded || isHovered) && (
//                 <span className="ml-3 whitespace-nowrap">{item.label}</span>
//               )}
//             </Link>
//           );
//         })}
//       </nav>

//       {/* Toggle Button */}
//       {/* <div className="absolute bottom-0 w-full border-t border-blue-600">
//         <button
//           onClick={toggleSidebar}
//           className={`flex items-center w-full px-4 py-3 hover:bg-blue-600 transition-colors duration-200
//             ${(isExpanded || isHovered) ? 'justify-end' : 'justify-center'}`}
//         >
//           {(isExpanded || isHovered) ? (
//             <ChevronLeft className="w-5 h-5" />
//           ) : (
//             <ChevronRight className="w-5 h-5" />
//           )}
//           {(isExpanded || isHovered) && (
//             <span className="ml-3 whitespace-nowrap">
//               {isExpanded ? 'Collapse' : 'Expand'}
//             </span>
//           )}
//         </button>
//       </div> */}
//     </aside>
//   );
// };

// export default Sidebar;


// // src/components/Sidebar.jsx
// import { useState, useEffect } from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import { 
//   ChevronLeft, 
//   ChevronRight, 
//   Home, 
//   Users, 
//   Calendar, 
//   Settings, 
//   Shield, 
//   ShoppingBag, 
//   BarChart, 
//   FileText, 
//   User, 
//   CreditCard 
// } from 'lucide-react';

// const Sidebar = ({ isExpanded, onToggle }) => {
//   const location = useLocation();
//   const [isHovered, setIsHovered] = useState(false); // Only state needed

//   // Restore sidebar state from localStorage on mount
//   useEffect(() => {
//     const savedState = localStorage.getItem('sidebarState');
//     if (savedState === 'false' && isExpanded) {
//       onToggle(); // Only toggle if current state doesn't match saved state
//     }
//   }, [isExpanded, onToggle]);

//   // Save current expanded state to localStorage
//   useEffect(() => {
//     localStorage.setItem('sidebarState', String(isExpanded));
//   }, [isExpanded]);

//   // Simplified hover handlers - NO isToggled checks needed
//   const handleMouseEnter = () => setIsHovered(true);
//   const handleMouseLeave = () => setIsHovered(false);

//   const menuItems = [
//     { icon: Home, label: 'Dashboard', path: '/' },
//     { icon: Users, label: 'Customers', path: '/customers' },
//     { icon: User, label: 'Caregivers', path: '/caregivers' },
//     { icon: Calendar, label: 'Appointments', path: '/appointments' },
//     { icon: ShoppingBag, label: 'Pharmacy', path: '/pharmacy' },
//     { icon: BarChart, label: 'Reports', path: '/reports' },
//     { icon: FileText, label: 'Orders', path: '/orders' },
//     { icon: CreditCard, label: 'Payments', path: '/payments' },
//     { icon: Settings, label: 'Settings', path: '/settings' },
//   ];

//   // Determine if sidebar should show expanded content (either explicitly expanded OR hovered while collapsed)
//   const shouldExpand = isExpanded || (isHovered && !isExpanded);

//   return (
//     <aside
//       className={`h-screen bg-blue-700 text-white transition-all duration-300 ${
//         shouldExpand ? 'w-64' : 'w-16'
//       }`}
//       onMouseEnter={handleMouseEnter}
//       onMouseLeave={handleMouseLeave}
//     >
//       {/* Logo Section */}
//       <div className="flex items-center h-16 px-4 border-b border-blue-600">
//         {shouldExpand ? (
//           <div className="flex items-center">
//             <Shield className="w-8 h-8 text-blue-200" />
//             <span className="ml-3 text-xl font-bold">Admin Panel</span>
//           </div>
//         ) : (
//           <div className="flex justify-center w-full">
//             <Shield className="w-8 h-8 text-blue-200" />
//           </div>
//         )}
//       </div>

//       {/* Navigation Menu */}
//       <nav className="mt-4">
//         {menuItems.map((item, index) => {
//           const Icon = item.icon;
//           const isActive = location.pathname === item.path;
          
//           return (
//             <Link
//               key={index}
//               to={item.path}
//               className={`flex items-center px-4 py-3 hover:bg-blue-600 transition-colors duration-200
//                 ${isActive ? 'bg-blue-800 font-semibold' : ''}
//                 ${shouldExpand ? 'justify-start' : 'justify-center'}`}
//             >
//               <Icon className="w-5 h-5" />
//               {shouldExpand && (
//                 <span className="ml-3 whitespace-nowrap">{item.label}</span>
//               )}
//             </Link>
//           );
//         })}
//       </nav>

//       {/* Toggle Button (RE-ENABLED for manual control) */}
//       <div className="absolute bottom-0 w-full border-t border-blue-600">
//         <button
//           onClick={onToggle}
//           className={`flex items-center w-full px-4 py-3 hover:bg-blue-600 transition-colors duration-200
//             ${shouldExpand ? 'justify-end' : 'justify-center'}`}
//           aria-label={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
//         >
//           {shouldExpand ? (
//             <ChevronLeft className="w-5 h-5" />
//           ) : (
//             <ChevronRight className="w-5 h-5" />
//           )}
//           {shouldExpand && (
//             <span className="ml-3 whitespace-nowrap">
//               {isExpanded ? 'Collapse' : 'Expand'}
//             </span>
//           )}
//         </button>
//       </div>
//     </aside>
//   );
// };

// export default Sidebar;



// src/components/Sidebar.jsx
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Users, 
  Calendar, 
  Settings, 
  Shield, 
  ShoppingBag, 
  BarChart, 
  FileText, 
  User, 
  CreditCard ,
  Beaker 
} from 'lucide-react';

const Sidebar = ({ isExpanded, onToggle }) => {
  const location = useLocation();
  const [isHovered, setIsHovered] = useState(false);

  // Restore sidebar state from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem('sidebarState');
    if (savedState === 'false' && isExpanded) {
      onToggle();
    }
  }, [isExpanded, onToggle]);

  // Save current expanded state to localStorage
  useEffect(() => {
    localStorage.setItem('sidebarState', String(isExpanded));
  }, [isExpanded]);

  // Hover handlers
  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  const menuItems = [
    { icon: Home, label: 'Dashboard', path: '/' },
    { icon: Users, label: 'Customers', path: '/customers' },
    { icon: User, label: 'Caregivers', path: '/caregivers' },
    { icon: Calendar, label: 'Appointments', path: '/appointments' },
    { icon: ShoppingBag, label: 'Pharmacy', path: '/pharmacy' },
    { icon: BarChart, label: 'Reports', path: '/reports' },
    { icon: FileText, label: 'Orders', path: '/orders' },
    { icon: CreditCard, label: 'Payments', path: '/payments' },
    { icon: Beaker , label: 'lab', path: '/labs' },
    { icon: Settings, label: 'Settings', path: '/settings' },
    
  ];

  // Determine if sidebar should show expanded content
  const shouldExpand = isExpanded || (isHovered && !isExpanded);

  return (
    <aside
      className={`h-screen bg-blue-700 text-white transition-all duration-300 ${
        shouldExpand ? 'w-64' : 'w-16'
      }`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Logo Section */}
      <div className="flex items-center h-16 px-4 border-b border-blue-600">
        {shouldExpand ? (
          <div className="flex items-center">
            <Shield className="w-8 h-8 text-blue-200" />
            <span className="ml-3 text-xl font-bold">Admin Panel</span>
          </div>
        ) : (
          <div className="flex justify-center w-full">
            <Shield className="w-8 h-8 text-blue-200" />
          </div>
        )}
      </div>

      {/* Navigation Menu */}
      <nav className="mt-4">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={index}
              to={item.path}
              className={`flex items-center px-4 py-3 hover:bg-blue-600 transition-colors duration-200
                ${isActive ? 'bg-blue-800 font-semibold' : ''}
                ${shouldExpand ? 'justify-start' : 'justify-center'}`}
            >
              <Icon className="w-5 h-5" />
              {shouldExpand && (
                <span className="ml-3 whitespace-nowrap">{item.label}</span>
              )}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;