// // src/pages/Pharmacy.jsx
// import { useState, useEffect } from 'react';
// import { 
//   Search, 
//   Filter, 
//   Plus, 
//   Eye, 
//   Edit2, 
//   Package, 
//   Power, 
//   FileText, 
//   CheckCircle, 
//   XCircle, 
//   Truck, 
//   CreditCard, 
//   Download, 
//   AlertTriangle, 
//   ShoppingBag, 
//   ClipboardList, 
//   RefreshCw, 
//   Calendar, 
//   User, 
//   MapPin, 
//   DollarSign, 
//   Clock, 
//   Star, 
//   MessageSquare, 
//   Upload, 
//   MoreVertical, 
//   ChevronLeft, 
//   ChevronRight,
//   Image as ImageIcon
// } from 'lucide-react';




// import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';

// import {
//   fetchProducts,
//   createProduct,
//   editProduct,
//   removeProduct,
//   fetchLowStockProducts,
// } from '../features/products/productSlice';
// import { fetchCategories } from '../features/categories/categorySlice';




// const Pharmacy = () => {
//   const dispatch = useAppDispatch();
 
//   const [searchQuery, setSearchQuery] = useState('');
//   const [categoryFilter, setCategoryFilter] = useState('all');
//   const [stockFilter, setStockFilter] = useState('all');
//   const [selectedProduct, setSelectedProduct] = useState(null);
//   const [isProductModalOpen, setIsProductModalOpen] = useState(false);
//   const [editableProduct, setEditableProduct] = useState(null);
  
  

//   // API-ready state structure

//   const [prescriptions, setPrescriptions] = useState([]);
//   const [orders, setOrders] = useState([]);
//   const [returns, setReturns] = useState([]);
//   const [stats, setStats] = useState({
//     totalProducts: 0,
//     lowStock: 0,
//     pendingPrescriptions: 0,
//     todayOrders: 0
//   });
// // --------------------------------------------------------------------------------------------------------------------------
//   // Sample product data


//    const {
//   products,
//   lowStock,
//   isLoading, 
//   isError,
//   message,
// } = useAppSelector((state) => state.products);

// // category
// // --------------------------------------------------------------------------------------
// const { categories } = useAppSelector((state) => state.categories);

// // category function

// const getCategoryName = (categoryId) => {
//   const category = categories.find((c) => c._id === categoryId);
//   return category ? category.name : 'Uncategorized';
// };


// // ---------------------------------------------------------------------------------------------------------------------------



// useEffect(() => {
//   dispatch(fetchProducts());
//   dispatch(fetchLowStockProducts(5));
//    dispatch(fetchCategories());
// }, [dispatch]);




// // -----------------------------------------------------------------------------------------------------------------------------

//   // Sample prescription data
//   const samplePrescriptions = [
//     {
//       id: 'PRE001',
//       customer: 'Rajesh Kumar',
//       order: 'ORD7890',
//       date: '15 Feb 2026',
//       prescriptionFile: 'prescription_rajesh.pdf',
//       status: 'pending'
//     },
//     {
//       id: 'PRE002',
//       customer: 'Priya Sharma',
//       order: 'ORD7891',
//       date: '15 Feb 2026',
//       prescriptionFile: 'prescription_priya.jpg',
//       status: 'pending'
//     },
//     {
//       id: 'PRE003',
//       customer: 'Amit Patel',
//       order: 'ORD7892',
//       date: '14 Feb 2026',
//       prescriptionFile: 'prescription_amit.pdf',
//       status: 'verified'
//     }
//   ];

//   // Sample order data
//   const sampleOrders = [
//     {
//       id: 'ORD7890',
//       customer: 'Rajesh Kumar',
//       prescriptionRequired: true,
//       orderDate: '15 Feb 2026, 10:30 AM',
//       orderStatus: 'packed',
//       paymentStatus: 'paid',
//       items: 3,
//       total: '₹1,245'
//     },
//     {
//       id: 'ORD7891',
//       customer: 'Priya Sharma',
//       prescriptionRequired: true,
//       orderDate: '15 Feb 2026, 11:15 AM',
//       orderStatus: 'pending',
//       paymentStatus: 'paid',
//       items: 2,
//       total: '₹890'
//     },
//     {
//       id: 'ORD7892',
//       customer: 'Amit Patel',
//       prescriptionRequired: false,
//       orderDate: '14 Feb 2026, 03:45 PM',
//       orderStatus: 'delivered',
//       paymentStatus: 'paid',
//       items: 1,
//       total: '₹280'
//     },
//     {
//       id: 'ORD7893',
//       customer: 'Sneha Reddy',
//       prescriptionRequired: true,
//       orderDate: '14 Feb 2026, 05:20 PM',
//       orderStatus: 'out_for_delivery',
//       paymentStatus: 'paid',
//       items: 4,
//       total: '₹2,150'
//     }
//   ];

//   // Sample returns data
//   const sampleReturns = [
//     {
//       id: 'RET001',
//       orderId: 'ORD7890',
//       reason: 'Wrong medicine delivered',
//       refundStatus: 'pending',
//       amount: '₹450',
//       date: '15 Feb 2026'
//     },
//     {
//       id: 'RET002',
//       orderId: 'ORD7892',
//       reason: 'Expired product',
//       refundStatus: 'approved',
//       amount: '₹280',
//       date: '14 Feb 2026'
//     }
//   ];

//   // API-ready useEffect for fetching data
//   useEffect(() => {
//   if (products.length) {
//     setStats({
//       totalProducts: products.length,
//       lowStock: lowStock.length,
//       pendingPrescriptions: prescriptions.filter(p => p.status === 'pending').length,
//       todayOrders: orders.length,
//     });
//   }
// }, [products, lowStock, prescriptions, orders]);



// // -------------------------
// // category




//   // Filter products based on search and filters
//   const filteredProducts = products.filter(product => {
//     // const matchesSearch = 
//     //   product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//     //   product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
//     //   product.brand.toLowerCase().includes(searchQuery.toLowerCase());


//     const matchesSearch =
//   product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//   product.brand?.toLowerCase().includes(searchQuery.toLowerCase());

    
//     // const matchesCategory = 
//     //   categoryFilter === 'all' || 
//     //   product.category.toLowerCase() === categoryFilter;

//     const matchesCategory =
//     categoryFilter === 'all' ||
//     product.category?.toLowerCase() === categoryFilter;

    
//     const matchesStock = 
//       stockFilter === 'all' || 
//       product.status === stockFilter;
    
//     return matchesSearch && matchesCategory && matchesStock;



//   });


//   // -----------------------------------------------------------------------------------------------------------------------------

//   const getStockStatus = (stock) => {
//   if (stock === 0) return 'out_of_stock';
//   if (stock < 10) return 'low_stock';
//   return 'in_stock';
// };


//   // Badge components
// //   const getStockBadge = (status) => {
// //     const badges = {
// //       in_stock: { text: 'In Stock', color: 'bg-green-100 text-green-700', icon: CheckCircle },
// //       low_stock: { text: 'Low Stock', color: 'bg-yellow-100 text-yellow-700', icon: AlertTriangle },
// //       out_of_stock: { text: 'Out of Stock', color: 'bg-red-100 text-red-700', icon: XCircle }
// //     };

// //     const getStockStatus = (stock) => {
// //   if (stock === 0) return 'out_of_stock';
// //   if (stock < 10) return 'low_stock';
// //   return 'in_stock';
// // };

    
// //     const badge = badges[status];
// //     const Icon = badge.icon;
// //     return (
// //       <span className={`px-3 py-1 ${badge.color} rounded-full text-xs font-medium flex items-center`}>
// //         <Icon className="w-3 h-3 mr-1.5" />
// //         {badge.text}
// //       </span>
// //     );
// //   };

// const getStockBadge = (status) => {
//   const badges = {
//     in_stock: { text: 'In Stock', color: 'bg-green-100 text-green-700', icon: CheckCircle },
//     low_stock: { text: 'Low Stock', color: 'bg-yellow-100 text-yellow-700', icon: AlertTriangle },
//     out_of_stock: { text: 'Out of Stock', color: 'bg-red-100 text-red-700', icon: XCircle }
//   };

//   const badge = badges[status];

//   if (!badge) {
//     return (
//       <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
//         Unknown
//       </span>
//     );
//   }

//   const Icon = badge.icon;

//   return (
//     <span className={`px-3 py-1 ${badge.color} rounded-full text-xs font-medium flex items-center`}>
//       <Icon className="w-3 h-3 mr-1.5" />
//       {badge.text}
//     </span>
//   );
// };


//   const getOrderStatusBadge = (status) => {
//     const badges = {
//       pending: { text: 'Pending', color: 'bg-yellow-100 text-yellow-700' },
//       packed: { text: 'Packed', color: 'bg-blue-100 text-blue-700' },
//       out_for_delivery: { text: 'Out for Delivery', color: 'bg-purple-100 text-purple-700' },
//       delivered: { text: 'Delivered', color: 'bg-green-100 text-green-700' },
//       cancelled: { text: 'Cancelled', color: 'bg-red-100 text-red-700' }
//     };
    
//     const badge = badges[status];
//     return (
//       <span className={`px-3 py-1 ${badge.color} rounded-full text-xs font-medium`}>
//         {badge.text}
//       </span>
//     );
//   };

//   const getPaymentBadge = (status) => {
//     return (
//       <span className={`px-3 py-1 ${
//         status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
//       } rounded-full text-xs font-medium flex items-center`}>
//         <CreditCard className="w-3 h-3 mr-1.5" />
//         {status.charAt(0).toUpperCase() + status.slice(1)}
//       </span>
//     );
//   };

//   const getRefundBadge = (status) => {
//     const badges = {
//       pending: { text: 'Pending', color: 'bg-yellow-100 text-yellow-700' },
//       approved: { text: 'Approved', color: 'bg-green-100 text-green-700' },
//       rejected: { text: 'Rejected', color: 'bg-red-100 text-red-700' },
//       processed: { text: 'Processed', color: 'bg-blue-100 text-blue-700' }
//     };
    
