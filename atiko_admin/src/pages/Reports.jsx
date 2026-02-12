// src/pages/Reports.jsx
import { useState, useEffect } from 'react';
import { 
  Calendar, 
  TrendingUp, 
  DollarSign, 
  Users, 
  Activity, 
  MapPin, 
  Clock, 
  UserCheck, 
  FileText, 
  Download, 
  Filter, 
  ChevronLeft, 
  ChevronRight, 
  BarChart2, 
  PieChart, 
  LineChart, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Star, 
  Search, 
  Eye, 
  Edit2, 
  Trash2, 
  MoreVertical,
  Package,
  Heart,
  Shield,
  MessageSquare
} from 'lucide-react';

const Reports = () => {
  const [dateRange, setDateRange] = useState({ from: '01 Feb 2026', to: '15 Feb 2026' });
  const [reportType, setReportType] = useState('overview');
  const [isLoading, setIsLoading] = useState(false);
  const [activeChartTab, setActiveChartTab] = useState('daily');
  const [activeRevenueTab, setActiveRevenueTab] = useState('monthly');

  // API-ready state structure
  const [summaryStats, setSummaryStats] = useState({
    totalBookings: 0,
    totalRevenue: 0,
    completedServices: 0,
    activeCaregivers: 0,
    growth: {
      bookings: 0,
      revenue: 0,
      services: 0,
      caregivers: 0
    }
  });

  // Sample data
  const sampleSummaryStats = {
    totalBookings: 1248,
    totalRevenue: 842500,
    completedServices: 986,
    activeCaregivers: 386,
    growth: {
      bookings: 12.5,
      revenue: 18.3,
      services: 8.7,
      caregivers: 5.2
    }
  };

  const bookingsData = {
    daily: [
      { date: '10 Feb', pharmacy: 12, labTests: 8, homeCare: 15, total: 35 },
      { date: '11 Feb', pharmacy: 18, labTests: 6, homeCare: 12, total: 36 },
      { date: '12 Feb', pharmacy: 22, labTests: 10, homeCare: 18, total: 50 },
      { date: '13 Feb', pharmacy: 15, labTests: 7, homeCare: 20, total: 42 },
      { date: '14 Feb', pharmacy: 20, labTests: 9, homeCare: 25, total: 54 },
      { date: '15 Feb', pharmacy: 25, labTests: 12, homeCare: 28, total: 65 }
    ],
    monthly: [
      { month: 'Jan', pharmacy: 320, labTests: 180, homeCare: 450, total: 950 },
      { month: 'Feb', pharmacy: 280, labTests: 150, homeCare: 380, total: 810 },
      { month: 'Mar', pharmacy: 350, labTests: 200, homeCare: 520, total: 1070 },
      { month: 'Apr', pharmacy: 380, labTests: 220, homeCare: 580, total: 1180 },
      { month: 'May', pharmacy: 420, labTests: 250, homeCare: 650, total: 1320 },
      { month: 'Jun', pharmacy: 450, labTests: 280, homeCare: 720, total: 1450 }
    ]
  };

  const revenueData = {
    monthly: [
      { month: 'Jan', revenue: 650000, target: 600000 },
      { month: 'Feb', revenue: 580000, target: 600000 },
      { month: 'Mar', revenue: 780000, target: 700000 },
      { month: 'Apr', revenue: 860000, target: 800000 },
      { month: 'May', revenue: 950000, target: 900000 },
      { month: 'Jun', revenue: 1050000, target: 1000000 }
    ],
    quarterly: [
      { quarter: 'Q1', revenue: 2010000, target: 1900000 },
      { quarter: 'Q2', revenue: 2860000, target: 2700000 },
      { quarter: 'Q3', revenue: 3100000, target: 3000000 },
      { quarter: 'Q4', revenue: 3450000, target: 3300000 }
    ]
  };

  const caregiverPerformance = [
    { 
      id: 1, 
      name: 'Dr. Anjali Sharma', 
      avatar: 'AS', 
      completedJobs: 124, 
      rating: 4.9, 
      earnings: 45200,
      punctuality: 98,
      specialization: 'Nursing'
    },
    { 
      id: 2, 
      name: 'Dr. Meera Iyer', 
      avatar: 'MI', 
      completedJobs: 156, 
      rating: 5.0, 
      earnings: 68500,
      punctuality: 100,
      specialization: 'Physiotherapy'
    },
    { 
      id: 3, 
      name: 'Ramesh Patel', 
      avatar: 'RP', 
      completedJobs: 87, 
      rating: 4.7, 
      earnings: 32800,
      punctuality: 92,
      specialization: 'Elder Care'
    },
    { 
      id: 4, 
      name: 'Dr. Karan Singh', 
      avatar: 'KS', 
      completedJobs: 138, 
      rating: 4.8, 
      earnings: 52600,
      punctuality: 96,
      specialization: 'Nursing'
    },
    { 
      id: 5, 
      name: 'Sunita Devi', 
      avatar: 'SD', 
      completedJobs: 42, 
      rating: 3.8, 
      earnings: 18400,
      punctuality: 75,
      specialization: 'Patient Care'
    }
  ];

  const gpsVisitLogs = [
    {
      id: 'GPS001',
      caregiver: 'Dr. Anjali Sharma',
      serviceId: 'SVC001',
      checkIn: '15 Feb 2026, 09:45 AM',
      checkOut: '15 Feb 2026, 01:45 PM',
      location: '123 MG Road, Bangalore',
      status: 'completed',
      duration: '4 hours'
    },
    {
      id: 'GPS002',
      caregiver: 'Ramesh Patel',
      serviceId: 'SVC002',
      checkIn: '15 Feb 2026, 08:30 AM',
      checkOut: '15 Feb 2026, 05:30 PM',
      location: '45 Park Street, Kolkata',
      status: 'completed',
      duration: '9 hours'
    },
    {
      id: 'GPS003',
      caregiver: 'Dr. Meera Iyer',
      serviceId: 'SVC003',
      checkIn: '15 Feb 2026, 10:15 AM',
      checkOut: '15 Feb 2026, 11:45 AM',
      location: '67 Anna Salai, Chennai',
      status: 'completed',
      duration: '1.5 hours'
    },
    {
      id: 'GPS004',
      caregiver: 'Dr. Karan Singh',
      serviceId: 'SVC004',
      checkIn: '15 Feb 2026, 01:00 PM',
      checkOut: '15 Feb 2026, 04:00 PM',
      location: '23 Connaught Place, Delhi',
      status: 'completed',
      duration: '3 hours'
    },
    {
      id: 'GPS005',
      caregiver: 'Sunita Devi',
      serviceId: 'SVC005',
      checkIn: '15 Feb 2026, 11:00 AM',
      checkOut: '15 Feb 2026, 02:00 PM',
      location: '78 SG Highway, Ahmedabad',
      status: 'completed',
      duration: '3 hours'
    }
  ];

  const auditLogs = [
    {
      id: 1,
      admin: 'Super Admin',
      action: 'Updated caregiver profile',
      module: 'Caregivers',
      timestamp: '15 Feb 2026, 03:45 PM',
      ipAddress: '192.168.1.100'
    },
    {
      id: 2,
      admin: 'Admin User',
      action: 'Approved KYC for caregiver',
      module: 'Caregivers',
      timestamp: '15 Feb 2026, 02:30 PM',
      ipAddress: '192.168.1.101'
    },
    {
      id: 3,
      admin: 'Super Admin',
      action: 'Added new medicine to inventory',
      module: 'Pharmacy',
      timestamp: '15 Feb 2026, 01:15 PM',
      ipAddress: '192.168.1.100'
    },
    {
      id: 4,
      admin: 'Admin User',
      action: 'Processed refund for order',
      module: 'Payments',
      timestamp: '15 Feb 2026, 12:00 PM',
      ipAddress: '192.168.1.101'
    },
    {
      id: 5,
      admin: 'Super Admin',
      action: 'Updated customer status',
      module: 'Customers',
      timestamp: '15 Feb 2026, 11:30 AM',
      ipAddress: '192.168.1.100'
    },
    {
      id: 6,
      admin: 'Admin User',
      action: 'Verified prescription',
      module: 'Pharmacy',
      timestamp: '15 Feb 2026, 10:45 AM',
      ipAddress: '192.168.1.101'
    },
    {
      id: 7,
      admin: 'Super Admin',
      action: 'Generated monthly report',
      module: 'Reports',
      timestamp: '15 Feb 2026, 09:30 AM',
      ipAddress: '192.168.1.100'
    },
    {
      id: 8,
      admin: 'Admin User',
      action: 'Updated appointment status',
      module: 'Appointments',
      timestamp: '14 Feb 2026, 06:15 PM',
      ipAddress: '192.168.1.101'
    }
  ];

  // API-ready useEffect
  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      setSummaryStats(sampleSummaryStats);
      setIsLoading(false);
    }, 500);
  }, []);

  // Chart color utility
  const getChartColor = (type) => {
    const colors = {
      pharmacy: 'bg-blue-500',
      labTests: 'bg-green-500',
      homeCare: 'bg-purple-500',
      revenue: 'bg-blue-600',
      target: 'bg-gray-300'
    };
    return colors[type] || 'bg-gray-400';
  };

  // Badge components
  const getStatusBadge = (status) => {
    const badges = {
      completed: { text: 'Completed', color: 'bg-green-100 text-green-700', icon: CheckCircle },
      ongoing: { text: 'Ongoing', color: 'bg-blue-100 text-blue-700', icon: Activity },
      pending: { text: 'Pending', color: 'bg-yellow-100 text-yellow-700', icon: Clock },
      cancelled: { text: 'Cancelled', color: 'bg-red-100 text-red-700', icon: XCircle }
    };
    
    const badge = badges[status];
    const Icon = badge.icon;
    return (
      <span className={`px-3 py-1 ${badge.color} rounded-full text-xs font-medium flex items-center`}>
        <Icon className="w-3 h-3 mr-1.5" />
        {badge.text}
      </span>
    );
  };

  const getModuleBadge = (module) => {
    const colors = {
      'Customers': 'bg-blue-100 text-blue-700',
      'Caregivers': 'bg-green-100 text-green-700',
      'Pharmacy': 'bg-purple-100 text-purple-700',
      'Payments': 'bg-yellow-100 text-yellow-700',
      'Appointments': 'bg-pink-100 text-pink-700',
      'Reports': 'bg-orange-100 text-orange-700'
    };
    
    return (
      <span className={`px-3 py-1 ${colors[module] || 'bg-gray-100 text-gray-700'} rounded-full text-xs font-medium`}>
        {module}
      </span>
    );
  };

  // API-ready handler functions
  const handleDownloadReport = (reportType) => {
    console.log('Download report:', reportType);
    // API call: GET /api/reports/${reportType}/download
  };

  const handleGenerateCustomReport = () => {
    console.log('Generate custom report with date range:', dateRange);
    // API call: POST /api/reports/custom with date range
  };

  const getGrowthIndicator = (value) => {
    return (
      <div className={`flex items-center text-sm ${
        value >= 0 ? 'text-green-600' : 'text-red-600'
      }`}>
        {value >= 0 ? (
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        ) : (
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        )}
        <span>{Math.abs(value)}%</span>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Page Header */}
      <div className="bg-white shadow-sm px-6 py-4 sticky top-0 z-40 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Reports & Analytics</h1>
            <p className="text-sm text-gray-500 mt-1">Business insights and performance reports</p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-blue-50 rounded-lg px-4 py-2">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span className="text-sm text-gray-700 font-medium">From:</span>
              <span className="text-sm font-semibold text-blue-700">{dateRange.from}</span>
              <span className="text-sm text-gray-400 mx-1">-</span>
              <span className="text-sm text-gray-700 font-medium">To:</span>
              <span className="text-sm font-semibold text-blue-700">{dateRange.to}</span>
            </div>

            <div className="relative">
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="pl-4 pr-8 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none appearance-none bg-white"
              >
                <option value="overview">Overview</option>
                <option value="bookings">Bookings</option>
                <option value="revenue">Revenue</option>
                <option value="performance">Performance</option>
                <option value="gps">GPS Logs</option>
                <option value="audit">Audit Trail</option>
              </select>
              <Filter className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
            </div>

            <button
              onClick={handleGenerateCustomReport}
              className="flex items-center px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <FileText className="w-4 h-4 mr-2" />
              Generate Report
            </button>

            <button
              onClick={() => handleDownloadReport(reportType)}
              className="flex items-center px-4 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Download className="w-4 h-4 mr-2" />
              Download
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6">
        {/* Loading State */}
        {isLoading && (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading reports data...</p>
          </div>
        )}

        {!isLoading && (
          <>
            {/* Summary Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl shadow-lg p-6 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400 rounded-full opacity-20 -mr-16 -mt-16"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-blue-600 bg-opacity-30 rounded-xl">
                      <Calendar className="w-6 h-6" />
                    </div>
                    {getGrowthIndicator(summaryStats.growth.bookings)}
                  </div>
                  <p className="text-blue-100 text-sm mb-1">Total Bookings</p>
                  <p className="text-4xl font-bold">{summaryStats.totalBookings.toLocaleString()}</p>
                  <div className="mt-4 h-1 bg-blue-400 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl shadow-lg p-6 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-400 rounded-full opacity-20 -mr-16 -mt-16"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-green-600 bg-opacity-30 rounded-xl">
                      <DollarSign className="w-6 h-6" />
                    </div>
                    {getGrowthIndicator(summaryStats.growth.revenue)}
                  </div>
                  <p className="text-green-100 text-sm mb-1">Total Revenue</p>
                  <p className="text-4xl font-bold">₹{summaryStats.totalRevenue.toLocaleString()}</p>
                  <div className="mt-4 h-1 bg-green-400 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full" style={{ width: '92%' }}></div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-2xl shadow-lg p-6 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-400 rounded-full opacity-20 -mr-16 -mt-16"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-purple-600 bg-opacity-30 rounded-xl">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    {getGrowthIndicator(summaryStats.growth.services)}
                  </div>
                  <p className="text-purple-100 text-sm mb-1">Completed Services</p>
                  <p className="text-4xl font-bold">{summaryStats.completedServices}</p>
                  <div className="mt-4 h-1 bg-purple-400 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full" style={{ width: '78%' }}></div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-2xl shadow-lg p-6 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-400 rounded-full opacity-20 -mr-16 -mt-16"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-orange-600 bg-opacity-30 rounded-xl">
                      <Users className="w-6 h-6" />
                    </div>
                    {getGrowthIndicator(summaryStats.growth.caregivers)}
                  </div>
                  <p className="text-orange-100 text-sm mb-1">Active Caregivers</p>
                  <p className="text-4xl font-bold">{summaryStats.activeCaregivers}</p>
                  <div className="mt-4 h-1 bg-orange-400 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full" style={{ width: '88%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Bookings Report Card */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                  <h2 className="text-lg font-bold text-gray-800 flex items-center">
                    <BarChart2 className="w-5 h-5 mr-2 text-blue-600" />
                    Bookings Report
                  </h2>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setActiveChartTab('daily')}
                      className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors ${
                        activeChartTab === 'daily'
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      Daily
                    </button>
                    <button
                      onClick={() => setActiveChartTab('monthly')}
                      className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors ${
                        activeChartTab === 'monthly'
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      Monthly
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  <div className="h-80 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl flex items-end justify-around px-6 py-8 relative overflow-hidden">
                    {/* Chart Grid Lines */}
                    <div className="absolute inset-0 grid grid-cols-1 grid-rows-5 gap-1 px-6">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className="border border-dashed border-blue-200"></div>
                      ))}
                    </div>

                    {/* Chart Bars */}
                    <div className="flex items-end space-x-2 w-full relative z-10">
                      {(activeChartTab === 'daily' ? bookingsData.daily : bookingsData.monthly).map((data, index) => (
                        <div key={index} className="flex-1 flex flex-col items-center">
                          <div className="w-full space-y-1 mb-2">
                            <div className={`w-full bg-blue-500 rounded-t-lg transition-all duration-500 hover:bg-blue-600 cursor-pointer`}
                              style={{ height: `${(data.pharmacy / Math.max(...(activeChartTab === 'daily' ? bookingsData.daily : bookingsData.monthly).map(d => d.total)) * 80) + 20}%` }}
                            ></div>
                            <div className={`w-full bg-green-500 rounded-t-lg transition-all duration-500 hover:bg-green-600 cursor-pointer`}
                              style={{ height: `${(data.labTests / Math.max(...(activeChartTab === 'daily' ? bookingsData.daily : bookingsData.monthly).map(d => d.total)) * 80) + 20}%` }}
                            ></div>
                            <div className={`w-full bg-purple-500 rounded-t-lg transition-all duration-500 hover:bg-purple-600 cursor-pointer`}
                              style={{ height: `${(data.homeCare / Math.max(...(activeChartTab === 'daily' ? bookingsData.daily : bookingsData.monthly).map(d => d.total)) * 80) + 20}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-gray-600 mt-2 whitespace-nowrap">
                            {activeChartTab === 'daily' ? data.date : data.month.substring(0, 3)}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Chart Legend */}
                    <div className="absolute bottom-4 right-6 flex space-x-4 z-20">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                        <span className="text-xs text-gray-700">Pharmacy</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                        <span className="text-xs text-gray-700">Lab Tests</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
                        <span className="text-xs text-gray-700">Home Care</span>
                      </div>
                    </div>
                  </div>

                  {/* Summary Stats */}
                  <div className="mt-6 grid grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <p className="text-xs text-gray-500">Pharmacy</p>
                      <p className="text-lg font-bold text-blue-600">
                        {bookingsData.daily.reduce((sum, d) => sum + d.pharmacy, 0)}
                      </p>
                    </div>
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <p className="text-xs text-gray-500">Lab Tests</p>
                      <p className="text-lg font-bold text-green-600">
                        {bookingsData.daily.reduce((sum, d) => sum + d.labTests, 0)}
                      </p>
                    </div>
                    <div className="text-center p-3 bg-purple-50 rounded-lg">
                      <p className="text-xs text-gray-500">Home Care</p>
                      <p className="text-lg font-bold text-purple-600">
                        {bookingsData.daily.reduce((sum, d) => sum + d.homeCare, 0)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sales Analytics Card */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                  <h2 className="text-lg font-bold text-gray-800 flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
                    Sales Analytics
                  </h2>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setActiveRevenueTab('monthly')}
                      className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors ${
                        activeRevenueTab === 'monthly'
                          ? 'bg-green-600 text-white'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      Monthly
                    </button>
                    <button
                      onClick={() => setActiveRevenueTab('quarterly')}
                      className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors ${
                        activeRevenueTab === 'quarterly'
                          ? 'bg-green-600 text-white'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      Quarterly
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  <div className="h-80 bg-gradient-to-br from-green-50 to-green-100 rounded-xl flex items-end justify-around px-6 py-8 relative overflow-hidden">
                    {/* Chart Grid Lines */}
                    <div className="absolute inset-0 grid grid-cols-1 grid-rows-5 gap-1 px-6">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className="border border-dashed border-green-200"></div>
                      ))}
                    </div>

                    {/* Revenue Line Chart */}
                    <div className="absolute inset-0 flex items-end px-6 z-10">
                      <svg className="w-full h-full" viewBox="0 0 400 200" preserveAspectRatio="none">
                        <polyline
                          points={`
                            20,${200 - (revenueData.monthly[0].revenue / 1100000 * 180)},
                            80,${200 - (revenueData.monthly[1].revenue / 1100000 * 180)},
                            140,${200 - (revenueData.monthly[2].revenue / 1100000 * 180)},
                            200,${200 - (revenueData.monthly[3].revenue / 1100000 * 180)},
                            260,${200 - (revenueData.monthly[4].revenue / 1100000 * 180)},
                            320,${200 - (revenueData.monthly[5].revenue / 1100000 * 180)},
                            380,${200 - (revenueData.monthly[5].revenue / 1100000 * 180)}
                          `}
                          fill="none"
                          stroke="url(#gradient)"
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <defs>
                          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#10b981" stopOpacity="1" />
                            <stop offset="100%" stopColor="#059669" stopOpacity="1" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>

                    {/* Target Line */}
                    <div className="absolute inset-0 flex items-center px-6 z-5">
                      <div className="w-full h-0.5 bg-gray-300 border-dashed" style={{ top: '40%' }}></div>
                    </div>

                    {/* Data Points */}
                    <div className="absolute inset-0 flex items-end px-6 z-20">
                      {revenueData.monthly.map((data, index) => (
                        <div
                          key={index}
                          className="w-4 h-4 bg-white border-2 border-green-600 rounded-full flex items-center justify-center shadow-lg"
                          style={{ 
                            bottom: `${(data.revenue / 1100000 * 85)}%`,
                            left: `${(index / 5) * 90 + 5}%`
                          }}
                        >
                          <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                        </div>
                      ))}
                    </div>

                    {/* X-Axis Labels */}
                    <div className="absolute bottom-4 left-0 right-0 flex justify-around px-6 z-20">
                      {revenueData.monthly.map((data, index) => (
                        <span key={index} className="text-xs text-gray-600">
                          {data.month.substring(0, 3)}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Revenue Summary */}
                  <div className="mt-6 bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Total Revenue</p>
                        <p className="text-2xl font-bold text-gray-900">
                          ₹{revenueData.monthly.reduce((sum, m) => sum + m.revenue, 0).toLocaleString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Average Monthly</p>
                        <p className="text-xl font-bold text-green-600">
                          ₹{(revenueData.monthly.reduce((sum, m) => sum + m.revenue, 0) / revenueData.monthly.length).toLocaleString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Growth Rate</p>
                        <p className="text-xl font-bold text-green-600">+18.3%</p>
                      </div>
                    </div>
                  </div>

                  {/* Target Achievement */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Target Achievement</span>
                      <span className="text-sm font-semibold text-gray-900">
                        {(revenueData.monthly.reduce((sum, m) => sum + m.revenue, 0) / 
                          revenueData.monthly.reduce((sum, m) => sum + m.target, 0) * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-green-500 to-green-600 rounded-full transition-all duration-500"
                        style={{ 
                          width: `${(revenueData.monthly.reduce((sum, m) => sum + m.revenue, 0) / 
                          revenueData.monthly.reduce((sum, m) => sum + m.target, 0) * 100)}%` 
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Row - Tables */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Caregiver Performance Card */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                  <h2 className="text-lg font-bold text-gray-800 flex items-center">
                    <UserCheck className="w-5 h-5 mr-2 text-purple-600" />
                    Caregiver Performance
                  </h2>
                  <button className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors">
                    View All
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Caregiver</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Jobs</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Rating</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Earnings</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Punctuality</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {caregiverPerformance.map((caregiver) => (
                        <tr key={caregiver.id} className="hover:bg-gray-50 transition-colors duration-200">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10">
                                <div className="h-10 w-10 rounded-full bg-purple-600 flex items-center justify-center text-white font-semibold">
                                  {caregiver.avatar}
                                </div>
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">{caregiver.name}</div>
                                <div className="text-xs text-gray-500">{caregiver.specialization}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                              {caregiver.completedJobs}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <Star className="w-4 h-4 text-yellow-400 fill-current" />
                              <span className="ml-1 text-sm font-semibold text-gray-900">{caregiver.rating}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            ₹{caregiver.earnings.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="w-16">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs text-gray-600">{caregiver.punctuality}%</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                                <div 
                                  className={`h-full rounded-full ${
                                    caregiver.punctuality >= 95 ? 'bg-green-500' :
                                    caregiver.punctuality >= 85 ? 'bg-yellow-500' : 'bg-red-500'
                                  }`}
                                  style={{ width: `${caregiver.punctuality}%` }}
                                ></div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* GPS Visit Logs Card */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                  <h2 className="text-lg font-bold text-gray-800 flex items-center">
                    <MapPin className="w-5 h-5 mr-2 text-orange-600" />
                    GPS Visit Logs
                  </h2>
                  <button className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors">
                    Export
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Caregiver</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Service ID</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Check-in</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Duration</th>
                        <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {gpsVisitLogs.map((log) => (
                        <tr key={log.id} className="hover:bg-gray-50 transition-colors duration-200">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="h-8 w-8 rounded-full bg-orange-600 flex items-center justify-center text-white font-semibold text-sm mr-3">
                                {log.caregiver.charAt(0)}
                              </div>
                              <span className="text-sm text-gray-900">{log.caregiver}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">
                            {log.serviceId}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                            <div className="flex items-center">
                              <Clock className="w-4 h-4 text-gray-400 mr-2" />
                              {log.checkIn}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                              {log.duration}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {getStatusBadge(log.status)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Audit Trail Card */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-800 flex items-center">
                  <FileText className="w-5 h-5 mr-2 text-red-600" />
                  Audit Trail
                </h2>
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search logs..."
                      className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
                    />
                  </div>
                  <button className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors flex items-center">
                    <Download className="w-4 h-4 mr-1" />
                    Export All
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Admin</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Action</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Module</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Timestamp</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">IP Address</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {auditLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-gray-50 transition-colors duration-200">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold text-sm mr-3">
                              {log.admin.charAt(0)}
                            </div>
                            <span className="text-sm font-medium text-gray-900">{log.admin}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <Activity className="w-4 h-4 text-gray-400 mr-2" />
                            <span className="text-sm text-gray-700">{log.action}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getModuleBadge(log.module)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                          <Clock className="w-4 h-4 text-gray-400 inline mr-1" />
                          {log.timestamp}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">
                          {log.ipAddress}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                <div className="text-sm text-gray-700">
                  Showing <span className="font-medium">1</span> to <span className="font-medium">{auditLogs.length}</span> of <span className="font-medium">50</span> logs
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
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default Reports;