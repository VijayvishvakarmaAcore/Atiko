// // src/pages/Settings.jsx
// import { useState, useEffect } from 'react';
// import { 
//   User, 
//   Shield, 
//   Settings, 
//   Bell, 
//   FileText, 
//   Lock, 
//   Key, 
//   Plus, 
//   Edit2, 
//   Trash2, 
//   ToggleLeft, 
//   ToggleRight, 
//   CheckCircle, 
//   XCircle, 
//   Save, 
//   Eye, 
//   EyeOff, 
//   Clock, 
//   AlertTriangle,
//   Package,
//   Heart,
//   Calendar,
//   CreditCard,
//   BarChart2,
//   FileCheck,
//   Users,
//   TrendingUp,
//   MessageSquare,
//   Smartphone,
//   Mail,
//   FileLock,
//   FileSignature
// } from 'lucide-react';

// const Settingpage = () => {
//   const [activeTab, setActiveTab] = useState('adminUsers');
//   const [showPassword, setShowPassword] = useState(false);
//   const [showNewPassword, setShowNewPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   // Admin Users State
//   const [admins, setAdmins] = useState([
//     { id: 1, name: 'Super Admin', email: 'superadmin@supercare.com', role: 'Super Admin', status: 'active' },
//     { id: 2, name: 'Finance Manager', email: 'finance@supercare.com', role: 'Finance Admin', status: 'active' },
//     { id: 3, name: 'Support Lead', email: 'support@supercare.com', role: 'Support Admin', status: 'active' },
//     { id: 4, name: 'Operations Head', email: 'operations@supercare.com', role: 'Sub Admin', status: 'inactive' }
//   ]);

//   // Role Permissions State
//   const [permissions, setPermissions] = useState({
//     superAdmin: {
//       customers: true,
//       caregivers: true,
//       appointments: true,
//       pharmacy: true,
//       orders: true,
//       payments: true,
//       reports: true,
//       settings: true
//     },
//     subAdmin: {
//       customers: true,
//       caregivers: true,
//       appointments: true,
//       pharmacy: false,
//       orders: true,
//       payments: false,
//       reports: true,
//       settings: false
//     },
//     financeAdmin: {
//       customers: false,
//       caregivers: false,
//       appointments: false,
//       pharmacy: false,
//       orders: false,
//       payments: true,
//       reports: true,
//       settings: false
//     },
//     supportAdmin: {
//       customers: true,
//       caregivers: true,
//       appointments: true,
//       pharmacy: false,
//       orders: false,
//       payments: false,
//       reports: false,
//       settings: false
//     }
//   });

//   // Service Configuration State
//   const [services, setServices] = useState([
//     { id: 1, name: 'Nursing Care', category: 'Medical', basePrice: 600, duration: '4 hours', status: 'active' },
//     { id: 2, name: 'Elder Care', category: 'Non-Medical', basePrice: 450, duration: '8 hours', status: 'active' },
//     { id: 3, name: 'Physiotherapy', category: 'Medical', basePrice: 1200, duration: '1 hour', status: 'active' },
//     { id: 4, name: 'Patient Attendant', category: 'Non-Medical', basePrice: 500, duration: '12 hours', status: 'active' },
//     { id: 5, name: 'Post-Operative Care', category: 'Medical', basePrice: 800, duration: '6 hours', status: 'inactive' }
//   ]);

//   // Commission Settings State
//   const [commissionSettings, setCommissionSettings] = useState({
//     platform: 10,
//     caregiver: 80,
//     vendor: 10,
//     walletEnabled: true,
//     rewardPointsEnabled: true,
//     pointsPerRupee: 1
//   });

//   // Notification Settings State
//   const [notificationSettings, setNotificationSettings] = useState({
//     pushNotifications: true,
//     emailNotifications: true,
//     smsNotifications: false,
//     appointmentReminders: true,
//     paymentAlerts: true,
//     lowStockAlerts: true,
//     adminSessionAlerts: true
//   });

//   // CMS Content State
//   const [cmsContent, setCmsContent] = useState({
//     aboutUs: 'SuperCare is a leading healthcare and home-care services provider dedicated to delivering exceptional care to patients in the comfort of their homes. Our mission is to make quality healthcare accessible and affordable for everyone.',
//     privacyPolicy: 'SuperCare respects your privacy and is committed to protecting your personal data. This privacy policy will inform you about how we collect, use, and safeguard your information when you use our services.',
//     termsConditions: 'By accessing and using SuperCare services, you agree to be bound by these Terms and Conditions. Please read them carefully before using our platform.'
//   });

//   // Security Settings State
//   const [securitySettings, setSecuritySettings] = useState({
//     currentPassword: '',
//     newPassword: '',
//     confirmPassword: '',
//     sessionTimeout: 30,
//     twoFactorAuth: false,
//     failedLoginAttempts: 5,
//     passwordExpiryDays: 90
//   });

//   // API-ready useEffect
//   useEffect(() => {
//     // Simulate loading delay
//     setIsLoading(true);
//     setTimeout(() => {
//       setIsLoading(false);
//     }, 300);
//   }, []);

//   // Handler functions (API-ready placeholders)
//   const handleTogglePermission = (role, module) => {
//     setPermissions(prev => ({
//       ...prev,
//       [role]: {
//         ...prev[role],
//         [module]: !prev[role][module]
//       }
//     }));
//     // API call: PUT /api/settings/permissions with { role, module, enabled: !prev[role][module] }
//   };

//   const handleToggleService = (serviceId) => {
//     setServices(prev => prev.map(service => 
//       service.id === serviceId 
//         ? { ...service, status: service.status === 'active' ? 'inactive' : 'active' }
//         : service
//     ));
//     // API call: PUT /api/settings/services/${serviceId}/toggle
//   };

//   const handleUpdateCommission = (field, value) => {
//     setCommissionSettings(prev => ({ ...prev, [field]: value }));
//     // API call: PUT /api/settings/commission with updated values
//   };

//   const handleUpdateNotifications = (field, value) => {
//     setNotificationSettings(prev => ({ ...prev, [field]: value }));
//     // API call: PUT /api/settings/notifications with updated values
//   };

//   const handleUpdateCmsContent = (field, value) => {
//     setCmsContent(prev => ({ ...prev, [field]: value }));
//     // API call: PUT /api/settings/cms with updated content
//   };

//   const handleChangePassword = () => {
//     console.log('Change password with:', securitySettings);
//     // API call: PUT /api/settings/security/password with securitySettings
//   };

//   const handleUpdateSecuritySettings = () => {
//     console.log('Update security settings:', securitySettings);
//     // API call: PUT /api/settings/security with securitySettings
//   };

//   const getRoleBadge = (role) => {
//     const colors = {
//       'Super Admin': 'bg-purple-100 text-purple-800',
//       'Sub Admin': 'bg-blue-100 text-blue-800',
//       'Finance Admin': 'bg-green-100 text-green-800',
//       'Support Admin': 'bg-yellow-100 text-yellow-800'
//     };
//     return (
//       <span className={`px-3 py-1 rounded-full text-xs font-medium ${colors[role] || 'bg-gray-100 text-gray-800'}`}>
//         {role}
//       </span>
//     );
//   };

//   const getStatusBadge = (status) => {
//     return (
//       <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center ${
//         status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
//       }`}>
//         {status === 'active' ? (
//           <>
//             <CheckCircle className="w-3 h-3 mr-1.5" />
//             Active
//           </>
//         ) : (
//           <>
//             <XCircle className="w-3 h-3 mr-1.5" />
//             Inactive
//           </>
//         )}
//       </span>
//     );
//   };

//   const getServiceBadge = (category) => {
//     return (
//       <span className={`px-2 py-1 rounded-full text-xs font-medium ${
//         category === 'Medical' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
//       }`}>
//         {category}
//       </span>
//     );
//   };

//   return (
//     <div className="flex flex-col h-full bg-gradient-to-br from-blue-50 via-white to-blue-100">
//       {/* Page Header */}
//       <div className="bg-white shadow-sm px-6 py-4 sticky top-0 z-40 border-b border-gray-100">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
//           <p className="text-sm text-gray-500 mt-1">System configuration and access control</p>
//         </div>
//       </div>