//     const badge = badges[status];
//     return (
//       <span className={`px-3 py-1 ${badge.color} rounded-full text-xs font-medium`}>
//         {badge.text}
//       </span>
//     );
//   };

//   // Handlers (API-ready placeholders)
//  const handleAddProduct = () => {
//   dispatch(
//     createProduct({
//       name: 'Paracetamol 500mg',
//       category: '65f1a8c12ab34f5678abcd90',
//       price: 45,
//       stock: 120,
//     })
//   );
// };


//   // const handleViewProduct = (product) => {
//   //   setSelectedProduct(product);
//   //   setIsProductModalOpen(true);
//   // };

//   const handleViewProduct = (product) => {
//   setEditableProduct({ ...product });
//   setIsProductModalOpen(true);
// };


// const handleEditProduct = (id) => {
//   dispatch(
//     editProduct({
//       id,
//       data: { name: 'Paracetamol Updated' },
//     })
//   );
// };

// const handleDeleteProduct = (id) => {
//   dispatch(removeProduct(id));
// };


//   const handleUpdateStock = (productId) => {
//     console.log('Update stock for:', productId);
//     // API call: PUT /api/pharmacy/products/${productId}/stock
//   };

//   const handleToggleProduct = (productId) => {
//     console.log('Toggle product status:', productId);
//     // API call: PUT /api/pharmacy/products/${productId}/toggle
//   };

//   const handleVerifyPrescription = (prescriptionId, action) => {
//     console.log(`${action} prescription:`, prescriptionId);
//     // API call: PUT /api/pharmacy/prescriptions/${prescriptionId}/verify (or reject)
//   };

//   const handleUpdateOrderStatus = (orderId, status) => {
//     console.log('Update order status:', orderId, status);
//     // API call: PUT /api/pharmacy/orders/${orderId}/status
//   };

//   const handleProcessReturn = (returnId, action) => {
//     console.log(`${action} return:`, returnId);
//     // API call: PUT /api/pharmacy/returns/${returnId}/${action}
//   };

//   const handleDownloadPrescription = (fileName) => {
//     console.log('Download prescription:', fileName);
//     // API call: GET /api/pharmacy/prescriptions/${fileName}/download
//   };

//   return (
//     <div className="flex flex-col h-full bg-gradient-to-br from-blue-50 via-white to-blue-100">
//       {/* Page Header */}
//       {/* <div className="bg-white shadow-sm px-6 py-4 sticky top-0 z-40 border-b border-gray-100">
//         <div className="flex items-center justify-between">
//           <div>
//             <h1 className="text-2xl font-bold text-gray-800">Pharmacy</h1>
//             <p className="text-sm text-gray-500 mt-1">Manage medicines and pharmacy orders</p>
//           </div>

//           <div className="flex items-center space-x-4">
//             <div className="relative">
//               <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
//               <input
//                 type="text"
//                 placeholder="Search medicines..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all w-64"
//               />
//             </div>

//             <div className="relative">
//               <select
//                 value={categoryFilter}
//                 onChange={(e) => setCategoryFilter(e.target.value)}
//                 className="pl-4 pr-8 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none appearance-none bg-white"
//               >
//                 <option value="all">All Categories</option>
//                 <option value="pain relief">Pain Relief</option>
//                 <option value="antibiotics">Antibiotics</option>
//                 <option value="vitamins">Vitamins</option>
//                 <option value="diabetes">Diabetes</option>
//                 <option value="allergy">Allergy</option>
//                 <option value="digestive health">Digestive Health</option>
//               </select>
//               <Filter className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
//             </div>

//             <div className="relative">
//               <select
//                 value={stockFilter}
//                 onChange={(e) => setStockFilter(e.target.value)}
//                 className="pl-4 pr-8 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none appearance-none bg-white"
//               >
//                 <option value="all">All Stock Status</option>
//                 <option value="in_stock">In Stock</option>
//                 <option value="low_stock">Low Stock</option>
//                 <option value="out_of_stock">Out of Stock</option>
//               </select>
//               <Package className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
//             </div>

//             <button
//               onClick={handleAddProduct}
//               className="flex items-center px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//             >
//               <Plus className="w-4 h-4 mr-2" />
//               Add Product
//             </button>
//           </div>
//         </div>
//       </div> */}


//       <div className="bg-white shadow-sm px-4 sm:px-6 py-4 sticky top-0 z-40 border-b border-gray-100">
//   <div className="flex flex-col gap-4">
//     {/* Top Row: Title and Mobile Actions */}
//     <div className="flex items-center justify-between">
//       <div>
//         <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Pharmacy</h1>
//         <p className="text-sm text-gray-500 mt-1 hidden sm:block">Manage medicines and pharmacy orders</p>
//       </div>
      
//       {/* Mobile Add Button (shown only on mobile) */}
//       <button
//         onClick={handleAddProduct}
//         className="flex md:hidden items-center justify-center p-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//         aria-label="Add Product"
//       >
//         <Plus className="w-5 h-5" />
//       </button>
//     </div>
    
//     {/* Mobile Search (shown only on mobile) */}
//     <div className="md:hidden relative">
//       <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
//       <input
//         type="text"
//         placeholder="Search medicines..."
//         value={searchQuery}
//         onChange={(e) => setSearchQuery(e.target.value)}
//         className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all w-full"
//       />
//     </div>

//     {/* Bottom Row: Filters and Actions (Desktop layout) */}
//     <div className="hidden md:flex items-center justify-between">
//       <div className="flex items-center space-x-4">
//         <div className="relative">
//           <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
//           <input
//             type="text"
//             placeholder="Search medicines..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all w-64"
//           />
//         </div>

//         <div className="relative">
//           <select
//             value={categoryFilter}
//             onChange={(e) => setCategoryFilter(e.target.value)}
//             className="pl-4 pr-8 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none appearance-none bg-white"
//           >
//             <option value="all">All Categories</option>
//             <option value="pain relief">Pain Relief</option>
//             <option value="antibiotics">Antibiotics</option>
//             <option value="vitamins">Vitamins</option>
//             <option value="diabetes">Diabetes</option>
//             <option value="allergy">Allergy</option>
//             <option value="digestive health">Digestive Health</option>
//           </select>
//           <Filter className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
//         </div>

//         <div className="relative">
//           <select
//             value={stockFilter}
//             onChange={(e) => setStockFilter(e.target.value)}
//             className="pl-4 pr-8 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none appearance-none bg-white"
//           >
//             <option value="all">All Stock Status</option>
//             <option value="in_stock">In Stock</option>
//             <option value="low_stock">Low Stock</option>
//             <option value="out_of_stock">Out of Stock</option>
//           </select>
//           <Package className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
//         </div>
//       </div>

//       <button
//         onClick={handleAddProduct}
//         className="hidden md:flex items-center px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//       >
//         <Plus className="w-4 h-4 mr-2" />
//         Add Product
//       </button>
//     </div>
//   </div>
// </div>

//       {/* Main Content */}
//       <main className="flex-1 overflow-y-auto p-6">
//         {/* Statistics Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
//           <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm text-gray-500">Total Products</p>
//                 <p className="text-3xl font-bold text-gray-800 mt-1">{stats.totalProducts}</p>
//               </div>
//               <div className="p-3 bg-blue-100 rounded-xl">
//                 <ShoppingBag className="w-6 h-6 text-blue-600" />
//               </div>
//             </div>
//             <div className="mt-4 flex items-center text-green-600 text-sm">
//               <span>+5%</span>
//               <span className="ml-2">vs last month</span>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm text-gray-500">Low Stock Items</p>
//                 <p className="text-3xl font-bold text-gray-800 mt-1">{stats.lowStock}</p>
//               </div>
//               <div className="p-3 bg-yellow-100 rounded-xl">
//                 <AlertTriangle className="w-6 h-6 text-yellow-600" />
//               </div>
//             </div>
//             <div className="mt-4 flex items-center text-yellow-600 text-sm">
//               <span>Restock Needed</span>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm text-gray-500">Pending Prescriptions</p>
//                 <p className="text-3xl font-bold text-gray-800 mt-1">{stats.pendingPrescriptions}</p>
//               </div>
//               <div className="p-3 bg-purple-100 rounded-xl">
//                 <FileText className="w-6 h-6 text-purple-600" />
//               </div>
//             </div>
//             <div className="mt-4 flex items-center text-purple-600 text-sm">
//               <span>Verification Pending</span>
//             </div>
//           </div>

//           <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm text-gray-500">Orders Today</p>
//                 <p className="text-3xl font-bold text-gray-800 mt-1">{stats.todayOrders}</p>
//               </div>
//               <div className="p-3 bg-green-100 rounded-xl">
//                 <Truck className="w-6 h-6 text-green-600" />
//               </div>
//             </div>
//             <div className="mt-4 flex items-center text-green-600 text-sm">
//               <span>On Track</span>
//             </div>
//           </div>
//         </div>

//         {/* Loading State */}
//         {isLoading && (
//           <div className="bg-white rounded-xl shadow-lg p-12 text-center">
//             <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
//             <p className="text-gray-600">Loading pharmacy data...</p>
//           </div>
//         )}

//         {/* Product Catalog Section */}
//         {!isLoading && (
//           <>
//             {/* Desktop Table View */}
//             <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 mb-8 hidden md:block">
//               <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
//                 <h2 className="text-lg font-bold text-gray-800">Product Catalog</h2>
//                 <div className="text-sm text-gray-500">
//                   Showing {filteredProducts.length} of {products.length} products
//                 </div>
//               </div>

