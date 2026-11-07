import React from 'react';



const MisOnlySold = React.lazy(() => import('../views/purchase/MisOnlySold'))
const HaritaModelMapping = React.lazy(() => import('../views/purchase/HaritaModelMapping'))
const StockAvailabilityDashboard = React.lazy(() => import('../views/purchase/StockAvailabilityDashboard'))
const MisOnlyVehicles = React.lazy(() => import('../views/purchase/MisOnlyVehicles'))
const AdvantageTVSVehicles = React.lazy(() => import('../views/purchase/AdvantageTVSVehicles'))
const AdvantageModelMapping = React.lazy(() => import('../views/purchase/AdvantageModelMapping'))
const StockDashboard = React.lazy(() => import('../views/purchase/StockDashboard'))
const PurchaseOrderDashboard = React.lazy(() => import('../views/purchase/PurchaseOrderDashboard'))
const PurchaseOrderConfig = React.lazy(() => import('../views/purchase/PurchaseOrderConfig'))
const PurchaseConfigList = React.lazy(() => import('../views/purchase/PurchaseConfigList'))
const InwardStock = React.lazy(() => import('../views/purchase/InwardStock'))
const RtoChassis = React.lazy(()=> import('../views/purchase/RtoChassis'))
const StockList = React.lazy(() => import('../views/purchase/StockList'))
const StockAlert = React.lazy(() => import('../views/purchase/StockAlert'))
const StockVerification = React.lazy(() => import('../views/purchase/StockVerification'))
const StockTransfer = React.lazy(() => import('../views/purchase/StockTransfer'))
const UploadChallan = React.lazy(() => import('../views/purchase/UploadChallan'))
export const purchaseRoutes = [
  { path: '/stock-availability-dashboard', name: 'Stock Availability Dashboard', element: StockAvailabilityDashboard},
  { path: '/mis-only-vehicles', name: 'MIS Only Vehicles', element: MisOnlyVehicles},
  { path: '/mis-only-sold', name: 'MIS Only Sold', element: MisOnlySold},
  { path: '/advantage-tvs-vehicles', name: 'Advantage TVS Vehicles', element: AdvantageTVSVehicles},
  { path: '/advantage-model-mapping', name: 'Advantage Model Mapping', element: AdvantageModelMapping},
  { path: '/harita-model-mapping', name: 'Harita Model Mapping', element: HaritaModelMapping},
  { path: '/inward-stock', name: 'Inward Stock', element: InwardStock},
  { path: '/stock-dashboard', name: 'Stock Dashboard', element: StockDashboard},
   { path: '/purchase-order-dashboard', name: 'Purchase Order Dashboard', element: PurchaseOrderDashboard},
    { path: '/purchase-order-config', name: 'Purchase Order Dashboard', element: PurchaseOrderConfig},
      { path: '/purchase-config-list', name: 'Purchase Config List', element: PurchaseConfigList},
  {path:'/rto-chassis', name:'RTO Chassis', element: RtoChassis },
  { path: '/update-inward/:id', name: 'Update Inward Stock', element: InwardStock},
  { path: '/inward-list', name: 'Stock List', element: StockList},
  { path: '/stock-alert', name: 'Stock Alert', element: StockAlert},
  { path:'/stock-verification',name: 'Stock Verification', element: StockVerification},
  { path:'/stock-transfer',name: 'Stock Transfer', element: StockTransfer},
  { path:'/upload-challan',name: 'Upload Challan', element: UploadChallan},
];