//       {/* Main Content */}
//       <main className="flex-1 overflow-y-auto p-6">
//         {/* Loading State */}
//         {isLoading && (
//           <div className="bg-white rounded-xl shadow-lg p-12 text-center">
//             <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
//             <p className="text-gray-600">Loading settings...</p>
//           </div>
//         )}

//         {!isLoading && (
//           <div className="max-w-7xl mx-auto">
//             {/* Navigation Tabs */}
//             <div className="border-b border-gray-200 mb-8">
//               <nav className="-mb-px flex space-x-8 overflow-x-auto pb-4">
//                 {[
//                   { id: 'adminUsers', label: 'Admin Users', icon: User },
//                   { id: 'roles', label: 'Roles & Permissions', icon: Shield },
//                   { id: 'services', label: 'Service Configuration', icon: Heart },
//                   { id: 'commission', label: 'Commission & Wallet', icon: CreditCard },
//                   { id: 'notifications', label: 'Notification Settings', icon: Bell },
//                   { id: 'cms', label: 'CMS & Content', icon: FileText },
//                   { id: 'security', label: 'Security & Audit', icon: Lock }
//                 ].map((tab) => {
//                   const Icon = tab.icon;
//                   return (
//                     <button
//                       key={tab.id}
//                       onClick={() => setActiveTab(tab.id)}
//                       className={`flex items-center whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
//                         activeTab === tab.id
//                           ? 'border-blue-500 text-blue-600'
//                           : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
//                       }`}
//                     >
//                       <Icon className="w-5 h-5 mr-2" />
//                       {tab.label}
//                     </button>
//                   );
//                 })}
//               </nav>
//             </div>

//             {/* Admin Users Section */}
//             {activeTab === 'adminUsers' && (
//               <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
//                 <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
//                   <h2 className="text-lg font-bold text-gray-800 flex items-center">
//                     <User className="w-5 h-5 mr-2 text-blue-600" />
//                     Admin Users
//                   </h2>
//                   <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
//                     <Plus className="w-4 h-4 mr-2" />
//                     Add Admin
//                   </button>
//                 </div>
                
//                 <div className="overflow-x-auto">
//                   <table className="min-w-full divide-y divide-gray-200">
//                     <thead className="bg-gray-50">
//                       <tr>
//                         <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Admin Name</th>
//                         <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Email</th>
//                         <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Role</th>
//                         <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
//                         <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
//                       </tr>
//                     </thead>
//                     <tbody className="bg-white divide-y divide-gray-200">
//                       {admins.map((admin) => (
//                         <tr key={admin.id} className="hover:bg-gray-50 transition-colors duration-200">
//                           <td className="px-6 py-4 whitespace-nowrap">
//                             <div className="flex items-center">
//                               <div className="flex-shrink-0 h-10 w-10">
//                                 <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
//                                   {admin.name.charAt(0)}
//                                 </div>
//                               </div>
//                               <div className="ml-4">
//                                 <div className="text-sm font-medium text-gray-900">{admin.name}</div>
//                               </div>
//                             </div>
//                           </td>
//                           <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
//                             {admin.email}
//                           </td>
//                           <td className="px-6 py-4 whitespace-nowrap">
//                             {getRoleBadge(admin.role)}
//                           </td>
//                           <td className="px-6 py-4 whitespace-nowrap">
//                             {getStatusBadge(admin.status)}
//                           </td>
//                           <td className="px-6 py-4 whitespace-nowrap">
//                             <div className="flex items-center space-x-2">
//                               <button className="p-2 hover:bg-blue-50 rounded-lg transition-colors" title="Edit Role">
//                                 <Edit2 className="w-5 h-5 text-blue-600" />
//                               </button>
//                               <button 
//                                 className={`p-2 rounded-lg transition-colors ${
//                                   admin.status === 'active' ? 'hover:bg-red-50 text-red-600' : 'hover:bg-green-50 text-green-600'
//                                 }`}
//                                 title={admin.status === 'active' ? 'Disable Admin' : 'Enable Admin'}
//                               >
//                                 {admin.status === 'active' ? (
//                                   <XCircle className="w-5 h-5" />
//                                 ) : (
//                                   <CheckCircle className="w-5 h-5" />
//                                 )}
//                               </button>
//                               <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600" title="Delete Admin">
//                                 <Trash2 className="w-5 h-5" />
//                               </button>
//                             </div>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             )}

//             {/* Roles & Permissions Section */}
//             {activeTab === 'roles' && (
//               <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
//                 <div className="px-6 py-4 border-b border-gray-100">
//                   <h2 className="text-lg font-bold text-gray-800 flex items-center">
//                     <Shield className="w-5 h-5 mr-2 text-blue-600" />
//                     Roles & Permissions
//                   </h2>
//                   <p className="text-sm text-gray-500 mt-1">Manage access control for different admin roles</p>
//                 </div>
                
//                 <div className="overflow-x-auto">
//                   <table className="min-w-full divide-y divide-gray-200">
//                     <thead className="bg-gray-50">
//                       <tr>
//                         <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Role</th>
//                         <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Customers</th>
//                         <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Caregivers</th>
//                         <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Appointments</th>
//                         <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Pharmacy</th>
//                         <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Orders</th>
//                         <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Payments</th>
//                         <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Reports</th>
//                         <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Settings</th>
//                       </tr>
//                     </thead>
//                     <tbody className="bg-white divide-y divide-gray-200">
//                       {Object.entries(permissions).map(([role, perms]) => (
//                         <tr key={role} className="hover:bg-gray-50 transition-colors duration-200">
//                           <td className="px-6 py-4 whitespace-nowrap">
//                             <div className="flex items-center">
//                               <div className="p-2 bg-blue-100 rounded-lg mr-3">
//                                 <Shield className="w-5 h-5 text-blue-600" />
//                               </div>
//                               <div>
//                                 <div className="text-sm font-medium text-gray-900">
//                                   {role.split(/(?=[A-Z])/).map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
//                                 </div>
//                                 <div className="text-xs text-gray-500 capitalize">{role.replace(/([A-Z])/g, ' $1').trim()}</div>
//                               </div>
//                             </div>
//                           </td>
//                           {['customers', 'caregivers', 'appointments', 'pharmacy', 'orders', 'payments', 'reports', 'settings'].map((module) => (
//                             <td key={module} className="px-6 py-4 whitespace-nowrap">
//                               <button
//                                 onClick={() => handleTogglePermission(role, module)}
//                                 className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${
//                                   perms[module] ? 'bg-blue-600' : 'bg-gray-200'
//                                 }`}
//                                 title={perms[module] ? 'Disable Access' : 'Enable Access'}
//                               >
//                                 <span className={`inline-block w-4 h-4 transform rounded-full transition-transform ${
//                                   perms[module] ? 'translate-x-6 bg-white' : 'translate-x-1 bg-gray-400'
//                                 }`} />
//                               </button>
//                             </td>
//                           ))}
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
                
//                 <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
//                   <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
//                     <Save className="w-4 h-4 mr-2" />
//                     Save Permission Changes
//                   </button>
//                 </div>
//               </div>
//             )}

//             {/* Service Configuration Section */}
//             {activeTab === 'services' && (
//               <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
//                 <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
//                   <div>
//                     <h2 className="text-lg font-bold text-gray-800 flex items-center">
//                       <Heart className="w-5 h-5 mr-2 text-blue-600" />
//                       Service Configuration
//                     </h2>
//                     <p className="text-sm text-gray-500 mt-1">Manage service categories, pricing and duration rules</p>
//                   </div>
//                   <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
//                     <Plus className="w-4 h-4 mr-2" />
//                     Add Service
//                   </button>
//                 </div>
                