//               <div className="overflow-x-auto">
//                 <table className="min-w-full divide-y divide-gray-200">
//                   <thead className="bg-gray-50">
//                     <tr>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Product</th>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Category</th>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Price</th>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Brand</th>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Stock</th>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
//                     </tr>
//                   </thead>
//                   <tbody className="bg-white divide-y divide-gray-200">
//                     {filteredProducts.map((product) => (
//                       <tr key={product._id} className="hover:bg-gray-50 transition-colors duration-200">
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <div className="flex items-center">
//                             <div className="flex-shrink-0 h-12 w-12 rounded-lg overflow-hidden border border-gray-200">
//                               <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
//                             </div>
//                             <div className="ml-4">
//                               <div className="text-sm font-medium text-gray-900">{product.name}</div>
//                               <div className="text-xs text-gray-500">{product.brand}</div>
//                             </div>
//                           </div>
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
//                             {product.category}
//                           </span>
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
//                           ₹{product.price}
//                         </td>
//                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
//                           {product.brand}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
//                           {product.stock}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           {getStockBadge(getStockStatus(product.stock))}
//                         </td>
//                         {/* <td className="px-6 py-4 whitespace-nowrap">
//                           <div className="flex items-center space-x-2">
//                             <button
//                               onClick={() => handleViewProduct(product)}
//                               className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
//                               title="View Details"
//                             >
//                               <Eye className="w-5 h-5 text-blue-600" />
//                             </button>
//                             <button
//                               onClick={() => handleEditProduct(product._id)}
//                               className="p-2 hover:bg-purple-50 rounded-lg transition-colors"
//                               title="Edit Product"
//                             >
//                               <Edit2 className="w-5 h-5 text-purple-600" />
//                             </button>
//                             <button
//                               onClick={() => handleUpdateStock(product._id)}
//                               className="p-2 hover:bg-yellow-50 rounded-lg transition-colors"
//                               title="Update Stock"
//                             >
//                               <Package className="w-5 h-5 text-yellow-600" />
//                             </button>
//                             <button
//                               onClick={() => handleToggleProduct(product._id)}
//                               className="p-2 hover:bg-green-50 rounded-lg transition-colors"
//                               title={product.status === 'in_stock' ? 'Disable Product' : 'Enable Product'}
//                             >
//                               <Power className="w-5 h-5 text-green-600" />
//                             </button>
//                           </div>
//                         </td> */}

//                         <td className="px-6 py-4 whitespace-nowrap">
//   <div className="flex items-center space-x-2">
//     {/* VIEW */}
//     <button
//       onClick={() => handleViewProduct(product)}
//       className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
//       title="View Details"
//     >
//       <Eye className="w-5 h-5 text-blue-600" />
//     </button>

//     {/* EDIT */}
//     {/* <button
//       onClick={() => handleEditProduct(product._id)}
//       className="p-2 hover:bg-purple-50 rounded-lg transition-colors"
//       title="Edit Product"
//     >
//       <Edit2 className="w-5 h-5 text-purple-600" />
//     </button> */}

//     {/* UPDATE STOCK */}
//     {/* <button
//       onClick={() => handleUpdateStock(product._id)}
//       className="p-2 hover:bg-yellow-50 rounded-lg transition-colors"
//       title="Update Stock"
//     >
//       <Package className="w-5 h-5 text-yellow-600" />
//     </button> */}

//     {/* TOGGLE */}
//     {/* <button
//       onClick={() => handleToggleProduct(product._id)}
//       className="p-2 hover:bg-green-50 rounded-lg transition-colors"
//       title={product.status === 'in_stock' ? 'Disable Product' : 'Enable Product'}
//     >
//       <Power className="w-5 h-5 text-green-600" />
//     </button> */}

//     {/* DELETE 🔴 */}
//     <button
//       onClick={() => {
//         if (
//           window.confirm(
//             `Are you sure you want to delete "${product.name}"?`
//           )
//         ) {
//           handleDeleteProduct(product._id);
//         }
//       }}
//       className="p-2 hover:bg-red-50 rounded-lg transition-colors"
//       title="Delete Product"
//     >
//       <XCircle className="w-5 h-5 text-red-600" />
//     </button>
//   </div>
// </td>

//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>

//               {/* Pagination */}
//               <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
//                 <div className="text-sm text-gray-700">
//                   Showing <span className="font-medium">1</span> to <span className="font-medium">{Math.min(10, filteredProducts.length)}</span> of <span className="font-medium">{filteredProducts.length}</span> results
//                 </div>
//                 <div className="flex items-center space-x-2">
//                   <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
//                     <ChevronLeft className="w-4 h-4 inline mr-1" />
//                     Previous
//                   </button>
//                   <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-blue-600 text-white hover:bg-blue-700 transition-colors">
//                     1
//                   </button>
//                   <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
//                     2
//                   </button>
//                   <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
//                     Next
//                     <ChevronRight className="w-4 h-4 inline ml-1" />
//                   </button>
//                 </div>
//               </div>
//             </div>

//             {/* Mobile Card View */}
//             <div className="md:hidden grid grid-cols-1 gap-4 mb-8">
//               {filteredProducts.map((product) => (
//                 <div key={product._id} className="bg-white rounded-xl shadow border border-gray-100 overflow-hidden">
//                   <div className="flex items-center p-4">
//                     <div className="flex-shrink-0 h-16 w-16 rounded-lg overflow-hidden border border-gray-200">
//                       <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
//                     </div>
//                     <div className="ml-4 flex-1 min-w-0">
//                       <h3 className="font-semibold text-gray-900 truncate">{product.name}</h3>
//                       <div className="flex items-center mt-1">
//                         <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium mr-2">
//                           {product.category}
//                         </span>
//                         {getStockBadge(getStockStatus(product.stock))}
//                       </div>
//                       <div className="flex items-center justify-between mt-2">
//                         <span className="text-lg font-bold text-gray-900">₹{product.price}</span>
//                         <span className="text-sm text-gray-600">Stock: {product.stock}</span>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="px-4 pb-4 flex items-center space-x-2 border-t border-gray-100 pt-3">
//                     <button
//                       onClick={() => handleViewProduct(product)}
//                       className="flex-1 px-3 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-sm font-medium"
//                     >
//                       View Details
//                     </button>
//                     <button
//                       onClick={() => handleEditProduct(product._id)}
//                       className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
//                       title="Edit Product"
//                     >
//                       <Edit2 className="w-5 h-5 text-gray-600" />
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Prescription Verification Section */}
//             <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 mb-8">
//               <div className="px-6 py-4 border-b border-gray-100">
//                 <h2 className="text-lg font-bold text-gray-800">Prescription Verification</h2>
//               </div>
              
//               <div className="overflow-x-auto">
//                 <table className="min-w-full divide-y divide-gray-200">
//                   <thead className="bg-gray-50">
//                     <tr>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Customer</th>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Order ID</th>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Date</th>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Prescription</th>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
//                     </tr>
//                   </thead>
//                   <tbody className="bg-white divide-y divide-gray-200">
//                     {prescriptions.filter(p => p.status === 'pending').map((prescription) => (
//                       <tr key={prescription.id} className="hover:bg-gray-50 transition-colors duration-200">
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <div className="flex items-center">
//                             <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold text-sm mr-3">
//                               {prescription.customer.charAt(0)}
//                             </div>
//                             <span className="text-sm font-medium text-gray-900">{prescription.customer}</span>
//                           </div>
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
//                           {prescription.order}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
//                           {prescription.date}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <div className="flex items-center space-x-2">
//                             <FileText className="w-5 h-5 text-blue-600" />
//                             <span className="text-sm text-gray-700">{prescription.prescriptionFile}</span>
//                             <button
//                               onClick={() => handleDownloadPrescription(prescription.prescriptionFile)}
//                               className="text-blue-600 hover:text-blue-800 transition-colors"
//                             >
//                               <Download className="w-4 h-4" />
//                             </button>
//                           </div>
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <div className="flex items-center space-x-2">
//                             <button
//                               onClick={() => handleVerifyPrescription(prescription.id, 'verify')}
//                               className="px-3 py-1.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium flex items-center"
//                             >
//                               <CheckCircle className="w-4 h-4 mr-1" />
//                               Verify
//                             </button>
//                             <button
//                               onClick={() => handleVerifyPrescription(prescription.id, 'reject')}
//                               className="px-3 py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium flex items-center"
//                             >
//                               <XCircle className="w-4 h-4 mr-1" />
//                               Reject
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
              
//               {prescriptions.filter(p => p.status === 'pending').length === 0 && (
//                 <div className="px-6 py-12 text-center">
//                   <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
//                     <CheckCircle className="w-8 h-8 text-green-600" />
//                   </div>
//                   <h3 className="text-lg font-medium text-gray-900">No pending prescriptions</h3>
//                   <p className="mt-1 text-sm text-gray-500">
//                     All prescriptions have been verified
//                   </p>
//                 </div>
//               )}
//             </div>

//             {/* Pharmacy Orders Section */}
//             <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 mb-8">
//               <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
//                 <h2 className="text-lg font-bold text-gray-800">Pharmacy Orders</h2>
//                 <div className="text-sm text-gray-500">
//                   {orders.length} orders
//                 </div>
//               </div>
              
