import React from 'react'
import { purchaseRoutes } from './routes/purchaseRoutes'
import { masterRoutes } from './routes/masterRoutes'
import { salesRoutes } from './routes/salesRoutes'
import { rtoRoutes } from './routes/rtoRoutes'
import { fundMasterRoutes } from './routes/fundMasterRoutes'
import { accountRoutes } from './routes/accountRoutes'
import { fundManagementRoutes } from './routes/fundManagementRoutes'
import { userManagementRoutes } from './routes/userManagementRoutes'
import { subdealerRoutes } from './routes/subdealerRoutes'
import { quotationRoutes } from './routes/quotationRoutes'
import { insuranceRoutes } from './routes/insuranceRoutes'
import { branchStockAuditRoutes } from './routes/branchStockAuditRoutes'
import { stockMovementRoutes } from './routes/stockMovementRoutes'
import { serviceManagementRoutes } from './routes/serviceManagementRoutes'
import { hrManagementRoutes } from './routes/hrManagementRoutes'
import { aiMasterRoutes } from './routes/aiMasterRoutes'
import { kycBufferMaster } from './routes/kycBufferRoutes'
import { KycBulkDownloadRoutes }  from './routes/KycBulkDownloadRoutes'
import { DmsPunchingSystemRoutes } from './routes/dmsPunchingSystemRoutes'
import { stockAuditRoutes } from './routes/stockAuditRoutes'

const Dashboard = React.lazy(() => import('./views/dashboard/Dashboard'))
const AutoverseDashboard = React.lazy(() => import('./views/autoverse/AutoverseDashboard'))

const Widgets = React.lazy(() => import('./views/widgets/Widgets'))

const routes = [
  { path: '/', exact: true, name: 'Home' },
  { path: '/dashboard', name: 'Dashboard', element: Dashboard },
  { path: '/autoverse-dashboard', name: 'Autoverse Dashboard', element: AutoverseDashboard },
  
  //purchase
   ...purchaseRoutes,

   ...hrManagementRoutes,

   ...serviceManagementRoutes,

   ...stockMovementRoutes,

   ...stockAuditRoutes,

   ...branchStockAuditRoutes,
   
  //Masters
  ...masterRoutes,

  ...aiMasterRoutes,
  //Sales
   ...salesRoutes,
  //RTO

   ...rtoRoutes,
  //Fund Management
   ...fundManagementRoutes,
   //Acount
   ...accountRoutes,
  //Fund-Master
  ...fundMasterRoutes,

  //Quotation
  ...quotationRoutes,

  //insurance
  ...insuranceRoutes,

  ...kycBufferMaster,

  ...KycBulkDownloadRoutes,

  ...DmsPunchingSystemRoutes,

  // Subdealer
  ...subdealerRoutes,

  //User Management
  ...userManagementRoutes,
  { path: '/widgets', name: 'Widgets', element: Widgets },
]

export default routes