//                 <div className="overflow-x-auto">
//                   <table className="min-w-full divide-y divide-gray-200">
//                     <thead className="bg-gray-50">
//                       <tr>
//                         <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Service Name</th>
//                         <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Category</th>
//                         <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Base Price</th>
//                         <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Duration</th>
//                         <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
//                         <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
//                       </tr>
//                     </thead>
//                     <tbody className="bg-white divide-y divide-gray-200">
//                       {services.map((service) => (
//                         <tr key={service.id} className="hover:bg-gray-50 transition-colors duration-200">
//                           <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                             {service.name}
//                           </td>
//                           <td className="px-6 py-4 whitespace-nowrap">
//                             {getServiceBadge(service.category)}
//                           </td>
//                           <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
//                             ₹{service.basePrice.toLocaleString()}/session
//                           </td>
//                           <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
//                             {service.duration}
//                           </td>
//                           <td className="px-6 py-4 whitespace-nowrap">
//                             {getStatusBadge(service.status)}
//                           </td>
//                           <td className="px-6 py-4 whitespace-nowrap">
//                             <div className="flex items-center space-x-2">
//                               <button className="p-2 hover:bg-blue-50 rounded-lg transition-colors" title="Edit Service">
//                                 <Edit2 className="w-5 h-5 text-blue-600" />
//                               </button>
//                               <button 
//                                 onClick={() => handleToggleService(service.id)}
//                                 className={`p-2 rounded-lg transition-colors ${
//                                   service.status === 'active' ? 'hover:bg-red-50 text-red-600' : 'hover:bg-green-50 text-green-600'
//                                 }`}
//                                 title={service.status === 'active' ? 'Disable Service' : 'Enable Service'}
//                               >
//                                 {service.status === 'active' ? (
//                                   <XCircle className="w-5 h-5" />
//                                 ) : (
//                                   <CheckCircle className="w-5 h-5" />
//                                 )}
//                               </button>
//                               <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600" title="Delete Service">
//                                 <Trash2 className="w-5 h-5" />
//                               </button>
//                             </div>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             )}

//             {/* Commission & Wallet Section */}
//             {activeTab === 'commission' && (
//               <div className="space-y-6">
//                 <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
//                   <div className="px-6 py-4 border-b border-gray-100">
//                     <h2 className="text-lg font-bold text-gray-800 flex items-center">
//                       <CreditCard className="w-5 h-5 mr-2 text-blue-600" />
//                       Commission Settings
//                     </h2>
//                     <p className="text-sm text-gray-500 mt-1">Configure platform commission structure</p>
//                   </div>
                  
//                   <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-2">Platform Commission (%)</label>
//                       <div className="relative">
//                         <input
//                           type="number"
//                           value={commissionSettings.platform}
//                           onChange={(e) => handleUpdateCommission('platform', parseFloat(e.target.value))}
//                           className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
//                           min="0"
//                           max="100"
//                         />
//                         <div className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500">
//                           %
//                         </div>
//                       </div>
//                       <p className="mt-1 text-xs text-gray-500">Percentage of each transaction</p>
//                     </div>
                    
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-2">Caregiver Commission (%)</label>
//                       <div className="relative">
//                         <input
//                           type="number"
//                           value={commissionSettings.caregiver}
//                           onChange={(e) => handleUpdateCommission('caregiver', parseFloat(e.target.value))}
//                           className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
//                           min="0"
//                           max="100"
//                         />
//                         <div className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500">
//                           %
//                         </div>
//                       </div>
//                       <p className="mt-1 text-xs text-gray-500">Percentage paid to caregivers</p>
//                     </div>
                    
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-2">Vendor Commission (%)</label>
//                       <div className="relative">
//                         <input
//                           type="number"
//                           value={commissionSettings.vendor}
//                           onChange={(e) => handleUpdateCommission('vendor', parseFloat(e.target.value))}
//                           className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
//                           min="0"
//                           max="100"
//                         />
//                         <div className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500">
//                           %
//                         </div>
//                       </div>
//                       <p className="mt-1 text-xs text-gray-500">Percentage paid to vendors</p>
//                     </div>
//                   </div>
                  
//                   <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
//                     <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
//                       <Save className="w-4 h-4 mr-2" />
//                       Save Commission Settings
//                     </button>
//                   </div>
//                 </div>
                
//                 <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
//                   <div className="px-6 py-4 border-b border-gray-100">
//                     <h2 className="text-lg font-bold text-gray-800 flex items-center">
//                       <WalletIcon className="w-5 h-5 mr-2 text-blue-600" />
//                       Wallet & Reward Points
//                     </h2>
//                     <p className="text-sm text-gray-500 mt-1">Configure wallet features and reward system</p>
//                   </div>
                  
//                   <div className="p-6 space-y-6">
//                     <div className="flex items-center justify-between">
//                       <div>
//                         <h3 className="text-sm font-medium text-gray-900">Enable Wallet System</h3>
//                         <p className="text-xs text-gray-500 mt-1">Allow customers to maintain wallet balance</p>
//                       </div>
//                       <button
//                         onClick={() => handleUpdateCommission('walletEnabled', !commissionSettings.walletEnabled)}
//                         className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${
//                           commissionSettings.walletEnabled ? 'bg-blue-600' : 'bg-gray-200'
//                         }`}
//                       >
//                         <span className={`inline-block w-4 h-4 transform rounded-full transition-transform ${
//                           commissionSettings.walletEnabled ? 'translate-x-6 bg-white' : 'translate-x-1 bg-gray-400'
//                         }`} />
//                       </button>
//                     </div>
                    
//                     <div className="flex items-center justify-between">
//                       <div>
//                         <h3 className="text-sm font-medium text-gray-900">Enable Reward Points</h3>
//                         <p className="text-xs text-gray-500 mt-1">Customers earn points on every transaction</p>
//                       </div>
//                       <button
//                         onClick={() => handleUpdateCommission('rewardPointsEnabled', !commissionSettings.rewardPointsEnabled)}
//                         className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${
//                           commissionSettings.rewardPointsEnabled ? 'bg-blue-600' : 'bg-gray-200'
//                         }`}
//                       >
//                         <span className={`inline-block w-4 h-4 transform rounded-full transition-transform ${
//                           commissionSettings.rewardPointsEnabled ? 'translate-x-6 bg-white' : 'translate-x-1 bg-gray-400'
//                         }`} />
//                       </button>
//                     </div>
                    
//                     {commissionSettings.rewardPointsEnabled && (
//                       <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-2">Points per Rupee Spent</label>
//                         <div className="relative">
//                           <input
//                             type="number"
//                             value={commissionSettings.pointsPerRupee}
//                             onChange={(e) => handleUpdateCommission('pointsPerRupee', parseInt(e.target.value))}
//                             className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
//                             min="0"
//                           />
//                           <div className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500">
//                             pts
//                           </div>
//                         </div>
//                         <p className="mt-1 text-xs text-gray-500">Customers earn this many points for every ₹1 spent</p>
//                       </div>
//                     )}
//                   </div>
                  
//                   <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
//                     <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
//                       <Save className="w-4 h-4 mr-2" />
//                       Save Wallet Settings
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Notification Settings Section */}
//             {activeTab === 'notifications' && (
//               <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
//                 <div className="px-6 py-4 border-b border-gray-100">
//                   <h2 className="text-lg font-bold text-gray-800 flex items-center">
//                     <Bell className="w-5 h-5 mr-2 text-blue-600" />
//                     Notification Settings
//                   </h2>
//                   <p className="text-sm text-gray-500 mt-1">Configure notification preferences for admins and customers</p>
//                 </div>
                