//               <div className="overflow-x-auto">
//                 <table className="min-w-full divide-y divide-gray-200">
//                   <thead className="bg-gray-50">
//                     <tr>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Order ID</th>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Customer</th>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Prescription</th>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Order Date</th>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Payment</th>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Total</th>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
//                     </tr>
//                   </thead>
//                   <tbody className="bg-white divide-y divide-gray-200">
//                     {orders.map((order) => (
//                       <tr key={order.id} className="hover:bg-gray-50 transition-colors duration-200">
//                         <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                           {order.id}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <div className="flex items-center">
//                             <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold text-sm mr-3">
//                               {order.customer.charAt(0)}
//                             </div>
//                             <span className="text-sm text-gray-900">{order.customer}</span>
//                           </div>
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <span className={`px-2 py-1 rounded-full text-xs font-medium ${
//                             order.prescriptionRequired 
//                               ? 'bg-blue-100 text-blue-700' 
//                               : 'bg-green-100 text-green-700'
//                           }`}>
//                             {order.prescriptionRequired ? 'Required' : 'Not Required'}
//                           </span>
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
//                           {order.orderDate}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           {getOrderStatusBadge(order.orderStatus)}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           {getPaymentBadge(order.paymentStatus)}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                           {order.total}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <div className="flex items-center space-x-2">
//                             <button
//                               className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
//                               title="View Order"
//                             >
//                               <Eye className="w-5 h-5 text-blue-600" />
//                             </button>
//                             <div className="relative group">
//                               <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
//                                 <MoreVertical className="w-5 h-5 text-gray-600" />
//                               </button>
//                               <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-1 hidden group-hover:block z-10 border border-gray-100">
//                                 <button 
//                                   onClick={() => handleUpdateOrderStatus(order.id, 'packed')}
//                                   className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center"
//                                 >
//                                   <Package className="w-4 h-4 mr-2" />
//                                   Mark as Packed
//                                 </button>
//                                 <button 
//                                   onClick={() => handleUpdateOrderStatus(order.id, 'out_for_delivery')}
//                                   className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center"
//                                 >
//                                   <Truck className="w-4 h-4 mr-2" />
//                                   Out for Delivery
//                                 </button>
//                                 <button 
//                                   onClick={() => handleUpdateOrderStatus(order.id, 'delivered')}
//                                   className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center"
//                                 >
//                                   <CheckCircle className="w-4 h-4 mr-2" />
//                                   Mark as Delivered
//                                 </button>
//                                 <button 
//                                   onClick={() => handleUpdateOrderStatus(order.id, 'cancelled')}
//                                   className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center"
//                                 >
//                                   <XCircle className="w-4 h-4 mr-2" />
//                                   Cancel Order
//                                 </button>
//                               </div>
//                             </div>
//                           </div>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>

//             {/* Returns & Refunds Section */}
//             <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
//               <div className="px-6 py-4 border-b border-gray-100">
//                 <h2 className="text-lg font-bold text-gray-800">Returns & Refunds</h2>
//               </div>
              
//               <div className="overflow-x-auto">
//                 <table className="min-w-full divide-y divide-gray-200">
//                   <thead className="bg-gray-50">
//                     <tr>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Order ID</th>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Reason</th>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Date</th>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Refund Status</th>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Amount</th>
//                       <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
//                     </tr>
//                   </thead>
//                   <tbody className="bg-white divide-y divide-gray-200">
//                     {returns.map((returnItem) => (
//                       <tr key={returnItem.id} className="hover:bg-gray-50 transition-colors duration-200">
//                         <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                           {returnItem.orderId}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 max-w-xs truncate">
//                           {returnItem.reason}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
//                           {returnItem.date}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           {getRefundBadge(returnItem.refundStatus)}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                           {returnItem.amount}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <div className="flex items-center space-x-2">
//                             <button
//                               onClick={() => handleProcessReturn(returnItem.id, 'approve')}
//                               className={`p-2 rounded-lg transition-colors ${
//                                 returnItem.refundStatus === 'pending'
//                                   ? 'hover:bg-green-50 text-green-600'
//                                   : 'text-gray-300 cursor-not-allowed'
//                               }`}
//                               disabled={returnItem.refundStatus !== 'pending'}
//                               title="Approve Refund"
//                             >
//                               <CheckCircle className="w-5 h-5" />
//                             </button>
//                             <button
//                               onClick={() => handleProcessReturn(returnItem.id, 'reject')}
//                               className={`p-2 rounded-lg transition-colors ${
//                                 returnItem.refundStatus === 'pending'
//                                   ? 'hover:bg-red-50 text-red-600'
//                                   : 'text-gray-300 cursor-not-allowed'
//                               }`}
//                               disabled={returnItem.refundStatus !== 'pending'}
//                               title="Reject Refund"
//                             >
//                               <XCircle className="w-5 h-5" />
//                             </button>
//                             <button
//                               onClick={() => handleProcessReturn(returnItem.id, 'process')}
//                               className={`p-2 rounded-lg transition-colors ${
//                                 returnItem.refundStatus === 'approved'
//                                   ? 'hover:bg-blue-50 text-blue-600'
//                                   : 'text-gray-300 cursor-not-allowed'
//                               }`}
//                               disabled={returnItem.refundStatus !== 'approved'}
//                               title="Process Refund"
//                             >
//                               <RefreshCw className="w-5 h-5" />
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
              
//               {returns.length === 0 && (
//                 <div className="px-6 py-12 text-center">
//                   <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
//                     <ShoppingBag className="w-8 h-8 text-blue-600" />
//                   </div>
//                   <h3 className="text-lg font-medium text-gray-900">No returns or refunds</h3>
//                   <p className="mt-1 text-sm text-gray-500">
//                     All orders have been successfully delivered
//                   </p>
//                 </div>
//               )}
//             </div>
//           </>
//         )}
//       </main>

//       {/* Product Details Modal */}
//       {/* {isProductModalOpen && selectedProduct && (
//         <div 
//           className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
//           onClick={() => setIsProductModalOpen(false)}
//         >
//           <div 
//             className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
//             onClick={(e) => e.stopPropagation()}
//           >
           
//             <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-6 rounded-t-2xl flex items-center justify-between">
//               <div>
//                 <h2 className="text-2xl font-bold">Product Details</h2>
//                 <p className="text-blue-100 mt-1">Complete product information</p>
//               </div>
//               <button
//                 onClick={() => setIsProductModalOpen(false)}
//                 className="text-white hover:text-blue-200 transition-colors"
//               >
//                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                 </svg>
//               </button>
//             </div>

           
//             <div className="px-8 py-6">
//               <div className="flex flex-col md:flex-row gap-8">
               
//                 <div className="md:w-1/3">
//                   <div className="rounded-xl overflow-hidden border border-gray-200 shadow-lg">
//                     <img 
//                       src={selectedProduct.image} 
//                       alt={selectedProduct.name}
//                       className="w-full h-64 object-cover"
//                     />
//                   </div>
//                 </div>

               
//                 <div className="md:w-2/3">
//                   <h3 className="text-2xl font-bold text-gray-900">{selectedProduct.name}</h3>
                  
//                   <div className="flex items-center mt-3">
//                     <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
//                       {selectedProduct.category}
//                     </span>
//                     <span className="mx-3 text-gray-300">•</span>
//                     <span className="text-xl font-bold text-gray-900">₹{selectedProduct.price}</span>
//                   </div>

//                   <div className="mt-6 space-y-4">
//                     <div>
//                       <h4 className="text-sm font-semibold text-gray-500 mb-1">Description</h4>
//                       <p className="text-gray-700">{selectedProduct.description}</p>
//                     </div>
                    
//                     <div className="grid grid-cols-2 gap-4">
//                       <div>
//                         <h4 className="text-sm font-semibold text-gray-500 mb-1">Vendor</h4>
//                         <p className="text-gray-900 font-medium">{selectedProduct.brand}</p>
//                       </div>
//                       <div>
//                         <h4 className="text-sm font-semibold text-gray-500 mb-1">Current Stock</h4>
//                         <p className="text-2xl font-bold text-gray-900">{selectedProduct.stock}</p>
//                         {getStockBadge(getStockStatus(selectedProduct.stock))}

//                       </div>
//                       <div>
//                         <h4 className="text-sm font-semibold text-gray-500 mb-1">Last Restock</h4>
//                         <p className="text-gray-900">{selectedProduct.lastRestock}</p>
//                       </div>
//                       <div>
//                         <h4 className="text-sm font-semibold text-gray-500 mb-1">Expiry Date</h4>
//                         <p className="text-gray-900 font-medium">{selectedProduct.expiryDate}</p>
//                       </div>
//                     </div>

//                     <div className="pt-4 border-t border-gray-200">
//                       <h4 className="text-sm font-semibold text-gray-500 mb-3">Stock History</h4>
//                       <div className="space-y-2">
//                         <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
//                           <span className="text-sm text-gray-700">10 Feb 2026</span>
//                           <span className="text-sm font-medium text-green-600">+50 units</span>
//                         </div>
//                         <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
//                           <span className="text-sm text-gray-700">05 Feb 2026</span>
//                           <span className="text-sm font-medium text-red-600">-30 units (ORD7890)</span>
//                         </div>
//                         <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
//                           <span className="text-sm text-gray-700">25 Jan 2026</span>
//                           <span className="text-sm font-medium text-green-600">+100 units</span>
//                         </div>
//                       </div>
//                     </div>
//                   </div>

              
//                   <div className="flex items-center justify-end space-x-3 pt-6 border-t border-gray-200">
//                     <button 
//                       onClick={() => setIsProductModalOpen(false)}
//                       className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
//                     >
//                       Close
//                     </button>
//                     <button 
//                       onClick={() => handleUpdateStock(selectedProduct._id)}
//                       className="px-6 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors flex items-center"
//                     >
//                       <Package className="w-4 h-4 mr-2" />
//                       Update Stock
//                     </button>
//                     <button 
//                       onClick={() => handleEditProduct(selectedProduct._id)}
//                       className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
//                     >
//                       <Edit2 className="w-4 h-4 mr-2" />
//                       Edit Product
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )} */}

//       {/* {isProductModalOpen && editableProduct && (
//   <div
//     className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
//     onClick={() => setIsProductModalOpen(false)}
//   >
//     <div
//       className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
//       onClick={(e) => e.stopPropagation()}
//     >
     
