// src/pages/LabManagement.jsx
import { useState, useEffect } from 'react';
import {
  Search,
  Filter,
  Calendar,
  User,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
  Upload,
  Download,
  FileText,
  Beaker,
  Home,
  AlertCircle,
  Package,
  DollarSign,
  MapPin,
  Star,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  Activity,
  Clipboard,
  Shield
} from 'lucide-react';

const LabManagement = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('bookings'); // bookings, packages, reports, partners

  // API-ready state structure
  const [labBookings, setLabBookings] = useState([]);
  const [labPackages, setLabPackages] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    collected: 0,
    processing: 0,
    completed: 0,
    cancelled: 0
  });

  // Sample lab packages data
  const sampleLabPackages = [
    {
      id: 'PKG001',
      name: 'Complete Health Checkup',
      category: 'Wellness',
      tests: ['Blood Sugar', 'Lipid Profile', 'Liver Function', 'Kidney Function', 'Thyroid'],
      price: '₹2,999',
      discountedPrice: '₹1,999',
      discount: '33%',
      homeCollection: true,
      reportTime: '24 hours',
      popular: true,
      status: 'active'
    },
    {
      id: 'PKG002',
      name: 'Diabetes Care Package',
      category: 'Chronic Care',
      tests: ['HbA1c', 'Blood Sugar Fasting', 'Blood Sugar PP', 'Urine Microalbumin'],
      price: '₹1,800',
      discountedPrice: '₹1,299',
      discount: '28%',
      homeCollection: true,
      reportTime: '12 hours',
      popular: true,
      status: 'active'
    },
    {
      id: 'PKG003',
      name: 'Thyroid Profile',
      category: 'Hormone',
      tests: ['T3', 'T4', 'TSH'],
      price: '₹1,200',
      discountedPrice: '₹799',
      discount: '33%',
      homeCollection: true,
      reportTime: '8 hours',
      popular: false,
      status: 'active'
    },
    {
      id: 'PKG004',
      name: 'Vitamin Deficiency Panel',
      category: 'Nutrition',
      tests: ['Vitamin D', 'Vitamin B12', 'Iron Studies', 'Calcium'],
      price: '₹2,500',
      discountedPrice: '₹1,699',
      discount: '32%',
      homeCollection: true,
      reportTime: '24 hours',
      popular: false,
      status: 'active'
    },
    {
      id: 'PKG005',
      name: 'Cardiac Risk Assessment',
      category: 'Heart',
      tests: ['Lipid Profile', 'hs-CRP', 'ECG', 'Troponin I'],
      price: '₹3,200',
      discountedPrice: '₹2,499',
      discount: '22%',
      homeCollection: true,
      reportTime: '36 hours',
      popular: false,
      status: 'inactive'
    },
    {
      id: 'PKG006',
      name: 'Women Wellness Package',
      category: 'Women Health',
      tests: ['Complete Blood Count', 'Thyroid', 'Vitamin D', 'Pap Smear'],
      price: '₹3,500',
      discountedPrice: '₹2,599',
      discount: '26%',
      homeCollection: true,
      reportTime: '48 hours',
      popular: true,
      status: 'active'
    }
  ];

  // Sample lab bookings data
  const sampleLabBookings = [
    {
      id: 'LAB001',
      bookingId: 'LB-2026-001',
      patient: {
        name: 'Sneha Reddy',
        avatar: 'SR',
        mobile: '+91 95432 10987',
        email: 'sneha.reddy@example.com',
        address: '56 Jubilee Hills, Hyderabad',
        age: 45,
        gender: 'Female'
      },
      package: {
        id: 'PKG001',
        name: 'Complete Health Checkup',
        tests: ['Blood Sugar', 'Lipid Profile', 'Liver Function', 'Kidney Function', 'Thyroid'],
        price: '₹1,999'
      },
      labPartner: 'Apollo Diagnostics',
      phlebotomist: {
        name: 'Rajesh Kumar',
        avatar: 'RK',
        mobile: '+91 98765 43210',
        rating: 4.8
      },
      bookingDate: '16 Feb 2026',
      preferredSlot: 'Morning (9:00 AM - 11:00 AM)',
      scheduledDate: '17 Feb 2026',
      scheduledTime: '10:30 AM',
      collectionStatus: 'pending',
      reportStatus: 'pending',
      paymentStatus: 'paid',
      amount: '₹1,999',
      Clipboard: {
        uploaded: true,
        url: '/Clipboards/lab001.pdf',
        verified: true,
        verifiedBy: 'Dr. Sharma'
      },
      reports: [],
      notes: 'Patient has diabetes. Fasting required.',
      timeline: [
        { time: '16 Feb 2026, 02:30 PM', status: 'Booking confirmed' },
        { time: '16 Feb 2026, 03:00 PM', status: 'Phlebotomist assigned' }
      ]
    },
    {
      id: 'LAB002',
      bookingId: 'LB-2026-002',
      patient: {
        name: 'Amit Patel',
        avatar: 'AP',
        mobile: '+91 76543 21098',
        email: 'amit.patel@example.com',
        address: '78 SG Highway, Ahmedabad',
        age: 52,
        gender: 'Male'
      },
      package: {
        id: 'PKG002',
        name: 'Diabetes Care Package',
        tests: ['HbA1c', 'Blood Sugar Fasting', 'Blood Sugar PP', 'Urine Microalbumin'],
        price: '₹1,299'
      },
      labPartner: 'Metropolis Lab',
      phlebotomist: {
        name: 'Priya Sharma',
        avatar: 'PS',
        mobile: '+91 87654 32109',
        rating: 4.9
      },
      bookingDate: '17 Feb 2026',
      preferredSlot: 'Morning (7:00 AM - 9:00 AM)',
      scheduledDate: '18 Feb 2026',
      scheduledTime: '08:00 AM',
      collectionStatus: 'scheduled',
      reportStatus: 'pending',
      paymentStatus: 'paid',
      amount: '₹1,299',
      Clipboard: {
        uploaded: true,
        url: '/Clipboards/lab002.pdf',
        verified: true,
        verifiedBy: 'Dr. Patel'
      },
      reports: [],
      notes: 'Fasting required. Patient has type 2 diabetes.',
      timeline: [
        { time: '17 Feb 2026, 11:15 AM', status: 'Booking confirmed' },
        { time: '17 Feb 2026, 02:00 PM', status: 'Phlebotomist assigned' }
      ]
    },
    {
      id: 'LAB003',
      bookingId: 'LB-2026-003',
      patient: {
        name: 'Meera Iyer',
        avatar: 'MI',
        mobile: '+91 73210 98765',
        email: 'meera.iyer@example.com',
        address: '89 Anna Salai, Chennai',
        age: 34,
        gender: 'Female'
      },
      package: {
        id: 'PKG006',
        name: 'Women Wellness Package',
        tests: ['Complete Blood Count', 'Thyroid', 'Vitamin D', 'Pap Smear'],
        price: '₹2,599'
      },
      labPartner: 'Lal PathLabs',
      phlebotomist: {
        name: 'Sunita Devi',
        avatar: 'SD',
        mobile: '+91 84321 09876',
        rating: 4.7
      },
      bookingDate: '15 Feb 2026',
      preferredSlot: 'Afternoon (2:00 PM - 4:00 PM)',
      scheduledDate: '16 Feb 2026',
      scheduledTime: '03:00 PM',
      collectionStatus: 'completed',
      reportStatus: 'processing',
      paymentStatus: 'paid',
      amount: '₹2,599',
      Clipboard: {
        uploaded: true,
        url: '/Clipboards/lab003.pdf',
        verified: true,
        verifiedBy: 'Dr. Krishnan'
      },
      reports: [
        { name: 'CBC Report', status: 'pending', estimatedTime: '18 Feb 2026' },
        { name: 'Thyroid Profile', status: 'processing', estimatedTime: '17 Feb 2026' },
        { name: 'Vitamin D', status: 'processing', estimatedTime: '17 Feb 2026' }
      ],
      notes: 'Annual health checkup',
      timeline: [
        { time: '15 Feb 2026, 10:30 AM', status: 'Booking confirmed' },
        { time: '15 Feb 2026, 04:00 PM', status: 'Phlebotomist assigned' },
        { time: '16 Feb 2026, 03:00 PM', status: 'Sample collected' },
        { time: '16 Feb 2026, 05:30 PM', status: 'Sample received at lab' }
      ]
    },
    {
      id: 'LAB004',
      bookingId: 'LB-2026-004',
      patient: {
        name: 'Rahul Verma',
        avatar: 'RV',
        mobile: '+91 92109 87654',
        email: 'rahul.verma@example.com',
        address: '67 Linking Road, Mumbai',
        age: 28,
        gender: 'Male'
      },
      package: {
        id: 'PKG004',
        name: 'Vitamin Deficiency Panel',
        tests: ['Vitamin D', 'Vitamin B12', 'Iron Studies', 'Calcium'],
        price: '₹1,699'
      },
      labPartner: 'Thyrocare',
      phlebotomist: {
        name: 'Karan Singh',
        avatar: 'KS',
        mobile: '+91 99887 66554',
        rating: 4.6
      },
      bookingDate: '14 Feb 2026',
      preferredSlot: 'Morning (9:00 AM - 11:00 AM)',
      scheduledDate: '15 Feb 2026',
      scheduledTime: '10:00 AM',
      collectionStatus: 'completed',
      reportStatus: 'completed',
      paymentStatus: 'paid',
      amount: '₹1,699',
      Clipboard: {
        uploaded: true,
        url: '/Clipboards/lab004.pdf',
        verified: true,
        verifiedBy: 'Dr. Desai'
      },
      reports: [
        { 
          name: 'Vitamin Profile', 
          status: 'completed', 
          url: '/reports/lab004_vitamin.pdf',
          uploadedOn: '16 Feb 2026'
        }
      ],
      notes: 'Chronic fatigue symptoms',
      timeline: [
        { time: '14 Feb 2026, 03:45 PM', status: 'Booking confirmed' },
        { time: '14 Feb 2026, 06:00 PM', status: 'Phlebotomist assigned' },
        { time: '15 Feb 2026, 10:00 AM', status: 'Sample collected' },
        { time: '15 Feb 2026, 12:30 PM', status: 'Sample received at lab' },
        { time: '16 Feb 2026, 04:00 PM', status: 'Reports generated' },
        { time: '16 Feb 2026, 04:30 PM', status: 'Reports uploaded' }
      ]
    },
    {
      id: 'LAB005',
      bookingId: 'LB-2026-005',
      patient: {
        name: 'Anjali Nair',
        avatar: 'AN',
        mobile: '+91 81098 76543',
        email: 'anjali.nair@example.com',
        address: '34 Marine Drive, Kochi',
        age: 41,
        gender: 'Female'
      },
      package: {
        id: 'PKG003',
        name: 'Thyroid Profile',
        tests: ['T3', 'T4', 'TSH'],
        price: '₹799'
      },
      labPartner: 'Apollo Diagnostics',
      phlebotomist: null,
      bookingDate: '18 Feb 2026',
      preferredSlot: 'Evening (4:00 PM - 6:00 PM)',
      scheduledDate: '19 Feb 2026',
      scheduledTime: '05:00 PM',
      collectionStatus: 'pending',
      reportStatus: 'pending',
      paymentStatus: 'pending',
      amount: '₹799',
      Clipboard: {
        uploaded: false,
        url: null,
        verified: false,
        verifiedBy: null
      },
      reports: [],
      notes: 'Thyroid checkup',
      timeline: [
        { time: '18 Feb 2026, 09:20 AM', status: 'Booking confirmed' }
      ]
    },
    {
      id: 'LAB006',
      bookingId: 'LB-2026-006',
      patient: {
        name: 'Vikram Singh',
        avatar: 'VS',
        mobile: '+91 84321 09876',
        email: 'vikram.singh@example.com',
        address: '23 Connaught Place, Delhi',
        age: 55,
        gender: 'Male'
      },
      package: {
        id: 'PKG005',
        name: 'Cardiac Risk Assessment',
        tests: ['Lipid Profile', 'hs-CRP', 'ECG', 'Troponin I'],
        price: '₹2,499'
      },
      labPartner: 'Metropolis Lab',
      phlebotomist: {
        name: 'Rajesh Kumar',
        avatar: 'RK',
        mobile: '+91 98765 43210',
        rating: 4.8
      },
      bookingDate: '13 Feb 2026',
      preferredSlot: 'Morning (8:00 AM - 10:00 AM)',
      scheduledDate: '14 Feb 2026',
      scheduledTime: '09:00 AM',
      collectionStatus: 'cancelled',
      reportStatus: 'cancelled',
      paymentStatus: 'refunded',
      amount: '₹2,499',
      Clipboard: {
        uploaded: true,
        url: '/Clipboards/lab006.pdf',
        verified: true,
        verifiedBy: 'Dr. Sharma'
      },
      reports: [],
      notes: 'Patient not available. Rescheduled to next week.',
      timeline: [
        { time: '13 Feb 2026, 11:30 AM', status: 'Booking confirmed' },
        { time: '13 Feb 2026, 02:00 PM', status: 'Phlebotomist assigned' },
        { time: '14 Feb 2026, 08:45 AM', status: 'Cancelled by patient' },
        { time: '14 Feb 2026, 09:30 AM', status: 'Refund processed' }
      ]
    }
  ];

  // API-ready useEffect for fetching data
  useEffect(() => {
    fetchLabData();
  }, [activeTab]);

  const fetchLabData = () => {
    setIsLoading(true);
    setTimeout(() => {
      if (activeTab === 'bookings') {
        setLabBookings(sampleLabBookings);
        calculateStats(sampleLabBookings);
      } else if (activeTab === 'packages') {
        setLabPackages(sampleLabPackages);
      }
      setIsLoading(false);
    }, 500);
  };

  const calculateStats = (bookings) => {
    const total = bookings.length;
    const pending = bookings.filter(b => b.collectionStatus === 'pending').length;
    const collected = bookings.filter(b => b.collectionStatus === 'completed' && b.reportStatus === 'pending').length;
    const processing = bookings.filter(b => b.reportStatus === 'processing').length;
    const completed = bookings.filter(b => b.reportStatus === 'completed').length;
    const cancelled = bookings.filter(b => b.collectionStatus === 'cancelled').length;
    
    setStats({ total, pending, collected, processing, completed, cancelled });
  };

  // Filter bookings
  const filteredBookings = labBookings.filter(booking => {
    const matchesSearch = 
      booking.patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.bookingId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.patient.mobile.includes(searchQuery);
    
    const matchesStatus = filterStatus === 'all' || booking.collectionStatus === filterStatus;
    const matchesType = filterType === 'all' || booking.package.category?.toLowerCase() === filterType.toLowerCase();
    
    return matchesSearch && matchesStatus && matchesType;
  });

  // Filter packages
  const filteredPackages = labPackages.filter(pkg => {
    const matchesSearch = 
      pkg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || pkg.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  // Badge components
  const getCollectionStatusBadge = (status) => {
    const badges = {
      pending: { text: 'Pending', color: 'bg-yellow-100 text-yellow-700', icon: Clock },
      scheduled: { text: 'Scheduled', color: 'bg-blue-100 text-blue-700', icon: Calendar },
      completed: { text: 'Collected', color: 'bg-green-100 text-green-700', icon: CheckCircle },
      cancelled: { text: 'Cancelled', color: 'bg-red-100 text-red-700', icon: XCircle }
    };
    const badge = badges[status] || badges.pending;
    const Icon = badge.icon;
    return (
      <span className={`px-3 py-1 ${badge.color} rounded-full text-xs font-medium flex items-center`}>
        <Icon className="w-3 h-3 mr-1.5" />
        {badge.text}
      </span>
    );
  };

  const getReportStatusBadge = (status) => {
    const badges = {
      pending: { text: 'Awaiting Sample', color: 'bg-gray-100 text-gray-700' },
      processing: { text: 'Processing', color: 'bg-purple-100 text-purple-700' },
      completed: { text: 'Ready', color: 'bg-green-100 text-green-700' },
      cancelled: { text: 'Cancelled', color: 'bg-red-100 text-red-700' }
    };
    const badge = badges[status] || badges.pending;
    return (
      <span className={`px-3 py-1 ${badge.color} rounded-full text-xs font-medium`}>
        {badge.text}
      </span>
    );
  };

  const getPackageStatusBadge = (status) => {
    return status === 'active' ? (
      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Active</span>
    ) : (
      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">Inactive</span>
    );
  };

  // API-ready functions
  const handleAssignPhlebotomist = (bookingId) => {
    console.log('Assign phlebotomist for:', bookingId);
    // API: PUT /api/lab/bookings/${bookingId}/assign-phlebotomist
  };

  const handleUpdateCollectionStatus = (bookingId, status) => {
    console.log('Update collection status:', bookingId, status);
    // API: PUT /api/lab/bookings/${bookingId}/collection-status
  };

  const handleUploadReport = (bookingId) => {
    console.log('Upload report for:', bookingId);
    // API: POST /api/lab/reports/upload
  };

  const handleVerifyClipboard = (bookingId) => {
    console.log('Verify Clipboard:', bookingId);
    // API: PUT /api/lab/bookings/${bookingId}/verify-Clipboard
  };

  const handleUpdatePackageStatus = (packageId, status) => {
    console.log('Update package status:', packageId, status);
    // API: PUT /api/lab/packages/${packageId}/status
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-purple-50 via-white to-purple-100">
      {/* Page Header */}
      <div className="bg-white shadow-sm px-6 py-4 sticky top-0 z-40 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Lab Management</h1>
            <p className="text-sm text-gray-500 mt-1">Diagnostics, test packages & reports</p>
          </div>

          <div className="flex items-center space-x-4">
            <button className="px-4 py-2.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center">
              <Package className="w-4 h-4 mr-2" />
              Add Test Package
            </button>
            <button className="px-4 py-2.5 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors flex items-center">
              <Beaker className="w-4 h-4 mr-2" />
              Lab Partners
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center space-x-6 mt-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('bookings')}
            className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'bookings'
                ? 'border-purple-600 text-purple-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Lab Bookings
          </button>
          <button
            onClick={() => setActiveTab('packages')}
            className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'packages'
                ? 'border-purple-600 text-purple-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Test Packages
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'reports'
                ? 'border-purple-600 text-purple-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Reports
          </button>
          <button
            onClick={() => setActiveTab('partners')}
            className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'partners'
                ? 'border-purple-600 text-purple-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Lab Partners
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6">
        {/* Stats Cards - Show only for bookings tab */}
        {activeTab === 'bookings' && (
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-8">
            <StatCard
              title="Total Bookings"
              value={stats.total}
              icon={Beaker}
              color="purple"
              trend="+15%"
            />
            <StatCard
              title="Pending Collection"
              value={stats.pending}
              icon={Clock}
              color="yellow"
            />
            <StatCard
              title="Sample Collected"
              value={stats.collected}
              icon={Activity}
              color="blue"
            />
            <StatCard
              title="Processing"
              value={stats.processing}
              icon={FileText}
              color="purple"
            />
            <StatCard
              title="Reports Ready"
              value={stats.completed}
              icon={CheckCircle}
              color="green"
            />
            <StatCard
              title="Cancelled"
              value={stats.cancelled}
              icon={XCircle}
              color="red"
            />
          </div>
        )}

        {/* Stats Cards - For packages tab */}
        {activeTab === 'packages' && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Packages</p>
                  <p className="text-3xl font-bold text-gray-800 mt-1">{labPackages.length}</p>
                </div>
                <div className="p-3 bg-purple-100 rounded-xl">
                  <Package className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Active Packages</p>
                  <p className="text-3xl font-bold text-gray-800 mt-1">
                    {labPackages.filter(p => p.status === 'active').length}
                  </p>
                </div>
                <div className="p-3 bg-green-100 rounded-xl">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Popular Packages</p>
                  <p className="text-3xl font-bold text-gray-800 mt-1">
                    {labPackages.filter(p => p.popular).length}
                  </p>
                </div>
                <div className="p-3 bg-yellow-100 rounded-xl">
                  <Star className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Avg. Discount</p>
                  <p className="text-3xl font-bold text-gray-800 mt-1">28%</p>
                </div>
                <div className="p-3 bg-blue-100 rounded-xl">
                  <DollarSign className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Search & Filters */}
        <div className="bg-white rounded-xl shadow-lg p-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 flex-1">
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder={activeTab === 'bookings' ? "Search by patient, booking ID or mobile..." : "Search test packages..."}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all w-full"
                />
              </div>

              <div className="relative">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="pl-4 pr-8 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none appearance-none bg-white"
                >
                  <option value="all">All Status</option>
                  {activeTab === 'bookings' ? (
                    <>
                      <option value="pending">Pending</option>
                      <option value="scheduled">Scheduled</option>
                      <option value="completed">Collected</option>
                      <option value="cancelled">Cancelled</option>
                    </>
                  ) : (
                    <>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </>
                  )}
                </select>
                <Filter className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
              </div>

              {activeTab === 'bookings' && (
                <div className="relative">
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="pl-4 pr-8 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none appearance-none bg-white"
                  >
                    <option value="all">All Categories</option>
                    <option value="wellness">Wellness</option>
                    <option value="chronic care">Chronic Care</option>
                    <option value="hormone">Hormone</option>
                    <option value="nutrition">Nutrition</option>
                    <option value="heart">Heart</option>
                    <option value="women health">Women Health</option>
                  </select>
                </div>
              )}
            </div>

            <div className="ml-4">
              <button className="px-4 py-2.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center">
                <Download className="w-4 h-4 mr-2" />
                Export
              </button>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading lab data...</p>
          </div>
        )}

        {/* Bookings Table */}
        {!isLoading && activeTab === 'bookings' && (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-800">Lab Test Bookings</h2>
              <div className="text-sm text-gray-500">
                Showing {filteredBookings.length} of {labBookings.length} bookings
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Booking ID</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Patient</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Test Package</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Scheduled Date</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Phlebotomist</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Collection</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Report</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Payment</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredBookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-gray-50 transition-colors duration-200">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-medium text-gray-900">{booking.bookingId}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10">
                            <div className="h-10 w-10 rounded-full bg-purple-600 flex items-center justify-center text-white font-semibold">
                              {booking.patient.avatar}
                            </div>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{booking.patient.name}</div>
                            <div className="text-xs text-gray-500">{booking.patient.mobile}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-900">{booking.package.name}</div>
                        <div className="text-xs text-gray-500 mt-1">{booking.package.tests.length} tests</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{booking.scheduledDate}</div>
                        <div className="text-xs text-gray-500">{booking.scheduledTime}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {booking.phlebotomist ? (
                          <div className="flex items-center">
                            <div className="h-8 w-8 rounded-full bg-purple-600 flex items-center justify-center text-white text-xs mr-2">
                              {booking.phlebotomist.avatar}
                            </div>
                            <div>
                              <div className="text-sm font-medium text-gray-900">{booking.phlebotomist.name}</div>
                              <div className="flex items-center text-xs text-gray-500">
                                <Star className="w-3 h-3 text-yellow-400 mr-1" />
                                {booking.phlebotomist.rating}
                              </div>
                            </div>
                          </div>
                        ) : (
                          <span className="text-sm text-gray-500">Not Assigned</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getCollectionStatusBadge(booking.collectionStatus)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getReportStatusBadge(booking.reportStatus)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          booking.paymentStatus === 'paid' ? 'bg-green-100 text-green-700' :
                          booking.paymentStatus === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {booking.paymentStatus}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => {
                              setSelectedBooking(booking);
                              setIsDetailsModalOpen(true);
                            }}
                            className="p-2 hover:bg-purple-50 rounded-lg transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-5 h-5 text-purple-600" />
                          </button>
                          {!booking.phlebotomist && (
                            <button
                              onClick={() => handleAssignPhlebotomist(booking.id)}
                              className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                              title="Assign Phlebotomist"
                            >
                              <User className="w-5 h-5 text-blue-600" />
                            </button>
                          )}
                          {booking.reportStatus === 'processing' && (
                            <button
                              onClick={() => handleUploadReport(booking.id)}
                              className="p-2 hover:bg-green-50 rounded-lg transition-colors"
                              title="Upload Report"
                            >
                              <Upload className="w-5 h-5 text-green-600" />
                            </button>
                          )}
                          <div className="relative group">
                            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                              <MoreVertical className="w-5 h-5 text-gray-600" />
                            </button>
                            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-1 hidden group-hover:block z-10 border border-gray-100">
                              <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center">
                                <FileText className="w-4 h-4 mr-2" />
                                View Clipboard
                              </button>
                              <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center">
                                <Calendar className="w-4 h-4 mr-2" />
                                Reschedule
                              </button>
                              <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center">
                                <XCircle className="w-4 h-4 mr-2" />
                                Cancel Booking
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

            {filteredBookings.length === 0 && (
              <div className="px-6 py-12 text-center">
                <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <Beaker className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-medium text-gray-900">No lab bookings found</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Try adjusting your search or filter criteria
                </p>
              </div>
            )}

            {/* Pagination */}
            {filteredBookings.length > 0 && (
              <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                <div className="text-sm text-gray-700">
                  Showing <span className="font-medium">1</span> to <span className="font-medium">{Math.min(10, filteredBookings.length)}</span> of <span className="font-medium">{filteredBookings.length}</span> results
                </div>
                <Pagination />
              </div>
            )}
          </div>
        )}

        {/* Test Packages Tab */}
        {!isLoading && activeTab === 'packages' && (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-800">Test Packages</h2>
              <div className="text-sm text-gray-500">
                Showing {filteredPackages.length} of {labPackages.length} packages
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
              {filteredPackages.map((pkg) => (
                <div key={pkg.id} className="bg-white border border-gray-200 rounded-xl hover:shadow-lg transition-all duration-200">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-purple-100 rounded-lg">
                          <Beaker className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{pkg.name}</h3>
                          <span className="text-xs text-gray-500">{pkg.category}</span>
                        </div>
                      </div>
                      {pkg.popular && (
                        <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium flex items-center">
                          <Star className="w-3 h-3 mr-1" />
                          Popular
                        </span>
                      )}
                    </div>

                    <div className="space-y-3 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <FileText className="w-4 h-4 mr-2 text-gray-400" />
                        <span>{pkg.tests.length} Tests Included</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Home className="w-4 h-4 mr-2 text-gray-400" />
                        <span>Home Collection Available</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Clock className="w-4 h-4 mr-2 text-gray-400" />
                        <span>Reports in {pkg.reportTime}</span>
                      </div>
                    </div>

                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-sm text-gray-500 line-through">{pkg.price}</p>
                        <p className="text-2xl font-bold text-gray-900">{pkg.discountedPrice}</p>
                        <p className="text-xs text-green-600 mt-1">Save {pkg.discount}</p>
                      </div>
                      <div className="flex flex-col items-end">
                        {getPackageStatusBadge(pkg.status)}
                        <button className="mt-3 px-4 py-2 text-sm border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors">
                          Manage
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredPackages.length === 0 && (
              <div className="px-6 py-12 text-center">
                <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <Package className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-medium text-gray-900">No test packages found</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Try adjusting your search or add new packages
                </p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Booking Details Modal */}
      {isDetailsModalOpen && selectedBooking && (
        <LabBookingDetailsModal
          booking={selectedBooking}
          onClose={() => setIsDetailsModalOpen(false)}
          onAssignPhlebotomist={handleAssignPhlebotomist}
          onUpdateStatus={handleUpdateCollectionStatus}
          onUploadReport={handleUploadReport}
          onVerifyClipboard={handleVerifyClipboard}
        />
      )}
    </div>
  );
};

// Stat Card Component
const StatCard = ({ title, value, icon: Icon, color, trend }) => {
  const colors = {
    purple: 'bg-purple-100 text-purple-600',
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    yellow: 'bg-yellow-100 text-yellow-600',
    red: 'bg-red-100 text-red-600',
    gray: 'bg-gray-100 text-gray-600'
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <p className="text-2xl font-bold text-gray-800 mt-1">{value}</p>
          {trend && (
            <div className="mt-2 flex items-center text-green-600 text-xs">
              <span>{trend}</span>
              <span className="ml-1">vs last month</span>
            </div>
          )}
        </div>
        <div className={`p-3 ${colors[color]} rounded-xl`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};

// Pagination Component
const Pagination = () => (
  <div className="flex items-center space-x-2">
    <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
      <ChevronLeft className="w-4 h-4 inline mr-1" />
      Previous
    </button>
    <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-purple-600 text-white hover:bg-purple-700 transition-colors">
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
);

// Lab Booking Details Modal Component
const LabBookingDetailsModal = ({ booking, onClose, onAssignPhlebotomist, onUpdateStatus, onUploadReport, onVerifyClipboard }) => (
  <div 
    className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
    onClick={onClose}
  >
    <div 
      className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Modal Header */}
      <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-purple-700 text-white px-8 py-6 rounded-t-2xl flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Lab Test Details</h2>
          <p className="text-purple-100 mt-1">{booking.bookingId}</p>
        </div>
        <button
          onClick={onClose}
          className="text-white hover:text-purple-200 transition-colors"
        >
          <XCircle className="w-6 h-6" />
        </button>
      </div>

      <div className="px-8 py-6">
        {/* Status Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-500">Collection Status</p>
            <p className="text-lg font-semibold text-gray-900 mt-1 capitalize">{booking.collectionStatus}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-500">Report Status</p>
            <p className="text-lg font-semibold text-gray-900 mt-1 capitalize">{booking.reportStatus}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-500">Payment Status</p>
            <p className="text-lg font-semibold text-gray-900 mt-1 capitalize">{booking.paymentStatus}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-500">Amount</p>
            <p className="text-lg font-semibold text-gray-900 mt-1">{booking.amount}</p>
          </div>
        </div>

        {/* Patient Information */}
        <div className="mb-8">
          <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <User className="w-5 h-5 mr-2 text-purple-600" />
            Patient Information
          </h4>
          <div className="bg-gray-50 rounded-lg p-6">
            <div className="flex items-start space-x-6">
              <div className="h-20 w-20 rounded-full bg-purple-600 flex items-center justify-center text-white text-3xl font-bold">
                {booking.patient.avatar}
              </div>
              <div className="flex-1">
                <h5 className="text-xl font-bold text-gray-900">{booking.patient.name}</h5>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div>
                    <p className="text-sm text-gray-500">Mobile</p>
                    <p className="text-gray-900">{booking.patient.mobile}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="text-gray-900">{booking.patient.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Age/Gender</p>
                    <p className="text-gray-900">{booking.patient.age} years / {booking.patient.gender}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Address</p>
                    <p className="text-gray-900">{booking.patient.address}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Test Package Details */}
        <div className="mb-8">
          <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Beaker className="w-5 h-5 mr-2 text-purple-600" />
            Test Package Details
          </h4>
          <div className="bg-gray-50 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h5 className="text-xl font-bold text-gray-900">{booking.package.name}</h5>
                <p className="text-gray-600 mt-1">Lab Partner: {booking.labPartner}</p>
              </div>
              <span className="text-2xl font-bold text-gray-900">{booking.package.price}</span>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-2">Tests Included ({booking.package.tests.length})</p>
              <div className="flex flex-wrap gap-2">
                {booking.package.tests.map((test, index) => (
                  <span key={index} className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm text-gray-700">
                    {test}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Clipboard Verification */}
        <div className="mb-8">
          <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Clipboard className="w-5 h-5 mr-2 text-purple-600" />
            Clipboard
          </h4>
          <div className="bg-gray-50 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className={`p-3 rounded-lg ${
                  booking.Clipboard.verified ? 'bg-green-100' : 'bg-yellow-100'
                }`}>
                  <Shield className={`w-6 h-6 ${
                    booking.Clipboard.verified ? 'text-green-600' : 'text-yellow-600'
                  }`} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {booking.Clipboard.verified ? 'Verified' : 'Pending Verification'}
                  </p>
                  {booking.Clipboard.verified && (
                    <p className="text-sm text-gray-500 mt-1">
                      Verified by {booking.Clipboard.verifiedBy}
                    </p>
                  )}
                </div>
              </div>
              {!booking.Clipboard.verified && (
                <button
                  onClick={() => onVerifyClipboard(booking.id)}
                  className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  Verify Clipboard
                </button>
              )}
              {booking.Clipboard.uploaded && (
                <button className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors flex items-center">
                  <FileText className="w-4 h-4 mr-2" />
                  View Clipboard
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Schedule & Assignment */}
        <div className="mb-8">
          <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-purple-600" />
            Schedule & Assignment
          </h4>
          <div className="bg-gray-50 rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-500 mb-2">Booking Date</p>
                <p className="text-gray-900">{booking.bookingDate}</p>
                <p className="text-sm text-gray-500 mt-4 mb-2">Preferred Slot</p>
                <p className="text-gray-900">{booking.preferredSlot}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-2">Scheduled Date & Time</p>
                <p className="text-lg font-semibold text-gray-900">
                  {booking.scheduledDate} at {booking.scheduledTime}
                </p>
                <button className="mt-4 text-purple-600 hover:text-purple-700 text-sm font-medium">
                  Reschedule
                </button>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-4">Phlebotomist Assignment</p>
              {booking.phlebotomist ? (
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="h-12 w-12 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold">
                      {booking.phlebotomist.avatar}
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-gray-900">{booking.phlebotomist.name}</p>
                      <p className="text-sm text-gray-500">{booking.phlebotomist.mobile}</p>
                      <div className="flex items-center mt-1">
                        <Star className="w-4 h-4 text-yellow-400" />
                        <span className="ml-1 text-sm text-gray-600">{booking.phlebotomist.rating}</span>
                      </div>
                    </div>
                  </div>
                  <button className="px-4 py-2 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors">
                    Reassign
                  </button>
                </div>
              ) : (
                <div className="text-center py-6">
                  <User className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600 mb-4">No phlebotomist assigned yet</p>
                  <button
                    onClick={() => onAssignPhlebotomist(booking.id)}
                    className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    Assign Phlebotomist
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Reports Section */}
        <div className="mb-8">
          <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <FileText className="w-5 h-5 mr-2 text-purple-600" />
            Reports
          </h4>
          <div className="bg-gray-50 rounded-lg p-6">
            {booking.reports && booking.reports.length > 0 ? (
              <div className="space-y-3">
                {booking.reports.map((report, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200">
                    <div className="flex items-center">
                      <FileText className="w-5 h-5 text-gray-400 mr-3" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{report.name}</p>
                        <p className="text-xs text-gray-500">Uploaded on {report.uploadedOn}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        report.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {report.status}
                      </span>
                      {report.url && (
                        <button className="p-2 hover:bg-gray-100 rounded-lg">
                          <Download className="w-4 h-4 text-gray-600" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600 mb-4">No reports uploaded yet</p>
                {booking.collectionStatus === 'completed' && (
                  <button
                    onClick={() => onUploadReport(booking.id)}
                    className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center mx-auto"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Report
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-8">
          <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Activity className="w-5 h-5 mr-2 text-purple-600" />
            Booking Timeline
          </h4>
          <div className="bg-gray-50 rounded-lg p-6">
            <div className="relative pl-6 border-l-2 border-purple-200">
              {booking.timeline.map((event, index) => (
                <div key={index} className="mb-6 ml-2">
                  <div className="absolute w-4 h-4 bg-purple-600 rounded-full -left-2.5 mt-1.5 border-4 border-white"></div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-600">{event.time}</p>
                      <span className="text-xs px-3 py-1 bg-purple-100 text-purple-700 rounded-full">
                        {event.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end space-x-3 pt-6 border-t border-gray-200">
          <button 
            onClick={onClose}
            className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Close
          </button>
          
          {booking.collectionStatus === 'scheduled' && (
            <button
              onClick={() => onUpdateStatus(booking.id, 'completed')}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Mark Sample Collected
            </button>
          )}

          {booking.reportStatus === 'processing' && (
            <button
              onClick={() => onUploadReport(booking.id)}
              className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center"
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload Report
            </button>
          )}

          {booking.collectionStatus !== 'cancelled' && booking.reportStatus !== 'completed' && (
            <button
              onClick={() => onUpdateStatus(booking.id, 'cancelled')}
              className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center"
            >
              <XCircle className="w-4 h-4 mr-2" />
              Cancel Booking
            </button>
          )}
        </div>
      </div>
    </div>
  </div>
);

export default LabManagement;