//                 <div className="p-6 space-y-6">
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                     <div className="space-y-4">
//                       <h3 className="text-sm font-medium text-gray-900 flex items-center">
//                         <Smartphone className="w-4 h-4 mr-2 text-blue-600" />
//                         Push Notifications
//                       </h3>
//                       <div className="space-y-3 pl-6 border-l-2 border-blue-200">
//                         <div className="flex items-center justify-between">
//                           <span className="text-sm text-gray-700">Enable Push Notifications</span>
//                           <button
//                             onClick={() => handleUpdateNotifications('pushNotifications', !notificationSettings.pushNotifications)}
//                             className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${
//                               notificationSettings.pushNotifications ? 'bg-blue-600' : 'bg-gray-200'
//                             }`}
//                           >
//                             <span className={`inline-block w-4 h-4 transform rounded-full transition-transform ${
//                               notificationSettings.pushNotifications ? 'translate-x-6 bg-white' : 'translate-x-1 bg-gray-400'
//                             }`} />
//                           </button>
//                         </div>
//                         <div className="flex items-center justify-between">
//                           <span className="text-sm text-gray-700">Appointment Reminders</span>
//                           <button
//                             onClick={() => handleUpdateNotifications('appointmentReminders', !notificationSettings.appointmentReminders)}
//                             className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${
//                               notificationSettings.appointmentReminders ? 'bg-blue-600' : 'bg-gray-200'
//                             }`}
//                           >
//                             <span className={`inline-block w-4 h-4 transform rounded-full transition-transform ${
//                               notificationSettings.appointmentReminders ? 'translate-x-6 bg-white' : 'translate-x-1 bg-gray-400'
//                             }`} />
//                           </button>
//                         </div>
//                         <div className="flex items-center justify-between">
//                           <span className="text-sm text-gray-700">Payment Alerts</span>
//                           <button
//                             onClick={() => handleUpdateNotifications('paymentAlerts', !notificationSettings.paymentAlerts)}
//                             className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${
//                               notificationSettings.paymentAlerts ? 'bg-blue-600' : 'bg-gray-200'
//                             }`}
//                           >
//                             <span className={`inline-block w-4 h-4 transform rounded-full transition-transform ${
//                               notificationSettings.paymentAlerts ? 'translate-x-6 bg-white' : 'translate-x-1 bg-gray-400'
//                             }`} />
//                           </button>
//                         </div>
//                       </div>
//                     </div>
                    
//                     <div className="space-y-4">
//                       <h3 className="text-sm font-medium text-gray-900 flex items-center">
//                         <Mail className="w-4 h-4 mr-2 text-green-600" />
//                         Email Notifications
//                       </h3>
//                       <div className="space-y-3 pl-6 border-l-2 border-green-200">
//                         <div className="flex items-center justify-between">
//                           <span className="text-sm text-gray-700">Enable Email Notifications</span>
//                           <button
//                             onClick={() => handleUpdateNotifications('emailNotifications', !notificationSettings.emailNotifications)}
//                             className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${
//                               notificationSettings.emailNotifications ? 'bg-green-600' : 'bg-gray-200'
//                             }`}
//                           >
//                             <span className={`inline-block w-4 h-4 transform rounded-full transition-transform ${
//                               notificationSettings.emailNotifications ? 'translate-x-6 bg-white' : 'translate-x-1 bg-gray-400'
//                             }`} />
//                           </button>
//                         </div>
//                         <div className="flex items-center justify-between">
//                           <span className="text-sm text-gray-700">Low Stock Alerts</span>
//                           <button
//                             onClick={() => handleUpdateNotifications('lowStockAlerts', !notificationSettings.lowStockAlerts)}
//                             className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${
//                               notificationSettings.lowStockAlerts ? 'bg-green-600' : 'bg-gray-200'
//                             }`}
//                           >
//                             <span className={`inline-block w-4 h-4 transform rounded-full transition-transform ${
//                               notificationSettings.lowStockAlerts ? 'translate-x-6 bg-white' : 'translate-x-1 bg-gray-400'
//                             }`} />
//                           </button>
//                         </div>
//                         <div className="flex items-center justify-between">
//                           <span className="text-sm text-gray-700">Admin Session Alerts</span>
//                           <button
//                             onClick={() => handleUpdateNotifications('adminSessionAlerts', !notificationSettings.adminSessionAlerts)}
//                             className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${
//                               notificationSettings.adminSessionAlerts ? 'bg-green-600' : 'bg-gray-200'
//                             }`}
//                           >
//                             <span className={`inline-block w-4 h-4 transform rounded-full transition-transform ${
//                               notificationSettings.adminSessionAlerts ? 'translate-x-6 bg-white' : 'translate-x-1 bg-gray-400'
//                             }`} />
//                           </button>
//                         </div>
//                       </div>
//                     </div>
                    
//                     <div className="space-y-4 md:col-span-2">
//                       <h3 className="text-sm font-medium text-gray-900 flex items-center">
//                         <MessageSquare className="w-4 h-4 mr-2 text-purple-600" />
//                         SMS Notifications
//                       </h3>
//                       <div className="space-y-3 pl-6 border-l-2 border-purple-200">
//                         <div className="flex items-center justify-between">
//                           <span className="text-sm text-gray-700">Enable SMS Notifications</span>
//                           <button
//                             onClick={() => handleUpdateNotifications('smsNotifications', !notificationSettings.smsNotifications)}
//                             className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${
//                               notificationSettings.smsNotifications ? 'bg-purple-600' : 'bg-gray-200'
//                             }`}
//                           >
//                             <span className={`inline-block w-4 h-4 transform rounded-full transition-transform ${
//                               notificationSettings.smsNotifications ? 'translate-x-6 bg-white' : 'translate-x-1 bg-gray-400'
//                             }`} />
//                           </button>
//                         </div>
//                         <p className="text-xs text-gray-500 pl-2">
//                           <AlertTriangle className="w-3 h-3 inline mr-1 text-yellow-500" />
//                           SMS notifications incur additional costs. Use judiciously for critical alerts only.
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
                
//                 <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
//                   <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
//                     <Save className="w-4 h-4 mr-2" />
//                     Save Notification Settings
//                   </button>
//                 </div>
//               </div>
//             )}

//             {/* CMS & Content Section */}
//             {activeTab === 'cms' && (
//               <div className="space-y-6">
//                 <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
//                   <div className="px-6 py-4 border-b border-gray-100">
//                     <h2 className="text-lg font-bold text-gray-800 flex items-center">
//                       <FileText className="w-5 h-5 mr-2 text-blue-600" />
//                       About Us
//                     </h2>
//                   </div>
                  
//                   <div className="p-6">
//                     <textarea
//                       value={cmsContent.aboutUs}
//                       onChange={(e) => handleUpdateCmsContent('aboutUs', e.target.value)}
//                       rows="6"
//                       className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none font-medium"
//                       placeholder="Enter about us content..."
//                     ></textarea>
//                   </div>
                  
//                   <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
//                     <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
//                       <Save className="w-4 h-4 mr-2" />
//                       Save Changes
//                     </button>
//                   </div>
//                 </div>
                
//                 <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
//                   <div className="px-6 py-4 border-b border-gray-100">
//                     <h2 className="text-lg font-bold text-gray-800 flex items-center">
//                       <FileLock className="w-5 h-5 mr-2 text-blue-600" />
//                       Privacy Policy
//                     </h2>
//                   </div>
                  
//                   <div className="p-6">
//                     <textarea
//                       value={cmsContent.privacyPolicy}
//                       onChange={(e) => handleUpdateCmsContent('privacyPolicy', e.target.value)}
//                       rows="8"
//                       className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none font-medium"
//                       placeholder="Enter privacy policy content..."
//                     ></textarea>
//                   </div>
                  
//                   <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
//                     <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
//                       <Save className="w-4 h-4 mr-2" />
//                       Save Changes
//                     </button>
//                   </div>
//                 </div>
                
//                 <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
//                   <div className="px-6 py-4 border-b border-gray-100">
//                     <h2 className="text-lg font-bold text-gray-800 flex items-center">
//                       <FileSignature className="w-5 h-5 mr-2 text-blue-600" />
//                       Terms & Conditions
//                     </h2>
//                   </div>
                  
//                   <div className="p-6">
//                     <textarea
//                       value={cmsContent.termsConditions}
//                       onChange={(e) => handleUpdateCmsContent('termsConditions', e.target.value)}
//                       rows="8"
//                       className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none font-medium"
//                       placeholder="Enter terms & conditions content..."
//                     ></textarea>
//                   </div>
                  
//                   <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
//                     <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
//                       <Save className="w-4 h-4 mr-2" />
//                       Save Changes
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Security & Audit Section */}
//             {activeTab === 'security' && (
//               <div className="space-y-6">
//                 <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
//                   <div className="px-6 py-4 border-b border-gray-100">
//                     <h2 className="text-lg font-bold text-gray-800 flex items-center">
//                       <Lock className="w-5 h-5 mr-2 text-blue-600" />
//                       Change Password
//                     </h2>
//                   </div>
                  
