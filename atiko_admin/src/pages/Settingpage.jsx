// src/pages/Settings.jsx
import { useState, useEffect } from 'react';
import {
  User,
  Shield,
  Settings as SettingsIcon,
  Bell,
  FileText,
  Lock,
  Key,
  Plus,
  Edit2,
  Trash2,
  CheckCircle,
  XCircle,
  Save,
  Eye,
  EyeOff,
  AlertTriangle,
  Heart,
  CreditCard,
  MessageSquare,
  Smartphone,
  Mail,
  FileLock,
  FileSignature,
  FileCheck
} from 'lucide-react';

const Settingpage = () => {
  const [activeTab, setActiveTab] = useState('adminUsers');
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [admins] = useState([
    { id: 1, name: 'Super Admin', email: 'superadmin@supercare.com', role: 'Super Admin', status: 'active' },
    { id: 2, name: 'Finance Manager', email: 'finance@supercare.com', role: 'Finance Admin', status: 'active' },
    { id: 3, name: 'Support Lead', email: 'support@supercare.com', role: 'Support Admin', status: 'active' },
    { id: 4, name: 'Operations Head', email: 'operations@supercare.com', role: 'Sub Admin', status: 'inactive' }
  ]);

  const [permissions, setPermissions] = useState({
    superAdmin: { customers: true, caregivers: true, appointments: true, pharmacy: true, orders: true, payments: true, reports: true, settings: true },
    subAdmin: { customers: true, caregivers: true, appointments: true, pharmacy: false, orders: true, payments: false, reports: true, settings: false },
    financeAdmin: { customers: false, caregivers: false, appointments: false, pharmacy: false, orders: false, payments: true, reports: true, settings: false },
    supportAdmin: { customers: true, caregivers: true, appointments: true, pharmacy: false, orders: false, payments: false, reports: false, settings: false }
  });

  const [services, setServices] = useState([
    { id: 1, name: 'Nursing Care', category: 'Medical', basePrice: 600, duration: '4 hours', status: 'active' },
    { id: 2, name: 'Elder Care', category: 'Non-Medical', basePrice: 450, duration: '8 hours', status: 'active' },
    { id: 3, name: 'Physiotherapy', category: 'Medical', basePrice: 1200, duration: '1 hour', status: 'active' }
  ]);

  const [commissionSettings, setCommissionSettings] = useState({
    platform: 10,
    caregiver: 80,
    vendor: 10,
    walletEnabled: true,
    rewardPointsEnabled: true,
    pointsPerRupee: 1
  });

  const [notificationSettings, setNotificationSettings] = useState({
    pushNotifications: true,
    emailNotifications: true,
    smsNotifications: false
  });

  const [cmsContent, setCmsContent] = useState({
    aboutUs: '',
    privacyPolicy: '',
    termsConditions: ''
  });

  const [securitySettings, setSecuritySettings] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    sessionTimeout: 30,
    twoFactorAuth: false
  });

  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 300);
  }, []);

  const handleTogglePermission = (role, module) => {
    setPermissions(prev => ({
      ...prev,
      [role]: { ...prev[role], [module]: !prev[role][module] }
    }));
  };

  const getStatusBadge = (status) => (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
      status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
    }`}>
      {status === 'active' ? 'Active' : 'Inactive'}
    </span>
  );

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <div className="bg-white shadow-sm px-6 py-4 border-b">
        <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
        <p className="text-sm text-gray-500">System configuration and access control</p>
      </div>

      <main className="flex-1 p-6 overflow-y-auto">
        {isLoading ? (
          <div className="text-center py-20">Loading...</div>
        ) : (
          <div className="max-w-7xl mx-auto space-y-8">

            {/* TABS */}
            <div className="flex gap-6 border-b">
              {[
                { id: 'adminUsers', label: 'Admin Users', icon: User },
                { id: 'roles', label: 'Roles', icon: Shield },
                { id: 'services', label: 'Services', icon: Heart },
                { id: 'commission', label: 'Commission', icon: CreditCard },
                { id: 'notifications', label: 'Notifications', icon: Bell },
                { id: 'cms', label: 'CMS', icon: FileText },
                { id: 'security', label: 'Security', icon: SettingsIcon }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-3 flex items-center gap-2 ${
                    activeTab === tab.id ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-500'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* ADMIN USERS */}
            {activeTab === 'adminUsers' && (
              <div className="bg-white rounded-xl shadow p-6">
                <h2 className="font-semibold mb-4">Admin Users</h2>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-gray-500">
                      <th>Name</th>
                      <th>Email</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {admins.map(a => (
                      <tr key={a.id} className="border-t">
                        <td className="py-3">{a.name}</td>
                        <td>{a.email}</td>
                        <td>{getStatusBadge(a.status)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* ROLES */}
            {activeTab === 'roles' && (
              <div className="bg-white rounded-xl shadow p-6">
                <h2 className="font-semibold mb-4">Roles & Permissions</h2>
                {Object.entries(permissions).map(([role, perms]) => (
                  <div key={role} className="flex justify-between border-b py-3">
                    <span className="capitalize">{role}</span>
                    <button
                      onClick={() => handleTogglePermission(role, 'customers')}
                      className={`px-4 py-1 rounded ${
                        perms.customers ? 'bg-blue-600 text-white' : 'bg-gray-200'
                      }`}
                    >
                      Customers
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* SECURITY */}
            {activeTab === 'security' && (
              <div className="bg-white rounded-xl shadow p-6">
                <h2 className="font-semibold mb-4 flex items-center gap-2">
                  <SettingsIcon className="w-5 h-5 text-blue-600" />
                  Security Settings
                </h2>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Current Password"
                  className="border p-3 rounded w-full mb-3"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-sm text-blue-600"
                >
                  {showPassword ? 'Hide' : 'Show'} Password
                </button>
              </div>
            )}

          </div>
        )}
      </main>
    </div>
  );
};

export default Settingpage;