//       <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-6 rounded-t-2xl flex justify-between">
//         <div>
//           <h2 className="text-2xl font-bold">Edit Product</h2>
//           <p className="text-blue-100 text-sm">Update complete product details</p>
//         </div>
//         <button onClick={() => setIsProductModalOpen(false)}>✕</button>
//       </div>

    
//       <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">

       
//         <div className="md:col-span-2">
//           <img
//             src={editableProduct.image}
//             alt={editableProduct.name}
//             className="w-full h-64 object-cover rounded-xl border"
//           />
//           <input
//             type="text"
//             placeholder="Image URL"
//             value={editableProduct.image || ''}
//             onChange={(e) =>
//               setEditableProduct({ ...editableProduct, image: e.target.value })
//             }
//             className="mt-3 w-full border rounded-lg px-4 py-2"
//           />
//         </div>

       
//         <div>
//           <label className="text-sm font-medium">Product Name</label>
//           <input
//             type="text"
//             value={editableProduct.name}
//             onChange={(e) =>
//               setEditableProduct({ ...editableProduct, name: e.target.value })
//             }
//             className="w-full border rounded-lg px-4 py-2"
//           />
//         </div>

       
//         <div>
//           <label className="text-sm font-medium">Brand</label>
//           <input
//             type="text"
//             value={editableProduct.brand || ''}
//             onChange={(e) =>
//               setEditableProduct({ ...editableProduct, brand: e.target.value })
//             }
//             className="w-full border rounded-lg px-4 py-2"
//           />
//         </div>

       
//         <div>
//           <label className="text-sm font-medium">Category</label>
//           <select
//             value={editableProduct.category}
//             onChange={(e) =>
//               setEditableProduct({ ...editableProduct, category: e.target.value })
//             }
//             className="w-full border rounded-lg px-4 py-2"
//           >
//             <option value="pain relief">Pain Relief</option>
//             <option value="antibiotics">Antibiotics</option>
//             <option value="vitamins">Vitamins</option>
//           </select>
//         </div>

        
//         <div>
//           <label className="text-sm font-medium">Price (₹)</label>
//           <input
//             type="number"
//             value={editableProduct.price}
//             onChange={(e) =>
//               setEditableProduct({
//                 ...editableProduct,
//                 price: Number(e.target.value),
//               })
//             }
//             className="w-full border rounded-lg px-4 py-2"
//           />
//         </div>

     
//         <div>
//           <label className="text-sm font-medium">Stock</label>
//           <input
//             type="number"
//             value={editableProduct.stock}
//             onChange={(e) =>
//               setEditableProduct({
//                 ...editableProduct,
//                 stock: Number(e.target.value),
//               })
//             }
//             className="w-full border rounded-lg px-4 py-2"
//           />
//         </div>


//         <div>
//           <label className="text-sm font-medium">Expiry Date</label>
//           <input
//             type="date"
//             value={editableProduct.expiryDate || ''}
//             onChange={(e) =>
//               setEditableProduct({
//                 ...editableProduct,
//                 expiryDate: e.target.value,
//               })
//             }
//             className="w-full border rounded-lg px-4 py-2"
//           />
//         </div>

      
//         <div className="md:col-span-2">
//           <label className="text-sm font-medium">Description</label>
//           <textarea
//             rows="4"
//             value={editableProduct.description || ''}
//             onChange={(e) =>
//               setEditableProduct({
//                 ...editableProduct,
//                 description: e.target.value,
//               })
//             }
//             className="w-full border rounded-lg px-4 py-2"
//           />
//         </div>
//       </div>

//       <div className="px-8 py-6 border-t flex justify-end gap-3">
//         <button
//           onClick={() => setIsProductModalOpen(false)}
//           className="px-6 py-2 border rounded-lg"
//         >
//           Cancel
//         </button>
//         <button
//           onClick={() => {
//             dispatch(
//               editProduct({
//                 id: editableProduct._id,
//                 data: editableProduct,
//               })
//             );
//             setIsProductModalOpen(false);
//             setEditableProduct(null);
//           }}
//           className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//         >
//           Save Changes
//         </button>
//       </div>
//     </div>
//   </div>
// )} */}


// {isProductModalOpen && editableProduct && (
//   <div
//     className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
//     onClick={() => setIsProductModalOpen(false)}
//   >
//     <div
//       className="bg-white rounded-3xl shadow-2xl max-w-5xl w-full max-h-[92vh] overflow-hidden"
//       onClick={(e) => e.stopPropagation()}
//     >
//       {/* HEADER */}
//       <div className="flex items-center justify-between px-8 py-5 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
//         <div>
//           <h2 className="text-2xl font-bold">Edit Product</h2>
//           <p className="text-blue-100 text-sm">
//             Update product details carefully
//           </p>
//         </div>
//         <button
//           onClick={() => setIsProductModalOpen(false)}
//           className="w-10 h-10 rounded-full hover:bg-white/20 flex items-center justify-center text-xl"
//         >
//           ✕
//         </button>
//       </div>

//       {/* BODY */}
//       <div className="overflow-y-auto max-h-[calc(92vh-160px)] p-8">
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

//           {/* LEFT: IMAGE */}
//           <div className="lg:col-span-1">
//             <div className="sticky top-4">
//               <div className="rounded-2xl overflow-hidden border shadow-md bg-gray-50">
//                 <img
//                   src={editableProduct.image || 'https://via.placeholder.com/400'}
//                   alt={editableProduct.name}
//                   className="w-full h-64 object-cover"
//                 />
//               </div>

//               <div className="mt-4">
//                 <label className="text-sm font-medium text-gray-700">
//                   Image URL
//                 </label>
//                 <input
//                   type="text"
//                   value={editableProduct.image || ''}
//                   onChange={(e) =>
//                     setEditableProduct({
//                       ...editableProduct,
//                       image: e.target.value,
//                     })
//                   }
//                   className="mt-1 w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500"
//                   placeholder="https://example.com/image.jpg"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* RIGHT: FORM */}
//           <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">

//             {/* NAME */}
//             <div>
//               <label className="text-sm font-medium text-gray-700">
//                 Product Name
//               </label>
//               <input
//                 type="text"
//                 value={editableProduct.name}
//                 onChange={(e) =>
//                   setEditableProduct({
//                     ...editableProduct,
//                     name: e.target.value,
//                   })
//                 }
//                 className="mt-1 w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500"
//               />
//             </div>

//             {/* BRAND */}
//             <div>
//               <label className="text-sm font-medium text-gray-700">
//                 Brand
//               </label>
//               <input
//                 type="text"
//                 value={editableProduct.brand || ''}
//                 onChange={(e) =>
//                   setEditableProduct({
//                     ...editableProduct,
//                     brand: e.target.value,
//                   })
//                 }
//                 className="mt-1 w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500"
//               />
//             </div>

//             {/* CATEGORY */}
//             <div>
//               <label className="text-sm font-medium text-gray-700">
//                 Category
//               </label>
//               <select
//                 value={editableProduct.category}
//                 onChange={(e) =>
//                   setEditableProduct({
//                     ...editableProduct,
//                     category: e.target.value,
//                   })
//                 }
//                 className="mt-1 w-full border rounded-xl px-4 py-2 bg-white focus:ring-2 focus:ring-blue-500"
//               >
//                 <option value="pain relief">Pain Relief</option>
//                 <option value="antibiotics">Antibiotics</option>
//                 <option value="vitamins">Vitamins</option>
//               </select>
//             </div>

//             {/* PRICE */}
//             <div>
//               <label className="text-sm font-medium text-gray-700">
//                 Price (₹)
//               </label>
//               <input
//                 type="number"
//                 value={editableProduct.price}
//                 onChange={(e) =>
//                   setEditableProduct({
//                     ...editableProduct,
//                     price: Number(e.target.value),
//                   })
//                 }
//                 className="mt-1 w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500"
//               />
//             </div>

//             {/* STOCK */}
//             <div>
//               <label className="text-sm font-medium text-gray-700">
//                 Stock Quantity
//               </label>
//               <input
//                 type="number"
//                 value={editableProduct.stock}
//                 onChange={(e) =>
//                   setEditableProduct({
//                     ...editableProduct,
//                     stock: Number(e.target.value),
//                   })
//                 }
//                 className="mt-1 w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500"
//               />
//             </div>

//             {/* EXPIRY */}
//             <div>
//               <label className="text-sm font-medium text-gray-700">
//                 Expiry Date
//               </label>
//               <input
//                 type="date"
//                 value={editableProduct.expiryDate || ''}
//                 onChange={(e) =>
//                   setEditableProduct({
//                     ...editableProduct,
//                     expiryDate: e.target.value,
//                   })
//                 }
//                 className="mt-1 w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500"
//               />
//             </div>

//             {/* DESCRIPTION */}
//             <div className="md:col-span-2">
//               <label className="text-sm font-medium text-gray-700">
//                 Description
//               </label>
//               <textarea
//                 rows={4}
//                 value={editableProduct.description || ''}
//                 onChange={(e) =>
//                   setEditableProduct({
//                     ...editableProduct,
//                     description: e.target.value,
//                   })
//                 }
//                 className="mt-1 w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500"
//                 placeholder="Write product description..."
//               />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* FOOTER */}
//       <div className="flex justify-end gap-3 px-8 py-5 border-t bg-gray-50">
//         <button
//           onClick={() => setIsProductModalOpen(false)}
//           className="px-6 py-2 rounded-xl border bg-white hover:bg-gray-100"
//         >
//           Cancel
//         </button>
//         <button
//           onClick={() => {
//             dispatch(
//               editProduct({
//                 id: editableProduct._id,
//                 data: editableProduct,
//               })
//             );
//             setIsProductModalOpen(false);
//             setEditableProduct(null);
//           }}
//           className="px-6 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 shadow-md"
//         >
//           Save Changes
//         </button>
//       </div>
//     </div>
//   </div>
// )}


//     </div>
//   );
// };

// export default Pharmacy;