//                   <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
//                       <div className="relative">
//                         <input
//                           type={showPassword ? "text" : "password"}
//                           value={securitySettings.currentPassword}
//                           onChange={(e) => setSecuritySettings({...securitySettings, currentPassword: e.target.value})}
//                           className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
//                           placeholder="Enter current password"
//                         />
//                         <button
//                           type="button"
//                           onClick={() => setShowPassword(!showPassword)}
//                           className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700"
//                         >
//                           {showPassword ? (
//                             <EyeOff className="w-5 h-5" />
//                           ) : (
//                             <Eye className="w-5 h-5" />
//                           )}
//                         </button>
//                       </div>
//                     </div>
                    
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
//                       <div className="relative">
//                         <input
//                           type={showNewPassword ? "text" : "password"}
//                           value={securitySettings.newPassword}
//                           onChange={(e) => setSecuritySettings({...securitySettings, newPassword: e.target.value})}
//                           className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
//                           placeholder="Enter new password"
//                         />
//                         <button
//                           type="button"
//                           onClick={() => setShowNewPassword(!showNewPassword)}
//                           className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700"
//                         >
//                           {showNewPassword ? (
//                             <EyeOff className="w-5 h-5" />
//                           ) : (
//                             <Eye className="w-5 h-5" />
//                           )}
//                         </button>
//                       </div>
//                     </div>
                    
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
//                       <div className="relative">
//                         <input
//                           type={showConfirmPassword ? "text" : "password"}
//                           value={securitySettings.confirmPassword}
//                           onChange={(e) => setSecuritySettings({...securitySettings, confirmPassword: e.target.value})}
//                           className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
//                           placeholder="Confirm new password"
//                         />
//                         <button
//                           type="button"
//                           onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                           className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700"
//                         >
//                           {showConfirmPassword ? (
//                             <EyeOff className="w-5 h-5" />
//                           ) : (
//                             <Eye className="w-5 h-5" />
//                           )}
//                         </button>
//                       </div>
//                     </div>
//                   </div>
                  
//                   <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
//                     <button 
//                       onClick={handleChangePassword}
//                       className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//                     >
//                       <Key className="w-4 h-4 mr-2" />
//                       Change Password
//                     </button>
//                   </div>
//                 </div>
                
//                 <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
//                   <div className="px-6 py-4 border-b border-gray-100">
//                     <h2 className="text-lg font-bold text-gray-800 flex items-center">
//                       <Settings className="w-5 h-5 mr-2 text-blue-600" />
//                       Security Settings
//                     </h2>
//                     <p className="text-sm text-gray-500 mt-1">Configure system security parameters</p>
//                   </div>
                  
//                   <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-2">Session Timeout (minutes)</label>
//                       <input
//                         type="number"
//                         value={securitySettings.sessionTimeout}
//                         onChange={(e) => setSecuritySettings({...securitySettings, sessionTimeout: parseInt(e.target.value)})} 
//                         className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
//                         min="5"
//                         max="120"
//                       />
//                       <p className="mt-1 text-xs text-gray-500">Automatic logout after period of inactivity</p>
//                     </div>
                    
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-2">Failed Login Attempts</label>
//                       <input
//                         type="number"
//                         value={securitySettings.failedLoginAttempts}
//                         onChange={(e) => setSecuritySettings({...securitySettings, failedLoginAttempts: parseInt(e.target.value)})}
//                         className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
//                         min="1"
//                         max="10"
//                       />
//                       <p className="mt-1 text-xs text-gray-500">Account lockout after failed attempts</p>
//                     </div>
                    
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-2">Password Expiry (days)</label>
//                       <input
//                         type="number"
//                         value={securitySettings.passwordExpiryDays}
//                         onChange={(e) => setSecuritySettings({...securitySettings, passwordExpiryDays: parseInt(e.target.value)})}
//                         className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
//                         min="30"
//                         max="365"
//                       />
//                       <p className="mt-1 text-xs text-gray-500">Force password change after this period</p>
//                     </div>
                    
//                     <div className="flex items-center justify-between">
//                       <div>
//                         <h3 className="text-sm font-medium text-gray-900">Two-Factor Authentication</h3>
//                         <p className="text-xs text-gray-500 mt-1">Require 2FA for all admin logins</p>
//                       </div>
//                       <button
//                         onClick={() => setSecuritySettings({...securitySettings, twoFactorAuth: !securitySettings.twoFactorAuth})}
//                         className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${
//                           securitySettings.twoFactorAuth ? 'bg-blue-600' : 'bg-gray-200'
//                         }`}
//                       >
//                         <span className={`inline-block w-4 h-4 transform rounded-full transition-transform ${
//                           securitySettings.twoFactorAuth ? 'translate-x-6 bg-white' : 'translate-x-1 bg-gray-400'
//                         }`} />
//                       </button>
//                     </div>
//                   </div>
                  
//                   <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
//                     <button 
//                       onClick={handleUpdateSecuritySettings}
//                       className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//                     >
//                       <Save className="w-4 h-4 mr-2" />
//                       Save Security Settings
//                     </button>
//                     <button className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
//                       <FileCheck className="w-4 h-4 mr-2" />
//                       View Audit Logs
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         )}
//       </main>
//     </div>
//   );
// };

// // Helper components
// const WalletIcon = ({ className }) => (
//   <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
//   </svg>
// );

// export default Settingpage;



// src/pages/Settings.jsx
import { useState, useEffect } from 'react';
import { 
  User, 
  Shield, 
 // ✅ FIXED: Renamed import to avoid conflict
  Bell, 
  FileText, 
  Lock, 
  Key, 
  Plus, 
  Edit2, 
  Trash2, 
  ToggleLeft, 
  ToggleRight, 
  CheckCircle, 
  XCircle, 
  Save, 
  Eye, 
  EyeOff, 
  Clock, 
  AlertTriangle,
  Package,
  Heart,
  Calendar,
  CreditCard,
  BarChart2,
  FileCheck,
  Users,
  TrendingUp,
  MessageSquare,
  Smartphone,
  Mail,
  FileLock,
  FileSignature
} from 'lucide-react';
import { Settings as SettingsIcon } from 'lucide-react'; 

