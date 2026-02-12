// src/pages/Appointments.jsx
import { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Calendar as CalendarIcon, 
  User, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Eye, 
  Edit2,
  MessageSquare,
  DollarSign,
  MapPin,
  Star,
  Upload,
  Plus,
  MoreVertical,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const Appointments = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [dateRange, setDateRange] = useState('all');
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // API-ready state structure
  const [appointments, setAppointments] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    upcoming: 0,
    ongoing: 0,
    completed: 0,
    cancelled: 0
  });

  // Sample appointment data (replace with API call)
  const sampleAppointments = [
    {
      id: 'APT001',
      patient: {
        name: 'Rajesh Kumar',
        avatar: 'RK',
        mobile: '+91 98765 43210',
        email: 'rajesh.kumar@example.com',
        address: '123 MG Road, Bangalore, Karnataka',
        gpsLocation: '2.5 km away'
      },
      serviceType: 'Nursing',
      caregiver: {
        name: 'Dr. Anjali Sharma',
        avatar: 'AS',
        status: 'available'
      },
      dateTime: '15 Feb 2026, 10:00 AM',
      duration: '4 hours',
      paymentStatus: 'paid',
      appointmentStatus: 'completed',
      notes: 'Patient requires regular medication and monitoring. Blood pressure stable.',
      tasks: [
        { name: 'Medication', status: 'completed' },
        { name: 'Vitals Check', status: 'completed' },
        { name: 'Wound Dressing', status: 'completed' }
      ],
      payment: {
        method: 'UPI',
        amount: '₹2,500',
        status: 'Paid',
        invoice: '#INV-001'
      },
      rating: 5,
      feedback: 'Excellent service! Dr. Anjali was very professional and caring.',
      timeline: [
        { time: '09:45 AM', status: 'Caregiver arrived' },
        { time: '10:00 AM', status: 'Service started' },
        { time: '02:00 PM', status: 'Service completed' },
        { time: '02:15 PM', status: 'Payment processed' }
      ],
      chat: true,
      attachments: 3
    },
    {
      id: 'APT002',
      patient: {
        name: 'Priya Sharma',
        avatar: 'PS',
        mobile: '+91 87654 32109',
        email: 'priya.sharma@example.com',
        address: '45 Park Street, Kolkata, West Bengal',
        gpsLocation: '1.8 km away'
      },
      serviceType: 'Elder Care',
      caregiver: {
        name: 'Ramesh Patel',
        avatar: 'RP',
        status: 'busy'
      },
      dateTime: '18 Feb 2026, 09:00 AM',
      duration: '8 hours',
      paymentStatus: 'pending',
      appointmentStatus: 'ongoing',
      notes: 'Elderly patient needs assistance with daily activities and medication.',
      tasks: [
        { name: 'Morning Care', status: 'completed' },
        { name: 'Medication', status: 'completed' },
        { name: 'Meal Assistance', status: 'in_progress' },
        { name: 'Evening Care', status: 'pending' }
      ],
      payment: {
        method: 'Cash',
        amount: '₹1,800',
        status: 'Pending',
        invoice: '#INV-002'
      },
      rating: null,
      feedback: null,
      timeline: [
        { time: '08:50 AM', status: 'Caregiver arrived' },
        { time: '09:00 AM', status: 'Service started' },
        { time: '12:30 PM', status: 'Lunch break' }
      ],
      chat: true,
      attachments: 1
    },
    {
      id: 'APT003',
      patient: {
        name: 'Amit Patel',
        avatar: 'AP',
        mobile: '+91 76543 21098',
        email: 'amit.patel@example.com',
        address: '78 SG Highway, Ahmedabad, Gujarat',
        gpsLocation: '3.2 km away'
      },
      serviceType: 'Physiotherapy',
      caregiver: {
        name: 'Dr. Meera Iyer',
        avatar: 'MI',
        status: 'available'
      },
      dateTime: '20 Feb 2026, 03:00 PM',
      duration: '1 hour',
      paymentStatus: 'paid',
      appointmentStatus: 'upcoming',
      notes: 'Patient recovering from knee surgery. Needs rehabilitation exercises.',
      tasks: [
        { name: 'Assessment', status: 'pending' },
        { name: 'Exercises', status: 'pending' },
        { name: 'Progress Report', status: 'pending' }
      ],
      payment: {
        method: 'Card',
        amount: '₹1,200',
        status: 'Paid',
        invoice: '#INV-003'
      },
      rating: null,
      feedback: null,
      timeline: [],
      chat: false,
      attachments: 0
    },
    {
      id: 'APT004',
      patient: {
        name: 'Sneha Reddy',
        avatar: 'SR',
        mobile: '+91 95432 10987',
        email: 'sneha.reddy@example.com',
        address: '56 Jubilee Hills, Hyderabad, Telangana',
        gpsLocation: '0.9 km away'
      },
      serviceType: 'Lab Test',
      caregiver: {
        name: 'Not Assigned',
        avatar: null,
        status: null
      },
      dateTime: '16 Feb 2026, 11:00 AM',
      duration: '2 hours',
      paymentStatus: 'paid',
      appointmentStatus: 'upcoming',
      notes: 'Blood test and ECG required. Patient has diabetes and hypertension.',
      tasks: [
        { name: 'Blood Collection', status: 'pending' },
        { name: 'ECG', status: 'pending' },
        { name: 'Report Generation', status: 'pending' }
      ],
      payment: {
        method: 'UPI',
        amount: '₹3,500',
        status: 'Paid',
        invoice: '#INV-004'
      },
      rating: null,
      feedback: null,
      timeline: [],
      chat: false,
      attachments: 0
    },
    {
      id: 'APT005',
      patient: {
        name: 'Vikram Singh',
        avatar: 'VS',
        mobile: '+91 84321 09876',
        email: 'vikram.singh@example.com',
        address: '23 Connaught Place, Delhi',
        gpsLocation: '4.1 km away'
      },
      serviceType: 'Caretaker',
      caregiver: {
        name: 'Sunita Devi',
        avatar: 'SD',
        status: 'offline'
      },
      dateTime: '14 Feb 2026, 02:00 PM',
      duration: '6 hours',
      paymentStatus: 'paid',
      appointmentStatus: 'cancelled',
      notes: 'Patient cancelled due to family emergency.',
      tasks: [],
      payment: {
        method: 'Refunded',
        amount: '₹2,200',
        status: 'Refunded',
        invoice: '#INV-005'
      },
      rating: null,
      feedback: null,
      timeline: [
        { time: '01:30 PM', status: 'Appointment cancelled by patient' },
        { time: '01:45 PM', status: 'Refund processed' }
      ],
      chat: false,
      attachments: 0
    },
    {
      id: 'APT006',
      patient: {
        name: 'Meera Iyer',
        avatar: 'MI',
        mobile: '+91 73210 98765',
        email: 'meera.iyer@example.com',
        address: '89 Anna Salai, Chennai, Tamil Nadu',
        gpsLocation: '1.5 km away'
      },
      serviceType: 'Nursing',
      caregiver: {
        name: 'Dr. Karan Singh',
        avatar: 'KS',
        status: 'available'
      },
      dateTime: '19 Feb 2026, 01:00 PM',
      duration: '3 hours',
      paymentStatus: 'pending',
      appointmentStatus: 'upcoming',
      notes: 'Post-operative care required. Wound dressing and medication.',
      tasks: [
        { name: 'Wound Check', status: 'pending' },
        { name: 'Medication', status: 'pending' },
        { name: 'Vitals Monitoring', status: 'pending' }
      ],
      payment: {
        method: 'Wallet',
        amount: '₹2,800',
        status: 'Pending',
        invoice: '#INV-006'
      },
      rating: null,
      feedback: null,
      timeline: [],
      chat: true,
      attachments: 0
    },
    {
      id: 'APT007',
      patient: {
        name: 'Rahul Verma',
        avatar: 'RV',
        mobile: '+91 92109 87654',
        email: 'rahul.verma@example.com',
        address: '67 Linking Road, Mumbai, Maharashtra',
        gpsLocation: '2.8 km away'
      },
      serviceType: 'Elder Care',
      caregiver: {
        name: 'Ramesh Patel',
        avatar: 'RP',
        status: 'busy'
      },
      dateTime: '15 Feb 2026, 08:00 AM',
      duration: '10 hours',
      paymentStatus: 'paid',
      appointmentStatus: 'completed',
      notes: 'Elderly patient with mobility issues. Provided full day care.',
      tasks: [
        { name: 'Morning Care', status: 'completed' },
        { name: 'Medication', status: 'completed' },
        { name: 'Meal Assistance', status: 'completed' },
        { name: 'Evening Care', status: 'completed' }
      ],
      payment: {
        method: 'UPI',
        amount: '₹3,200',
        status: 'Paid',
        invoice: '#INV-007'
      },
      rating: 4.5,
      feedback: 'Good service overall. Caregiver was punctual and helpful.',
      timeline: [
        { time: '07:50 AM', status: 'Caregiver arrived' },
        { time: '08:00 AM', status: 'Service started' },
        { time: '06:00 PM', status: 'Service completed' },
        { time: '06:15 PM', status: 'Payment processed' }
      ],
      chat: true,
      attachments: 5
    },
    {
      id: 'APT008',
      patient: {
        name: 'Anjali Nair',
        avatar: 'AN',
        mobile: '+91 81098 76543',
        email: 'anjali.nair@example.com',
        address: '34 Marine Drive, Kochi, Kerala',
        gpsLocation: '1.2 km away'
      },
      serviceType: 'Physiotherapy',
      caregiver: {
        name: 'Dr. Meera Iyer',
        avatar: 'MI',
        status: 'available'
      },
      dateTime: '21 Feb 2026, 10:30 AM',
      duration: '1.5 hours',
      paymentStatus: 'pending',
      appointmentStatus: 'upcoming',
      notes: 'Post-injury rehabilitation. Focus on lower back exercises.',
      tasks: [
        { name: 'Assessment', status: 'pending' },
        { name: 'Therapy Session', status: 'pending' },
        { name: 'Home Exercise Plan', status: 'pending' }
      ],
      payment: {
        method: 'Card',
        amount: '₹1,800',
        status: 'Pending',
        invoice: '#INV-008'
      },
      rating: null,
      feedback: null,
      timeline: [],
      chat: false,
      attachments: 0
    }
  ];

  // API-ready useEffect for fetching data
  useEffect(() => {
    // Simulate API call delay
    setIsLoading(true);
    setTimeout(() => {
      setAppointments(sampleAppointments);
      
      // Calculate statistics
      const total = sampleAppointments.length;
      const upcoming = sampleAppointments.filter(a => a.appointmentStatus === 'upcoming').length;
      const ongoing = sampleAppointments.filter(a => a.appointmentStatus === 'ongoing').length;
      const completed = sampleAppointments.filter(a => a.appointmentStatus === 'completed').length;
      const cancelled = sampleAppointments.filter(a => a.appointmentStatus === 'cancelled').length;
      
      setStats({ total, upcoming, ongoing, completed, cancelled });
      setIsLoading(false);
    }, 500);
  }, []);

  // Filter appointments based on search and filters
  const filteredAppointments = appointments.filter(appointment => {
    const matchesSearch = 
      appointment.patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      appointment.caregiver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      appointment.patient.mobile.includes(searchQuery) ||
      appointment.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = 
      filterStatus === 'all' || 
      appointment.appointmentStatus === filterStatus;
    
    // Date range filter logic (simplified)
    const matchesDate = true; // Implement based on your date range logic
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  const openDetailsModal = (appointment) => {
    setSelectedAppointment(appointment);
    setIsDetailsModalOpen(true);
  };

  // Badge components for reusability
  const getStatusBadge = (status) => {
    const badges = {
      upcoming: {
        text: 'Upcoming',
        color: 'bg-blue-100 text-blue-700',
        dotColor: 'bg-blue-500'
      },
      ongoing: {
        text: 'Ongoing',
        color: 'bg-green-100 text-green-700',
        dotColor: 'bg-green-500'
      },
      completed: {
        text: 'Completed',
        color: 'bg-gray-100 text-gray-700',
        dotColor: 'bg-gray-500'
      },
      cancelled: {
        text: 'Cancelled',
        color: 'bg-red-100 text-red-700',
        dotColor: 'bg-red-500'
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

  const getPaymentBadge = (status) => {
    const badges = {
      paid: {
        text: 'Paid',
        color: 'bg-green-100 text-green-700',
        iconColor: 'text-green-500'
      },
      pending: {
        text: 'Pending',
        color: 'bg-yellow-100 text-yellow-700',
        iconColor: 'text-yellow-500'
      }
    };
    
    const badge = badges[status];
    return (
      <span className={`px-3 py-1 ${badge.color} rounded-full text-xs font-medium flex items-center`}>
        <DollarSign className={`w-3 h-3 ${badge.iconColor} mr-1.5`} />
        {badge.text}
      </span>
    );
  };

  const getServiceBadge = (serviceType) => {
    const colors = {
      'Nursing': 'bg-blue-100 text-blue-700',
      'Caretaker': 'bg-purple-100 text-purple-700',
      'Physiotherapy': 'bg-green-100 text-green-700',
      'Elder Care': 'bg-orange-100 text-orange-700',
      'Lab Test': 'bg-pink-100 text-pink-700'
    };
    
    return (
      <span className={`px-3 py-1 ${colors[serviceType] || 'bg-gray-100 text-gray-700'} rounded-full text-xs font-medium`}>
        {serviceType}
      </span>
    );
  };

  // API-ready functions (placeholders for future integration)
  const handleAssignCaregiver = (appointmentId) => {
    console.log('Assign caregiver for:', appointmentId);
    // API call: PUT /api/appointments/${appointmentId}/assign-caregiver
  };

  const handleUpdateStatus = (appointmentId, newStatus) => {
    console.log('Update status for:', appointmentId, 'to:', newStatus);
    // API call: PUT /api/appointments/${appointmentId}/status
  };

  const handleCancelAppointment = (appointmentId) => {
    console.log('Cancel appointment:', appointmentId);
    // API call: PUT /api/appointments/${appointmentId}/cancel
  };

  const handleDownloadInvoice = (invoiceNumber) => {
    console.log('Download invoice:', invoiceNumber);
    // API call: GET /api/invoices/${invoiceNumber}/download
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Page Header */}
      <div className="bg-white shadow-sm px-6 py-4 sticky top-0 z-40 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Appointments</h1>
            <p className="text-sm text-gray-500 mt-1">Manage service and lab appointments</p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by patient or caregiver..."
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
                <option value="upcoming">Upcoming</option>
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
              <Filter className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
            </div>

            <div className="relative">
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="pl-4 pr-8 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none appearance-none bg-white"
              >
                <option value="all">All Time</option>
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
              </select>
              <CalendarIcon className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Appointments</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stats.total}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-xl">
                <CalendarIcon className="w-6 h-6 text-blue-600" />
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
                <p className="text-sm text-gray-500">Upcoming</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stats.upcoming}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-xl">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-blue-600 text-sm">
              <span>Scheduled</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Ongoing</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stats.ongoing}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-xl">
                <ActivityIcon className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-green-600 text-sm">
              <span>Currently Active</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Completed</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stats.completed}</p>
              </div>
              <div className="p-3 bg-gray-100 rounded-xl">
                <CheckCircle className="w-6 h-6 text-gray-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-gray-600 text-sm">
              <span>Successfully Done</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Cancelled</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stats.cancelled}</p>
              </div>
              <div className="p-3 bg-red-100 rounded-xl">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-red-600 text-sm">
              <span>Refund Processed</span>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading appointments data...</p>
          </div>
        )}

        {/* Appointments Table Card */}
        {!isLoading && (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-800">Appointments List</h2>
              <div className="text-sm text-gray-500">
                Showing {filteredAppointments.length} of {appointments.length} appointments
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Appointment ID</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Patient</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Service Type</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Caregiver</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Date & Time</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Duration</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Payment</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredAppointments.map((appointment) => (
                    <tr 
                      key={appointment.id} 
                      className="hover:bg-gray-50 transition-colors duration-200"
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {appointment.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10">
                            <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
                              {appointment.patient.avatar}
                            </div>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{appointment.patient.name}</div>
                            <div className="text-xs text-gray-500">{appointment.patient.mobile}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getServiceBadge(appointment.serviceType)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {appointment.caregiver.avatar ? (
                            <>
                              <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold text-sm mr-2">
                                {appointment.caregiver.avatar}
                              </div>
                              <div>
                                <div className="text-sm font-medium text-gray-900">{appointment.caregiver.name}</div>
                                <div className="text-xs text-gray-500 capitalize">{appointment.caregiver.status}</div>
                              </div>
                            </>
                          ) : (
                            <span className="text-sm text-gray-500">Not Assigned</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <CalendarIcon className="w-4 h-4 text-gray-400 mr-2" />
                          <span className="text-sm text-gray-700">{appointment.dateTime}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 text-gray-400 mr-2" />
                          <span className="text-sm text-gray-700">{appointment.duration}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getPaymentBadge(appointment.paymentStatus)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(appointment.appointmentStatus)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => openDetailsModal(appointment)}
                            className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-5 h-5 text-blue-600" />
                          </button>
                          <button
                            onClick={() => handleAssignCaregiver(appointment.id)}
                            className={`p-2 rounded-lg transition-colors ${
                              appointment.caregiver.name === 'Not Assigned'
                                ? 'hover:bg-purple-50 text-purple-600'
                                : 'text-gray-300 cursor-not-allowed'
                            }`}
                            disabled={appointment.caregiver.name !== 'Not Assigned'}
                            title="Assign Caregiver"
                          >
                            <User className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(appointment.id, 'completed')}
                            className="p-2 hover:bg-green-50 rounded-lg transition-colors"
                            title="Update Status"
                          >
                            <Edit2 className="w-5 h-5 text-green-600" />
                          </button>
                          <div className="relative group">
                            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                              <MoreVertical className="w-5 h-5 text-gray-600" />
                            </button>
                            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-1 hidden group-hover:block z-10 border border-gray-100">
                              <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center">
                                <MessageSquare className="w-4 h-4 mr-2" />
                                View Notes
                              </button>
                              <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center">
                                <DollarSign className="w-4 h-4 mr-2" />
                                View Payment
                              </button>
                              <button 
                                onClick={() => handleCancelAppointment(appointment.id)}
                                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center"
                              >
                                <XCircle className="w-4 h-4 mr-2" />
                                Cancel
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
            {filteredAppointments.length === 0 && (
              <div className="px-6 py-12 text-center">
                <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <CalendarIcon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-medium text-gray-900">No appointments found</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Try adjusting your search or filter criteria
                </p>
              </div>
            )}

            {/* Pagination */}
            {filteredAppointments.length > 0 && (
              <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                <div className="text-sm text-gray-700">
                  Showing <span className="font-medium">1</span> to <span className="font-medium">{Math.min(10, filteredAppointments.length)}</span> of <span className="font-medium">{filteredAppointments.length}</span> results
                </div>
                <div className="flex items-center space-x-2">
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                    <ChevronLeft className="w-4 h-4 inline mr-1" />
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
                    <ChevronRight className="w-4 h-4 inline ml-1" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Appointment Details Modal */}
      {isDetailsModalOpen && selectedAppointment && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={() => setIsDetailsModalOpen(false)}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-6 rounded-t-2xl flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Appointment Details</h2>
                <p className="text-blue-100 mt-1">Complete information and tracking</p>
              </div>
              <button
                onClick={() => setIsDetailsModalOpen(false)}
                className="text-white hover:text-blue-200 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Appointment Info Header */}
            <div className="bg-blue-50 px-8 py-6 border-b border-blue-100">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{selectedAppointment.id}</h3>
                  <div className="flex items-center space-x-4 mt-2">
                    <div className="flex items-center text-gray-600">
                      <CalendarIcon className="w-4 h-4 mr-2" />
                      <span>{selectedAppointment.dateTime}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Clock className="w-4 h-4 mr-2" />
                      <span>{selectedAppointment.duration}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  {getStatusBadge(selectedAppointment.appointmentStatus)}
                  {getPaymentBadge(selectedAppointment.paymentStatus)}
                </div>
              </div>
            </div>

            {/* Details Content */}
            <div className="px-8 py-6">
              {/* Patient Information */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <User className="w-5 h-5 mr-2 text-blue-600" />
                  Patient Information
                </h4>
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="flex items-center space-x-6 mb-6">
                    <div className="h-20 w-20 rounded-full bg-blue-600 flex items-center justify-center text-white text-3xl font-bold">
                      {selectedAppointment.patient.avatar}
                    </div>
                    <div className="flex-1">
                      <h5 className="text-xl font-bold text-gray-900">{selectedAppointment.patient.name}</h5>
                      <div className="flex items-center space-x-4 mt-2">
                        <div className="flex items-center text-gray-600">
                          <PhoneIcon className="w-4 h-4 mr-2" />
                          <span>{selectedAppointment.patient.mobile}</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                          <span>{selectedAppointment.patient.email}</span>
                        </div>
                      </div>
                      <div className="flex items-center text-gray-600 mt-3">
                        <MapPin className="w-4 h-4 mr-2" />
                        <span>{selectedAppointment.patient.address}</span>
                      </div>
                      <div className="flex items-center text-blue-600 mt-2">
                        <MapPin className="w-4 h-4 mr-2" />
                        <span>GPS Location: {selectedAppointment.patient.gpsLocation}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Service Information */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <ServiceIcon className="w-5 h-5 mr-2 text-blue-600" />
                  Service Details
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Service Type</p>
                    <p className="text-lg font-semibold text-gray-900 mt-1">{selectedAppointment.serviceType}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Scheduled Date & Time</p>
                    <p className="text-lg font-semibold text-gray-900 mt-1">{selectedAppointment.dateTime}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Duration</p>
                    <p className="text-lg font-semibold text-gray-900 mt-1">{selectedAppointment.duration}</p>
                  </div>
                </div>
              </div>

              {/* Caregiver Information */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <User className="w-5 h-5 mr-2 text-blue-600" />
                  Caregiver Details
                </h4>
                <div className="bg-gray-50 rounded-lg p-6">
                  {selectedAppointment.caregiver.name !== 'Not Assigned' ? (
                    <div className="flex items-center space-x-6">
                      <div className="h-16 w-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold">
                        {selectedAppointment.caregiver.avatar}
                      </div>
                      <div className="flex-1">
                        <h5 className="text-xl font-bold text-gray-900">{selectedAppointment.caregiver.name}</h5>
                        <div className="flex items-center space-x-3 mt-2">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            selectedAppointment.caregiver.status === 'available' ? 'bg-green-100 text-green-700' :
                            selectedAppointment.caregiver.status === 'busy' ? 'bg-blue-100 text-blue-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            <span className={`w-2 h-2 rounded-full inline-block mr-1.5 ${
                              selectedAppointment.caregiver.status === 'available' ? 'bg-green-500' :
                              selectedAppointment.caregiver.status === 'busy' ? 'bg-blue-500' :
                              'bg-gray-500'
                            }`}></span>
                            {selectedAppointment.caregiver.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                        <User className="w-8 h-8 text-gray-400" />
                      </div>
                      <p className="text-gray-600">No caregiver assigned yet</p>
                      <button 
                        onClick={() => handleAssignCaregiver(selectedAppointment.id)}
                        className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Assign Caregiver
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Care Notes & Tasks */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <NoteIcon className="w-5 h-5 mr-2 text-blue-600" />
                  Care Notes & Tasks
                </h4>
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="mb-6">
                    <p className="text-sm text-gray-500 mb-2">Care Notes</p>
                    <p className="text-gray-900 bg-white p-4 rounded-lg border border-gray-200">
                      {selectedAppointment.notes || 'No notes available'}
                    </p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-gray-500 mb-4">Task Checklist</p>
                    <div className="space-y-3">
                      {selectedAppointment.tasks.map((task, index) => (
                        <div 
                          key={index} 
                          className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200"
                        >
                          <span className="text-gray-900">{task.name}</span>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            task.status === 'completed' ? 'bg-green-100 text-green-700' :
                            task.status === 'in_progress' ? 'bg-blue-100 text-blue-700' :
                            'bg-yellow-100 text-yellow-700'
                          }`}>
                            {task.status}
                          </span>
                        </div>
                      ))}
                      {selectedAppointment.tasks.length === 0 && (
                        <p className="text-sm text-gray-500 text-center py-4">No tasks defined</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Tracking & Communication */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <TimelineIcon className="w-5 h-5 mr-2 text-blue-600" />
                  Service Timeline
                </h4>
                <div className="bg-gray-50 rounded-lg p-6">
                  {selectedAppointment.timeline.length > 0 ? (
                    <div className="relative pl-6 border-l-2 border-blue-200">
                      {selectedAppointment.timeline.map((event, index) => (
                        <div key={index} className="mb-6 ml-2">
                          <div className="absolute w-4 h-4 bg-blue-600 rounded-full -left-2.5 mt-1.5 border-4 border-white"></div>
                          <div className="bg-white p-4 rounded-lg shadow-sm">
                            <div className="flex items-center justify-between">
                              <p className="text-sm text-gray-600">{event.time}</p>
                              <span className="text-xs px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                                {event.status}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-sm text-gray-500">No timeline events yet</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Payment Details */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <DollarSign className="w-5 h-5 mr-2 text-blue-600" />
                  Payment Details
                </h4>
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                      <p className="text-sm text-gray-500 mb-2">Payment Method</p>
                      <p className="text-lg font-semibold text-gray-900">{selectedAppointment.payment.method}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-2">Amount</p>
                      <p className="text-2xl font-bold text-gray-900">{selectedAppointment.payment.amount}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-2">Status</p>
                      <span className={`px-4 py-2 rounded-lg text-sm font-medium ${
                        selectedAppointment.payment.status === 'Paid' ? 'bg-green-100 text-green-700' :
                        selectedAppointment.payment.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {selectedAppointment.payment.status}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-2">Invoice Number</p>
                      <p className="text-lg font-semibold text-gray-900">{selectedAppointment.payment.invoice}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 pt-4 border-t border-gray-200">
                    <button 
                      onClick={() => handleDownloadInvoice(selectedAppointment.payment.invoice)}
                      className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                    >
                      <DownloadIcon className="w-4 h-4 mr-2" />
                      Download Invoice
                    </button>
                    {selectedAppointment.chat && (
                      <button className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors flex items-center">
                        <MessageSquare className="w-4 h-4 mr-2" />
                        View Chat
                      </button>
                    )}
                    {selectedAppointment.attachments > 0 && (
                      <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center">
                        <Upload className="w-4 h-4 mr-2" />
                        {selectedAppointment.attachments} Attachments
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Ratings & Feedback */}
              {selectedAppointment.appointmentStatus === 'completed' && (
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <Star className="w-5 h-5 mr-2 text-yellow-500" />
                    Ratings & Feedback
                  </h4>
                  <div className="bg-gray-50 rounded-lg p-6">
                    {selectedAppointment.rating ? (
                      <div className="space-y-4">
                        <div className="flex items-center">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                className={`w-6 h-6 ${
                                  i < selectedAppointment.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="ml-3 text-2xl font-bold text-gray-900">{selectedAppointment.rating}/5.0</span>
                        </div>
                        <div className="bg-white rounded-lg p-4 border border-gray-200">
                          <p className="text-gray-700 italic">"{selectedAppointment.feedback}"</p>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <p className="text-sm text-gray-500">No feedback provided yet</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-end space-x-3 pt-6 border-t border-gray-200">
                <button 
                  onClick={() => setIsDetailsModalOpen(false)}
                  className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
                <button 
                  onClick={() => handleUpdateStatus(selectedAppointment.id, 'completed')}
                  className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Mark as Completed
                </button>
                <button 
                  onClick={() => handleCancelAppointment(selectedAppointment.id)}
                  className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center"
                >
                  <XCircle className="w-4 h-4 mr-2" />
                  Cancel Appointment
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
const ActivityIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  </svg>
);

const PhoneIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const ServiceIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const NoteIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

const TimelineIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
  </svg>
);

const DownloadIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);

export default Appointments;