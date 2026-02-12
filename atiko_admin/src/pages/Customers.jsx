// src/pages/Customers.jsx
import { useState } from 'react';
import { 
  Search, 
  Filter, 
  User, 
  Phone, 
  MapPin, 
  Calendar, 
  Eye, 
  Package, 
  Heart, 
  CreditCard, 
  Star, 
  MoreVertical,
  Edit2,
  Trash2,
  Lock,
  Unlock
} from 'lucide-react';

const Customers = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // Sample customer data
  const customers = [
    {
      id: 'CUST001',
      name: 'Rajesh Kumar',
      avatar: 'RK',
      mobile: '+91 98765 43210',
      email: 'rajesh.kumar@example.com',
      address: '123 MG Road, Bangalore, Karnataka',
      registeredDate: '15 Jan 2026',
      status: 'active',
      pharmacyOrders: 12,
      labBookings: 3,
      services: 5,
      totalSpent: '₹45,200',
      rating: 4.8,
      feedback: 'Excellent service, very professional caregivers.'
    },
    {
      id: 'CUST002',
      name: 'Priya Sharma',
      avatar: 'PS',
      mobile: '+91 87654 32109',
      email: 'priya.sharma@example.com',
      address: '45 Park Street, Kolkata, West Bengal',
      registeredDate: '22 Jan 2026',
      status: 'active',
      pharmacyOrders: 8,
      labBookings: 2,
      services: 3,
      totalSpent: '₹28,500',
      rating: 4.5,
      feedback: 'Good experience with home nursing service.'
    },
    {
      id: 'CUST003',
      name: 'Amit Patel',
      avatar: 'AP',
      mobile: '+91 76543 21098',
      email: 'amit.patel@example.com',
      address: '78 SG Highway, Ahmedabad, Gujarat',
      registeredDate: '05 Feb 2026',
      status: 'blocked',
      pharmacyOrders: 3,
      labBookings: 1,
      services: 2,
      totalSpent: '₹12,800',
      rating: 3.5,
      feedback: 'Average service, response time needs improvement.'
    },
    {
      id: 'CUST004',
      name: 'Sneha Reddy',
      avatar: 'SR',
      mobile: '+91 95432 10987',
      email: 'sneha.reddy@example.com',
      address: '56 Jubilee Hills, Hyderabad, Telangana',
      registeredDate: '18 Feb 2026',
      status: 'active',
      pharmacyOrders: 15,
      labBookings: 4,
      services: 7,
      totalSpent: '₹62,400',
      rating: 5.0,
      feedback: 'Outstanding care and support. Highly recommended!'
    },
    {
      id: 'CUST005',
      name: 'Vikram Singh',
      avatar: 'VS',
      mobile: '+91 84321 09876',
      email: 'vikram.singh@example.com',
      address: '23 Connaught Place, Delhi',
      registeredDate: '03 Mar 2026',
      status: 'active',
      pharmacyOrders: 6,
      labBookings: 2,
      services: 4,
      totalSpent: '₹35,600',
      rating: 4.2,
      feedback: 'Good service overall, but pharmacy delivery was delayed.'
    },
    {
      id: 'CUST006',
      name: 'Meera Iyer',
      avatar: 'MI',
      mobile: '+91 73210 98765',
      email: 'meera.iyer@example.com',
      address: '89 Anna Salai, Chennai, Tamil Nadu',
      registeredDate: '12 Mar 2026',
      status: 'active',
      pharmacyOrders: 9,
      labBookings: 3,
      services: 6,
      totalSpent: '₹48,900',
      rating: 4.7,
      feedback: 'Very caring staff and prompt service.'
    },
    {
      id: 'CUST007',
      name: 'Rahul Verma',
      avatar: 'RV',
      mobile: '+91 92109 87654',
      email: 'rahul.verma@example.com',
      address: '67 Linking Road, Mumbai, Maharashtra',
      registeredDate: '25 Mar 2026',
      status: 'blocked',
      pharmacyOrders: 2,
      labBookings: 0,
      services: 1,
      totalSpent: '₹8,500',
      rating: 2.5,
      feedback: 'Not satisfied with the service quality.'
    },
    {
      id: 'CUST008',
      name: 'Anjali Nair',
      avatar: 'AN',
      mobile: '+91 81098 76543',
      email: 'anjali.nair@example.com',
      address: '34 Marine Drive, Kochi, Kerala',
      registeredDate: '08 Apr 2026',
      status: 'active',
      pharmacyOrders: 11,
      labBookings: 5,
      services: 8,
      totalSpent: '₹56,700',
      rating: 4.9,
      feedback: 'Exceptional care and very professional team.'
    }
  ];

  // Filter customers based on search and status
  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = 
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.mobile.includes(searchQuery) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = 
      filterStatus === 'all' || 
      customer.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const openProfileModal = (customer) => {
    setSelectedCustomer(customer);
    setIsProfileModalOpen(true);
  };

  const getStatusBadge = (status) => {
    if (status === 'active') {
      return (
        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium flex items-center">
          <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
          Active
        </span>
      );
    } else {
      return (
        <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium flex items-center">
          <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
          Blocked
        </span>
      );
    }
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Page Header */}
      <div className="bg-white shadow-sm px-6 py-4 sticky top-0 z-40 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Customers</h1>
            <p className="text-sm text-gray-500 mt-1">Manage patients and users</p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by name, phone, or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all w-80"
              />
            </div>

            <div className="relative">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="pl-4 pr-8 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none appearance-none bg-white"
              >
                <option value="all">All Status</option>
                <option value="active">Active Only</option>
                <option value="blocked">Blocked Only</option>
              </select>
              <Filter className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Customers</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">1,248</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-xl">
                <User className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-green-600 text-sm">
              <span>+12%</span>
              <span className="ml-2">vs last month</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Active Customers</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">1,186</p>
              </div>
              <div className="p-3 bg-green-100 rounded-xl">
                <User className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-green-600 text-sm">
              <span>+8%</span>
              <span className="ml-2">vs last month</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">New This Month</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">156</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-xl">
                <Calendar className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-blue-600 text-sm">
              <span>+24%</span>
              <span className="ml-2">vs last month</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Avg. Rating</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">4.6/5.0</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-xl">
                <Star className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-yellow-600 text-sm">
              <span>★★★★☆</span>
              <span className="ml-2">Excellent</span>
            </div>
          </div>
        </div>

        {/* Customers Table Card */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-800">Customer List</h2>
            <div className="text-sm text-gray-500">
              Showing {filteredCustomers.length} of {customers.length} customers
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Customer ID</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Customer Name</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Contact</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Address</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Registered</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredCustomers.map((customer) => (
                  <tr 
                    key={customer.id} 
                    className="hover:bg-gray-50 transition-colors duration-200"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {customer.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
                            {customer.avatar}
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{customer.name}</div>
                          <div className="text-sm text-gray-500">{customer.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-700">{customer.mobile}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        <span className="text-sm text-gray-700 truncate max-w-xs">{customer.address}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 text-gray-400 mr-2" />
                        {customer.registeredDate}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(customer.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => openProfileModal(customer)}
                          className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                          title="View Profile"
                        >
                          <Eye className="w-5 h-5 text-blue-600" />
                        </button>
                        <button
                          className="p-2 hover:bg-green-50 rounded-lg transition-colors"
                          title="View Orders"
                        >
                          <Package className="w-5 h-5 text-green-600" />
                        </button>
                        <button
                          className="p-2 hover:bg-purple-50 rounded-lg transition-colors"
                          title="View Services"
                        >
                          <Heart className="w-5 h-5 text-purple-600" />
                        </button>
                        <button
                          className="p-2 hover:bg-yellow-50 rounded-lg transition-colors"
                          title="View Payments"
                        >
                          <CreditCard className="w-5 h-5 text-yellow-600" />
                        </button>
                        <button
                          className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                          title={customer.status === 'active' ? 'Block Customer' : 'Unblock Customer'}
                        >
                          {customer.status === 'active' ? (
                            <Lock className="w-5 h-5 text-red-600" />
                          ) : (
                            <Unlock className="w-5 h-5 text-green-600" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {filteredCustomers.length === 0 && (
            <div className="px-6 py-12 text-center">
              <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <User className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900">No customers found</h3>
              <p className="mt-1 text-sm text-gray-500">
                Try adjusting your search or filter criteria
              </p>
            </div>
          )}

          {/* Pagination */}
          {filteredCustomers.length > 0 && (
            <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
              <div className="text-sm text-gray-700">
                Showing <span className="font-medium">1</span> to <span className="font-medium">{Math.min(10, filteredCustomers.length)}</span> of <span className="font-medium">{filteredCustomers.length}</span> results
              </div>
              <div className="flex items-center space-x-2">
                <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                  Previous
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-blue-600 text-white hover:bg-blue-700 transition-colors">
                  1
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                  2
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                  3
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Customer Profile Modal */}
      {isProfileModalOpen && selectedCustomer && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={() => setIsProfileModalOpen(false)}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-6 rounded-t-2xl flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Customer Profile</h2>
                <p className="text-blue-100 mt-1">Detailed information and activity</p>
              </div>
              <button
                onClick={() => setIsProfileModalOpen(false)}
                className="text-white hover:text-blue-200 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Profile Header */}
            <div className="bg-blue-50 px-8 py-6 border-b border-blue-100">
              <div className="flex items-center space-x-6">
                <div className="h-24 w-24 rounded-full bg-blue-600 flex items-center justify-center text-white text-3xl font-bold">
                  {selectedCustomer.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{selectedCustomer.name}</h3>
                      <div className="flex items-center space-x-4 mt-2">
                        <div className="flex items-center text-gray-600">
                          <Phone className="w-4 h-4 mr-2" />
                          <span>{selectedCustomer.mobile}</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                          <span>{selectedCustomer.email}</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      {getStatusBadge(selectedCustomer.status)}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Content */}
            <div className="px-8 py-6">
              {/* Basic Information */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <User className="w-5 h-5 mr-2 text-blue-600" />
                  Basic Information
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Account Status</p>
                    <p className="text-lg font-semibold text-gray-900 mt-1 capitalize">{selectedCustomer.status}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Registration Date</p>
                    <p className="text-lg font-semibold text-gray-900 mt-1">{selectedCustomer.registeredDate}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Customer Since</p>
                    <p className="text-lg font-semibold text-gray-900 mt-1">3 months</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Last Active</p>
                    <p className="text-lg font-semibold text-gray-900 mt-1">2 hours ago</p>
                  </div>
                </div>
              </div>

              {/* Address Information */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <MapPin className="w-5 h-5 mr-2 text-blue-600" />
                  Address & Location
                </h4>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-500 mb-2">Primary Address</p>
                  <p className="text-gray-900 font-medium">{selectedCustomer.address}</p>
                  <div className="flex items-center text-blue-600 text-sm mt-2">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>GPS Location Available</span>
                  </div>
                </div>
              </div>

              {/* Activity Statistics */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <ActivityIcon className="w-5 h-5 mr-2 text-blue-600" />
                  Activity Statistics
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm opacity-90">Pharmacy Orders</p>
                        <p className="text-3xl font-bold mt-1">{selectedCustomer.pharmacyOrders}</p>
                      </div>
                      <Package className="w-8 h-8 opacity-70" />
                    </div>
                    <button className="mt-3 text-xs font-medium opacity-90 hover:opacity-100 transition-opacity">
                      View History →
                    </button>
                  </div>
                  <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm opacity-90">Lab Test Bookings</p>
                        <p className="text-3xl font-bold mt-1">{selectedCustomer.labBookings}</p>
                      </div>
                      <svg className="w-8 h-8 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <button className="mt-3 text-xs font-medium opacity-90 hover:opacity-100 transition-opacity">
                      View Bookings →
                    </button>
                  </div>
                  <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-lg p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm opacity-90">Home-Care Services</p>
                        <p className="text-3xl font-bold mt-1">{selectedCustomer.services}</p>
                      </div>
                      <Heart className="w-8 h-8 opacity-70" />
                    </div>
                    <button className="mt-3 text-xs font-medium opacity-90 hover:opacity-100 transition-opacity">
                      View Services →
                    </button>
                  </div>
                  <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white rounded-lg p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm opacity-90">Total Spent</p>
                        <p className="text-3xl font-bold mt-1">{selectedCustomer.totalSpent}</p>
                      </div>
                      <CreditCard className="w-8 h-8 opacity-70" />
                    </div>
                    <button className="mt-3 text-xs font-medium opacity-90 hover:opacity-100 transition-opacity">
                      View Payments →
                    </button>
                  </div>
                </div>
              </div>

              {/* Ratings & Feedback */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <Star className="w-5 h-5 mr-2 text-yellow-500" />
                  Ratings & Feedback
                </h4>
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="flex items-center mb-4">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg 
                          key={i} 
                          className={`w-6 h-6 ${i < Math.floor(selectedCustomer.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                          fill="currentColor" 
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="ml-3 text-2xl font-bold text-gray-900">{selectedCustomer.rating}/5.0</span>
                    <span className="ml-3 text-sm text-gray-500">({selectedCustomer.pharmacyOrders + selectedCustomer.labBookings + selectedCustomer.services} reviews)</span>
                  </div>
                  <div className="bg-white rounded-lg p-4 border border-gray-200">
                    <p className="text-gray-700 italic">"{selectedCustomer.feedback}"</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end space-x-3 pt-6 border-t border-gray-200">
                <button className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
                <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center">
                  <Edit2 className="w-4 h-4 mr-2" />
                  Edit Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Helper component for Activity icon
const ActivityIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  </svg>
);

export default Customers;