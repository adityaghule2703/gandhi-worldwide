import React from 'react';



const StockAuditList = React.lazy(() => import('../views/stockaudit/StockAuditList'))


export const stockAuditRoutes = [
 

      { path: '/stockaudit/stock-audit-list', name: 'Stock Audit List', element: StockAuditList},
 
];