// src/pages/Pharmacy.jsx
import { useState, useEffect } from 'react';
import {
  Search,
  Filter,
  Plus,
  Eye,
  Edit2,
  Package,
  Power,
  FileText,
  CheckCircle,
  XCircle,
  Truck,
  CreditCard,
  Download,
  AlertTriangle,
  ShoppingBag,
  ClipboardList,
  RefreshCw,
  Calendar,
  User,
  MapPin,
  DollarSign,
  Clock,
  Star,
  MessageSquare,
  Upload,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  Trash2
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';
import {
  fetchProducts,
  createProduct,
  editProduct,
  removeProduct,
  fetchLowStockProducts,
} from '../features/products/productSlice';
import { 
  fetchCategories, 
  createCategory,
  editCategory,
  removeCategory 
} from '../features/categories/categorySlice';

const Pharmacy = () => {
  const dispatch = useAppDispatch();
  
  // Search and Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');
  
  // Modal States
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editableProduct, setEditableProduct] = useState(null);
  
  // Category Modal States
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [editableCategory, setEditableCategory] = useState(null);
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  
  // API-ready state structure
  const [prescriptions, setPrescriptions] = useState([]);
  const [orders, setOrders] = useState([]);
  const [returns, setReturns] = useState([]);
  
  // Stats calculation
  const [stats, setStats] = useState({
    totalProducts: 0,
    lowStock: 0,
    pendingPrescriptions: 0,
    todayOrders: 0
  });

  // Redux State
  const {
    products,
    lowStock,
    isLoading: productsLoading,
    isError: productsError,
    message: productsMessage,
  } = useAppSelector((state) => state.products);

  const { 
    categories,
    isLoading: categoriesLoading,
    isError: categoriesError,
    message: categoriesMessage
  } = useAppSelector((state) => state.categories);

  // Get category name helper
  const getCategoryName = (categoryId) => {
    const category = categories.find((c) => c._id === categoryId);
    return category ? category.name : 'Uncategorized';
  };

  // Fetch data on component mount
  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchLowStockProducts(5));
    dispatch(fetchCategories());
  }, [dispatch]);

  // Update stats when data changes
  useEffect(() => {
    setStats({
      totalProducts: products.length,
      lowStock: lowStock.length,
      pendingPrescriptions: prescriptions.filter(p => p.status === 'pending').length,
      todayOrders: orders.length,
    });
  }, [products, lowStock, prescriptions, orders]);

  // Sample prescription data
  useEffect(() => {
    setPrescriptions([
      {
        id: 'PRE001',
        customer: 'Rajesh Kumar',
        order: 'ORD7890',
        date: '15 Feb 2026',
        prescriptionFile: 'prescription_rajesh.pdf',
        status: 'pending'
      },
      {
        id: 'PRE002',
        customer: 'Priya Sharma',
        order: 'ORD7891',
        date: '15 Feb 2026',
        prescriptionFile: 'prescription_priya.jpg',
        status: 'pending'
      },
      {
        id: 'PRE003',
        customer: 'Amit Patel',
        order: 'ORD7892',
        date: '14 Feb 2026',
        prescriptionFile: 'prescription_amit.pdf',
        status: 'verified'
      }
    ]);
  }, []);

  // Sample order data
  useEffect(() => {
    setOrders([
      {
        id: 'ORD7890',
        customer: 'Rajesh Kumar',
        prescriptionRequired: true,
        orderDate: '15 Feb 2026, 10:30 AM',
        orderStatus: 'packed',
        paymentStatus: 'paid',
        items: 3,
        total: '₹1,245'
      },
      {
        id: 'ORD7891',
        customer: 'Priya Sharma',
        prescriptionRequired: true,
        orderDate: '15 Feb 2026, 11:15 AM',
        orderStatus: 'pending',
        paymentStatus: 'paid',
        items: 2,
        total: '₹890'
      },
      {
        id: 'ORD7892',
        customer: 'Amit Patel',
        prescriptionRequired: false,
        orderDate: '14 Feb 2026, 03:45 PM',
        orderStatus: 'delivered',
        paymentStatus: 'paid',
        items: 1,
        total: '₹280'
      },
      {
        id: 'ORD7893',
        customer: 'Sneha Reddy',
        prescriptionRequired: true,
        orderDate: '14 Feb 2026, 05:20 PM',
        orderStatus: 'out_for_delivery',
        paymentStatus: 'paid',
        items: 4,
        total: '₹2,150'
      }
    ]);
  }, []);

  // Sample returns data
  useEffect(() => {
    setReturns([
      {
        id: 'RET001',
        orderId: 'ORD7890',
        reason: 'Wrong medicine delivered',
        refundStatus: 'pending',
        amount: '₹450',
        date: '15 Feb 2026'
      },
      {
        id: 'RET002',
        orderId: 'ORD7892',
        reason: 'Expired product',
        refundStatus: 'approved',
        amount: '₹280',
        date: '14 Feb 2026'
      }
    ]);
  }, []);

  // Filter products based on search and filters
  const filteredProducts = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.brand && product.brand.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory =
      categoryFilter === 'all' ||
      (product.category && product.category === categoryFilter);

    const matchesStock =
      stockFilter === 'all' ||
      getStockStatus(product.stock) === stockFilter;

    return matchesSearch && matchesCategory && matchesStock;
  });

  // Get stock status
  const getStockStatus = (stock) => {
    if (stock === 0) return 'out_of_stock';
    if (stock < 10) return 'low_stock';
    return 'in_stock';
  };

  // Badge components
  const getStockBadge = (status) => {
    const badges = {
      in_stock: { text: 'In Stock', color: 'bg-green-100 text-green-700', icon: CheckCircle },
      low_stock: { text: 'Low Stock', color: 'bg-yellow-100 text-yellow-700', icon: AlertTriangle },
      out_of_stock: { text: 'Out of Stock', color: 'bg-red-100 text-red-700', icon: XCircle }
    };
    const badge = badges[status];
    if (!badge) {
      return (
        <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
          Unknown
        </span>
      );
    }
    const Icon = badge.icon;
    return (
      <span className={`px-3 py-1 ${badge.color} rounded-full text-xs font-medium flex items-center`}>
        <Icon className="w-3 h-3 mr-1.5" />
        {badge.text}
      </span>
    );
  };

  const getOrderStatusBadge = (status) => {
    const badges = {
      pending: { text: 'Pending', color: 'bg-yellow-100 text-yellow-700' },
      packed: { text: 'Packed', color: 'bg-blue-100 text-blue-700' },
      out_for_delivery: { text: 'Out for Delivery', color: 'bg-purple-100 text-purple-700' },
      delivered: { text: 'Delivered', color: 'bg-green-100 text-green-700' },
      cancelled: { text: 'Cancelled', color: 'bg-red-100 text-red-700' }
    };
    const badge = badges[status];
    return (
      <span className={`px-3 py-1 ${badge.color} rounded-full text-xs font-medium`}>
        {badge.text}
      </span>
    );
  };

  const getPaymentBadge = (status) => {
    return (
      <span className={`px-3 py-1 ${
        status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
      } rounded-full text-xs font-medium flex items-center`}>
        <CreditCard className="w-3 h-3 mr-1.5" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const getRefundBadge = (status) => {
    const badges = {
      pending: { text: 'Pending', color: 'bg-yellow-100 text-yellow-700' },
      approved: { text: 'Approved', color: 'bg-green-100 text-green-700' },
      rejected: { text: 'Rejected', color: 'bg-red-100 text-red-700' },
      processed: { text: 'Processed', color: 'bg-blue-100 text-blue-700' }
    };
    const badge = badges[status];
    return (
      <span className={`px-3 py-1 ${badge.color} rounded-full text-xs font-medium`}>
        {badge.text}
      </span>
    );
  };

  // Handlers
  const handleAddProduct = () => {
    setEditableProduct({
      name: '',
      brand: '',
      category: categories.length > 0 ? categories[0]._id : '',
      price: 0,
      stock: 0,
      image: 'https://via.placeholder.com/400',
      description: '',
      expiryDate: ''
    });
    setIsProductModalOpen(true);
  };

  const handleViewProduct = (product) => {
    setEditableProduct({ ...product });
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = async () => {
    if (!editableProduct) return;

    // Validation
    if (!editableProduct.name.trim()) {
      alert('Product name is required!');
      return;
    }
    if (!editableProduct.category) {
      alert('Please select a category!');
      return;
    }
    if (!editableProduct.price || editableProduct.price <= 0) {
      alert('Please enter a valid price!');
      return;
    }
    if (editableProduct.stock < 0) {
      alert('Stock cannot be negative!');
      return;
    }

    try {
      if (editableProduct._id) {
        // Update existing product
        await dispatch(
          editProduct({
            id: editableProduct._id,
            data: editableProduct
          })
        ).unwrap();
        alert('Product updated successfully!');
      } else {
        // Create new product
        await dispatch(createProduct(editableProduct)).unwrap();
        alert('Product added successfully!');
      }
      
      setIsProductModalOpen(false);
      setEditableProduct(null);
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Failed to save product. Please try again.');
    }
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      dispatch(removeProduct(id));
    }
  };

  // Category Handlers
  const handleAddCategory = () => {
    setEditableCategory({
      name: '',
      description: ''
    });
    setIsCategoryModalOpen(true);
  };

  const handleEditCategory = (category) => {
    setEditableCategory({ ...category });
    setIsCategoryModalOpen(true);
  };

  const handleSaveCategory = async () => {
    if (!editableCategory) return;

    // Validation
    if (!editableCategory.name.trim()) {
      alert('Category name is required!');
      return;
    }

    setIsAddingCategory(true);
    
    try {
      if (editableCategory._id) {
        // Update existing category
        await dispatch(
          editCategory({
            id: editableCategory._id,
            data: editableCategory
          })
        ).unwrap();
        alert('Category updated successfully!');
      } else {
        // Create new category
        await dispatch(createCategory(editableCategory)).unwrap();
        alert('Category added successfully!');
      }
      
      setIsCategoryModalOpen(false);
      setEditableCategory(null);
    } catch (error) {
      console.error('Error saving category:', error);
      alert('Failed to save category. Please try again.');
    } finally {
      setIsAddingCategory(false);
    }
  };

  const handleDeleteCategory = (id, name) => {
    if (window.confirm(`Are you sure you want to delete category "${name}"?`)) {
      dispatch(removeCategory(id));
    }
  };

  const handleVerifyPrescription = (prescriptionId, action) => {
    console.log(`${action} prescription:`, prescriptionId);
  };

  const handleUpdateOrderStatus = (orderId, status) => {
    console.log('Update order status:', orderId, status);
  };

  const handleProcessReturn = (returnId, action) => {
    console.log(`${action} return:`, returnId);
  };

  const handleDownloadPrescription = (fileName) => {
    console.log('Download prescription:', fileName);
  };

  // Loading and Error States
  if (productsLoading || categoriesLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading pharmacy data...</p>
        </div>
      </div>
    );
  }

  if (productsError || categoriesError) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <XCircle className="w-8 h-8 text-red-600" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Error Loading Data</h3>
          <p className="text-gray-600 mb-4">
            {productsMessage || categoriesMessage || 'An error occurred while loading pharmacy data.'}
          </p>
          <button
            onClick={() => {
              dispatch(fetchProducts());
              dispatch(fetchCategories());
            }}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center mx-auto"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Page Header */}
      <div className="bg-white shadow-sm px-4 sm:px-6 py-4 sticky top-0 z-40 border-b border-gray-100">
        <div className="flex flex-col gap-4">
          {/* Top Row: Title and Mobile Actions */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Pharmacy</h1>
              <p className="text-sm text-gray-500 mt-1 hidden sm:block">
                Manage medicines and pharmacy orders
              </p>
            </div>
            {/* Mobile Add Button */}
            <button
              onClick={handleAddProduct}
              className="flex md:hidden items-center justify-center p-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              aria-label="Add Product"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search medicines..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all w-full"
            />
          </div>

          {/* Desktop Filters and Actions */}
          <div className="hidden md:flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search medicines..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all w-64"
                />
              </div>

              <div className="relative">
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="pl-4 pr-8 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none appearance-none bg-white"
                >
                  <option value="all">All Categories</option>
                  {categories.map((category) => (
                    <option key={category._id} value={category._id}>
                      {category.name}
                    </option>
                  ))}
                </select>
                <Filter className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
              </div>

              <div className="relative">
                <select
                  value={stockFilter}
                  onChange={(e) => setStockFilter(e.target.value)}
                  className="pl-4 pr-8 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none appearance-none bg-white"
                >
                  <option value="all">All Stock Status</option>
                  <option value="in_stock">In Stock</option>
                  <option value="low_stock">Low Stock</option>
                  <option value="out_of_stock">Out of Stock</option>
                </select>
                <Package className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={handleAddCategory}
                className="flex items-center px-4 py-2.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Category
              </button>
              <button
                onClick={handleAddProduct}
                className="flex items-center px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Product
              </button>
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
                <p className="text-sm text-gray-500">Total Products</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stats.totalProducts}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-xl">
                <ShoppingBag className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-green-600 text-sm">
              <span>+5%</span>
              <span className="ml-2">vs last month</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Low Stock Items</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stats.lowStock}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-xl">
                <AlertTriangle className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-yellow-600 text-sm">
              <span>Restock Needed</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Pending Prescriptions</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stats.pendingPrescriptions}</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-xl">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-purple-600 text-sm">
              <span>Verification Pending</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Orders Today</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{stats.todayOrders}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-xl">
                <Truck className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-green-600 text-sm">
              <span>On Track</span>
            </div>
          </div>
        </div>

        {/* Category Management Section */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 mb-8">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-800">Categories</h2>
            <div className="text-sm text-gray-500">
              {categories.length} categories
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Category Name</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Description</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Products</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {categories.map((category) => {
                  const productCount = products.filter(p => p.category === category._id).length;
                  return (
                    <tr key={category._id} className="hover:bg-gray-50 transition-colors duration-200">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center mr-3">
                            <span className="text-purple-700 font-semibold text-sm">
                              {category.name.charAt(0)}
                            </span>
                          </div>
                          <span className="text-sm font-medium text-gray-900">{category.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 max-w-xs truncate">
                        {category.description || 'No description'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                          {productCount} products
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleEditCategory(category)}
                            className="p-2 hover:bg-purple-50 rounded-lg transition-colors"
                            title="Edit Category"
                          >
                            <Edit2 className="w-5 h-5 text-purple-600" />
                          </button>
                          <button
                            onClick={() => handleDeleteCategory(category._id, category.name)}
                            className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete Category"
                          >
                            <Trash2 className="w-5 h-5 text-red-600" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {categories.length === 0 && (
            <div className="px-6 py-12 text-center">
              <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <Plus className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900">No categories found</h3>
              <p className="mt-1 text-sm text-gray-500">
                Add your first category to get started
              </p>
              <button
                onClick={handleAddCategory}
                className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                <Plus className="w-4 h-4 mr-2 inline" />
                Add Category
              </button>
            </div>
          )}
        </div>

        {/* Product Catalog Section */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 mb-8 hidden md:block">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-800">Product Catalog</h2>
            <div className="text-sm text-gray-500">
              Showing {filteredProducts.length} of {products.length} products
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Product</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Price</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Brand</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Stock</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredProducts.map((product) => (
                  <tr key={product._id} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-12 w-12 rounded-lg overflow-hidden border border-gray-200">
                          <img 
                            src={product.image || 'https://via.placeholder.com/100'} 
                            alt={product.name} 
                            className="h-full w-full object-cover" 
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = 'https://via.placeholder.com/100';
                            }}
                          />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{product.name}</div>
                          <div className="text-xs text-gray-500">{product.brand || 'N/A'}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                        {getCategoryName(product.category)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                      ₹{product.price?.toFixed(2) || '0.00'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                      {product.brand || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                      {product.stock || 0}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStockBadge(getStockStatus(product.stock))}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleViewProduct(product)}
                          className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                          title="View/Edit Details"
                        >
                          <Edit2 className="w-5 h-5 text-blue-600" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product._id)}
                          className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete Product"
                        >
                          <XCircle className="w-5 h-5 text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <div className="px-6 py-12 text-center">
              <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <ShoppingBag className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900">No products found</h3>
              <p className="mt-1 text-sm text-gray-500">
                {searchQuery || categoryFilter !== 'all' || stockFilter !== 'all'
                  ? 'Try adjusting your filters'
                  : 'Add your first product to get started'}
              </p>
              {(!searchQuery && categoryFilter === 'all' && stockFilter === 'all') && (
                <button
                  onClick={handleAddProduct}
                  className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Plus className="w-4 h-4 mr-2 inline" />
                  Add Product
                </button>
              )}
            </div>
          )}

          {/* Pagination */}
          {filteredProducts.length > 0 && (
            <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
              <div className="text-sm text-gray-700">
                Showing <span className="font-medium">1</span> to <span className="font-medium">{Math.min(10, filteredProducts.length)}</span> of <span className="font-medium">{filteredProducts.length}</span> results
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
                  Next
                  <ChevronRight className="w-4 h-4 inline ml-1" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden grid grid-cols-1 gap-4 mb-8">
          {filteredProducts.map((product) => (
            <div key={product._id} className="bg-white rounded-xl shadow border border-gray-100 overflow-hidden">
              <div className="flex items-center p-4">
                <div className="flex-shrink-0 h-16 w-16 rounded-lg overflow-hidden border border-gray-200">
                  <img 
                    src={product.image || 'https://via.placeholder.com/100'} 
                    alt={product.name} 
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://via.placeholder.com/100';
                    }}
                  />
                </div>
                <div className="ml-4 flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 truncate">{product.name}</h3>
                  <div className="flex items-center mt-1">
                    <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium mr-2">
                      {getCategoryName(product.category)}
                    </span>
                    {getStockBadge(getStockStatus(product.stock))}
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-lg font-bold text-gray-900">₹{product.price?.toFixed(2)}</span>
                    <span className="text-sm text-gray-600">Stock: {product.stock}</span>
                  </div>
                </div>
              </div>
              <div className="px-4 pb-4 flex items-center space-x-2 border-t border-gray-100 pt-3">
                <button
                  onClick={() => handleViewProduct(product)}
                  className="flex-1 px-3 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-sm font-medium"
                >
                  Edit Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Prescription Verification Section */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 mb-8">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-800">Prescription Verification</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Customer</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Order ID</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Prescription</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {prescriptions.filter(p => p.status === 'pending').map((prescription) => (
                  <tr key={prescription.id} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold text-sm mr-3">
                          {prescription.customer.charAt(0)}
                        </div>
                        <span className="text-sm font-medium text-gray-900">{prescription.customer}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                      {prescription.order}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {prescription.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <FileText className="w-5 h-5 text-blue-600" />
                        <span className="text-sm text-gray-700">{prescription.prescriptionFile}</span>
                        <button
                          onClick={() => handleDownloadPrescription(prescription.prescriptionFile)}
                          className="text-blue-600 hover:text-blue-800 transition-colors"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleVerifyPrescription(prescription.id, 'verify')}
                          className="px-3 py-1.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium flex items-center"
                        >
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Verify
                        </button>
                        <button
                          onClick={() => handleVerifyPrescription(prescription.id, 'reject')}
                          className="px-3 py-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium flex items-center"
                        >
                          <XCircle className="w-4 h-4 mr-1" />
                          Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {prescriptions.filter(p => p.status === 'pending').length === 0 && (
            <div className="px-6 py-12 text-center">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900">No pending prescriptions</h3>
              <p className="mt-1 text-sm text-gray-500">
                All prescriptions have been verified
              </p>
            </div>
          )}
        </div>

        {/* Pharmacy Orders Section */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 mb-8">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-800">Pharmacy Orders</h2>
            <div className="text-sm text-gray-500">
              {orders.length} orders
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Order ID</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Customer</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Prescription</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Order Date</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Payment</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Total</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {order.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold text-sm mr-3">
                          {order.customer.charAt(0)}
                        </div>
                        <span className="text-sm text-gray-900">{order.customer}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        order.prescriptionRequired
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-green-100 text-green-700'
                      }`}>
                        {order.prescriptionRequired ? 'Required' : 'Not Required'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {order.orderDate}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getOrderStatusBadge(order.orderStatus)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getPaymentBadge(order.paymentStatus)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {order.total}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <button
                          className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                          title="View Order"
                        >
                          <Eye className="w-5 h-5 text-blue-600" />
                        </button>
                        <div className="relative group">
                          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                            <MoreVertical className="w-5 h-5 text-gray-600" />
                          </button>
                          <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-1 hidden group-hover:block z-10 border border-gray-100">
                            <button
                              onClick={() => handleUpdateOrderStatus(order.id, 'packed')}
                              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center"
                            >
                              <Package className="w-4 h-4 mr-2" />
                              Mark as Packed
                            </button>
                            <button
                              onClick={() => handleUpdateOrderStatus(order.id, 'out_for_delivery')}
                              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center"
                            >
                              <Truck className="w-4 h-4 mr-2" />
                              Out for Delivery
                            </button>
                            <button
                              onClick={() => handleUpdateOrderStatus(order.id, 'delivered')}
                              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center"
                            >
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Mark as Delivered
                            </button>
                            <button
                              onClick={() => handleUpdateOrderStatus(order.id, 'cancelled')}
                              className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center"
                            >
                              <XCircle className="w-4 h-4 mr-2" />
                              Cancel Order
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
        </div>

        {/* Returns & Refunds Section */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-800">Returns & Refunds</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Order ID</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Reason</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Refund Status</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {returns.map((returnItem) => (
                  <tr key={returnItem.id} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {returnItem.orderId}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 max-w-xs truncate">
                      {returnItem.reason}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {returnItem.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getRefundBadge(returnItem.refundStatus)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {returnItem.amount}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleProcessReturn(returnItem.id, 'approve')}
                          className={`p-2 rounded-lg transition-colors ${
                            returnItem.refundStatus === 'pending'
                              ? 'hover:bg-green-50 text-green-600'
                              : 'text-gray-300 cursor-not-allowed'
                          }`}
                          disabled={returnItem.refundStatus !== 'pending'}
                          title="Approve Refund"
                        >
                          <CheckCircle className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleProcessReturn(returnItem.id, 'reject')}
                          className={`p-2 rounded-lg transition-colors ${
                            returnItem.refundStatus === 'pending'
                              ? 'hover:bg-red-50 text-red-600'
                              : 'text-gray-300 cursor-not-allowed'
                          }`}
                          disabled={returnItem.refundStatus !== 'pending'}
                          title="Reject Refund"
                        >
                          <XCircle className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleProcessReturn(returnItem.id, 'process')}
                          className={`p-2 rounded-lg transition-colors ${
                            returnItem.refundStatus === 'approved'
                              ? 'hover:bg-blue-50 text-blue-600'
                              : 'text-gray-300 cursor-not-allowed'
                          }`}
                          disabled={returnItem.refundStatus !== 'approved'}
                          title="Process Refund"
                        >
                          <RefreshCw className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {returns.length === 0 && (
            <div className="px-6 py-12 text-center">
              <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <ShoppingBag className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-900">No returns or refunds</h3>
              <p className="mt-1 text-sm text-gray-500">
                All orders have been successfully delivered
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Product Modal */}
      {isProductModalOpen && editableProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setIsProductModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl shadow-2xl max-w-5xl w-full max-h-[92vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* HEADER */}
            <div className="flex items-center justify-between px-8 py-5 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
              <div>
                <h2 className="text-2xl font-bold">
                  {editableProduct._id ? 'Edit Product' : 'Add New Product'}
                </h2>
                <p className="text-blue-100 text-sm">
                  {editableProduct._id ? 'Update product details carefully' : 'Fill in all required fields'}
                </p>
              </div>
              <button
                onClick={() => setIsProductModalOpen(false)}
                className="w-10 h-10 rounded-full hover:bg-white/20 flex items-center justify-center text-xl"
              >
                ✕
              </button>
            </div>

            {/* BODY */}
            <div className="overflow-y-auto max-h-[calc(92vh-160px)] p-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* LEFT: IMAGE */}
                <div className="lg:col-span-1">
                  <div className="sticky top-4">
                    <div className="rounded-2xl overflow-hidden border shadow-md bg-gray-50">
                      <img
                        src={editableProduct.image || 'https://via.placeholder.com/400'}
                        alt={editableProduct.name || 'Product Image'}
                        className="w-full h-64 object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://via.placeholder.com/400';
                        }}
                      />
                    </div>
                    <div className="mt-4">
                      <label className="text-sm font-medium text-gray-700 block mb-1">
                        Image URL
                      </label>
                      <input
                        type="text"
                        value={editableProduct.image || ''}
                        onChange={(e) =>
                          setEditableProduct({
                            ...editableProduct,
                            image: e.target.value,
                          })
                        }
                        className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="https://example.com/image.jpg"
                      />
                    </div>
                  </div>
                </div>

                {/* RIGHT: FORM */}
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* NAME */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1">
                      Product Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={editableProduct.name}
                      onChange={(e) =>
                        setEditableProduct({
                          ...editableProduct,
                          name: e.target.value,
                        })
                      }
                      className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter product name"
                    />
                  </div>

                  {/* BRAND */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1">
                      Brand
                    </label>
                    <input
                      type="text"
                      value={editableProduct.brand || ''}
                      onChange={(e) =>
                        setEditableProduct({
                          ...editableProduct,
                          brand: e.target.value,
                        })
                      }
                      className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter brand name"
                    />
                  </div>

                  {/* CATEGORY */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1">
                      Category <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={editableProduct.category}
                      onChange={(e) =>
                        setEditableProduct({
                          ...editableProduct,
                          category: e.target.value,
                        })
                      }
                      className="w-full border rounded-xl px-4 py-2 bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Category</option>
                      {categories.map((category) => (
                        <option key={category._id} value={category._id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* PRICE */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1">
                      Price (₹) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={editableProduct.price}
                      onChange={(e) =>
                        setEditableProduct({
                          ...editableProduct,
                          price: Number(e.target.value),
                        })
                      }
                      className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                    />
                  </div>

                  {/* STOCK */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1">
                      Stock Quantity <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      value={editableProduct.stock}
                      onChange={(e) =>
                        setEditableProduct({
                          ...editableProduct,
                          stock: Number(e.target.value),
                        })
                      }
                      className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="0"
                      min="0"
                    />
                  </div>

                  {/* EXPIRY */}
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1">
                      Expiry Date
                    </label>
                    <input
                      type="date"
                      value={editableProduct.expiryDate || ''}
                      onChange={(e) =>
                        setEditableProduct({
                          ...editableProduct,
                          expiryDate: e.target.value,
                        })
                      }
                      className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  {/* DESCRIPTION */}
                  <div className="md:col-span-2">
                    <label className="text-sm font-medium text-gray-700 block mb-1">
                      Description
                    </label>
                    <textarea
                      rows={4}
                      value={editableProduct.description || ''}
                      onChange={(e) =>
                        setEditableProduct({
                          ...editableProduct,
                          description: e.target.value,
                        })
                      }
                      className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Write product description..."
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* FOOTER */}
            <div className="flex justify-end gap-3 px-8 py-5 border-t bg-gray-50">
              <button
                onClick={() => setIsProductModalOpen(false)}
                className="px-6 py-2 rounded-xl border bg-white hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveProduct}
                className="px-6 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 shadow-md transition-colors"
              >
                {editableProduct._id ? 'Save Changes' : 'Add Product'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Category Modal */}
      {isCategoryModalOpen && editableCategory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setIsCategoryModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl shadow-2xl max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* HEADER */}
            <div className="flex items-center justify-between px-8 py-5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-t-3xl">
              <div>
                <h2 className="text-2xl font-bold">
                  {editableCategory._id ? 'Edit Category' : 'Add New Category'}
                </h2>
                <p className="text-purple-100 text-sm">
                  {editableCategory._id 
                    ? 'Update category details' 
                    : 'Create a new product category'}
                </p>
              </div>
              <button
                onClick={() => setIsCategoryModalOpen(false)}
                className="w-10 h-10 rounded-full hover:bg-white/20 flex items-center justify-center text-xl"
              >
                ✕
              </button>
            </div>

            {/* BODY */}
            <div className="p-8">
              <div className="space-y-6">
                {/* Category Name */}
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">
                    Category Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={editableCategory.name}
                    onChange={(e) => setEditableCategory({ ...editableCategory, name: e.target.value })}
                    className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="e.g., Pain Relief, Antibiotics, Vitamins"
                    autoFocus
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={editableCategory.description || ''}
                    onChange={(e) => setEditableCategory({ ...editableCategory, description: e.target.value })}
                    className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                    placeholder="Describe this category (optional)..."
                  />
                </div>
              </div>
            </div>

            {/* FOOTER */}
            <div className="flex justify-end gap-3 px-8 py-5 border-t bg-gray-50 rounded-b-3xl">
              <button
                onClick={() => {
                  setIsCategoryModalOpen(false);
                  setEditableCategory(null);
                }}
                className="px-6 py-2.5 rounded-xl border bg-white hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveCategory}
                disabled={isAddingCategory || !editableCategory.name.trim()}
                className={`px-6 py-2.5 rounded-xl text-white shadow-md transition-colors flex items-center ${
                  isAddingCategory || !editableCategory.name.trim()
                    ? 'bg-purple-300 cursor-not-allowed'
                    : 'bg-purple-600 hover:bg-purple-700'
                }`}
              >
                {isAddingCategory ? (
                  <>
                    <svg className="animate-spin h-4 w-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Saving...
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 mr-2" />
                    {editableCategory._id ? 'Update Category' : 'Add Category'}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Pharmacy;