const Settings = () => {
  const [activeTab, setActiveTab] = useState('adminUsers');
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Admin Users State
  const [admins, setAdmins] = useState([
    { id: 1, name: 'Super Admin', email: 'superadmin@supercare.com', role: 'Super Admin', status: 'active' },
    { id: 2, name: 'Finance Manager', email: 'finance@supercare.com', role: 'Finance Admin', status: 'active' },
    { id: 3, name: 'Support Lead', email: 'support@supercare.com', role: 'Support Admin', status: 'active' },
    { id: 4, name: 'Operations Head', email: 'operations@supercare.com', role: 'Sub Admin', status: 'inactive' }
  ]);

  // Role Permissions State
  const [permissions, setPermissions] = useState({
    superAdmin: {
      customers: true,
      caregivers: true,
      appointments: true,
      pharmacy: true,
      orders: true,
      payments: true,
      reports: true,
      settings: true
    },
    subAdmin: {
      customers: true,
      caregivers: true,
      appointments: true,
      pharmacy: false,
      orders: true,
      payments: false,
      reports: true,
      settings: false
    },
    financeAdmin: {
      customers: false,
      caregivers: false,
      appointments: false,
      pharmacy: false,
      orders: false,
      payments: true,
      reports: true,
      settings: false
    },
    supportAdmin: {
      customers: true,
      caregivers: true,
      appointments: true,
      pharmacy: false,
      orders: false,
      payments: false,
      reports: false,
      settings: false
    }
  });

  // Service Configuration State
  const [services, setServices] = useState([
    { id: 1, name: 'Nursing Care', category: 'Medical', basePrice: 600, duration: '4 hours', status: 'active' },
    { id: 2, name: 'Elder Care', category: 'Non-Medical', basePrice: 450, duration: '8 hours', status: 'active' },
    { id: 3, name: 'Physiotherapy', category: 'Medical', basePrice: 1200, duration: '1 hour', status: 'active' },
    { id: 4, name: 'Patient Attendant', category: 'Non-Medical', basePrice: 500, duration: '12 hours', status: 'active' },
    { id: 5, name: 'Post-Operative Care', category: 'Medical', basePrice: 800, duration: '6 hours', status: 'inactive' }
  ]);

  // Commission Settings State
  const [commissionSettings, setCommissionSettings] = useState({
    platform: 10,
    caregiver: 80,
    vendor: 10,
    walletEnabled: true,
    rewardPointsEnabled: true,
    pointsPerRupee: 1
  });

  // Notification Settings State
  const [notificationSettings, setNotificationSettings] = useState({
    pushNotifications: true,
    emailNotifications: true,
    smsNotifications: false,
    appointmentReminders: true,
    paymentAlerts: true,
    lowStockAlerts: true,
    adminSessionAlerts: true
  });

  // CMS Content State
  const [cmsContent, setCmsContent] = useState({
    aboutUs: 'SuperCare is a leading healthcare and home-care services provider dedicated to delivering exceptional care to patients in the comfort of their homes. Our mission is to make quality healthcare accessible and affordable for everyone.',
    privacyPolicy: 'SuperCare respects your privacy and is committed to protecting your personal data. This privacy policy will inform you about how we collect, use, and safeguard your information when you use our services.',
    termsConditions: 'By accessing and using SuperCare services, you agree to be bound by these Terms and Conditions. Please read them carefully before using our platform.'
  });

  // Security Settings State
  const [securitySettings, setSecuritySettings] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    sessionTimeout: 30,
    twoFactorAuth: false,
    failedLoginAttempts: 5,
    passwordExpiryDays: 90
  });

  // API-ready useEffect
  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 300);
  }, []);

  // Handler functions
  const handleTogglePermission = (role, module) => {
    setPermissions(prev => ({
      ...prev,
      [role]: {
        ...prev[role],
        [module]: !prev[role][module]
      }
    }));
  };

  const handleToggleService = (serviceId) => {
    setServices(prev => prev.map(service => 
      service.id === serviceId 
        ? { ...service, status: service.status === 'active' ? 'inactive' : 'active' }
        : service
    ));
  };

  const handleUpdateCommission = (field, value) => {
    setCommissionSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleUpdateNotifications = (field, value) => {
    setNotificationSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleUpdateCmsContent = (field, value) => {
    setCmsContent(prev => ({ ...prev, [field]: value }));
  };

  const handleChangePassword = () => {
    console.log('Change password with:', securitySettings);
  };

  const handleUpdateSecuritySettings = () => {
    console.log('Update security settings:', securitySettings);
  };

  const getRoleBadge = (role) => {
    const colors = {
      'Super Admin': 'bg-purple-100 text-purple-800',
      'Sub Admin': 'bg-blue-100 text-blue-800',
      'Finance Admin': 'bg-green-100 text-green-800',
      'Support Admin': 'bg-yellow-100 text-yellow-800'
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${colors[role] || 'bg-gray-100 text-gray-800'}`}>
        {role}
      </span>
    );
  };

  const getStatusBadge = (status) => {
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center ${
        status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
      }`}>
        {status === 'active' ? (
          <>
            <CheckCircle className="w-3 h-3 mr-1.5" />
            Active
          </>
        ) : (
          <>
            <XCircle className="w-3 h-3 mr-1.5" />
            Inactive
          </>
        )}
      </span>
    );
  };

  const getServiceBadge = (category) => {
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        category === 'Medical' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
      }`}>
        {category}
      </span>
    );
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Page Header */}
      <div className="bg-white shadow-sm px-6 py-4 sticky top-0 z-40 border-b border-gray-100">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
          <p className="text-sm text-gray-500 mt-1">System configuration and access control</p>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6">
        {/* Loading State */}
        {isLoading && (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading settings...</p>
          </div>
        )}

        {!isLoading && (
          <div className="max-w-7xl mx-auto">
            {/* Navigation Tabs */}
            <div className="border-b border-gray-200 mb-8">
              <nav className="-mb-px flex space-x-8 overflow-x-auto pb-4">
                {[
                  { id: 'adminUsers', label: 'Admin Users', icon: User },
                  { id: 'roles', label: 'Roles & Permissions', icon: Shield },
                  { id: 'services', label: 'Service Configuration', icon: Heart },
                  { id: 'commission', label: 'Commission & Wallet', icon: CreditCard },
                  { id: 'notifications', label: 'Notification Settings', icon: Bell },
                  { id: 'cms', label: 'CMS & Content', icon: FileText },
                  { id: 'security', label: 'Security & Audit', icon: Lock } // Using Lock icon for tab
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                        activeTab === tab.id
                          ? 'border-blue-500 text-blue-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <Icon className="w-5 h-5 mr-2" />
                      {tab.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Admin Users Section */}
            {activeTab === 'adminUsers' && (
              <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                  <h2 className="text-lg font-bold text-gray-800 flex items-center">
                    <User className="w-5 h-5 mr-2 text-blue-600" />
                    Admin Users
                  </h2>
                  <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Admin
                  </button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Admin Name</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Email</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Role</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {admins.map((admin) => (
                        <tr key={admin.id} className="hover:bg-gray-50 transition-colors duration-200">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10">
                                <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
                                  {admin.name.charAt(0)}
                                </div>
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">{admin.name}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                            {admin.email}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {getRoleBadge(admin.role)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {getStatusBadge(admin.status)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center space-x-2">
                              <button className="p-2 hover:bg-blue-50 rounded-lg transition-colors" title="Edit Role">
                                <Edit2 className="w-5 h-5 text-blue-600" />
                              </button>
                              <button 
                                className={`p-2 rounded-lg transition-colors ${
                                  admin.status === 'active' ? 'hover:bg-red-50 text-red-600' : 'hover:bg-green-50 text-green-600'
                                }`}
                                title={admin.status === 'active' ? 'Disable Admin' : 'Enable Admin'}
                              >
                                {admin.status === 'active' ? (
                                  <XCircle className="w-5 h-5" />
                                ) : (
                                  <CheckCircle className="w-5 h-5" />
                                )}
                              </button>
                              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600" title="Delete Admin">
                                <Trash2 className="w-5 h-5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Roles & Permissions Section */}
            {activeTab === 'roles' && (
              <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
                <div className="px-6 py-4 border-b border-gray-100">
                  <h2 className="text-lg font-bold text-gray-800 flex items-center">
                    <Shield className="w-5 h-5 mr-2 text-blue-600" />
                    Roles & Permissions
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">Manage access control for different admin roles</p>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Role</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Customers</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Caregivers</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Appointments</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Pharmacy</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Orders</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Payments</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Reports</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Settings</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {Object.entries(permissions).map(([role, perms]) => (
                        <tr key={role} className="hover:bg-gray-50 transition-colors duration-200">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="p-2 bg-blue-100 rounded-lg mr-3">
                                <Shield className="w-5 h-5 text-blue-600" />
                              </div>
                              <div>
                                <div className="text-sm font-medium text-gray-900">
                                  {role.split(/(?=[A-Z])/).map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                                </div>
                                <div className="text-xs text-gray-500 capitalize">{role.replace(/([A-Z])/g, ' $1').trim()}</div>
                              </div>
                            </div>
                          </td>
                          {['customers', 'caregivers', 'appointments', 'pharmacy', 'orders', 'payments', 'reports', 'settings'].map((module) => (
                            <td key={module} className="px-6 py-4 whitespace-nowrap">
                              <button
                                onClick={() => handleTogglePermission(role, module)}
                                className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${
                                  perms[module] ? 'bg-blue-600' : 'bg-gray-200'
                                }`}
                                title={perms[module] ? 'Disable Access' : 'Enable Access'}
                              >
                                <span className={`inline-block w-4 h-4 transform rounded-full transition-transform ${
                                  perms[module] ? 'translate-x-6 bg-white' : 'translate-x-1 bg-gray-400'
                                }`} />
                              </button>
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                  <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    <Save className="w-4 h-4 mr-2" />
                    Save Permission Changes
                  </button>
                </div>
              </div>
            )}

            {/* Service Configuration Section */}
            {activeTab === 'services' && (
              <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-gray-800 flex items-center">
                      <Heart className="w-5 h-5 mr-2 text-blue-600" />
                      Service Configuration
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">Manage service categories, pricing and duration rules</p>
                  </div>
                  <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Service
                  </button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Service Name</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Category</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Base Price</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Duration</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {services.map((service) => (
                        <tr key={service.id} className="hover:bg-gray-50 transition-colors duration-200">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {service.name}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {getServiceBadge(service.category)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                            ₹{service.basePrice.toLocaleString()}/session
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                            {service.duration}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {getStatusBadge(service.status)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center space-x-2">
                              <button className="p-2 hover:bg-blue-50 rounded-lg transition-colors" title="Edit Service">
                                <Edit2 className="w-5 h-5 text-blue-600" />
                              </button>
                              <button 
                                onClick={() => handleToggleService(service.id)}
                                className={`p-2 rounded-lg transition-colors ${
                                  service.status === 'active' ? 'hover:bg-red-50 text-red-600' : 'hover:bg-green-50 text-green-600'
                                }`}
                                title={service.status === 'active' ? 'Disable Service' : 'Enable Service'}
                              >
                                {service.status === 'active' ? (
                                  <XCircle className="w-5 h-5" />
                                ) : (
                                  <CheckCircle className="w-5 h-5" />
                                )}
                              </button>
                              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600" title="Delete Service">
                                <Trash2 className="w-5 h-5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Commission & Wallet Section */}
            {activeTab === 'commission' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
                  <div className="px-6 py-4 border-b border-gray-100">
                    <h2 className="text-lg font-bold text-gray-800 flex items-center">
                      <CreditCard className="w-5 h-5 mr-2 text-blue-600" />
                      Commission Settings
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">Configure platform commission structure</p>
                  </div>
                  
                  <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Platform Commission (%)</label>
                      <div className="relative">
                        <input
                          type="number"
                          value={commissionSettings.platform}
                          onChange={(e) => handleUpdateCommission('platform', parseFloat(e.target.value))}
                          className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                          min="0"
                          max="100"
                        />
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500">
                          %
                        </div>
                      </div>
                      <p className="mt-1 text-xs text-gray-500">Percentage of each transaction</p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Caregiver Commission (%)</label>
                      <div className="relative">
                        <input
                          type="number"
                          value={commissionSettings.caregiver}
                          onChange={(e) => handleUpdateCommission('caregiver', parseFloat(e.target.value))}
                          className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                          min="0"
                          max="100"
                        />
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500">
                          %
                        </div>
                      </div>
                      <p className="mt-1 text-xs text-gray-500">Percentage paid to caregivers</p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Vendor Commission (%)</label>
                      <div className="relative">
                        <input
                          type="number"
                          value={commissionSettings.vendor}
                          onChange={(e) => handleUpdateCommission('vendor', parseFloat(e.target.value))}
                          className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                          min="0"
                          max="100"
                        />
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500">
                          %
                        </div>
                      </div>
                      <p className="mt-1 text-xs text-gray-500">Percentage paid to vendors</p>
                    </div>
                  </div>
                  
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
                    <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                      <Save className="w-4 h-4 mr-2" />
                      Save Commission Settings
                    </button>
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
                  <div className="px-6 py-4 border-b border-gray-100">
                    <h2 className="text-lg font-bold text-gray-800 flex items-center">
                      <WalletIcon className="w-5 h-5 mr-2 text-blue-600" />
                      Wallet & Reward Points
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">Configure wallet features and reward system</p>
                  </div>
                  
                  <div className="p-6 space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-medium text-gray-900">Enable Wallet System</h3>
                        <p className="text-xs text-gray-500 mt-1">Allow customers to maintain wallet balance</p>
                      </div>
                      <button
                        onClick={() => handleUpdateCommission('walletEnabled', !commissionSettings.walletEnabled)}
                        className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${
                          commissionSettings.walletEnabled ? 'bg-blue-600' : 'bg-gray-200'
                        }`}
                      >
                        <span className={`inline-block w-4 h-4 transform rounded-full transition-transform ${
                          commissionSettings.walletEnabled ? 'translate-x-6 bg-white' : 'translate-x-1 bg-gray-400'
                        }`} />
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-medium text-gray-900">Enable Reward Points</h3>
                        <p className="text-xs text-gray-500 mt-1">Customers earn points on every transaction</p>
                      </div>
                      <button
                        onClick={() => handleUpdateCommission('rewardPointsEnabled', !commissionSettings.rewardPointsEnabled)}
                        className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${
                          commissionSettings.rewardPointsEnabled ? 'bg-blue-600' : 'bg-gray-200'
                        }`}
                      >
                        <span className={`inline-block w-4 h-4 transform rounded-full transition-transform ${
                          commissionSettings.rewardPointsEnabled ? 'translate-x-6 bg-white' : 'translate-x-1 bg-gray-400'
                        }`} />
                      </button>
                    </div>
                    
                    {commissionSettings.rewardPointsEnabled && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Points per Rupee Spent</label>
                        <div className="relative">
                          <input
                            type="number"
                            value={commissionSettings.pointsPerRupee}
                            onChange={(e) => handleUpdateCommission('pointsPerRupee', parseInt(e.target.value))}
                            className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                            min="0"
                          />
                          <div className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500">
                            pts
                          </div>
                        </div>
                        <p className="mt-1 text-xs text-gray-500">Customers earn this many points for every ₹1 spent</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
                    <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                      <Save className="w-4 h-4 mr-2" />
                      Save Wallet Settings
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Notification Settings Section */}
            {activeTab === 'notifications' && (
              <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
                <div className="px-6 py-4 border-b border-gray-100">
                  <h2 className="text-lg font-bold text-gray-800 flex items-center">
                    <Bell className="w-5 h-5 mr-2 text-blue-600" />
                    Notification Settings
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">Configure notification preferences for admins and customers</p>
                </div>
                
                <div className="p-6 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h3 className="text-sm font-medium text-gray-900 flex items-center">
                        <Smartphone className="w-4 h-4 mr-2 text-blue-600" />
                        Push Notifications
                      </h3>
                      <div className="space-y-3 pl-6 border-l-2 border-blue-200">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">Enable Push Notifications</span>
                          <button
                            onClick={() => handleUpdateNotifications('pushNotifications', !notificationSettings.pushNotifications)}
                            className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${
                              notificationSettings.pushNotifications ? 'bg-blue-600' : 'bg-gray-200'
                            }`}
                          >
                            <span className={`inline-block w-4 h-4 transform rounded-full transition-transform ${
                              notificationSettings.pushNotifications ? 'translate-x-6 bg-white' : 'translate-x-1 bg-gray-400'
                            }`} />
                          </button>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">Appointment Reminders</span>
                          <button
                            onClick={() => handleUpdateNotifications('appointmentReminders', !notificationSettings.appointmentReminders)}
                            className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${
                              notificationSettings.appointmentReminders ? 'bg-blue-600' : 'bg-gray-200'
                            }`}
                          >
                            <span className={`inline-block w-4 h-4 transform rounded-full transition-transform ${
                              notificationSettings.appointmentReminders ? 'translate-x-6 bg-white' : 'translate-x-1 bg-gray-400'
                            }`} />
                          </button>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">Payment Alerts</span>
                          <button
                            onClick={() => handleUpdateNotifications('paymentAlerts', !notificationSettings.paymentAlerts)}
                            className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${
                              notificationSettings.paymentAlerts ? 'bg-blue-600' : 'bg-gray-200'
                            }`}
                          >
                            <span className={`inline-block w-4 h-4 transform rounded-full transition-transform ${
                              notificationSettings.paymentAlerts ? 'translate-x-6 bg-white' : 'translate-x-1 bg-gray-400'
                            }`} />
                          </button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <h3 className="text-sm font-medium text-gray-900 flex items-center">
                        <Mail className="w-4 h-4 mr-2 text-green-600" />
                        Email Notifications
                      </h3>
                      <div className="space-y-3 pl-6 border-l-2 border-green-200">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">Enable Email Notifications</span>
                          <button
                            onClick={() => handleUpdateNotifications('emailNotifications', !notificationSettings.emailNotifications)}
                            className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${
                              notificationSettings.emailNotifications ? 'bg-green-600' : 'bg-gray-200'
                            }`}
                          >
                            <span className={`inline-block w-4 h-4 transform rounded-full transition-transform ${
                              notificationSettings.emailNotifications ? 'translate-x-6 bg-white' : 'translate-x-1 bg-gray-400'
                            }`} />
                          </button>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">Low Stock Alerts</span>
                          <button
                            onClick={() => handleUpdateNotifications('lowStockAlerts', !notificationSettings.lowStockAlerts)}
                            className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${
                              notificationSettings.lowStockAlerts ? 'bg-green-600' : 'bg-gray-200'
                            }`}
                          >
                            <span className={`inline-block w-4 h-4 transform rounded-full transition-transform ${
                              notificationSettings.lowStockAlerts ? 'translate-x-6 bg-white' : 'translate-x-1 bg-gray-400'
                            }`} />
                          </button>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">Admin Session Alerts</span>
                          <button
                            onClick={() => handleUpdateNotifications('adminSessionAlerts', !notificationSettings.adminSessionAlerts)}
                            className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${
                              notificationSettings.adminSessionAlerts ? 'bg-green-600' : 'bg-gray-200'
                            }`}
                          >
                            <span className={`inline-block w-4 h-4 transform rounded-full transition-transform ${
                              notificationSettings.adminSessionAlerts ? 'translate-x-6 bg-white' : 'translate-x-1 bg-gray-400'
                            }`} />
                          </button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4 md:col-span-2">
                      <h3 className="text-sm font-medium text-gray-900 flex items-center">
                        <MessageSquare className="w-4 h-4 mr-2 text-purple-600" />
                        SMS Notifications
                      </h3>
                      <div className="space-y-3 pl-6 border-l-2 border-purple-200">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-700">Enable SMS Notifications</span>
                          <button
                            onClick={() => handleUpdateNotifications('smsNotifications', !notificationSettings.smsNotifications)}
                            className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${
                              notificationSettings.smsNotifications ? 'bg-purple-600' : 'bg-gray-200'
                            }`}
                          >
                            <span className={`inline-block w-4 h-4 transform rounded-full transition-transform ${
                              notificationSettings.smsNotifications ? 'translate-x-6 bg-white' : 'translate-x-1 bg-gray-400'
                            }`} />
                          </button>
                        </div>
                        <p className="text-xs text-gray-500 pl-2">
                          <AlertTriangle className="w-3 h-3 inline mr-1 text-yellow-500" />
                          SMS notifications incur additional costs. Use judiciously for critical alerts only.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
                  <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    <Save className="w-4 h-4 mr-2" />
                    Save Notification Settings
                  </button>
                </div>
              </div>
            )}

            {/* CMS & Content Section */}
            {activeTab === 'cms' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
                  <div className="px-6 py-4 border-b border-gray-100">
                    <h2 className="text-lg font-bold text-gray-800 flex items-center">
                      <FileText className="w-5 h-5 mr-2 text-blue-600" />
                      About Us
                    </h2>
                  </div>
                  
                  <div className="p-6">
                    <textarea
                      value={cmsContent.aboutUs}
                      onChange={(e) => handleUpdateCmsContent('aboutUs', e.target.value)}
                      rows="6"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none font-medium"
                      placeholder="Enter about us content..."
                    ></textarea>
                  </div>
                  
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
                    <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </button>
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
                  <div className="px-6 py-4 border-b border-gray-100">
                    <h2 className="text-lg font-bold text-gray-800 flex items-center">
                      <FileLock className="w-5 h-5 mr-2 text-blue-600" />
                      Privacy Policy
                    </h2>
                  </div>
                  
                  <div className="p-6">
                    <textarea
                      value={cmsContent.privacyPolicy}
                      onChange={(e) => handleUpdateCmsContent('privacyPolicy', e.target.value)}
                      rows="8"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none font-medium"
                      placeholder="Enter privacy policy content..."
                    ></textarea>
                  </div>
                  
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
                    <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </button>
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
                  <div className="px-6 py-4 border-b border-gray-100">
                    <h2 className="text-lg font-bold text-gray-800 flex items-center">
                      <FileSignature className="w-5 h-5 mr-2 text-blue-600" />
                      Terms & Conditions
                    </h2>
                  </div>
                  
                  <div className="p-6">
                    <textarea
                      value={cmsContent.termsConditions}
                      onChange={(e) => handleUpdateCmsContent('termsConditions', e.target.value)}
                      rows="8"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none font-medium"
                      placeholder="Enter terms & conditions content..."
                    ></textarea>
                  </div>
                  
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
                    <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Security & Audit Section */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
                  <div className="px-6 py-4 border-b border-gray-100">
                    <h2 className="text-lg font-bold text-gray-800 flex items-center">
                      <Lock className="w-5 h-5 mr-2 text-blue-600" />
                      Change Password
                    </h2>
                  </div>
                  
                  <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          value={securitySettings.currentPassword}
                          onChange={(e) => setSecuritySettings({...securitySettings, currentPassword: e.target.value})}
                          className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                          placeholder="Enter current password"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700"
                        >
                          {showPassword ? (
                            <EyeOff className="w-5 h-5" />
                          ) : (
                            <Eye className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
                      <div className="relative">
                        <input
                          type={showNewPassword ? "text" : "password"}
                          value={securitySettings.newPassword}
                          onChange={(e) => setSecuritySettings({...securitySettings, newPassword: e.target.value})}
                          className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                          placeholder="Enter new password"
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700"
                        >
                          {showNewPassword ? (
                            <EyeOff className="w-5 h-5" />
                          ) : (
                            <Eye className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                      <div className="relative">
                        <input
                          type={showConfirmPassword ? "text" : "password"}
                          value={securitySettings.confirmPassword}
                          onChange={(e) => setSecuritySettings({...securitySettings, confirmPassword: e.target.value})}
                          className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                          placeholder="Confirm new password"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700"
                        >
                          {showConfirmPassword ? (
                            <EyeOff className="w-5 h-5" />
                          ) : (
                            <Eye className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
                    <button 
                      onClick={handleChangePassword}
                      className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Key className="w-4 h-4 mr-2" />
                      Change Password
                    </button>
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
                  <div className="px-6 py-4 border-b border-gray-100">
                    <h2 className="text-lg font-bold text-gray-800 flex items-center">
                      <SettingsIcon className="w-5 h-5 mr-2 text-blue-600" /> {/* ✅ FIXED: Using SettingsIcon */}
                      Security Settings
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">Configure system security parameters</p>
                  </div>
                  
                  <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Session Timeout (minutes)</label>
                      <input
                        type="number"
                        value={securitySettings.sessionTimeout}
                        onChange={(e) => setSecuritySettings({...securitySettings, sessionTimeout: parseInt(e.target.value)})} 
                        className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        min="5"
                        max="120"
                      />
                      <p className="mt-1 text-xs text-gray-500">Automatic logout after period of inactivity</p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Failed Login Attempts</label>
                      <input
                        type="number"
                        value={securitySettings.failedLoginAttempts}
                        onChange={(e) => setSecuritySettings({...securitySettings, failedLoginAttempts: parseInt(e.target.value)})}
                        className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        min="1"
                        max="10"
                      />
                      <p className="mt-1 text-xs text-gray-500">Account lockout after failed attempts</p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Password Expiry (days)</label>
                      <input
                        type="number"
                        value={securitySettings.passwordExpiryDays}
                        onChange={(e) => setSecuritySettings({...securitySettings, passwordExpiryDays: parseInt(e.target.value)})}
                        className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        min="30"
                        max="365"
                      />
                      <p className="mt-1 text-xs text-gray-500">Force password change after this period</p>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-medium text-gray-900">Two-Factor Authentication</h3>
                        <p className="text-xs text-gray-500 mt-1">Require 2FA for all admin logins</p>
                      </div>
                      <button
                        onClick={() => setSecuritySettings({...securitySettings, twoFactorAuth: !securitySettings.twoFactorAuth})}
                        className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${
                          securitySettings.twoFactorAuth ? 'bg-blue-600' : 'bg-gray-200'
                        }`}
                      >
                        <span className={`inline-block w-4 h-4 transform rounded-full transition-transform ${
                          securitySettings.twoFactorAuth ? 'translate-x-6 bg-white' : 'translate-x-1 bg-gray-400'
                        }`} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
                    <button 
                      onClick={handleUpdateSecuritySettings}
                      className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Save Security Settings
                    </button>
                    <button className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                      <FileCheck className="w-4 h-4 mr-2" />
                      View Audit Logs
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

// Helper components
const WalletIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

export default Settings;