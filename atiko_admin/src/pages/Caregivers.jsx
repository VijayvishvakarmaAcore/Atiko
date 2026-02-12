// src/pages/Caregivers.jsx
import { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  User, 
  Phone, 
  Calendar, 
  Eye, 
  CheckCircle, 
  XCircle, 
  Clock, 
  MapPin, 
  Star, 
  DollarSign, 
  Edit2,
  Trash2,
  Shield,
  Activity,
  FileText,
  Upload,
  Plus,
  MoreVertical
} from 'lucide-react';

const Caregivers = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterAvailability, setFilterAvailability] = useState('all');
  const [filterKYC, setFilterKYC] = useState('all');
  const [selectedCaregiver, setSelectedCaregiver] = useState(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // API-ready state structure
  const [caregivers, setCaregivers] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    available: 0,
    kycApproved: 0,
    avgRating: 0
  });

  // Sample caregiver data (replace with API call)
  const sampleCaregivers = [
    {
      id: 'CG001',
      name: 'Dr. Anjali Sharma',
      avatar: 'AS',
      role: 'Nurse',
      specialization: 'Critical Care',
      mobile: '+91 98765 43210',
      email: 'anjali.sharma@supercare.com',
      kycStatus: 'approved',
      availability: 'available',
      rating: 4.9,
      experience: '8 years',
      address: '45 MG Road, Bangalore, Karnataka',
      gpsLocation: '2.5 km away',
      earnings: '₹45,200',
      completedJobs: 124,
      services: [
        { id: 'SVC001', customer: 'Rajesh Kumar', type: 'Nursing', date: 'Today, 10:00 AM', status: 'Completed' },
        { id: 'SVC002', customer: 'Priya Sharma', type: 'Elder Care', date: 'Tomorrow, 2:00 PM', status: 'Scheduled' }
      ],
      kycDetails: {
        idProof: 'Aadhaar Card',
        addressProof: 'Electricity Bill',
        verifiedOn: '15 Jan 2026',
        verifiedBy: 'Admin Team'
      },
      schedule: [
        { day: 'Monday', time: '9:00 AM - 6:00 PM' },
        { day: 'Tuesday', time: '9:00 AM - 6:00 PM' },
        { day: 'Wednesday', time: '9:00 AM - 6:00 PM' },
        { day: 'Thursday', time: '9:00 AM - 6:00 PM' },
        { day: 'Friday', time: '9:00 AM - 6:00 PM' }
      ],
      attendance: {
        status: 'Checked In',
        lastCheckIn: '08:45 AM',
        todayHours: '4.5 hrs'
      },
      performance: {
        punctuality: '98%',
        customerSatisfaction: '4.9/5.0',
        taskCompletion: '95%'
      },
      feedback: [
        { customer: 'Rajesh Kumar', rating: 5, comment: 'Excellent professional care!' },
        { customer: 'Priya Sharma', rating: 4.5, comment: 'Very caring and punctual.' }
      ]
    },
    {
      id: 'CG002',
      name: 'Ramesh Patel',
      avatar: 'RP',
      role: 'Caretaker',
      specialization: 'Elder Care',
      mobile: '+91 87654 32109',
      email: 'ramesh.patel@supercare.com',
      kycStatus: 'pending',
      availability: 'busy',
      rating: 4.7,
      experience: '5 years',
      address: '23 SG Highway, Ahmedabad, Gujarat',
      gpsLocation: 'On Duty',
      earnings: '₹32,800',
      completedJobs: 87,
      services: [
        { id: 'SVC003', customer: 'Amit Patel', type: 'Elder Care', date: 'Today, 9:00 AM', status: 'In Progress' }
      ],
      kycDetails: {
        idProof: 'PAN Card',
        addressProof: 'Ration Card',
        verifiedOn: 'Pending',
        verifiedBy: 'Pending'
      },
      schedule: [
        { day: 'Monday', time: '8:00 AM - 5:00 PM' },
        { day: 'Tuesday', time: '8:00 AM - 5:00 PM' },
        { day: 'Wednesday', time: '8:00 AM - 5:00 PM' },
        { day: 'Thursday', time: '8:00 AM - 5:00 PM' },
        { day: 'Friday', time: '8:00 AM - 5:00 PM' }
      ],
      attendance: {
        status: 'On Duty',
        lastCheckIn: '08:30 AM',
        todayHours: '5.2 hrs'
      },
      performance: {
        punctuality: '92%',
        customerSatisfaction: '4.7/5.0',
        taskCompletion: '90%'
      },
      feedback: [
        { customer: 'Amit Patel', rating: 4.5, comment: 'Good care, very patient.' }
      ]
    },
    {
      id: 'CG003',
      name: 'Dr. Meera Iyer',
      avatar: 'MI',
      role: 'Physiotherapist',
      specialization: 'Rehabilitation',
      mobile: '+91 76543 21098',
      email: 'meera.iyer@supercare.com',
      kycStatus: 'approved',
      availability: 'available',
      rating: 5.0,
      experience: '12 years',
      address: '67 Anna Salai, Chennai, Tamil Nadu',
      gpsLocation: '1.8 km away',
      earnings: '₹68,500',
      completedJobs: 156,
      services: [
        { id: 'SVC004', customer: 'Vikram Singh', type: 'Physiotherapy', date: 'Today, 11:00 AM', status: 'Completed' },
        { id: 'SVC005', customer: 'Sneha Reddy', type: 'Physiotherapy', date: 'Today, 3:00 PM', status: 'Scheduled' }
      ],
      kycDetails: {
        idProof: 'Aadhaar Card',
        addressProof: 'Passport',
        verifiedOn: '22 Jan 2026',
        verifiedBy: 'Admin Team'
      },
      schedule: [
        { day: 'Monday', time: '10:00 AM - 7:00 PM' },
        { day: 'Tuesday', time: '10:00 AM - 7:00 PM' },
        { day: 'Wednesday', time: '10:00 AM - 7:00 PM' },
        { day: 'Thursday', time: '10:00 AM - 7:00 PM' },
        { day: 'Friday', time: '10:00 AM - 7:00 PM' },
        { day: 'Saturday', time: '10:00 AM - 2:00 PM' }
      ],
      attendance: {
        status: 'Checked In',
        lastCheckIn: '09:15 AM',
        todayHours: '3.8 hrs'
      },
      performance: {
        punctuality: '100%',
        customerSatisfaction: '5.0/5.0',
        taskCompletion: '98%'
      },
      feedback: [
        { customer: 'Vikram Singh', rating: 5, comment: 'Best physiotherapist I\'ve ever had!' },
        { customer: 'Sneha Reddy', rating: 5, comment: 'Amazing recovery guidance.' }
      ]
    },
    {
      id: 'CG004',
      name: 'Sunita Devi',
      avatar: 'SD',
      role: 'Attendant',
      specialization: 'Patient Care',
      mobile: '+91 95432 10987',
      email: 'sunita.devi@supercare.com',
      kycStatus: 'rejected',
      availability: 'offline',
      rating: 3.8,
      experience: '3 years',
      address: '89 Connaught Place, Delhi',
      gpsLocation: 'Offline',
      earnings: '₹18,400',
      completedJobs: 42,
      services: [],
      kycDetails: {
        idProof: 'Voter ID',
        addressProof: 'Bank Statement',
        verifiedOn: 'Rejected on 10 Feb 2026',
        verifiedBy: 'Admin Team',
        rejectionReason: 'Documents not clear'
      },
      schedule: [],
      attendance: {
        status: 'Offline',
        lastCheckIn: 'Yesterday',
        todayHours: '0 hrs'
      },
      performance: {
        punctuality: '75%',
        customerSatisfaction: '3.8/5.0',
        taskCompletion: '80%'
      },
      feedback: [
        { customer: 'Rahul Verma', rating: 3.5, comment: 'Average service, needs improvement.' }
      ]
    },
    {
      id: 'CG005',
      name: 'Dr. Karan Singh',
      avatar: 'KS',
      role: 'Nurse',
      specialization: 'Pediatric Care',
      mobile: '+91 84321 09876',
      email: 'karan.singh@supercare.com',
      kycStatus: 'approved',
      availability: 'available',
      rating: 4.8,
      experience: '10 years',
      address: '12 Marine Drive, Mumbai, Maharashtra',
      gpsLocation: '0.9 km away',
      earnings: '₹52,600',
      completedJobs: 138,
      services: [
        { id: 'SVC006', customer: 'Anjali Nair', type: 'Nursing', date: 'Today, 1:00 PM', status: 'Scheduled' }
      ],
      kycDetails: {
        idProof: 'Aadhaar Card',
        addressProof: 'Passport',
        verifiedOn: '05 Feb 2026',
        verifiedBy: 'Admin Team'
      },
      schedule: [
        { day: 'Monday', time: '9:00 AM - 6:00 PM' },
        { day: 'Tuesday', time: '9:00 AM - 6:00 PM' },
        { day: 'Wednesday', time: '9:00 AM - 6:00 PM' },
        { day: 'Thursday', time: '9:00 AM - 6:00 PM' },
        { day: 'Friday', time: '9:00 AM - 6:00 PM' }
      ],
      attendance: {
        status: 'Checked In',
        lastCheckIn: '08:55 AM',
        todayHours: '4.2 hrs'
      },
      performance: {
        punctuality: '96%',
        customerSatisfaction: '4.8/5.0',
        taskCompletion: '94%'
      },
      feedback: [
        { customer: 'Anjali Nair', rating: 5, comment: 'Very professional and caring.' }
      ]
    }
  ];

  // API-ready useEffect for fetching data
  useEffect(() => {
    // Simulate API call delay
    setIsLoading(true);
    setTimeout(() => {
      setCaregivers(sampleCaregivers);
      
      // Calculate statistics
      const total = sampleCaregivers.length;
      const available = sampleCaregivers.filter(c => c.availability === 'available').length;
      const kycApproved = sampleCaregivers.filter(c => c.kycStatus === 'approved').length;
      const avgRating = (sampleCaregivers.reduce((sum, c) => sum + c.rating, 0) / total).toFixed(1);
      
      setStats({ total, available, kycApproved, avgRating });
      setIsLoading(false);
    }, 500);
  }, []);

  // Filter caregivers based on search and filters
  const filteredCaregivers = caregivers.filter(caregiver => {
    const matchesSearch = 
      caregiver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      caregiver.mobile.includes(searchQuery) ||
      caregiver.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      caregiver.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesAvailability = 
      filterAvailability === 'all' || 
      caregiver.availability === filterAvailability;
    
    const matchesKYC = 
      filterKYC === 'all' || 
      caregiver.kycStatus === filterKYC;
    
    return matchesSearch && matchesAvailability && matchesKYC;
  });

  const openProfileModal = (caregiver) => {
    setSelectedCaregiver(caregiver);
    setIsProfileModalOpen(true);
  };

  // Badge components for reusability
  const getKYCBadge = (status) => {
    const badges = {
      approved: {
        text: 'Approved',
        color: 'bg-green-100 text-green-700',
        iconColor: 'text-green-500'
      },
      pending: {
        text: 'Pending',
        color: 'bg-yellow-100 text-yellow-700',
        iconColor: 'text-yellow-500'
      },
      rejected: {
        text: 'Rejected',
        color: 'bg-red-100 text-red-700',
        iconColor: 'text-red-500'
      }
    };
    
    const badge = badges[status];
    return (
      <span className={`px-3 py-1 ${badge.color} rounded-full text-xs font-medium flex items-center`}>
        <CheckCircle className={`w-3 h-3 ${badge.iconColor} mr-1.5`} />
        {badge.text}
      </span>
    );
  };

  const getAvailabilityBadge = (status) => {
    const badges = {
      available: {
        text: 'Available',
        color: 'bg-green-100 text-green-700',
        dotColor: 'bg-green-500'
      },
      busy: {
        text: 'On Duty',
        color: 'bg-blue-100 text-blue-700',
        dotColor: 'bg-blue-500'
      },
      offline: {
        text: 'Offline',
        color: 'bg-gray-100 text-gray-700',
        dotColor: 'bg-gray-500'
      }
    };
    
    const badge = badges[status];
    return (
      <span className={`px-3 py-1 ${badge.color} rounded-full text-xs font-medium flex items-center`}>
        <span className={`w-2 h-2 ${badge.dotColor} rounded-full mr-2`}></span>
        {badge.text}
      </span>
    );
  };

  const getRoleBadge = (role) => {
    const colors = {
      'Nurse': 'bg-blue-100 text-blue-700',
      'Caretaker': 'bg-purple-100 text-purple-700',
      'Physiotherapist': 'bg-green-100 text-green-700',
      'Attendant': 'bg-orange-100 text-orange-700'
    };
    
    return (
      <span className={`px-3 py-1 ${colors[role] || 'bg-gray-100 text-gray-700'} rounded-full text-xs font-medium`}>
        {role}
      </span>
    );
  };

  // API-ready functions (placeholders for future integration)
  const handleKYCApprove = (caregiverId) => {
    console.log('Approve KYC for:', caregiverId);
    // API call: PUT /api/caregivers/${caregiverId}/kyc/approve
  };

  const handleKYCReject = (caregiverId) => {
    console.log('Reject KYC for:', caregiverId);
    // API call: PUT /api/caregivers/${caregiverId}/kyc/reject
  };

  const handleToggleAvailability = (caregiverId, currentStatus) => {
    console.log('Toggle availability for:', caregiverId, 'Current:', currentStatus);
    // API call: PUT /api/caregivers/${caregiverId}/availability
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Page Header */}
      <div className="bg-white shadow-sm px-6 py-4 sticky top-0 z-40 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Caregivers</h1>
            <p className="text-sm text-gray-500 mt-1">Manage nurses, caretakers and staff</p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by name, phone, or role..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all w-80"
              />
            </div>

            <div className="relative">
              <select
                value={filterAvailability}
                onChange={(e) => setFilterAvailability(e.target.value)}
                className="pl-4 pr-8 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none appearance-none bg-white"
              >
                <option value="all">All Availability</option>
                <option value="available">Available Only</option>
                <option value="busy">On Duty</option>
                <option value="offline">Offline</option>
              </select>
              <Filter className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
            </div>

            <div className="relative">
              <select
                value={filterKYC}
                onChange={(e) => setFilterKYC(e.target.value)}
                className="pl-4 pr-8 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none appearance-none bg-white"
              >
                <option value="all">All KYC Status</option>
                <option value="approved">Approved</option>
                <option value="pending">Pending</option>
                <option value="rejected">Rejected</option>
              </select>
              <Shield className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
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
                <p className="text-sm text-gray-500">Total Caregivers</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stats.total}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-xl">
                <User className="w-6 h-6 text-blue-600" />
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
                <p className="text-sm text-gray-500">Available Now</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stats.available}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-xl">
                <Activity className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-green-600 text-sm">
              <span>Currently Active</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">KYC Approved</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stats.kycApproved}</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-xl">
                <Shield className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-blue-600 text-sm">
              <span>{((stats.kycApproved / stats.total) * 100).toFixed(0)}%</span>
              <span className="ml-2">Verification Rate</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Avg. Rating</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stats.avgRating}/5.0</p>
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

        {/* Loading State */}
        {isLoading && (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading caregivers data...</p>
          </div>
        )}

        {/* Caregivers Table Card */}
        {!isLoading && (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-800">Caregiver List</h2>
              <div className="text-sm text-gray-500">
                Showing {filteredCaregivers.length} of {caregivers.length} caregivers
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Caregiver ID</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Role</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Contact</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">KYC Status</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Availability</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Rating</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredCaregivers.map((caregiver) => (
                    <tr 
                      key={caregiver.id} 
                      className="hover:bg-gray-50 transition-colors duration-200"
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {caregiver.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10">
                            <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
                              {caregiver.avatar}
                            </div>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{caregiver.name}</div>
                            <div className="text-xs text-gray-500">{caregiver.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex flex-col">
                          {getRoleBadge(caregiver.role)}
                          <span className="text-xs text-gray-500 mt-1">{caregiver.specialization}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          <Phone className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-700">{caregiver.mobile}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getKYCBadge(caregiver.kycStatus)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getAvailabilityBadge(caregiver.availability)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="ml-1 text-sm font-semibold text-gray-900">{caregiver.rating}</span>
                          <span className="ml-1 text-xs text-gray-500">({caregiver.completedJobs})</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => openProfileModal(caregiver)}
                            className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                            title="View Profile"
                          >
                            <Eye className="w-5 h-5 text-blue-600" />
                          </button>
                          <button
                            onClick={() => handleKYCApprove(caregiver.id)}
                            className={`p-2 rounded-lg transition-colors ${
                              caregiver.kycStatus === 'pending' 
                                ? 'hover:bg-green-50 text-green-600' 
                                : 'text-gray-300 cursor-not-allowed'
                            }`}
                            disabled={caregiver.kycStatus !== 'pending'}
                            title="Approve KYC"
                          >
                            <CheckCircle className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleKYCReject(caregiver.id)}
                            className={`p-2 rounded-lg transition-colors ${
                              caregiver.kycStatus === 'pending' 
                                ? 'hover:bg-red-50 text-red-600' 
                                : 'text-gray-300 cursor-not-allowed'
                            }`}
                            disabled={caregiver.kycStatus !== 'pending'}
                            title="Reject KYC"
                          >
                            <XCircle className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleToggleAvailability(caregiver.id, caregiver.availability)}
                            className="p-2 hover:bg-purple-50 rounded-lg transition-colors"
                            title="Toggle Availability"
                          >
                            <Activity className="w-5 h-5 text-purple-600" />
                          </button>
                          <div className="relative group">
                            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                              <MoreVertical className="w-5 h-5 text-gray-600" />
                            </button>
                            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-1 hidden group-hover:block z-10 border border-gray-100">
                              <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center">
                                <FileText className="w-4 h-4 mr-2" />
                                View Schedule
                              </button>
                              <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center">
                                <DollarSign className="w-4 h-4 mr-2" />
                                View Earnings
                              </button>
                              <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center">
                                <Edit2 className="w-4 h-4 mr-2" />
                                Edit Profile
                              </button>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Empty State */}
            {filteredCaregivers.length === 0 && (
              <div className="px-6 py-12 text-center">
                <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <User className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-medium text-gray-900">No caregivers found</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Try adjusting your search or filter criteria
                </p>
              </div>
            )}

            {/* Pagination */}
            {filteredCaregivers.length > 0 && (
              <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                <div className="text-sm text-gray-700">
                  Showing <span className="font-medium">1</span> to <span className="font-medium">{Math.min(10, filteredCaregivers.length)}</span> of <span className="font-medium">{filteredCaregivers.length}</span> results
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
        )}
      </main>

      {/* Caregiver Profile Modal */}
      {isProfileModalOpen && selectedCaregiver && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={() => setIsProfileModalOpen(false)}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-6 rounded-t-2xl flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Caregiver Profile</h2>
                <p className="text-blue-100 mt-1">Detailed information and performance metrics</p>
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
                  {selectedCaregiver.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{selectedCaregiver.name}</h3>
                      <div className="flex items-center space-x-4 mt-2">
                        <div className="flex items-center text-gray-600">
                          <Phone className="w-4 h-4 mr-2" />
                          <span>{selectedCaregiver.mobile}</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                          <span>{selectedCaregiver.email}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3 mt-3">
                        {getRoleBadge(selectedCaregiver.role)}
                        <span className="text-sm text-gray-600">• {selectedCaregiver.experience}</span>
                        <span className="text-sm text-gray-600">• {selectedCaregiver.specialization}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      {getAvailabilityBadge(selectedCaregiver.availability)}
                      {getKYCBadge(selectedCaregiver.kycStatus)}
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
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Account Status</p>
                    <p className="text-lg font-semibold text-gray-900 mt-1 capitalize">{selectedCaregiver.availability}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Experience</p>
                    <p className="text-lg font-semibold text-gray-900 mt-1">{selectedCaregiver.experience}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Specialization</p>
                    <p className="text-lg font-semibold text-gray-900 mt-1">{selectedCaregiver.specialization}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Address</p>
                    <p className="text-gray-900 font-medium mt-1">{selectedCaregiver.address}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">GPS Location</p>
                    <div className="flex items-center text-blue-600 mt-1">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span>{selectedCaregiver.gpsLocation}</span>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Earnings</p>
                    <p className="text-lg font-semibold text-gray-900 mt-1">{selectedCaregiver.earnings}</p>
                  </div>
                </div>
              </div>

              {/* KYC Details */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <Shield className="w-5 h-5 mr-2 text-blue-600" />
                  KYC Details
                </h4>
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                      <p className="text-sm text-gray-500 mb-2">ID Proof</p>
                      <p className="text-gray-900 font-medium">{selectedCaregiver.kycDetails.idProof}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-2">Address Proof</p>
                      <p className="text-gray-900 font-medium">{selectedCaregiver.kycDetails.addressProof}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-2">Verified On</p>
                      <p className="text-gray-900 font-medium">{selectedCaregiver.kycDetails.verifiedOn}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-2">Verified By</p>
                      <p className="text-gray-900 font-medium">{selectedCaregiver.kycDetails.verifiedBy}</p>
                    </div>
                  </div>
                  
                  {selectedCaregiver.kycStatus === 'rejected' && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                      <p className="text-sm font-semibold text-red-800 mb-2">Rejection Reason:</p>
                      <p className="text-sm text-red-700">{selectedCaregiver.kycDetails.rejectionReason}</p>
                    </div>
                  )}

                  <div className="flex items-center space-x-3 pt-4 border-t border-gray-200">
                    <button 
                      onClick={() => handleKYCApprove(selectedCaregiver.id)}
                      className={`px-6 py-3 rounded-lg font-medium flex items-center ${
                        selectedCaregiver.kycStatus === 'pending'
                          ? 'bg-green-600 text-white hover:bg-green-700'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                      disabled={selectedCaregiver.kycStatus !== 'pending'}
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Approve KYC
                    </button>
                    <button 
                      onClick={() => handleKYCReject(selectedCaregiver.id)}
                      className={`px-6 py-3 rounded-lg font-medium flex items-center ${
                        selectedCaregiver.kycStatus === 'pending'
                          ? 'bg-red-600 text-white hover:bg-red-700'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                      disabled={selectedCaregiver.kycStatus !== 'pending'}
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Reject KYC
                    </button>
                  </div>
                </div>
              </div>

              {/* Schedule & Availability */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <Clock className="w-5 h-5 mr-2 text-blue-600" />
                  Schedule & Availability
                </h4>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h5 className="text-sm font-semibold text-gray-700 mb-4">Weekly Schedule</h5>
                    <div className="space-y-3">
                      {selectedCaregiver.schedule.map((slot, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                          <span className="text-sm font-medium text-gray-900">{slot.day}</span>
                          <span className="text-sm text-gray-600">{slot.time}</span>
                        </div>
                      ))}
                      {selectedCaregiver.schedule.length === 0 && (
                        <p className="text-sm text-gray-500 text-center py-4">No schedule set</p>
                      )}
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6">
                    <h5 className="text-sm font-semibold text-gray-700 mb-4">Attendance & GPS</h5>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                        <span className="text-sm text-gray-600">Status</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          selectedCaregiver.attendance.status === 'Checked In' ? 'bg-green-100 text-green-700' :
                          selectedCaregiver.attendance.status === 'On Duty' ? 'bg-blue-100 text-blue-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {selectedCaregiver.attendance.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                        <span className="text-sm text-gray-600">Last Check-in</span>
                        <span className="text-sm font-medium text-gray-900">{selectedCaregiver.attendance.lastCheckIn}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                        <span className="text-sm text-gray-600">Today's Hours</span>
                        <span className="text-sm font-medium text-gray-900">{selectedCaregiver.attendance.todayHours}</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                        <span className="text-sm text-gray-600">GPS Location</span>
                        <div className="flex items-center text-blue-600">
                          <MapPin className="w-4 h-4 mr-2" />
                          <span className="text-sm">{selectedCaregiver.gpsLocation}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Services & Tasks */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <HeartIcon className="w-5 h-5 mr-2 text-blue-600" />
                  Active Services
                </h4>
                <div className="bg-gray-50 rounded-lg p-6">
                  {selectedCaregiver.services.length > 0 ? (
                    <div className="space-y-3">
                      {selectedCaregiver.services.map((service, index) => (
                        <div 
                          key={index} 
                          className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:shadow-sm transition-shadow"
                        >
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h6 className="font-semibold text-gray-900">{service.customer}</h6>
                              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                service.status === 'Completed' ? 'bg-green-100 text-green-700' :
                                service.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                                'bg-yellow-100 text-yellow-700'
                              }`}>
                                {service.status}
                              </span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600 mt-2">
                              <span>{service.type}</span>
                              <span className="mx-2">•</span>
                              <Clock className="w-4 h-4 mr-1" />
                              <span>{service.date}</span>
                            </div>
                          </div>
                          <button className="ml-4 p-2 hover:bg-blue-50 rounded-lg text-blue-600">
                            <Eye className="w-5 h-5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <div className="mx-auto w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                        <HeartIcon className="w-6 h-6 text-gray-400" />
                      </div>
                      <p className="text-sm text-gray-500">No active services</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <Star className="w-5 h-5 mr-2 text-yellow-500" />
                  Performance & Earnings
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg p-6">
                    <h5 className="text-sm opacity-90 mb-4">Earnings Summary</h5>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm opacity-90">Total Earnings</span>
                        <span className="text-2xl font-bold">{selectedCaregiver.earnings}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm opacity-90">Completed Jobs</span>
                        <span className="text-xl font-bold">{selectedCaregiver.completedJobs}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm opacity-90">Avg. Rating</span>
                        <div className="flex items-center">
                          <Star className="w-5 h-5 fill-current" />
                          <span className="text-xl font-bold ml-1">{selectedCaregiver.rating}/5.0</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-6">
                    <h5 className="text-sm font-semibold text-gray-700 mb-4">Performance Metrics</h5>
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-600">Punctuality</span>
                          <span className="text-sm font-medium text-gray-900">{selectedCaregiver.performance.punctuality}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-green-500 h-2 rounded-full" 
                            style={{ width: selectedCaregiver.performance.punctuality }}
                          ></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-600">Customer Satisfaction</span>
                          <span className="text-sm font-medium text-gray-900">{selectedCaregiver.performance.customerSatisfaction}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-500 h-2 rounded-full" 
                            style={{ width: `${parseFloat(selectedCaregiver.performance.customerSatisfaction) * 20}%` }}
                          ></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-600">Task Completion</span>
                          <span className="text-sm font-medium text-gray-900">{selectedCaregiver.performance.taskCompletion}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-purple-500 h-2 rounded-full" 
                            style={{ width: selectedCaregiver.performance.taskCompletion }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Feedback Section */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <MessageCircle className="w-5 h-5 mr-2 text-blue-600" />
                  Customer Feedback
                </h4>
                <div className="space-y-4">
                  {selectedCaregiver.feedback.map((fb, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold text-sm mr-3">
                            {fb.customer.charAt(0)}
                          </div>
                          <span className="font-semibold text-gray-900">{fb.customer}</span>
                        </div>
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-4 h-4 ${
                                i < fb.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 italic mt-2">"{fb.comment}"</p>
                    </div>
                  ))}
                  {selectedCaregiver.feedback.length === 0 && (
                    <div className="text-center py-8 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-500">No feedback available</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end space-x-3 pt-6 border-t border-gray-200">
                <button 
                  onClick={() => setIsProfileModalOpen(false)}
                  className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Close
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

// Helper components
const HeartIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);

const MessageCircle = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  </svg>
);

export default Caregivers;