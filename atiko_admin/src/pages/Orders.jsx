// src/pages/Orders.jsx
import { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  FileText, 
  Package, 
  Truck, 
  CheckCircle, 
  XCircle, 
  Download, 
  Eye, 
  Edit2, 
  UserPlus, 
  CreditCard, 
  MapPin, 
  Clock, 
  Phone, 
  MessageSquare, 
  Star, 
  AlertTriangle, 
  RefreshCw, 
  Calendar, 
  ChevronLeft, 
  ChevronRight, 
  MoreVertical,
  Plus,
  Shield
} from 'lucide-react';

const Orders = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [orderTypeFilter, setOrderTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [refundReason, setRefundReason] = useState('');

  // API-ready state structure
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({
    totalOrders: 0,
    pending: 0,
    delivered: 0,
    revenue: 0
  });

  // Sample order data
  const sampleOrders = [
    {
      id: 'ORD7890',
      customer: {
        name: 'Rajesh Kumar',
        avatar: 'RK',
        mobile: '+91 98765 43210',
        email: 'rajesh.kumar@example.com',
        address: '123 MG Road, Bangalore, Karnataka',
        gpsLocation: '2.5 km away'
      },
      orderType: 'Pharmacy',
      prescription: {
        status: 'uploaded',
        fileUrl: '/prescriptions/rajesh_kumar.pdf',
        verified: true
      },
      orderDate: '15 Feb 2026, 10:30 AM',
      paymentStatus: 'paid',
      orderStatus: 'delivered',
      items: [
        { name: 'Paracetamol 500mg', quantity: 2, price: 45, total: 90 },
        { name: 'Vitamin D3 1000IU', quantity: 1, price: 280, total: 280 },
        { name: 'Cetirizine 10mg', quantity: 1, price: 65, total: 65 }
      ],
      totalAmount: 435,
      delivery: {
        executive: 'Delivery Boy 1',
        status: 'delivered',
        otp: '8472',
        deliveredAt: '15 Feb 2026, 02:15 PM'
      },
      payment: {
        method: 'UPI',
        status: 'paid',
        invoiceUrl: '/invoices/ORD7890.pdf'
      },
      refund: {
        status: 'none',
        reason: '',
        processedAt: null
      }
    },
    {
      id: 'ORD7891',
      customer: {
        name: 'Priya Sharma',
        avatar: 'PS',
        mobile: '+91 87654 32109',
        email: 'priya.sharma@example.com',
        address: '45 Park Street, Kolkata, West Bengal',
        gpsLocation: '1.8 km away'
      },
      orderType: 'Pharmacy',
      prescription: {
        status: 'uploaded',
        fileUrl: '/prescriptions/priya_sharma.jpg',
        verified: false
      },
      orderDate: '15 Feb 2026, 11:15 AM',
      paymentStatus: 'paid',
      orderStatus: 'packed',
      items: [
        { name: 'Amoxicillin 250mg', quantity: 2, price: 120, total: 240 },
        { name: 'Omeprazole 20mg', quantity: 1, price: 95, total: 95 }
      ],
      totalAmount: 335,
      delivery: {
        executive: null,
        status: 'pending',
        otp: null,
        deliveredAt: null
      },
      payment: {
        method: 'Card',
        status: 'paid',
        invoiceUrl: '/invoices/ORD7891.pdf'
      },
      refund: {
        status: 'none',
        reason: '',
        processedAt: null
      }
    },
    {
      id: 'ORD7892',
      customer: {
        name: 'Amit Patel',
        avatar: 'AP',
        mobile: '+91 76543 21098',
        email: 'amit.patel@example.com',
        address: '78 SG Highway, Ahmedabad, Gujarat',
        gpsLocation: '3.2 km away'
      },
      orderType: 'Service',
      prescription: {
        status: 'not_required',
        fileUrl: null,
        verified: true
      },
      orderDate: '14 Feb 2026, 03:45 PM',
      paymentStatus: 'paid',
      orderStatus: 'delivered',
      items: [
        { name: 'Elder Care Service', quantity: 1, price: 1800, total: 1800, duration: '8 hours' }
      ],
      totalAmount: 1800,
      delivery: {
        executive: 'Ramesh Patel',
        status: 'delivered',
        otp: '5631',
        deliveredAt: '14 Feb 2026, 06:30 PM'
      },
      payment: {
        method: 'Cash',
        status: 'paid',
        invoiceUrl: '/invoices/ORD7892.pdf'
      },
      refund: {
        status: 'none',
        reason: '',
        processedAt: null
      }
    },
    {
      id: 'ORD7893',
      customer: {
        name: 'Sneha Reddy',
        avatar: 'SR',
        mobile: '+91 95432 10987',
        email: 'sneha.reddy@example.com',
        address: '56 Jubilee Hills, Hyderabad, Telangana',
        gpsLocation: '0.9 km away'
      },
      orderType: 'Pharmacy',
      prescription: {
        status: 'uploaded',
        fileUrl: '/prescriptions/sneha_reddy.pdf',
        verified: true
      },
      orderDate: '14 Feb 2026, 05:20 PM',
      paymentStatus: 'paid',
      orderStatus: 'out_for_delivery',
      items: [
        { name: 'Insulin Glargine', quantity: 1, price: 1450, total: 1450 },
        { name: 'Glucose Monitor', quantity: 1, price: 700, total: 700 }
      ],
      totalAmount: 2150,
      delivery: {
        executive: 'Delivery Boy 2',
        status: 'out_for_delivery',
        otp: '9245',
        deliveredAt: null
      },
      payment: {
        method: 'Wallet',
        status: 'paid',
        invoiceUrl: '/invoices/ORD7893.pdf'
      },
      refund: {
        status: 'none',
        reason: '',
        processedAt: null
      }
    },
    {
      id: 'ORD7894',
      customer: {
        name: 'Vikram Singh',
        avatar: 'VS',
        mobile: '+91 84321 09876',
        email: 'vikram.singh@example.com',
        address: '23 Connaught Place, Delhi',
        gpsLocation: '4.1 km away'
      },
      orderType: 'Service',
      prescription: {
        status: 'not_required',
        fileUrl: null,
        verified: true
      },
      orderDate: '15 Feb 2026, 09:00 AM',
      paymentStatus: 'pending',
      orderStatus: 'confirmed',
      items: [
        { name: 'Physiotherapy Session', quantity: 1, price: 1200, total: 1200, duration: '1 hour' }
      ],
      totalAmount: 1200,
      delivery: {
        executive: 'Dr. Meera Iyer',
        status: 'pending',
        otp: null,
        deliveredAt: null
      },
      payment: {
        method: 'Card',
        status: 'pending',
        invoiceUrl: '/invoices/ORD7894.pdf'
      },
      refund: {
        status: 'none',
        reason: '',
        processedAt: null
      }
    },
    {
      id: 'ORD7895',
      customer: {
        name: 'Meera Iyer',
        avatar: 'MI',
        mobile: '+91 73210 98765',
        email: 'meera.iyer@example.com',
        address: '89 Anna Salai, Chennai, Tamil Nadu',
        gpsLocation: '1.5 km away'
      },
      orderType: 'Pharmacy',
      prescription: {
        status: 'not_required',
        fileUrl: null,
        verified: true
      },
      orderDate: '15 Feb 2026, 01:30 PM',
      paymentStatus: 'paid',
      orderStatus: 'pending',
      items: [
        { name: 'Cetirizine 10mg', quantity: 2, price: 65, total: 130 },
        { name: 'Paracetamol 500mg', quantity: 3, price: 45, total: 135 }
      ],
      totalAmount: 265,
      delivery: {
        executive: null,
        status: 'pending',
        otp: null,
        deliveredAt: null
      },
      payment: {
        method: 'UPI',
        status: 'paid',
        invoiceUrl: '/invoices/ORD7895.pdf'
      },
      refund: {
        status: 'none',
        reason: '',
        processedAt: null
      }
    },
    {
      id: 'ORD7896',
      customer: {
        name: 'Rahul Verma',
        avatar: 'RV',
        mobile: '+91 92109 87654',
        email: 'rahul.verma@example.com',
        address: '67 Linking Road, Mumbai, Maharashtra',
        gpsLocation: '2.8 km away'
      },
      orderType: 'Service',
      prescription: {
        status: 'uploaded',
        fileUrl: '/prescriptions/rahul_verma.pdf',
        verified: false
      },
      orderDate: '14 Feb 2026, 10:00 AM',
      paymentStatus: 'paid',
      orderStatus: 'cancelled',
      items: [
        { name: 'Nursing Service', quantity: 1, price: 2500, total: 2500, duration: '4 hours' }
      ],
      totalAmount: 2500,
      delivery: {
        executive: null,
        status: 'cancelled',
        otp: null,
        deliveredAt: null
      },
      payment: {
        method: 'Refunded',
        status: 'refunded',
        invoiceUrl: '/invoices/ORD7896.pdf'
      },
      refund: {
        status: 'processed',
        reason: 'Customer cancelled due to emergency',
        processedAt: '14 Feb 2026, 11:30 AM'
      }
    },
    {
      id: 'ORD7897',
      customer: {
        name: 'Anjali Nair',
        avatar: 'AN',
        mobile: '+91 81098 76543',
        email: 'anjali.nair@example.com',
        address: '34 Marine Drive, Kochi, Kerala',
        gpsLocation: '1.2 km away'
      },
      orderType: 'Pharmacy',
      prescription: {
        status: 'uploaded',
        fileUrl: '/prescriptions/anjali_nair.jpg',
        verified: true
      },
      orderDate: '15 Feb 2026, 11:45 AM',
      paymentStatus: 'paid',
      orderStatus: 'confirmed',
      items: [
        { name: 'Vitamin D3 1000IU', quantity: 2, price: 280, total: 560 },
        { name: 'Omega-3 Capsules', quantity: 1, price: 450, total: 450 }
      ],
      totalAmount: 1010,
      delivery: {
        executive: null,
        status: 'pending',
        otp: null,
        deliveredAt: null
      },
      payment: {
        method: 'Card',
        status: 'paid',
        invoiceUrl: '/invoices/ORD7897.pdf'
      },
      refund: {
        status: 'requested',
        reason: 'Wrong medicine delivered',
        processedAt: null
      }
    }
  ];

  // API-ready useEffect for fetching data
  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      setOrders(sampleOrders);
      
      // Calculate statistics
      const totalOrders = sampleOrders.length;
      const pending = sampleOrders.filter(o => o.orderStatus === 'pending' || o.orderStatus === 'confirmed').length;
      const delivered = sampleOrders.filter(o => o.orderStatus === 'delivered').length;
      const revenue = sampleOrders.reduce((sum, order) => sum + order.totalAmount, 0);
      
      setStats({ totalOrders, pending, delivered, revenue });
      setIsLoading(false);
    }, 500);
  }, []);

  // Filter orders based on search and filters
  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.mobile.includes(searchQuery);
    
    const matchesOrderType = 
      orderTypeFilter === 'all' || 
      order.orderType.toLowerCase() === orderTypeFilter;
    
    const matchesStatus = 
      statusFilter === 'all' || 
      order.orderStatus === statusFilter;
    
    return matchesSearch && matchesOrderType && matchesStatus;
  });

  // Badge components
  const getOrderStatusBadge = (status) => {
    const badges = {
      pending: { text: 'Pending', color: 'bg-yellow-100 text-yellow-800', dot: 'bg-yellow-500' },
      confirmed: { text: 'Confirmed', color: 'bg-blue-100 text-blue-800', dot: 'bg-blue-500' },
      packed: { text: 'Packed', color: 'bg-indigo-100 text-indigo-800', dot: 'bg-indigo-500' },
      out_for_delivery: { text: 'Out for Delivery', color: 'bg-purple-100 text-purple-800', dot: 'bg-purple-500' },
      delivered: { text: 'Delivered', color: 'bg-green-100 text-green-800', dot: 'bg-green-500' },
      cancelled: { text: 'Cancelled', color: 'bg-red-100 text-red-800', dot: 'bg-red-500' }
    };
    
    const badge = badges[status];
    return (
      <span className={`px-3 py-1 ${badge.color} rounded-full text-xs font-medium flex items-center`}>
        <span className={`w-2 h-2 ${badge.dot} rounded-full mr-2`}></span>
        {badge.text}
      </span>
    );
  };

  const getPaymentBadge = (status) => {
    const badges = {
      paid: { text: 'Paid', color: 'bg-green-100 text-green-800', icon: CheckCircle },
      pending: { text: 'Pending', color: 'bg-yellow-100 text-yellow-800', icon: Clock },
      refunded: { text: 'Refunded', color: 'bg-red-100 text-red-800', icon: XCircle }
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

  const getPrescriptionBadge = (prescription) => {
    if (prescription.status === 'not_required') {
      return (
        <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-medium flex items-center">
          <CheckCircle className="w-3 h-3 mr-1.5 text-gray-500" />
          Not Required
        </span>
      );
    }
    
    return (
      <span className={`px-3 py-1 ${
        prescription.verified ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
      } rounded-full text-xs font-medium flex items-center`}>
        <FileText className="w-3 h-3 mr-1.5" />
        {prescription.verified ? 'Verified' : 'Pending'}
      </span>
    );
  };

  const getOrderTypeBadge = (type) => {
    return (
      <span className={`px-3 py-1 ${
        type === 'Pharmacy' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
      } rounded-full text-xs font-medium flex items-center`}>
        {type === 'Pharmacy' ? <Package className="w-3 h-3 mr-1.5" /> : <Truck className="w-3 h-3 mr-1.5" />}
        {type}
      </span>
    );
  };

  // Handlers (API-ready placeholders)
  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setIsDetailsModalOpen(true);
  };

  const handleVerifyPrescription = (orderId) => {
    console.log('Verify prescription for order:', orderId);
    // API call: PUT /api/orders/${orderId}/verify-prescription
  };

  const handleAssignDelivery = (orderId) => {
    console.log('Assign delivery executive for order:', orderId);
    // API call: PUT /api/orders/${orderId}/assign-delivery
  };

  const handleUpdateStatus = (orderId, newStatus) => {
    console.log('Update order status:', orderId, 'to:', newStatus);
    // API call: PUT /api/orders/${orderId}/status
  };

  const handleDownloadInvoice = (invoiceUrl) => {
    console.log('Download invoice:', invoiceUrl);
    // API call: GET /api/invoices/${invoiceUrl}/download
  };

  const handleInitiateRefund = (orderId, reason) => {
    console.log('Initiate refund for order:', orderId, 'Reason:', reason);
    // API call: POST /api/orders/${orderId}/refund with { reason }
  };

  const handleApproveRefund = (orderId) => {
    console.log('Approve refund for order:', orderId);
    // API call: PUT /api/orders/${orderId}/refund/approve
  };

  const handleRejectRefund = (orderId) => {
    console.log('Reject refund for order:', orderId);
    // API call: PUT /api/orders/${orderId}/refund/reject
  };

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Page Header */}
      <div className="bg-white shadow-sm px-6 py-4 sticky top-0 z-40 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Orders</h1>
            <p className="text-sm text-gray-500 mt-1">Manage pharmacy and service orders</p>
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
                value={orderTypeFilter}
                onChange={(e) => setOrderTypeFilter(e.target.value)}
                className="pl-4 pr-8 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none appearance-none bg-white"
              >
                <option value="all">All Order Types</option>
                <option value="pharmacy">Pharmacy Orders</option>
                <option value="service">Service Orders</option>
              </select>
              <Filter className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
            </div>

            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="pl-4 pr-8 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none appearance-none bg-white"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="packed">Packed</option>
                <option value="out_for_delivery">Out for Delivery</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
              <Package className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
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
                <p className="text-sm text-gray-500">Total Orders</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stats.totalOrders}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-xl">
                <Package className="w-6 h-6 text-blue-600" />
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
                <p className="text-sm text-gray-500">Pending Orders</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stats.pending}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-xl">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-yellow-600 text-sm">
              <span>Action Required</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Delivered Today</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stats.delivered}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-xl">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-green-600 text-sm">
              <span>Successfully Delivered</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Revenue Today</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">₹{stats.revenue.toLocaleString()}</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-xl">
                <CreditCard className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-purple-600 text-sm">
              <span>+18.5%</span>
              <span className="ml-2">Growth</span>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading orders data...</p>
          </div>
        )}

        {/* Orders Table Card */}
        {!isLoading && (
          <>
            {/* Desktop Table View */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 mb-8 hidden md:block">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-800">Orders List</h2>
                <div className="text-sm text-gray-500">
                  Showing {filteredOrders.length} of {orders.length} orders
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Order ID</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Customer</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Type</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Prescription</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Order Date</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Payment</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-gray-50 transition-colors duration-200">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {order.id}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10">
                              <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
                                {order.customer.avatar}
                              </div>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{order.customer.name}</div>
                              <div className="text-xs text-gray-500">{order.customer.mobile}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getOrderTypeBadge(order.orderType)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getPrescriptionBadge(order.prescription)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 text-gray-400 mr-2" />
                            {order.orderDate}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getPaymentBadge(order.payment.status)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getOrderStatusBadge(order.orderStatus)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => handleViewOrder(order)}
                              className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                              title="View Order Details"
                            >
                              <Eye className="w-5 h-5 text-blue-600" />
                            </button>
                            {order.prescription.status === 'uploaded' && !order.prescription.verified && (
                              <button
                                onClick={() => handleVerifyPrescription(order.id)}
                                className="p-2 hover:bg-green-50 rounded-lg transition-colors"
                                title="Verify Prescription"
                              >
                                <CheckCircle className="w-5 h-5 text-green-600" />
                              </button>
                            )}
                            {!order.delivery.executive && order.orderStatus !== 'cancelled' && (
                              <button
                                onClick={() => handleAssignDelivery(order.id)}
                                className="p-2 hover:bg-purple-50 rounded-lg transition-colors"
                                title="Assign Delivery Executive"
                              >
                                <UserPlus className="w-5 h-5 text-purple-600" />
                              </button>
                            )}
                            <div className="relative group">
                              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                <MoreVertical className="w-5 h-5 text-gray-600" />
                              </button>
                              <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg py-1 hidden group-hover:block z-10 border border-gray-100">
                                <button 
                                  onClick={() => handleUpdateStatus(order.id, 'confirmed')}
                                  className={`w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center ${
                                    order.orderStatus !== 'pending' && 'opacity-50 cursor-not-allowed'
                                  }`}
                                  disabled={order.orderStatus !== 'pending'}
                                >
                                  <CheckCircle className="w-4 h-4 mr-2 text-blue-600" />
                                  Confirm Order
                                </button>
                                <button 
                                  onClick={() => handleUpdateStatus(order.id, 'packed')}
                                  className={`w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center ${
                                    order.orderStatus !== 'confirmed' && 'opacity-50 cursor-not-allowed'
                                  }`}
                                  disabled={order.orderStatus !== 'confirmed'}
                                >
                                  <Package className="w-4 h-4 mr-2 text-indigo-600" />
                                  Mark as Packed
                                </button>
                                <button 
                                  onClick={() => handleUpdateStatus(order.id, 'out_for_delivery')}
                                  className={`w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center ${
                                    order.orderStatus !== 'packed' && 'opacity-50 cursor-not-allowed'
                                  }`}
                                  disabled={order.orderStatus !== 'packed'}
                                >
                                  <Truck className="w-4 h-4 mr-2 text-purple-600" />
                                  Out for Delivery
                                </button>
                                <button 
                                  onClick={() => handleUpdateStatus(order.id, 'delivered')}
                                  className={`w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center ${
                                    order.orderStatus !== 'out_for_delivery' && 'opacity-50 cursor-not-allowed'
                                  }`}
                                  disabled={order.orderStatus !== 'out_for_delivery'}
                                >
                                  <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
                                  Mark as Delivered
                                </button>
                                <button 
                                  onClick={() => handleDownloadInvoice(order.payment.invoiceUrl)}
                                  className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center"
                                >
                                  <Download className="w-4 h-4 mr-2 text-blue-600" />
                                  Download Invoice
                                </button>
                                {(order.refund.status === 'none' || order.refund.status === 'rejected') && (
                                  <button 
                                    onClick={() => {
                                      setSelectedOrder(order);
                                      document.getElementById('refundModal')?.showModal();
                                    }}
                                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center"
                                  >
                                    <AlertTriangle className="w-4 h-4 mr-2" />
                                    Initiate Refund
                                  </button>
                                )}
                              </div>
                            </div>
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
                  Showing <span className="font-medium">1</span> to <span className="font-medium">{Math.min(10, filteredOrders.length)}</span> of <span className="font-medium">{filteredOrders.length}</span> results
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
              {filteredOrders.map((order) => (
                <div key={order.id} className="bg-white rounded-xl shadow border border-gray-100 overflow-hidden">
                  <div className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-12 w-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold mr-3">
                          {order.customer.avatar}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{order.customer.name}</h3>
                          <p className="text-sm text-gray-500">{order.customer.mobile}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">{order.id}</p>
                        <div className="mt-1 flex justify-end">
                          {getOrderStatusBadge(order.orderStatus)}
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-xs text-gray-500">Order Type</p>
                        <p className="text-sm font-medium text-gray-900">{order.orderType}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Amount</p>
                        <p className="text-sm font-medium text-gray-900">₹{order.totalAmount.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Date</p>
                        <p className="text-sm text-gray-700">{order.orderDate.split(',')[0]}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Payment</p>
                        {getPaymentBadge(order.payment.status)}
                      </div>
                    </div>
                    
                    <div className="mt-4 flex items-center justify-between">
                      {getPrescriptionBadge(order.prescription)}
                      <button
                        onClick={() => handleViewOrder(order)}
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
          </>
        )}
      </main>

      {/* Order Details Modal */}
      {isDetailsModalOpen && selectedOrder && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={() => setIsDetailsModalOpen(false)}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-6 rounded-t-2xl flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Order Details</h2>
                <p className="text-blue-100 mt-1">Complete order information and management</p>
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

            {/* Order Content */}
            <div className="px-8 py-6">
              {/* Order Header */}
              <div className="bg-blue-50 rounded-xl p-6 mb-6 border border-blue-100">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{selectedOrder.id}</h3>
                    <div className="flex items-center space-x-4 mt-2">
                      <div className="flex items-center text-gray-600">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span>{selectedOrder.orderDate}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Package className="w-4 h-4 mr-2" />
                        <span>{selectedOrder.orderType} Order</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    {getOrderStatusBadge(selectedOrder.orderStatus)}
                    {getPaymentBadge(selectedOrder.payment.status)}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Customer Details */}
                <div className="lg:col-span-1">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <UserPlus className="w-5 h-5 mr-2 text-blue-600" />
                    Customer Details
                  </h4>
                  <div className="bg-gray-50 rounded-xl p-5">
                    <div className="flex items-center mb-5">
                      <div className="h-16 w-16 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold mr-4">
                        {selectedOrder.customer.avatar}
                      </div>
                      <div>
                        <h5 className="text-xl font-bold text-gray-900">{selectedOrder.customer.name}</h5>
                        <div className="flex items-center text-gray-600 mt-1">
                          <Phone className="w-4 h-4 mr-2" />
                          <span>{selectedOrder.customer.mobile}</span>
                        </div>
                        <div className="flex items-center text-gray-600 mt-1">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                          <span>{selectedOrder.customer.email}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Address</p>
                        <p className="text-gray-900">{selectedOrder.customer.address}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Location</p>
                        <div className="flex items-center text-blue-600">
                          <MapPin className="w-4 h-4 mr-2" />
                          <span>{selectedOrder.customer.gpsLocation}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="lg:col-span-2">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <Package className="w-5 h-5 mr-2 text-blue-600" />
                    Order Items
                  </h4>
                  <div className="bg-gray-50 rounded-xl p-5">
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead>
                          <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Item</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Quantity</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Price</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Total</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {selectedOrder.items.map((item, index) => (
                            <tr key={index}>
                              <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                                {item.name}
                                {item.duration && (
                                  <span className="block text-xs text-gray-500 mt-1">Duration: {item.duration}</span>
                                )}
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">{item.quantity}</td>
                              <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">₹{item.price.toLocaleString()}</td>
                              <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">₹{item.total.toLocaleString()}</td>
                            </tr>
                          ))}
                        </tbody>
                        <tfoot>
                          <tr className="bg-gray-100">
                            <td colSpan="3" className="px-4 py-3 text-right text-sm font-bold text-gray-900">Total Amount:</td>
                            <td className="px-4 py-3 text-sm font-bold text-gray-900">₹{selectedOrder.totalAmount.toLocaleString()}</td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                    
                    {/* Prescription Section */}
                    {selectedOrder.prescription.status === 'uploaded' && (
                      <div className="mt-5 pt-5 border-t border-gray-200">
                        <h5 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
                          <FileText className="w-4 h-4 mr-2 text-blue-600" />
                          Prescription Details
                        </h5>
                        <div className="flex items-center space-x-4">
                          <div className="flex-shrink-0 h-16 w-16 bg-blue-50 rounded-lg flex items-center justify-center">
                            <FileText className="w-8 h-8 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">Prescription Uploaded</p>
                            <p className="text-sm text-gray-600">{selectedOrder.prescription.fileUrl.split('/').pop()}</p>
                          </div>
                          <div>
                            {getPrescriptionBadge(selectedOrder.prescription)}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Delivery Details */}
                <div className="lg:col-span-1">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <Truck className="w-5 h-5 mr-2 text-blue-600" />
                    Delivery Details
                  </h4>
                  <div className="bg-gray-50 rounded-xl p-5">
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Delivery Executive</p>
                        <p className="text-lg font-semibold text-gray-900">
                          {selectedOrder.delivery.executive || 'Not Assigned'}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Delivery Status</p>
                        <div className="mt-1">
                          {getOrderStatusBadge(selectedOrder.delivery.status)}
                        </div>
                      </div>
                      {selectedOrder.delivery.otp && (
                        <div>
                          <p className="text-sm text-gray-500 mb-1">Delivery OTP</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-lg font-mono text-lg">
                              {selectedOrder.delivery.otp}
                            </span>
                            <Shield className="w-5 h-5 text-blue-600" title="OTP Verified" />
                          </div>
                        </div>
                      )}
                      {selectedOrder.delivery.deliveredAt && (
                        <div>
                          <p className="text-sm text-gray-500 mb-1">Delivered At</p>
                          <p className="text-gray-900">{selectedOrder.delivery.deliveredAt}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Payment Details */}
                <div className="lg:col-span-2">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <CreditCard className="w-5 h-5 mr-2 text-blue-600" />
                    Payment Details
                  </h4>
                  <div className="bg-gray-50 rounded-xl p-5">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Payment Method</p>
                        <p className="text-lg font-semibold text-gray-900">{selectedOrder.payment.method}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Payment Status</p>
                        <div className="mt-1">
                          {getPaymentBadge(selectedOrder.payment.status)}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Invoice Number</p>
                        <p className="text-lg font-semibold text-gray-900">{selectedOrder.id.replace('ORD', 'INV-')}</p>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => handleDownloadInvoice(selectedOrder.payment.invoiceUrl)}
                      className="flex items-center px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Download className="w-5 h-5 mr-2" />
                      Download Invoice (PDF)
                    </button>
                  </div>
                </div>

                {/* Refund & Return Section */}
                <div className="lg:col-span-3">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                    <AlertTriangle className="w-5 h-5 mr-2 text-red-600" />
                    Refund & Return
                  </h4>
                  <div className="bg-gray-50 rounded-xl p-5">
                    {selectedOrder.refund.status === 'none' ? (
                      <div className="text-center py-8">
                        <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                          <CheckCircle className="w-8 h-8 text-green-600" />
                        </div>
                        <h5 className="text-lg font-semibold text-gray-900">No Refund Requested</h5>
                        <p className="text-gray-600 mt-2">This order has no pending refund requests</p>
                        <button
                          onClick={() => {
                            setIsDetailsModalOpen(false);
                            document.getElementById('refundModal')?.showModal();
                          }}
                          className="mt-4 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                        >
                          Initiate Refund
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-gray-500 mb-1">Refund Status</p>
                            <span className={`px-4 py-2 rounded-lg text-sm font-medium ${
                              selectedOrder.refund.status === 'requested' ? 'bg-yellow-100 text-yellow-800' :
                              selectedOrder.refund.status === 'approved' ? 'bg-blue-100 text-blue-800' :
                              selectedOrder.refund.status === 'rejected' ? 'bg-red-100 text-red-800' :
                              'bg-green-100 text-green-800'
                            }`}>
                              {selectedOrder.refund.status.charAt(0).toUpperCase() + selectedOrder.refund.status.slice(1)}
                            </span>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500 mb-1">Requested Date</p>
                            <p className="text-gray-900">{selectedOrder.orderDate}</p>
                          </div>
                        </div>
                        
                        <div>
                          <p className="text-sm text-gray-500 mb-1">Reason</p>
                          <p className="text-gray-900 bg-white p-3 rounded-lg border border-gray-200">
                            {selectedOrder.refund.reason || 'No reason provided'}
                          </p>
                        </div>
                        
                        {selectedOrder.refund.status === 'requested' && (
                          <div className="flex items-center space-x-3 pt-4 border-t border-gray-200">
                            <button
                              onClick={() => handleApproveRefund(selectedOrder.id)}
                              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center"
                            >
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Approve Refund
                            </button>
                            <button
                              onClick={() => handleRejectRefund(selectedOrder.id)}
                              className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center"
                            >
                              <XCircle className="w-4 h-4 mr-2" />
                              Reject Refund
                            </button>
                          </div>
                        )}
                        
                        {selectedOrder.refund.status === 'processed' && (
                          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                            <div className="flex items-center">
                              <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                              <div>
                                <p className="font-semibold text-green-900">Refund Processed Successfully</p>
                                <p className="text-sm text-green-700 mt-1">Refund amount has been credited back to the customer's account</p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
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
                {selectedOrder.orderStatus !== 'delivered' && selectedOrder.orderStatus !== 'cancelled' && (
                  <button 
                    onClick={() => handleUpdateStatus(selectedOrder.id, 'cancelled')}
                    className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center"
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    Cancel Order
                  </button>
                )}
                <button 
                  onClick={() => handleUpdateStatus(selectedOrder.id, 'delivered')}
                  className={`px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center ${
                    selectedOrder.orderStatus !== 'out_for_delivery' && 'opacity-50 cursor-not-allowed'
                  }`}
                  disabled={selectedOrder.orderStatus !== 'out_for_delivery'}
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Mark as Delivered
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Refund Modal (Dialog) */}
      <dialog id="refundModal" className="modal">
        <div className="modal-box bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Initiate Refund</h3>
          <p className="text-gray-600 mb-6">Please provide a reason for the refund request</p>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Order ID</label>
              <input
                type="text"
                value={selectedOrder?.id || ''}
                disabled
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Refund Reason</label>
              <textarea
                value={refundReason}
                onChange={(e) => setRefundReason(e.target.value)}
                placeholder="Enter reason for refund..."
                rows="4"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              ></textarea>
            </div>
            
            <div className="flex items-center space-x-3 pt-4 border-t border-gray-200">
              <button 
                onClick={() => {
                  document.getElementById('refundModal')?.close();
                  setRefundReason('');
                }}
                className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors flex-1"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  if (selectedOrder && refundReason.trim()) {
                    handleInitiateRefund(selectedOrder.id, refundReason);
                    document.getElementById('refundModal')?.close();
                    setRefundReason('');
                  }
                }}
                disabled={!refundReason.trim()}
                className={`px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex-1 ${
                  !refundReason.trim() && 'opacity-50 cursor-not-allowed'
                }`}
              >
                <AlertTriangle className="w-4 h-4 mr-2 inline" />
                Submit Refund Request
              </button>
            </div>
          </div>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
    </div>
  );
};

export default Orders;