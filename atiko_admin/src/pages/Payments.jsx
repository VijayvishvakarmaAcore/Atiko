// src/pages/Payments.jsx
import { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  IndianRupee, 
  CheckCircle, 
  Clock, 
  XCircle, 
  Download, 
  Eye, 
  Mail, 
  CreditCard, 
  Wallet, 
  TrendingUp, 
  FileText, 
  RefreshCw, 
  Calendar, 
  ChevronLeft, 
  ChevronRight, 
  MoreVertical,
  Shield,
  BarChart2,
  PieChart,
  User,
  Package
} from 'lucide-react';

const Payments = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [methodFilter, setMethodFilter] = useState('all');
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // API-ready state structure
  const [payments, setPayments] = useState([]);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    successful: 0,
    pending: 0,
    failed: 0
  });
  const [commissionSummary, setCommissionSummary] = useState({
    platform: 0,
    caregiver: 0,
    vendor: 0,
    walletBalance: 0,
    totalTransactions: 0
  });

  // Sample payment data
  const samplePayments = [
    {
      id: 'TXN123456',
      orderId: 'ORD7890',
      customer: {
        name: 'Rajesh Kumar',
        avatar: 'RK',
        mobile: '+91 98765 43210'
      },
      paymentMethod: 'UPI',
      amount: 435,
      status: 'success',
      date: '15 Feb 2026, 10:35 AM',
      orderType: 'Pharmacy',
      invoiceUrl: '/invoices/ORD7890.pdf',
      walletUsed: false,
      rewardPoints: 43,
      commission: {
        platform: 43.50,
        caregiver: 0,
        vendor: 391.50
      }
    },
    {
      id: 'TXN123457',
      orderId: 'ORD7891',
      customer: {
        name: 'Priya Sharma',
        avatar: 'PS',
        mobile: '+91 87654 32109'
      },
      paymentMethod: 'Card',
      amount: 335,
      status: 'success',
      date: '15 Feb 2026, 11:20 AM',
      orderType: 'Pharmacy',
      invoiceUrl: '/invoices/ORD7891.pdf',
      walletUsed: false,
      rewardPoints: 33,
      commission: {
        platform: 33.50,
        caregiver: 0,
        vendor: 301.50
      }
    },
    {
      id: 'TXN123458',
      orderId: 'ORD7892',
      customer: {
        name: 'Amit Patel',
        avatar: 'AP',
        mobile: '+91 76543 21098'
      },
      paymentMethod: 'Cash',
      amount: 1800,
      status: 'pending',
      date: '14 Feb 2026, 03:50 PM',
      orderType: 'Service',
      invoiceUrl: '/invoices/ORD7892.pdf',
      walletUsed: true,
      rewardPoints: 180,
      commission: {
        platform: 180,
        caregiver: 1440,
        vendor: 0
      }
    },
    {
      id: 'TXN123459',
      orderId: 'ORD7893',
      customer: {
        name: 'Sneha Reddy',
        avatar: 'SR',
        mobile: '+91 95432 10987'
      },
      paymentMethod: 'Wallet',
      amount: 2150,
      status: 'success',
      date: '14 Feb 2026, 05:25 PM',
      orderType: 'Pharmacy',
      invoiceUrl: '/invoices/ORD7893.pdf',
      walletUsed: true,
      rewardPoints: 215,
      commission: {
        platform: 215,
        caregiver: 0,
        vendor: 1935
      }
    },
    {
      id: 'TXN123460',
      orderId: 'ORD7894',
      customer: {
        name: 'Vikram Singh',
        avatar: 'VS',
        mobile: '+91 84321 09876'
      },
      paymentMethod: 'Card',
      amount: 1200,
      status: 'pending',
      date: '15 Feb 2026, 09:05 AM',
      orderType: 'Service',
      invoiceUrl: '/invoices/ORD7894.pdf',
      walletUsed: false,
      rewardPoints: 120,
      commission: {
        platform: 120,
        caregiver: 960,
        vendor: 0
      }
    },
    {
      id: 'TXN123461',
      orderId: 'ORD7895',
      customer: {
        name: 'Meera Iyer',
        avatar: 'MI',
        mobile: '+91 73210 98765'
      },
      paymentMethod: 'UPI',
      amount: 265,
      status: 'success',
      date: '15 Feb 2026, 01:35 PM',
      orderType: 'Pharmacy',
      invoiceUrl: '/invoices/ORD7895.pdf',
      walletUsed: false,
      rewardPoints: 26,
      commission: {
        platform: 26.50,
        caregiver: 0,
        vendor: 238.50
      }
    },
    {
      id: 'TXN123462',
      orderId: 'ORD7896',
      customer: {
        name: 'Rahul Verma',
        avatar: 'RV',
        mobile: '+91 92109 87654'
      },
      paymentMethod: 'Card',
      amount: 2500,
      status: 'failed',
      date: '14 Feb 2026, 10:05 AM',
      orderType: 'Service',
      invoiceUrl: '/invoices/ORD7896.pdf',
      walletUsed: false,
      rewardPoints: 0,
      commission: {
        platform: 0,
        caregiver: 0,
        vendor: 0
      },
      failureReason: 'Insufficient funds'
    },
    {
      id: 'TXN123463',
      orderId: 'ORD7897',
      customer: {
        name: 'Anjali Nair',
        avatar: 'AN',
        mobile: '+91 81098 76543'
      },
      paymentMethod: 'UPI',
      amount: 1010,
      status: 'success',
      date: '15 Feb 2026, 11:50 AM',
      orderType: 'Pharmacy',
      invoiceUrl: '/invoices/ORD7897.pdf',
      walletUsed: false,
      rewardPoints: 101,
      commission: {
        platform: 101,
        caregiver: 0,
        vendor: 909
      }
    },
    {
      id: 'TXN123464',
      orderId: 'ORD7898',
      customer: {
        name: 'Karan Malhotra',
        avatar: 'KM',
        mobile: '+91 98765 12345'
      },
      paymentMethod: 'Wallet',
      amount: 3200,
      status: 'success',
      date: '15 Feb 2026, 02:15 PM',
      orderType: 'Service',
      invoiceUrl: '/invoices/ORD7898.pdf',
      walletUsed: true,
      rewardPoints: 320,
      commission: {
        platform: 320,
        caregiver: 2560,
        vendor: 0
      }
    },
    {
      id: 'TXN123465',
      orderId: 'ORD7899',
      customer: {
        name: 'Divya Menon',
        avatar: 'DM',
        mobile: '+91 87654 56789'
      },
      paymentMethod: 'Cash',
      amount: 1500,
      status: 'pending',
      date: '15 Feb 2026, 04:30 PM',
      orderType: 'Service',
      invoiceUrl: '/invoices/ORD7899.pdf',
      walletUsed: false,
      rewardPoints: 150,
      commission: {
        platform: 150,
        caregiver: 1200,
        vendor: 0
      }
    }
  ];

  // Sample commission summary
  const sampleCommissionSummary = {
    platform: 1089.50,
    caregiver: 4600,
    vendor: 3874,
    walletBalance: 15240,
    totalTransactions: 1248
  };

  // API-ready useEffect for fetching data
  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      setPayments(samplePayments);
      
      // Calculate statistics
      const totalRevenue = samplePayments.reduce((sum, p) => sum + (p.status === 'success' ? p.amount : 0), 0);
      const successful = samplePayments.filter(p => p.status === 'success').length;
      const pending = samplePayments.filter(p => p.status === 'pending').length;
      const failed = samplePayments.filter(p => p.status === 'failed').length;
      
      setStats({ totalRevenue, successful, pending, failed });
      setCommissionSummary(sampleCommissionSummary);
      setIsLoading(false);
    }, 500);
  }, []);

  // Filter payments based on search and filters
  const filteredPayments = payments.filter(payment => {
    const matchesSearch = 
      payment.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      payment.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      payment.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      payment.customer.mobile.includes(searchQuery);
    
    const matchesStatus = 
      statusFilter === 'all' || 
      payment.status === statusFilter;
    
    const matchesMethod = 
      methodFilter === 'all' || 
      payment.paymentMethod.toLowerCase() === methodFilter;
    
    return matchesSearch && matchesStatus && matchesMethod;
  });

  // Badge components
  const getPaymentStatusBadge = (status) => {
    const badges = {
      success: { text: 'Success', color: 'bg-green-100 text-green-800', icon: CheckCircle },
      pending: { text: 'Pending', color: 'bg-yellow-100 text-yellow-800', icon: Clock },
      failed: { text: 'Failed', color: 'bg-red-100 text-red-800', icon: XCircle }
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

  const getPaymentMethodBadge = (method) => {
    const methods = {
      'UPI': { icon: IndianRupee, color: 'bg-blue-100 text-blue-800' },
      'Card': { icon: CreditCard, color: 'bg-purple-100 text-purple-800' },
      'Wallet': { icon: Wallet, color: 'bg-green-100 text-green-800' },
      'Cash': { icon: IndianRupee, color: 'bg-yellow-100 text-yellow-800' }
    };
    
    const methodConfig = methods[method] || methods['Cash'];
    const Icon = methodConfig.icon;
    return (
      <span className={`px-3 py-1 ${methodConfig.color} rounded-full text-xs font-medium flex items-center`}>
        <Icon className="w-3 h-3 mr-1.5" />
        {method}
      </span>
    );
  };

  const getOrderTypeBadge = (type) => {
    return (
      <span className={`px-3 py-1 ${
        type === 'Pharmacy' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
      } rounded-full text-xs font-medium`}>
        {type}
      </span>
    );
  };

  // Handlers (API-ready placeholders)
  const handleViewPayment = (payment) => {
    setSelectedPayment(payment);
    setIsDetailsModalOpen(true);
  };

  const handleDownloadInvoice = (invoiceUrl) => {
    console.log('Download invoice:', invoiceUrl);
    // API call: GET /api/invoices/${invoiceUrl}/download
  };

  const handleSendReceipt = (paymentId) => {
    console.log('Send email receipt for payment:', paymentId);
    // API call: POST /api/payments/${paymentId}/send-receipt
  };

  const handleMarkAsPaid = (paymentId) => {
    console.log('Mark payment as paid:', paymentId);
    // API call: PUT /api/payments/${paymentId}/mark-paid
  };

  const handleInitiateRefund = (paymentId) => {
    console.log('Initiate refund for payment:', paymentId);
    // API call: POST /api/payments/${paymentId}/refund
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Page Header */}
      <div className="bg-white shadow-sm px-6 py-4 sticky top-0 z-40 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Payments</h1>
            <p className="text-sm text-gray-500 mt-1">Track transactions and revenue</p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by Order ID or Customer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all w-80"
              />
            </div>

            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="pl-4 pr-8 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none appearance-none bg-white"
              >
                <option value="all">All Statuses</option>
                <option value="success">Success</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
              <Filter className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
            </div>

            <div className="relative">
              <select
                value={methodFilter}
                onChange={(e) => setMethodFilter(e.target.value)}
                className="pl-4 pr-8 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none appearance-none bg-white"
              >
                <option value="all">All Methods</option>
                <option value="upi">UPI</option>
                <option value="card">Card</option>
                <option value="wallet">Wallet</option>
                <option value="cash">Cash on Delivery</option>
              </select>
              <CreditCard className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl shadow-lg p-6 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400 rounded-full opacity-20 -mr-16 -mt-16"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-blue-600 bg-opacity-30 rounded-xl">
                  <IndianRupee className="w-6 h-6" />
                </div>
              </div>
              <p className="text-blue-100 text-sm mb-1">Total Revenue</p>
              <p className="text-4xl font-bold">₹{stats.totalRevenue.toLocaleString()}</p>
              <div className="mt-4 flex items-center text-sm text-blue-100">
                <span>+18.5%</span>
                <span className="mx-2">•</span>
                <span>vs last month</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl shadow-lg p-6 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-400 rounded-full opacity-20 -mr-16 -mt-16"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-green-600 bg-opacity-30 rounded-xl">
                  <CheckCircle className="w-6 h-6" />
                </div>
              </div>
              <p className="text-green-100 text-sm mb-1">Successful Payments</p>
              <p className="text-4xl font-bold">{stats.successful}</p>
              <div className="mt-4 h-1 bg-green-400 rounded-full overflow-hidden">
                <div className="h-full bg-white rounded-full" style={{ width: `${(stats.successful / (stats.successful + stats.pending + stats.failed)) * 100}%` }}></div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white rounded-2xl shadow-lg p-6 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400 rounded-full opacity-20 -mr-16 -mt-16"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-yellow-600 bg-opacity-30 rounded-xl">
                  <Clock className="w-6 h-6" />
                </div>
              </div>
              <p className="text-yellow-100 text-sm mb-1">Pending Payments</p>
              <p className="text-4xl font-bold">{stats.pending}</p>
              <div className="mt-4 h-1 bg-yellow-400 rounded-full overflow-hidden">
                <div className="h-full bg-white rounded-full" style={{ width: `${(stats.pending / (stats.successful + stats.pending + stats.failed)) * 100}%` }}></div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-red-500 to-red-600 text-white rounded-2xl shadow-lg p-6 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-400 rounded-full opacity-20 -mr-16 -mt-16"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-red-600 bg-opacity-30 rounded-xl">
                  <XCircle className="w-6 h-6" />
                </div>
              </div>
              <p className="text-red-100 text-sm mb-1">Failed Payments</p>
              <p className="text-4xl font-bold">{stats.failed}</p>
              <div className="mt-4 h-1 bg-red-400 rounded-full overflow-hidden">
                <div className="h-full bg-white rounded-full" style={{ width: `${(stats.failed / (stats.successful + stats.pending + stats.failed)) * 100}%` }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading payments data...</p>
          </div>
        )}

        {/* Payments Table Card */}
        {!isLoading && (
          <>
            {/* Desktop Table View */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 mb-8 hidden md:block">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-800">Payment Transactions</h2>
                <div className="text-sm text-gray-500">
                  Showing {filteredPayments.length} of {payments.length} transactions
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Transaction ID</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Order ID</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Customer</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Method</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Amount</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredPayments.map((payment) => (
                      <tr key={payment.id} className="hover:bg-gray-50 transition-colors duration-200">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {payment.id}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <Package className="w-4 h-4 text-gray-400 mr-2" />
                            <span className="text-sm font-medium text-gray-900">{payment.orderId}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10">
                              <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
                                {payment.customer.avatar}
                              </div>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{payment.customer.name}</div>
                              <div className="text-xs text-gray-500">{payment.customer.mobile}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getPaymentMethodBadge(payment.paymentMethod)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          ₹{payment.amount.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getPaymentStatusBadge(payment.status)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 text-gray-400 mr-2" />
                            {payment.date}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => handleViewPayment(payment)}
                              className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                              title="View Payment Details"
                            >
                              <Eye className="w-5 h-5 text-blue-600" />
                            </button>
                            <button
                              onClick={() => handleDownloadInvoice(payment.invoiceUrl)}
                              className="p-2 hover:bg-green-50 rounded-lg transition-colors"
                              title="Download Invoice"
                            >
                              <Download className="w-5 h-5 text-green-600" />
                            </button>
                            <button
                              onClick={() => handleSendReceipt(payment.id)}
                              className="p-2 hover:bg-purple-50 rounded-lg transition-colors"
                              title="Send Email Receipt"
                            >
                              <Mail className="w-5 h-5 text-purple-600" />
                            </button>
                            {payment.status === 'pending' && payment.paymentMethod === 'Cash' && (
                              <button
                                onClick={() => handleMarkAsPaid(payment.id)}
                                className="p-2 hover:bg-yellow-50 rounded-lg transition-colors"
                                title="Mark as Paid"
                              >
                                <CheckCircle className="w-5 h-5 text-yellow-600" />
                              </button>
                            )}
                            {payment.status === 'success' && (
                              <div className="relative group">
                                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                  <MoreVertical className="w-5 h-5 text-gray-600" />
                                </button>
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-1 hidden group-hover:block z-10 border border-gray-100">
                                  <button 
                                    onClick={() => handleInitiateRefund(payment.id)}
                                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center"
                                  >
                                    <RefreshCw className="w-4 h-4 mr-2" />
                                    Initiate Refund
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                <div className="text-sm text-gray-700">
                  Showing <span className="font-medium">1</span> to <span className="font-medium">{Math.min(10, filteredPayments.length)}</span> of <span className="font-medium">{filteredPayments.length}</span> results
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

            {/* Mobile Card View */}
            <div className="md:hidden grid grid-cols-1 gap-4 mb-8">
              {filteredPayments.map((payment) => (
                <div key={payment.id} className="bg-white rounded-xl shadow border border-gray-100 overflow-hidden">
                  <div className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-12 w-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold mr-3">
                          {payment.customer.avatar}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{payment.customer.name}</h3>
                          <p className="text-sm text-gray-500">{payment.customer.mobile}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">₹{payment.amount.toLocaleString()}</p>
                        <div className="mt-1 flex justify-end">
                          {getPaymentStatusBadge(payment.status)}
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-xs text-gray-500">Transaction ID</p>
                        <p className="text-sm font-medium text-gray-900">{payment.id.substring(0, 8)}...</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Order ID</p>
                        <p className="text-sm font-medium text-gray-900">{payment.orderId}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Method</p>
                        {getPaymentMethodBadge(payment.paymentMethod)}
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Date</p>
                        <p className="text-sm text-gray-700">{payment.date.split(',')[0]}</p>
                      </div>
                    </div>
                    
                    <div className="mt-4 flex items-center justify-between">
                      {getOrderTypeBadge(payment.orderType)}
                      <button
                        onClick={() => handleViewPayment(payment)}
                        className="px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center"
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Commission & Wallet Overview */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 mb-8">
              <div className="px-6 py-4 border-b border-gray-100">
                <h2 className="text-lg font-bold text-gray-800 flex items-center">
                  <BarChart2 className="w-5 h-5 mr-2 text-blue-600" />
                  Commission & Wallet Summary
                </h2>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <TrendingUp className="w-6 h-6 text-blue-600" />
                      </div>
                      <span className="text-sm font-medium text-blue-600">Platform</span>
                    </div>
                    <p className="text-sm text-gray-500 mb-1">Commission Earned</p>
                    <p className="text-2xl font-bold text-gray-900">₹{commissionSummary.platform.toLocaleString()}</p>
                    <div className="mt-3 flex items-center text-sm text-green-600">
                      <span>+12.5%</span>
                      <span className="mx-1">•</span>
                      <span>vs last month</span>
                    </div>
                  </div>
                  
                  <div className="bg-purple-50 rounded-xl p-5 border border-purple-100">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <User className="w-6 h-6 text-purple-600" />
                      </div>
                      <span className="text-sm font-medium text-purple-600">Caregivers</span>
                    </div>
                    <p className="text-sm text-gray-500 mb-1">Total Payouts</p>
                    <p className="text-2xl font-bold text-gray-900">₹{commissionSummary.caregiver.toLocaleString()}</p>
                    <div className="mt-3 text-sm text-gray-600">
                      <span>{(commissionSummary.caregiver / commissionSummary.totalTransactions).toFixed(0)}%</span>
                      <span className="mx-1">•</span>
                      <span>of total revenue</span>
                    </div>
                  </div>
                  
                  <div className="bg-green-50 rounded-xl p-5 border border-green-100">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <Package className="w-6 h-6 text-green-600" />
                      </div>
                      <span className="text-sm font-medium text-green-600">Vendors</span>
                    </div>
                    <p className="text-sm text-gray-500 mb-1">Vendor Payments</p>
                    <p className="text-2xl font-bold text-gray-900">₹{commissionSummary.vendor.toLocaleString()}</p>
                    <div className="mt-3 text-sm text-gray-600">
                      <span>{(commissionSummary.vendor / commissionSummary.totalTransactions).toFixed(0)}%</span>
                      <span className="mx-1">•</span>
                      <span>of total revenue</span>
                    </div>
                  </div>
                  
                  <div className="bg-yellow-50 rounded-xl p-5 border border-yellow-100">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2 bg-yellow-100 rounded-lg">
                        <Wallet className="w-6 h-6 text-yellow-600" />
                      </div>
                      <span className="text-sm font-medium text-yellow-600">Wallet</span>
                    </div>
                    <p className="text-sm text-gray-500 mb-1">Total Wallet Balance</p>
                    <p className="text-2xl font-bold text-gray-900">₹{commissionSummary.walletBalance.toLocaleString()}</p>
                    <div className="mt-3 text-sm text-gray-600">
                      <span>{commissionSummary.totalTransactions}</span>
                      <span className="mx-1">•</span>
                      <span>active wallets</span>
                    </div>
                  </div>
                </div>
                
                {/* Commission Distribution Chart */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <PieChart className="w-5 h-5 mr-2 text-blue-600" />
                    Revenue Distribution
                  </h3>
                  
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="relative w-64 h-64">
                      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-blue-600" 
                           style={{ clipPath: 'polygon(50% 50%, 100% 50%, 100% 100%, 50% 100%)' }}></div>
                      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-400 to-purple-600" 
                           style={{ clipPath: 'polygon(0% 50%, 50% 50%, 50% 100%, 0% 100%)' }}></div>
                      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-green-400 to-green-600" 
                           style={{ clipPath: 'polygon(50% 0%, 100% 0%, 100% 50%, 50% 50%)' }}></div>
                      
                      <div className="absolute inset-8 bg-white rounded-full flex items-center justify-center">
                        <div className="text-center">
                          <p className="text-2xl font-bold text-gray-800">₹{stats.totalRevenue.toLocaleString()}</p>
                          <p className="text-sm text-gray-500">Total Revenue</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex-1 space-y-4">
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-blue-500 rounded-full mr-3"></div>
                        <span className="text-sm font-medium text-gray-700 flex-1">Platform Commission</span>
                        <span className="text-sm font-bold text-gray-900">{((commissionSummary.platform / stats.totalRevenue) * 100).toFixed(1)}%</span>
                      </div>
                      
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-purple-500 rounded-full mr-3"></div>
                        <span className="text-sm font-medium text-gray-700 flex-1">Caregiver Payouts</span>
                        <span className="text-sm font-bold text-gray-900">{((commissionSummary.caregiver / stats.totalRevenue) * 100).toFixed(1)}%</span>
                      </div>
                      
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-green-500 rounded-full mr-3"></div>
                        <span className="text-sm font-medium text-gray-700 flex-1">Vendor Payments</span>
                        <span className="text-sm font-bold text-gray-900">{((commissionSummary.vendor / stats.totalRevenue) * 100).toFixed(1)}%</span>
                      </div>
                      
                      <div className="pt-4 border-t border-gray-200">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-gray-700">Total Transactions</span>
                          <span className="text-lg font-bold text-gray-900">{commissionSummary.totalTransactions}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                          <div 
                            className="h-full bg-blue-600 rounded-full transition-all duration-500"
                            style={{ width: `${(commissionSummary.totalTransactions / 1500) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </main>

      {/* Payment Details Modal */}
      {isDetailsModalOpen && selectedPayment && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={() => setIsDetailsModalOpen(false)}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-6 rounded-t-2xl flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Payment Details</h2>
                <p className="text-blue-100 mt-1">Complete transaction information</p>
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

            {/* Payment Content */}
            <div className="px-8 py-6">
              {/* Payment Header */}
              <div className="bg-blue-50 rounded-xl p-6 mb-6 border border-blue-100">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{selectedPayment.id}</h3>
                    <div className="flex items-center space-x-4 mt-2">
                      <div className="flex items-center text-gray-600">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span>{selectedPayment.date}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Package className="w-4 h-4 mr-2" />
                        <span>{selectedPayment.orderType} Order</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    {getPaymentStatusBadge(selectedPayment.status)}
                    {getPaymentMethodBadge(selectedPayment.paymentMethod)}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Payment Information */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <CreditCard className="w-5 h-5 mr-2 text-blue-600" />
                    Payment Information
                  </h4>
                  <div className="bg-gray-50 rounded-xl p-5 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Transaction ID</p>
                        <p className="text-gray-900 font-mono font-medium">{selectedPayment.id}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Order ID</p>
                        <p className="text-gray-900 font-mono font-medium">{selectedPayment.orderId}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Payment Method</p>
                        <div className="mt-1">
                          {getPaymentMethodBadge(selectedPayment.paymentMethod)}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Amount Paid</p>
                        <p className="text-2xl font-bold text-gray-900">₹{selectedPayment.amount.toLocaleString()}</p>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Payment Status</p>
                      <div className="mt-1">
                        {getPaymentStatusBadge(selectedPayment.status)}
                        {selectedPayment.status === 'failed' && (
                          <p className="text-sm text-red-600 mt-2">
                            <span className="font-medium">Reason:</span> {selectedPayment.failureReason}
                          </p>
                        )}
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Date & Time</p>
                      <p className="text-gray-900">{selectedPayment.date}</p>
                    </div>
                  </div>
                </div>

                {/* Customer Information */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <User className="w-5 h-5 mr-2 text-blue-600" />
                    Customer Information
                  </h4>
                  <div className="bg-gray-50 rounded-xl p-5">
                    <div className="flex items-center mb-5">
                      <div className="h-16 w-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold mr-4">
                        {selectedPayment.customer.avatar}
                      </div>
                      <div>
                        <h5 className="text-xl font-bold text-gray-900">{selectedPayment.customer.name}</h5>
                        <div className="flex items-center text-gray-600 mt-1">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                          <span>{selectedPayment.customer.mobile}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Order Type</p>
                        <div className="mt-1">
                          {getOrderTypeBadge(selectedPayment.orderType)}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Wallet Used</p>
                        <div className="mt-1 flex items-center">
                          {selectedPayment.walletUsed ? (
                            <>
                              <Shield className="w-5 h-5 text-green-600 mr-2" />
                              <span className="text-sm font-medium text-green-700">Yes - Reward Points Applied</span>
                            </>
                          ) : (
                            <span className="text-sm text-gray-600">No wallet used for this transaction</span>
                          )}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Reward Points</p>
                        <p className="text-lg font-bold text-gray-900">{selectedPayment.rewardPoints} points earned</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Invoice & Receipts */}
                <div className="lg:col-span-2">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-blue-600" />
                    Invoice & Receipts
                  </h4>
                  <div className="bg-gray-50 rounded-xl p-5">
                    <div className="flex items-center justify-between flex-wrap gap-4">
                      <div className="flex items-center">
                        <FileText className="w-12 h-12 text-blue-600 bg-blue-100 p-2 rounded-lg" />
                        <div className="ml-4">
                          <p className="text-sm text-gray-500">Invoice Number</p>
                          <p className="text-lg font-bold text-gray-900">{selectedPayment.orderId.replace('ORD', 'INV-')}</p>
                        </div>
                      </div>
                      
                      <div className="flex space-x-3">
                        <button
                          onClick={() => handleDownloadInvoice(selectedPayment.invoiceUrl)}
                          className="flex items-center px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          <Download className="w-5 h-5 mr-2" />
                          Download Invoice (PDF)
                        </button>
                        <button
                          onClick={() => handleSendReceipt(selectedPayment.id)}
                          className="flex items-center px-5 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                        >
                          <Mail className="w-5 h-5 mr-2" />
                          Email Receipt
                        </button>
                      </div>
                    </div>
                    
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <h5 className="text-sm font-semibold text-gray-700 mb-3">Commission Breakdown</h5>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="bg-white p-4 rounded-lg border border-gray-200">
                          <p className="text-xs text-gray-500 mb-1">Platform Commission</p>
                          <p className="text-lg font-bold text-blue-600">₹{selectedPayment.commission.platform.toFixed(2)}</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg border border-gray-200">
                          <p className="text-xs text-gray-500 mb-1">Caregiver Payout</p>
                          <p className="text-lg font-bold text-purple-600">₹{selectedPayment.commission.caregiver.toFixed(2)}</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg border border-gray-200">
                          <p className="text-xs text-gray-500 mb-1">Vendor Payment</p>
                          <p className="text-lg font-bold text-green-600">₹{selectedPayment.commission.vendor.toFixed(2)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end space-x-3 pt-6 border-t border-gray-200">
                <button 
                  onClick={() => setIsDetailsModalOpen(false)}
                  className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
                {selectedPayment.status === 'success' && (
                  <button 
                    onClick={() => handleInitiateRefund(selectedPayment.id)}
                    className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center"
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Initiate Refund
                  </button>
                )}
                {selectedPayment.status === 'pending' && selectedPayment.paymentMethod === 'Cash' && (
                  <button 
                    onClick={() => handleMarkAsPaid(selectedPayment.id)}
                    className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Mark as Paid
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payments;