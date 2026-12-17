// import React from 'react'
// import CIcon from '@coreui/icons-react'
// import {
//     cilBank,
//     cilCarAlt,
//     cilCart,
//     cilChartLine,
//     cilDescription,
//     cilDollar,
//     cilLibrary,
//     cilMoney,
//     cilShieldAlt,
//     cilSpeedometer,
//     cilUser,
//     cilPeople,
//     cilSettings,
//     cilApps,
//     cilWarning,
//     cilInbox,
// } from '@coreui/icons'
// import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'
// import { MODULES, PAGES, canViewPage } from 'src/utils/modulePermissions'
// import {
//     EXTRA_PAGES,
//     getSubscriptionPlan,
//     isPageAllowedBySubscription,
// } from 'src/utils/subscriptionPermissions'

// const getNav = (userPermissions = [], meData = null) => {
//     const _nav = []

//     const token = localStorage.getItem('token')
//     if (!token) {
//         return [{
//             component: CNavItem,
//             name: 'Login',
//             to: '/login',
//             icon: < CIcon icon = { cilSpeedometer }
//             customClassName = "nav-icon" / > ,
//         }, ]
//     }

//     const plan = getSubscriptionPlan(meData)
//         // Backend sends both "SALES_REPORT" and "SALES REPORT"
//     const hasRolePermission = (moduleKey, pageKey) =>
//         canViewPage(userPermissions, moduleKey, pageKey) ||
//         canViewPage(userPermissions, String(moduleKey).replace(/ /g, '_'), pageKey)

//     const canView = (moduleKey, pageKey) =>
//         hasRolePermission(moduleKey, pageKey) &&
//         isPageAllowedBySubscription(plan, moduleKey, pageKey)

//     // New pages: superadmin can see them before the backend adds their permissions
//     const canViewExtra = ([moduleKey, pageKey]) =>
//         plan === 'pro' &&
//         isPageAllowedBySubscription(plan, moduleKey, pageKey) &&
//         (Boolean(meData && meData.is_superadmin) || hasRolePermission(moduleKey, pageKey))

//     if (canView(MODULES.DASHBOARD, PAGES.DASHBOARD.ANALYTICS)) {
//         _nav.push({
//             component: CNavItem,
//             name: 'Dashboard',
//             to: '/dashboard',
//             icon: < CIcon icon = { cilSpeedometer }
//             customClassName = "nav-icon" / > ,
//             badge: { color: 'info', text: 'NEW' },
//         })
//     }

//     const navLengthBeforeComponents = _nav.length

//     // ---- IDT ----
//     const stockMovementItems = []
//     if (canView(MODULES.STOCK_MOVEMENT, PAGES.STOCK_MOVEMENT.IDT_LIST))
//         stockMovementItems.push({ component: CNavItem, name: 'IDT List', to: '/stock-movement' })
//     if (canView(MODULES.STOCK_MOVEMENT, PAGES.STOCK_MOVEMENT.IDT_HISTORY))
//         stockMovementItems.push({ component: CNavItem, name: 'IDT History', to: '/stock-movement-history' })
//     if (canView(MODULES.STOCK_MOVEMENT, PAGES.STOCK_MOVEMENT.IDT_REQUESTS))
//         stockMovementItems.push({ component: CNavItem, name: 'IDT Requests', to: '/stock-movement-requests' })
//     if (stockMovementItems.length > 0)
//         _nav.push({
//             component: CNavGroup,
//             name: 'IDT',
//             icon: < CIcon icon = { cilInbox }
//             customClassName = "nav-icon" / > ,
//             items: stockMovementItems
//         })

//     // ---- AUTOVERSE ----
//     {
//         /* const autoverseItems = []
//             if (canViewExtra(EXTRA_PAGES.APPOINTMENT))
//                 autoverseItems.push({ component: CNavItem, name: 'Service Appointment Booking', to: '/service-management/appointments' })
//             if (canViewExtra(EXTRA_PAGES.AUTOVERSE))
//                 autoverseItems.push({ component: CNavItem, name: 'Autoverse Dashboard', to: '/autoverse-dashboard' })
//             if (autoverseItems.length > 0)
//                 _nav.push({
//                     component: CNavGroup,
//                     name: 'Autoverse',
//                     icon: < CIcon icon = { cilSettings }
//                     customClassName = "nav-icon" / > ,
//                     items: autoverseItems
//                 }) */
//     }

//     // ---- HR ----
//     const hrManagementItems = []
//     if (canView(MODULES.HR_MANAGEMENT, PAGES.HR_MANAGEMENT.INCENTIVES_LIST))
//         hrManagementItems.push({ component: CNavItem, name: 'Incentives List', to: '/hr-management/incentives' })
//     if (canView(MODULES.HR_MANAGEMENT, PAGES.HR_MANAGEMENT.SCHEMES_LIST))
//         hrManagementItems.push({ component: CNavItem, name: 'Schemes List', to: '/hr-management/schemes' })
//     if (canView(MODULES.HR_MANAGEMENT, PAGES.HR_MANAGEMENT.INCENTIVE_TRANSACTIONS))
//         hrManagementItems.push({ component: CNavItem, name: 'Incentive Transactions', to: '/hr-management/incentives/transactions' })
//     if (hrManagementItems.length > 0)
//         _nav.push({
//             component: CNavGroup,
//             name: 'HR Management',
//             icon: < CIcon icon = { cilInbox }
//             customClassName = "nav-icon" / > ,
//             items: hrManagementItems
//         })

//     // ---- Purchase ----
//     const purchaseItems = []
//     if (canView(MODULES.PURCHASE, PAGES.PURCHASE.STOCK_DASHBOARD)) purchaseItems.push({ component: CNavItem, name: 'Stock Dashboard', to: '/stock-dashboard' })
//     if (canView(MODULES.PURCHASE, PAGES.PURCHASE.STOCK_AVAILABILITY_DASHBOARD)) purchaseItems.push({ component: CNavItem, name: 'Stock Availability Dashboard', to: '/stock-availability-dashboard' })
//     if (canView(MODULES.PURCHASE, PAGES.PURCHASE.PURCHASE_ORDER_DASHBOARD)) purchaseItems.push({ component: CNavItem, name: 'Purchase Order Dashboard', to: '/purchase-order-dashboard' })
//     if (canView(MODULES.PURCHASE, PAGES.PURCHASE.PURCHASE_ORDER_CONFIG)) purchaseItems.push({ component: CNavItem, name: 'Purchase Order Config', to: '/purchase-order-config' })
//     if (canView(MODULES.PURCHASE, PAGES.PURCHASE.PURCHASE_CONFIG_LIST)) purchaseItems.push({ component: CNavItem, name: 'Purchase Config List', to: '/purchase-config-list' })
//     if (canView(MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK)) purchaseItems.push({ component: CNavItem, name: 'Inward Stock', to: '/inward-list' })
//     if (canView(MODULES.PURCHASE, PAGES.PURCHASE.MIS_ONLY_VEHICLES)) purchaseItems.push({ component: CNavItem, name: 'MIS Only Vehicles', to: '/mis-only-vehicles' })
//     if (canView(MODULES.PURCHASE, PAGES.PURCHASE.MIS_ONLY_SOLD)) purchaseItems.push({ component: CNavItem, name: 'MIS Only Sold', to: '/mis-only-sold' })
//     if (canView(MODULES.PURCHASE, PAGES.PURCHASE.ADVANTAGE_TVS_VEHICLES)) purchaseItems.push({ component: CNavItem, name: 'Advantage TVS Vehicles', to: '/advantage-tvs-vehicles' })
//     if (canView(MODULES.PURCHASE, PAGES.PURCHASE.ADVANTAGE_MODEL_MAPPING)) purchaseItems.push({ component: CNavItem, name: 'Advantage Model Mapping', to: '/advantage-model-mapping' })
//     if (canView(MODULES.PURCHASE, PAGES.PURCHASE.HARITA_MODEL_MAPPING)) purchaseItems.push({ component: CNavItem, name: 'Harita Model Mapping', to: '/harita-model-mapping' })
//     if (canView(MODULES.PURCHASE, PAGES.PURCHASE.STOCK_ALERT)) purchaseItems.push({ component: CNavItem, name: 'Stock Alert', to: '/stock-alert' })
//     if (canView(MODULES.PURCHASE, PAGES.PURCHASE.STOCK_VERIFICATION)) purchaseItems.push({ component: CNavItem, name: 'Stock Verification', to: '/stock-verification' })
//     if (canView(MODULES.PURCHASE, PAGES.PURCHASE.STOCK_TRANSFER)) purchaseItems.push({ component: CNavItem, name: 'Stock Transfer', to: '/stock-transfer' })
//     if (canView(MODULES.PURCHASE, PAGES.PURCHASE.UPLOAD_CHALLAN)) purchaseItems.push({ component: CNavItem, name: 'Upload Challan', to: '/upload-challan' })
//     if (canView(MODULES.PURCHASE, PAGES.PURCHASE.RTO_CHASSIS)) purchaseItems.push({ component: CNavItem, name: 'RTO Chassis', to: '/rto-chassis' })
//     if (purchaseItems.length > 0)
//         _nav.push({
//             component: CNavGroup,
//             name: 'Purchase',
//             to: '/purchase',
//             icon: < CIcon icon = { cilCart }
//             customClassName = "nav-icon" / > ,
//             items: purchaseItems
//         })

//     // ---- KYC Buffer ----
//     const kycBufferItems = []
//     if (canView(MODULES.KYC_BUFFER, PAGES.KYC_BUFFER.KYC_SETTINGS)) kycBufferItems.push({ component: CNavItem, name: 'KYC Settings', to: '/kyc-buffer-master/kyc-settings' })
//     if (canView(MODULES.KYC_BUFFER, PAGES.KYC_BUFFER.GRANT_BUFFER)) kycBufferItems.push({ component: CNavItem, name: 'Grant Buffer', to: '/kyc-buffer-master/grant-buffer' })
//     if (kycBufferItems.length > 0)
//         _nav.push({
//             component: CNavGroup,
//             name: 'KYC Buffer',
//             icon: < CIcon icon = { cilShieldAlt }
//             customClassName = "nav-icon" / > ,
//             items: kycBufferItems
//         })

//     // ---- KYC Bulk Download ----
//     const kycBulkDownloadItems = []
//     if (canView(MODULES.KYC_BULK_DOWNLOAD, PAGES.KYC_BULK_DOWNLOAD.KYC_BULK_DOWNLOAD)) kycBulkDownloadItems.push({ component: CNavItem, name: 'KYC Bulk Download', to: '/kyc-bulk-download/kyc-bulk-download' })
//     if (kycBulkDownloadItems.length > 0)
//         _nav.push({
//             component: CNavGroup,
//             name: 'KYC Bulk Download',
//             icon: < CIcon icon = { cilShieldAlt }
//             customClassName = "nav-icon" / > ,
//             items: kycBulkDownloadItems
//         })

//     // ---- DMS Punching ----
//     const dmsPunchingSystemItems = []
//     if (canView(MODULES.DMS_PUNCHING_SYSTEM, PAGES.DMS_PUNCHING_SYSTEM.INTERESTED_VEHICLES_MAPPING))
//         dmsPunchingSystemItems.push({ component: CNavItem, name: 'Interested Vehicles Mapping', to: '/dms-punching-system/interested-vehicles-mapping' })
//     if (dmsPunchingSystemItems.length > 0)
//         _nav.push({
//             component: CNavGroup,
//             name: 'DMS Punching System',
//             icon: < CIcon icon = { cilShieldAlt }
//             customClassName = "nav-icon" / > ,
//             items: dmsPunchingSystemItems
//         })

//     // ---- Sales ----
//     const salesItems = []
//     if (canView(MODULES.SALES, PAGES.SALES.NEW_BOOKING)) salesItems.push({ component: CNavItem, name: 'New Booking', to: '/new-booking' })
//     if (canView(MODULES.SALES, PAGES.SALES.ALL_BOOKING)) salesItems.push({ component: CNavItem, name: 'All Booking', to: '/booking-list' })
//     if (canView(MODULES.SALES, PAGES.SALES.SELF_INSURANCE)) salesItems.push({ component: CNavItem, name: 'Self Insurance', to: '/self-insurance' })
//     if (canView(MODULES.SALES, PAGES.SALES.DELIVERY_CHALLAN)) salesItems.push({ component: CNavItem, name: 'Delivery Challan', to: '/delivery-challan' })
//     if (canView(MODULES.SALES, PAGES.SALES.GST_INVOICE)) salesItems.push({ component: CNavItem, name: 'TAX Invoice', to: '/invoice' })
//     if (canView(MODULES.SALES, PAGES.SALES.DUMMY_INVOICE)) salesItems.push({ component: CNavItem, name: 'Proforma Invoice', to: '/dummy-invoice' })
//     if (canView(MODULES.SALES, PAGES.SALES.HELMET_INVOICE)) salesItems.push({ component: CNavItem, name: 'Helmet Invoice', to: '/helmet-invoice' })
//     if (canView(MODULES.SALES, PAGES.SALES.DEAL_FORM)) salesItems.push({ component: CNavItem, name: 'Deal Form', to: '/deal-form' })
//     if (canView(MODULES.SALES, PAGES.SALES.UPLOAD_DEAL_FORM)) salesItems.push({ component: CNavItem, name: 'Upload Deal Form & Delivery Challan', to: '/upload-deal' })
//     if (salesItems.length > 0)
//         _nav.push({
//             component: CNavGroup,
//             name: 'Sales',
//             to: '/sales',
//             icon: < CIcon icon = { cilDescription }
//             customClassName = "nav-icon" / > ,
//             items: salesItems
//         })

//     // ---- Sales Report ----
//     const salesReportItems = []
//     if (canView(MODULES.SALES_REPORT, PAGES.SALES_REPORT.SALES_PERSON_WISE)) salesReportItems.push({ component: CNavItem, name: 'Sales Person Wise', to: '/sales-report' })
//     if (canView(MODULES.SALES_REPORT, PAGES.SALES_REPORT.SALES_DASHBOARD)) salesReportItems.push({ component: CNavItem, name: 'Sales Dashboard', to: '/sales-dashboard' })
//     if (canView(MODULES.SALES_REPORT, PAGES.SALES_REPORT.CLAIM_DASHBOARD)) salesReportItems.push({ component: CNavItem, name: 'Claim Dashboard', to: '/claim-dashboard' })
//     if (canView(MODULES.SALES_REPORT, PAGES.SALES_REPORT.SALES_DETAILED_REPORT)) salesReportItems.push({ component: CNavItem, name: 'Sales Detailed Report', to: '/sales-detailed-report' })
//     if (canView(MODULES.SALES_REPORT, PAGES.SALES_REPORT.PERIODIC_REPORT)) salesReportItems.push({ component: CNavItem, name: 'Periodic Report', to: '/periodic-report' })
//     if (salesReportItems.length > 0)
//         _nav.push({
//             component: CNavGroup,
//             name: 'Sales Report',
//             to: '/sales-report',
//             icon: < CIcon icon = { cilChartLine }
//             customClassName = "nav-icon" / > ,
//             items: salesReportItems
//         })

//     // ---- Quotation ----
//     if (canView(MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST))
//         _nav.push({
//             component: CNavItem,
//             name: 'Quotation',
//             to: '/quotation-list',
//             icon: < CIcon icon = { cilDescription }
//             customClassName = "nav-icon" / >
//         })

//     // ---- Enquiry Punch ----
//     if (canView(MODULES.ENQUIRY_PUNCH, PAGES.ENQUIRY_PUNCH.ENQUIRY_PUNCH))
//         _nav.push({
//             component: CNavItem,
//             name: 'Enquiry Punch',
//             to: '/enquiry-punch',
//             icon: < CIcon icon = { cilDescription }
//             customClassName = "nav-icon" / >
//         })

//     // ---- Account ----
//     const accountItems = []
//     if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.DASHBOARD)) accountItems.push({ component: CNavItem, name: 'Dashboard', to: '/account-dashboard' })
//     if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.RECEIPTS)) accountItems.push({ component: CNavItem, name: 'Receipts', to: '/account/receipt' })
//     if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.DEBIT_NOTE)) accountItems.push({ component: CNavItem, name: 'Debit Note', to: '/debit-note' })
//     if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.REFUND)) accountItems.push({ component: CNavItem, name: 'Refund', to: '/refund' })
//     if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.CLAIMS)) accountItems.push({ component: CNavItem, name: 'Claims', to: '/claims' })
//     if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.HSRP_BRACKET_SALES_INVOICE)) accountItems.push({ component: CNavItem, name: 'HSRP Bracket Sales Invoice', to: '/hsrpbracketsalesinvoice' })
//     if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.CANCELLED_BOOKING)) accountItems.push({ component: CNavItem, name: 'Cancelled Booking', to: '/cancelled-booking' })
//     if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.ALL_RECEIPTS)) accountItems.push({ component: CNavItem, name: 'All Receipts', to: '/account/all-receipt' })
//     if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.LEDGERS)) accountItems.push({ component: CNavItem, name: 'Ledgers', to: '/view-ledgers' })
//     if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.EXCHANGE_LEDGER)) accountItems.push({ component: CNavItem, name: 'Exchange Ledger', to: '/exchange-ledgers' })
//     if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.BROKER_PAYMENT_VERIFICATION)) accountItems.push({ component: CNavItem, name: 'Broker Payment Verification', to: '/broker-payment' })
//     if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.DP_RECEIPT)) accountItems.push({ component: CNavItem, name: 'DP Receipt', to: '/downpayment-receipt' })
//     if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.RECEIPTS_DASHBOARD)) accountItems.push({ component: CNavItem, name: 'Receipts Dashboard', to: '/finance-receipts-dashboard' })
//     if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.REPORT_DASHBOARD)) accountItems.push({ component: CNavItem, name: 'Report Dashboard', to: '/finance-report-dashboard' })
//     if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.REPORT_DISBURSEMENT)) accountItems.push({ component: CNavItem, name: 'Report Disbursement', to: '/finance-disbursement' })
//     if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.REPORT)) accountItems.push({ component: CNavItem, name: 'Report', to: '/receipt-report' })
//     if (accountItems.length > 0)
//         _nav.push({
//             component: CNavGroup,
//             name: 'Account',
//             icon: < CIcon icon = { cilMoney }
//             customClassName = "nav-icon" / > ,
//             items: accountItems
//         })

//     // ---- Insurance ----
//     const insuranceItems = []
//     if (canView(MODULES.INSURANCE, PAGES.INSURANCE.DASHBOARD)) insuranceItems.push({ component: CNavItem, name: 'Dashboard', to: '/insurance-dashboard' })
//     if (canView(MODULES.INSURANCE, PAGES.INSURANCE.INSURANCE_DETAILS)) insuranceItems.push({ component: CNavItem, name: 'Insurance Details', to: '/insurance-details' })
//     if (canView(MODULES.INSURANCE, PAGES.INSURANCE.AI_INSURANCE_DASHBOARD)) insuranceItems.push({ component: CNavItem, name: 'AI Insurance Dashboard', to: '/ai-insurance-dashboard' })
//     if (canView(MODULES.INSURANCE, PAGES.INSURANCE.DOWNLOAD_INSURANCE)) insuranceItems.push({ component: CNavItem, name: 'Download Insurance', to: '/downloadinsurance/downloadinsurance' })
//     if (canView(MODULES.INSURANCE, PAGES.INSURANCE.INSURANCE_ISSUES)) insuranceItems.push({ component: CNavItem, name: 'Insurance Issues', to: '/insurance-issues' })
//     if (insuranceItems.length > 0)
//         _nav.push({
//             component: CNavGroup,
//             name: 'Insurance',
//             to: '/insurance',
//             icon: < CIcon icon = { cilShieldAlt }
//             customClassName = "nav-icon" / > ,
//             items: insuranceItems
//         })

//     // ---- RTO ----
//     const rtoItems = []
//     if (canView(MODULES.RTO, PAGES.RTO.DASHBOARD)) rtoItems.push({ component: CNavItem, name: 'Dashboard', to: '/rto-dashboard' })
//     if (canView(MODULES.RTO, PAGES.RTO.RTO_INVOICE)) rtoItems.push({ component: CNavItem, name: 'RTO Invoice', to: '/rto-invoice' })
//     if (canView(MODULES.RTO, PAGES.RTO.APPLICATION)) rtoItems.push({ component: CNavItem, name: 'Application', to: '/rto/application' })
//         // RTO Punching is not in the Pro Excel (shares RTO_PAPER key, so hide it for Pro here)
//     if (plan !== 'pro' && canView(MODULES.RTO, PAGES.RTO.RTO_PAPER)) rtoItems.push({ component: CNavItem, name: 'RTO Punching', to: '/rto/rto-punching' })
//     if (canView(MODULES.RTO, PAGES.RTO.RTO_PAPER)) rtoItems.push({ component: CNavItem, name: 'RTO Paper', to: '/rto/rto-paper' })
//     if (canView(MODULES.RTO, PAGES.RTO.RTO_TAX)) rtoItems.push({ component: CNavItem, name: 'RTO Tax', to: '/rto/rto-tax' })
//     if (canView(MODULES.RTO, PAGES.RTO.HSRP_ORDERING)) rtoItems.push({ component: CNavItem, name: 'HSRP Ordering', to: '/rto/hsrp-ordering' })
//     if (canView(MODULES.RTO, PAGES.RTO.HSRP_INSTALLATION)) rtoItems.push({ component: CNavItem, name: 'HSRP Installation', to: '/rto/hsrp-installation' })
//     if (canView(MODULES.RTO, PAGES.RTO.RC_CONFIRMATION)) rtoItems.push({ component: CNavItem, name: 'RC Confirmation', to: '/rto/rc-confirmation' })
//     if (canView(MODULES.RTO, PAGES.RTO.VAHAN_PORTAL)) rtoItems.push({ component: CNavItem, name: 'HSRP Update On Vahan Portal', to: '/rto/vahanportal' })
//     if (canView(MODULES.RTO, PAGES.RTO.REPORT)) rtoItems.push({ component: CNavItem, name: 'Report', to: '/rto/rto-report' })
//     if (rtoItems.length > 0)
//         _nav.push({
//             component: CNavGroup,
//             name: 'RTO',
//             icon: < CIcon icon = { cilCarAlt }
//             customClassName = "nav-icon" / > ,
//             items: rtoItems
//         })

//     // ---- Fund Management ----
//     const fundManagementItems = []
//     if (canView(MODULES.FUND_MANAGEMENT, PAGES.FUND_MANAGEMENT.CASH_VOUCHER)) fundManagementItems.push({ component: CNavItem, name: 'Cash Voucher', to: '/cash-voucher' })
//     if (canView(MODULES.FUND_MANAGEMENT, PAGES.FUND_MANAGEMENT.CONTRA_VOUCHER)) fundManagementItems.push({ component: CNavItem, name: 'Contra Voucher', to: '/contra-voucher' })
//     if (canView(MODULES.FUND_MANAGEMENT, PAGES.FUND_MANAGEMENT.CONTRA_APPROVAL)) fundManagementItems.push({ component: CNavItem, name: 'Contra Approval', to: '/contra-approval' })
//     if (canView(MODULES.FUND_MANAGEMENT, PAGES.FUND_MANAGEMENT.WORKSHOP_CASH_RECEIPT)) fundManagementItems.push({ component: CNavItem, name: 'Workshop Cash Receipt', to: '/workshop-receipt' })
//     if (canView(MODULES.FUND_MANAGEMENT, PAGES.FUND_MANAGEMENT.ALL_CASH_RECEIPT)) fundManagementItems.push({ component: CNavItem, name: 'All Cash Receipt', to: '/cash-receipt' })
//     if (canView(MODULES.FUND_MANAGEMENT, PAGES.FUND_MANAGEMENT.CASH_BOOK)) fundManagementItems.push({ component: CNavItem, name: 'Cash Book', to: '/cash-book' })
//     if (canView(MODULES.FUND_MANAGEMENT, PAGES.FUND_MANAGEMENT.DAY_BOOK)) fundManagementItems.push({ component: CNavItem, name: 'Day Book', to: '/day-book' })
//     if (canView(MODULES.FUND_MANAGEMENT, PAGES.FUND_MANAGEMENT.REPORT)) fundManagementItems.push({ component: CNavItem, name: 'Report', to: '/fund-report' })
//     if (fundManagementItems.length > 0)
//         _nav.push({
//             component: CNavGroup,
//             name: 'Fund Management',
//             icon: < CIcon icon = { cilBank }
//             customClassName = "nav-icon" / > ,
//             items: fundManagementItems
//         })

//     // ---- AI Masters ----
//     const aiMasterItems = []
//     if (canView(MODULES.AI_MASTERS, PAGES.AI_MASTERS.RSA_PLAN)) aiMasterItems.push({ component: CNavItem, name: 'RSA Plan', to: '/rsa-plan/rsa-plan-list' })
//     if (aiMasterItems.length > 0)
//         _nav.push({
//             component: CNavGroup,
//             name: 'AI Masters',
//             icon: < CIcon icon = { cilLibrary }
//             customClassName = "nav-icon" / > ,
//             items: aiMasterItems
//         })

//     // ---- Stock Audit ----
//     const stockAuditItems = []
//     if (canView(MODULES.STOCK_AUDIT, PAGES.STOCK_AUDIT.STOCK_AUDIT_LIST)) stockAuditItems.push({ component: CNavItem, name: 'Stock Audit List', to: '/stockaudit/stock-audit-list' })
//     if (stockAuditItems.length > 0)
//         _nav.push({
//             component: CNavGroup,
//             name: 'Stock Audit',
//             icon: < CIcon icon = { cilLibrary }
//             customClassName = "nav-icon" / > ,
//             items: stockAuditItems
//         })

//     // ---- Masters ----
//     const mastersItems = []
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.LOCATION)) mastersItems.push({ component: CNavItem, name: 'Location', to: '/branch/branch-list' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.BRANCH_AUDIT_LIST)) mastersItems.push({ component: CNavItem, name: 'Branch Audit List', to: '/branchauditlist/branch-audit-list' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.HEADERS)) mastersItems.push({ component: CNavItem, name: 'Headers', to: '/headers/headers-list' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.VEHICLES)) mastersItems.push({ component: CNavItem, name: 'Vehicles', to: '/model/model-list' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.MODEL_ANALYTICS)) mastersItems.push({ component: CNavItem, name: 'Model Analytics', to: '/modelanalytics/model-analytics' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.STOCK_AUDITOR_LIST)) mastersItems.push({ component: CNavItem, name: 'Stock Auditor List', to: '/stock-auditor/stock-auditor-list' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.MINIMUM_BOOKING_AMOUNT)) mastersItems.push({ component: CNavItem, name: 'Minimum Booking Amount', to: '/minimumbookingamount/minimum-booking-amount-list' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.TEMPLATE_LIST)) mastersItems.push({ component: CNavItem, name: 'Template List', to: '/templateform/template-list' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.ACCESSORIES)) mastersItems.push({ component: CNavItem, name: 'Accessories', to: '/accessories/accessories-list' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.COLOUR)) mastersItems.push({ component: CNavItem, name: 'Colour', to: '/color/color-list' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.DOCUMENTS)) mastersItems.push({ component: CNavItem, name: 'Documents', to: '/documents/documents-list' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.WALLPAPER)) mastersItems.push({ component: CNavItem, name: 'Wallpaper', to: '/wallpaper/wallpaper' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.TERMS_CONDITIONS)) mastersItems.push({ component: CNavItem, name: 'Terms & Conditions', to: '/conditions/conditions-list' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.OFFER)) mastersItems.push({ component: CNavItem, name: 'Offer', to: '/offers/offer-list' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.SCHEMES_LIST)) mastersItems.push({ component: CNavItem, name: 'Scheme List', to: '/schemes/scheme-list' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.HARITA_MODELS)) mastersItems.push({ component: CNavItem, name: 'Harita Models List', to: '/harita-models' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.ATTACHMENTS)) mastersItems.push({ component: CNavItem, name: 'Attachments', to: '/attachments/attachments-list' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.DECLARATION)) mastersItems.push({ component: CNavItem, name: 'Declaration', to: '/declaration-master' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.RTO_MASTER)) mastersItems.push({ component: CNavItem, name: 'RTO', to: '/rto/rto-list' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.DELIVERY_MASTER)) mastersItems.push({ component: CNavItem, name: 'Delivery Master', to: '/delivery-master/delivery-master-list' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.GODOWNS_MASTER)) mastersItems.push({ component: CNavItem, name: 'Gowdowns Master', to: '/godowns/godowns-list' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.FINANCER)) mastersItems.push({ component: CNavItem, name: 'Financer', to: '/financer/financer-list' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.FINANCE_RATES)) mastersItems.push({ component: CNavItem, name: 'Finance Rates', to: '/financer-rates/rates-list' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.INSURANCE_PROVIDERS)) mastersItems.push({ component: CNavItem, name: 'Insurance Providers', to: '/insurance-provider/provider-list' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.BROKERS)) mastersItems.push({ component: CNavItem, name: 'Brokers', to: '/broker/broker-list' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.BROKER_COMMISSION_RANGE)) mastersItems.push({ component: CNavItem, name: 'Broker Commission Range', to: '/broker/commission-range' })
//     if (canView(MODULES.MASTERS, PAGES.MASTERS.VERTICAL_MASTERS)) mastersItems.push({ component: CNavItem, name: 'Vertical Masters', to: '/vertical-master/vertical-master-list' })
//     if (mastersItems.length > 0)
//         _nav.push({
//             component: CNavGroup,
//             name: 'Masters',
//             icon: < CIcon icon = { cilLibrary }
//             customClassName = "nav-icon" / > ,
//             items: mastersItems
//         })

//     // ---- Branch Stock Audit ----
//     if (canView(MODULES.BRANCH_STOCK_AUDIT, PAGES.BRANCH_STOCK_AUDIT.LIST))
//         _nav.push({
//             component: CNavItem,
//             name: 'Branch Stock Audit',
//             to: '/branch-stock-audit',
//             icon: < CIcon icon = { cilInbox }
//             customClassName = "nav-icon" / >
//         })

//     // ---- Fund Master ----
//     const fundMasterItems = []
//     if (canView(MODULES.FUND_MASTER, PAGES.FUND_MASTER.CASH_ACCOUNT_MASTER)) fundMasterItems.push({ component: CNavItem, name: 'Cash Account Master', to: '/cash-master' })
//     if (canView(MODULES.FUND_MASTER, PAGES.FUND_MASTER.BANK_ACCOUNT_MASTER)) fundMasterItems.push({ component: CNavItem, name: 'Bank Account Master', to: '/bank-master' })
//     if (canView(MODULES.FUND_MASTER, PAGES.FUND_MASTER.PAYMENT_MODE)) fundMasterItems.push({ component: CNavItem, name: 'Payment Mode', to: '/payment-mode' })
//     if (canView(MODULES.FUND_MASTER, PAGES.FUND_MASTER.EXPENSE_MASTER)) fundMasterItems.push({ component: CNavItem, name: 'Expense Master', to: '/expense' })
//     if (canView(MODULES.FUND_MASTER, PAGES.FUND_MASTER.ADD_OPENING_BALANCE)) fundMasterItems.push({ component: CNavItem, name: 'Add Opening Balance', to: '/opening-balance' })
//     if (fundMasterItems.length > 0)
//         _nav.push({
//             component: CNavGroup,
//             name: 'Fund Master',
//             icon: < CIcon icon = { cilDollar }
//             customClassName = "nav-icon" / > ,
//             items: fundMasterItems
//         })

//     // ---- Accessories Billing ----
//     if (canView(MODULES.ACCESSORIES_BILLING, PAGES.ACCESSORIES_BILLING.ACCESSORIES_BILLING))
//         _nav.push({
//             component: CNavItem,
//             name: 'Accessories Billing',
//             to: '/accessories-billing',
//             icon: < CIcon icon = { cilSettings }
//             customClassName = "nav-icon" / >
//         })

//     // ---- Customers ----
//     if (canView(MODULES.CUSTOMERS, PAGES.CUSTOMERS.ALL_CUSTOMERS))
//         _nav.push({
//             component: CNavItem,
//             name: 'Customers',
//             to: '/all-customers',
//             icon: < CIcon icon = { cilUser }
//             customClassName = "nav-icon" / >
//         })

//     // ---- SUBDEALER ----
//     const hasAnySubdealerPermission =
//         canView(MODULES.SUBDEALER, PAGES.SUBDEALER.STOCK_AUDIT) ||
//         canView(MODULES.SUBDEALER_MASTER, PAGES.SUBDEALER_MASTER.SUBDEALER_LIST) ||
//         canView(MODULES.SUBDEALER_MASTER, PAGES.SUBDEALER_MASTER.SUBDEALER_AUDIT_LIST) ||
//         canView(MODULES.SUBDEALER_MASTER, PAGES.SUBDEALER_MASTER.SUBDEALER_COMMISSION) ||
//         canView(MODULES.SUBDEALER_MASTER, PAGES.SUBDEALER_MASTER.CALCULATE_COMMISSION) ||
//         canView(MODULES.SUBDEALER_BOOKING, PAGES.SUBDEALER_BOOKING.NEW_BOOKING) ||
//         canView(MODULES.SUBDEALER_BOOKING, PAGES.SUBDEALER_BOOKING.ALL_BOOKING) ||
//         canView(MODULES.SUBDEALER_BOOKING, PAGES.SUBDEALER_BOOKING.DELIVERY_CHALLAN) ||
//         canView(MODULES.SUBDEALER_BOOKING, PAGES.SUBDEALER_BOOKING.SUBDEALER_INSURANCE_DOWNLOAD) ||
//         canView(MODULES.SUBDEALER_BOOKING, PAGES.SUBDEALER_BOOKING.TAX_INVOICE) ||
//         canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.ADD_BALANCE) ||
//         canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.ONACCOUNT_BALANCE) ||
//         canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.ADD_AMOUNT) ||
//         canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.FINANCE_PAYMENT) ||
//         canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.PAYMENT_VERIFICATION) ||
//         canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.SUBDEALER_COMMISSION) ||
//         canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.PAYMENT_SUMMARY) ||
//         canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.SUBDEALER_LEDGER) ||
//         canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.CUSTOMER_LEDGER) ||
//         canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.SUMMARY)

//     if (hasAnySubdealerPermission) {
//         _nav.push({ component: CNavTitle, name: 'SUBDEALER' })

//         if (canView(MODULES.SUBDEALER, PAGES.SUBDEALER.STOCK_AUDIT))
//             _nav.push({
//                 component: CNavItem,
//                 name: 'Subdealer Stock Audit',
//                 to: '/stock-audit-list',
//                 icon: < CIcon icon = { cilInbox }
//                 customClassName = "nav-icon" / >
//             })

//         const subdealerMasterItems = []
//         if (canView(MODULES.SUBDEALER_MASTER, PAGES.SUBDEALER_MASTER.SUBDEALER_LIST)) subdealerMasterItems.push({ component: CNavItem, name: 'Subdealer List', to: '/subdealer-list' })
//         if (canView(MODULES.SUBDEALER_MASTER, PAGES.SUBDEALER_MASTER.SUBDEALER_AUDIT_LIST)) subdealerMasterItems.push({ component: CNavItem, name: 'Subdealer Audit List', to: '/subdealer-audit-list' })
//         if (canView(MODULES.SUBDEALER_MASTER, PAGES.SUBDEALER_MASTER.SUBDEALER_COMMISSION)) subdealerMasterItems.push({ component: CNavItem, name: 'Subdealer Commission', to: '/subdealer-commission' })
//         if (canView(MODULES.SUBDEALER_MASTER, PAGES.SUBDEALER_MASTER.CALCULATE_COMMISSION)) subdealerMasterItems.push({ component: CNavItem, name: 'Calculate Commission', to: '/subdealer/calculate-commission' })
//         if (subdealerMasterItems.length > 0)
//             _nav.push({
//                 component: CNavGroup,
//                 name: 'Master',
//                 icon: < CIcon icon = { cilApps }
//                 customClassName = "nav-icon" / > ,
//                 items: subdealerMasterItems
//             })

//         const subdealerBookingItems = []
//         if (canView(MODULES.SUBDEALER_BOOKING, PAGES.SUBDEALER_BOOKING.NEW_BOOKING)) subdealerBookingItems.push({ component: CNavItem, name: 'New Booking', to: '/subdealer-booking' })
//         if (canView(MODULES.SUBDEALER_BOOKING, PAGES.SUBDEALER_BOOKING.ALL_BOOKING)) subdealerBookingItems.push({ component: CNavItem, name: 'All Booking', to: '/subdealer-all-bookings' })
//         if (canView(MODULES.SUBDEALER_BOOKING, PAGES.SUBDEALER_BOOKING.TAX_INVOICE)) subdealerBookingItems.push({ component: CNavItem, name: 'Tax Invoice', to: '/subdealer-tax-invoice' })
//         if (canView(MODULES.SUBDEALER_BOOKING, PAGES.SUBDEALER_BOOKING.SUBDEALER_INSURANCE_DOWNLOAD)) subdealerBookingItems.push({ component: CNavItem, name: 'Subdealer Insurance Download', to: '/subdealer-insurance-download' })
//         if (canView(MODULES.SUBDEALER_BOOKING, PAGES.SUBDEALER_BOOKING.DELIVERY_CHALLAN)) subdealerBookingItems.push({ component: CNavItem, name: 'Delivery Challan', to: '/subdealer/delivery-challan' })
//         if (subdealerBookingItems.length > 0)
//             _nav.push({
//                 component: CNavGroup,
//                 name: 'Booking',
//                 icon: < CIcon icon = { cilDescription }
//                 customClassName = "nav-icon" / > ,
//                 items: subdealerBookingItems
//             })

//         const subdealerAccountItems = []
//         if (canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.ADD_BALANCE)) subdealerAccountItems.push({ component: CNavItem, name: 'Add Balance', to: '/subdealer-account/add-balance' })
//         if (canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.ONACCOUNT_BALANCE)) subdealerAccountItems.push({ component: CNavItem, name: 'OnAccount Balance', to: '/subdealer-account/onaccount-balance' })
//         if (canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.ADD_AMOUNT)) subdealerAccountItems.push({ component: CNavItem, name: 'Add Amount', to: '/subdealer-account/add-amount' })
//         if (canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.FINANCE_PAYMENT)) subdealerAccountItems.push({ component: CNavItem, name: 'Finance Payment', to: '/subdealer-account/receipt' })
//         if (canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.PAYMENT_VERIFICATION)) subdealerAccountItems.push({ component: CNavItem, name: 'Payment Verification', to: '/subdealer/payment-verification' })
//         if (canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.SUBDEALER_COMMISSION)) subdealerAccountItems.push({ component: CNavItem, name: 'Subdealer Commission', to: '/subdealer/payment' })
//         if (canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.PAYMENT_SUMMARY)) subdealerAccountItems.push({ component: CNavItem, name: 'Payment Summary', to: '/subdealer/payment-summary' })
//         if (canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.SUBDEALER_LEDGER)) subdealerAccountItems.push({ component: CNavItem, name: 'Subdealer Ledger', to: '/subdealer-ledger' })
//         if (canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.CUSTOMER_LEDGER)) subdealerAccountItems.push({ component: CNavItem, name: 'Customer Ledger', to: '/subdealer/customer-ledger' })
//         if (canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.SUMMARY)) subdealerAccountItems.push({ component: CNavItem, name: 'Summary', to: '/subdealer/summary' })
//         if (subdealerAccountItems.length > 0)
//             _nav.push({
//                 component: CNavGroup,
//                 name: 'Account',
//                 icon: < CIcon icon = { cilMoney }
//                 customClassName = "nav-icon" / > ,
//                 items: subdealerAccountItems
//             })
//     }

//     // ---- Subdealer Report ----
//     const subdealerReportItems = []
//     if (canView(MODULES.SUBDEALER_REPORT, PAGES.SUBDEALER_REPORT.SUBDEALER_REPORT))
//         subdealerReportItems.push({ component: CNavItem, name: 'Subdealer Report', to: '/subdealer/subdealer-report' })
//     if (subdealerReportItems.length > 0)
//         _nav.push({
//             component: CNavGroup,
//             name: 'Subdealer Reports',
//             icon: < CIcon icon = { cilChartLine }
//             customClassName = "nav-icon" / > ,
//             items: subdealerReportItems
//         })

//     // ---- USER MANAGEMENT ----
//     const hasAnyUserManagementPermission =
//         canView(MODULES.USER_MANAGEMENT, PAGES.ROLES.CREATE_ROLE) ||
//         canView(MODULES.USER_MANAGEMENT, PAGES.ROLES.ALL_ROLE) ||
//         canView(MODULES.USER_MANAGEMENT, PAGES.USER.ADD_USER) ||
//         canView(MODULES.USER_MANAGEMENT, PAGES.USER.USER_LIST) ||
//         canView(MODULES.USER_MANAGEMENT, PAGES.BUFFER_REPORT.BUFFER_LIST) ||
//         canView(MODULES.USER_MANAGEMENT, PAGES.MANAGER_DEVIATION.MANAGER_DEVIATION)

//     if (hasAnyUserManagementPermission) {
//         const hasRoleOrUserAccess =
//             canView(MODULES.USER_MANAGEMENT, PAGES.ROLES.CREATE_ROLE) ||
//             canView(MODULES.USER_MANAGEMENT, PAGES.ROLES.ALL_ROLE) ||
//             canView(MODULES.USER_MANAGEMENT, PAGES.USER.ADD_USER) ||
//             canView(MODULES.USER_MANAGEMENT, PAGES.USER.USER_LIST)
//         _nav.push({
//             component: CNavTitle,
//             name: hasRoleOrUserAccess ? 'USER MANAGEMENT' : 'BUFFERS & DEVIATIONS',
//         })

//         const rolesItems = []
//         if (canView(MODULES.USER_MANAGEMENT, PAGES.ROLES.CREATE_ROLE)) rolesItems.push({ component: CNavItem, name: 'Create Role', to: '/roles/create-role' })
//         if (canView(MODULES.USER_MANAGEMENT, PAGES.ROLES.ALL_ROLE)) rolesItems.push({ component: CNavItem, name: 'All Role', to: '/roles/all-role' })
//         if (rolesItems.length > 0)
//             _nav.push({
//                 component: CNavGroup,
//                 name: 'Roles',
//                 icon: < CIcon icon = { cilPeople }
//                 customClassName = "nav-icon" / > ,
//                 items: rolesItems
//             })

//         const userItems = []
//         if (canView(MODULES.USER_MANAGEMENT, PAGES.USER.ADD_USER)) userItems.push({ component: CNavItem, name: 'Add User', to: '/users/add-user' })
//         if (canView(MODULES.USER_MANAGEMENT, PAGES.USER.USER_LIST)) userItems.push({ component: CNavItem, name: 'User List', to: '/users/users-list' })
//         if (userItems.length > 0)
//             _nav.push({
//                 component: CNavGroup,
//                 name: 'User',
//                 icon: < CIcon icon = { cilUser }
//                 customClassName = "nav-icon" / > ,
//                 items: userItems
//             })

//         if (canView(MODULES.USER_MANAGEMENT, PAGES.BUFFER_REPORT.BUFFER_LIST))
//             _nav.push({
//                 component: CNavItem,
//                 name: 'Buffer Report',
//                 to: '/buffer/buffer-list',
//                 icon: < CIcon icon = { cilDescription }
//                 customClassName = "nav-icon" / >
//             })

//         if (canView(MODULES.USER_MANAGEMENT, PAGES.MANAGER_DEVIATION.MANAGER_DEVIATION))
//             _nav.push({
//                 component: CNavItem,
//                 name: 'Manager Deviation',
//                 to: '/manager-deviation',
//                 icon: < CIcon icon = { cilWarning }
//                 customClassName = "nav-icon" / >
//             })
//     }

//     if (_nav.length > navLengthBeforeComponents) {
//         _nav.splice(navLengthBeforeComponents, 0, {
//             component: CNavTitle,
//             name: 'Components',
//         })
//     }

//     return _nav
// }

// export default getNav

































































































































































import React from 'react'
import CIcon from '@coreui/icons-react'
import {
    cilBank,
    cilCarAlt,
    cilCart,
    cilChartLine,
    cilDescription,
    cilDollar,
    cilLibrary,
    cilMoney,
    cilShieldAlt,
    cilSpeedometer,
    cilUser,
    cilPeople,
    cilSettings,
    cilApps,
    cilWarning,
    cilInbox,
} from '@coreui/icons'
import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'
import { MODULES, PAGES, canViewPage } from 'src/utils/modulePermissions'
import {
    EXTRA_PAGES,
    getSubscriptionPlan,
    isPageAllowedBySubscription,
} from 'src/utils/subscriptionPermissions'

const getNav = (userPermissions = [], meData = null) => {
    const _nav = []

    const token = localStorage.getItem('token')
    if (!token) {
        return [{
            component: CNavItem,
            name: 'Login',
            to: '/login',
            icon: < CIcon icon = { cilSpeedometer }
            customClassName = "nav-icon" / > ,
        }, ]
    }

    const plan = getSubscriptionPlan(meData)
        // Backend sends both "SALES_REPORT" and "SALES REPORT"
    const hasRolePermission = (moduleKey, pageKey) =>
        canViewPage(userPermissions, moduleKey, pageKey) ||
        canViewPage(userPermissions, String(moduleKey).replace(/ /g, '_'), pageKey)

    const canView = (moduleKey, pageKey) =>
        hasRolePermission(moduleKey, pageKey) &&
        isPageAllowedBySubscription(plan, moduleKey, pageKey)

    // New pages: superadmin can see them before the backend adds their permissions
    const canViewExtra = ([moduleKey, pageKey]) =>
        plan === 'pro' &&
        isPageAllowedBySubscription(plan, moduleKey, pageKey) &&
        (Boolean(meData && meData.is_superadmin) || hasRolePermission(moduleKey, pageKey))

    if (canView(MODULES.DASHBOARD, PAGES.DASHBOARD.ANALYTICS)) {
        _nav.push({
            component: CNavItem,
            name: 'Dashboard',
            to: '/dashboard',
            icon: < CIcon icon = { cilSpeedometer }
            customClassName = "nav-icon" / > ,
            badge: { color: 'info', text: 'NEW' },
        })
    }

    const navLengthBeforeComponents = _nav.length

    // ---- IDT ----
    const stockMovementItems = []
    if (canView(MODULES.STOCK_MOVEMENT, PAGES.STOCK_MOVEMENT.IDT_LIST))
        stockMovementItems.push({ component: CNavItem, name: 'IDT List', to: '/stock-movement' })
    if (canView(MODULES.STOCK_MOVEMENT, PAGES.STOCK_MOVEMENT.IDT_HISTORY))
        stockMovementItems.push({ component: CNavItem, name: 'IDT History', to: '/stock-movement-history' })
    if (canView(MODULES.STOCK_MOVEMENT, PAGES.STOCK_MOVEMENT.IDT_REQUESTS))
        stockMovementItems.push({ component: CNavItem, name: 'IDT Requests', to: '/stock-movement-requests' })
    if (stockMovementItems.length > 0)
        _nav.push({
            component: CNavGroup,
            name: 'IDT',
            icon: < CIcon icon = { cilInbox }
            customClassName = "nav-icon" / > ,
            items: stockMovementItems
        })

    // ---- AUTOVERSE ----
    {
        /* const autoverseItems = []
            if (canViewExtra(EXTRA_PAGES.APPOINTMENT))
                autoverseItems.push({ component: CNavItem, name: 'Service Appointment Booking', to: '/service-management/appointments' })
            if (canViewExtra(EXTRA_PAGES.AUTOVERSE))
                autoverseItems.push({ component: CNavItem, name: 'Autoverse Dashboard', to: '/autoverse-dashboard' })
            if (autoverseItems.length > 0)
                _nav.push({
                    component: CNavGroup,
                    name: 'Autoverse',
                    icon: < CIcon icon = { cilSettings }
                    customClassName = "nav-icon" / > ,
                    items: autoverseItems
                }) */
    }

    // ---- HR ----
    const hrManagementItems = []
    if (canView(MODULES.HR_MANAGEMENT, PAGES.HR_MANAGEMENT.INCENTIVES_LIST))
        hrManagementItems.push({ component: CNavItem, name: 'Incentives List', to: '/hr-management/incentives' })
    if (canView(MODULES.HR_MANAGEMENT, PAGES.HR_MANAGEMENT.SCHEMES_LIST))
        hrManagementItems.push({ component: CNavItem, name: 'Schemes List', to: '/hr-management/schemes' })
    if (canView(MODULES.HR_MANAGEMENT, PAGES.HR_MANAGEMENT.INCENTIVE_TRANSACTIONS))
        hrManagementItems.push({ component: CNavItem, name: 'Incentive Transactions', to: '/hr-management/incentives/transactions' })
    if (hrManagementItems.length > 0)
        _nav.push({
            component: CNavGroup,
            name: 'HR Management',
            icon: < CIcon icon = { cilInbox }
            customClassName = "nav-icon" / > ,
            items: hrManagementItems
        })

    // ---- Purchase ----
    const purchaseItems = []
    if (canView(MODULES.PURCHASE, PAGES.PURCHASE.STOCK_DASHBOARD)) purchaseItems.push({ component: CNavItem, name: 'Stock Dashboard', to: '/stock-dashboard' })
    if (canView(MODULES.PURCHASE, PAGES.PURCHASE.STOCK_AVAILABILITY_DASHBOARD)) purchaseItems.push({ component: CNavItem, name: 'Stock Availability Dashboard', to: '/stock-availability-dashboard' })
    if (canView(MODULES.PURCHASE, PAGES.PURCHASE.PURCHASE_ORDER_DASHBOARD)) purchaseItems.push({ component: CNavItem, name: 'Purchase Order Dashboard', to: '/purchase-order-dashboard' })
    if (canView(MODULES.PURCHASE, PAGES.PURCHASE.PURCHASE_ORDER_CONFIG)) purchaseItems.push({ component: CNavItem, name: 'Purchase Order Config', to: '/purchase-order-config' })
    if (canView(MODULES.PURCHASE, PAGES.PURCHASE.PURCHASE_CONFIG_LIST)) purchaseItems.push({ component: CNavItem, name: 'Purchase Config List', to: '/purchase-config-list' })
    if (canView(MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK)) purchaseItems.push({ component: CNavItem, name: 'Inward Stock', to: '/inward-list' })
    if (canView(MODULES.PURCHASE, PAGES.PURCHASE.MIS_ONLY_VEHICLES)) purchaseItems.push({ component: CNavItem, name: 'MIS Only Vehicles', to: '/mis-only-vehicles' })
    if (canView(MODULES.PURCHASE, PAGES.PURCHASE.MIS_ONLY_SOLD)) purchaseItems.push({ component: CNavItem, name: 'MIS Only Sold', to: '/mis-only-sold' })
    if (canView(MODULES.PURCHASE, PAGES.PURCHASE.ADVANTAGE_TVS_VEHICLES)) purchaseItems.push({ component: CNavItem, name: 'Advantage TVS Vehicles', to: '/advantage-tvs-vehicles' })
    if (canView(MODULES.PURCHASE, PAGES.PURCHASE.ADVANTAGE_MODEL_MAPPING)) purchaseItems.push({ component: CNavItem, name: 'Advantage Model Mapping', to: '/advantage-model-mapping' })
    if (canView(MODULES.PURCHASE, PAGES.PURCHASE.HARITA_MODEL_MAPPING)) purchaseItems.push({ component: CNavItem, name: 'Harita Model Mapping', to: '/harita-model-mapping' })
    if (canView(MODULES.PURCHASE, PAGES.PURCHASE.STOCK_ALERT)) purchaseItems.push({ component: CNavItem, name: 'Stock Alert', to: '/stock-alert' })
    if (canView(MODULES.PURCHASE, PAGES.PURCHASE.STOCK_VERIFICATION)) purchaseItems.push({ component: CNavItem, name: 'Stock Verification', to: '/stock-verification' })
    if (canView(MODULES.PURCHASE, PAGES.PURCHASE.STOCK_TRANSFER)) purchaseItems.push({ component: CNavItem, name: 'Stock Transfer', to: '/stock-transfer' })
    if (canView(MODULES.PURCHASE, PAGES.PURCHASE.UPLOAD_CHALLAN)) purchaseItems.push({ component: CNavItem, name: 'Upload Challan', to: '/upload-challan' })
    if (canView(MODULES.PURCHASE, PAGES.PURCHASE.RTO_CHASSIS)) purchaseItems.push({ component: CNavItem, name: 'RTO Chassis', to: '/rto-chassis' })
    if (purchaseItems.length > 0)
        _nav.push({
            component: CNavGroup,
            name: 'Purchase',
            to: '/purchase',
            icon: < CIcon icon = { cilCart }
            customClassName = "nav-icon" / > ,
            items: purchaseItems
        })

    // ---- KYC Buffer ----
    const kycBufferItems = []
    if (canView(MODULES.KYC_BUFFER, PAGES.KYC_BUFFER.KYC_SETTINGS)) kycBufferItems.push({ component: CNavItem, name: 'KYC Settings', to: '/kyc-buffer-master/kyc-settings' })
    if (canView(MODULES.KYC_BUFFER, PAGES.KYC_BUFFER.GRANT_BUFFER)) kycBufferItems.push({ component: CNavItem, name: 'Grant Buffer', to: '/kyc-buffer-master/grant-buffer' })
    if (kycBufferItems.length > 0)
        _nav.push({
            component: CNavGroup,
            name: 'KYC Buffer',
            icon: < CIcon icon = { cilShieldAlt }
            customClassName = "nav-icon" / > ,
            items: kycBufferItems
        })

    // ---- KYC Bulk Download ----
    const kycBulkDownloadItems = []
    if (canView(MODULES.KYC_BULK_DOWNLOAD, PAGES.KYC_BULK_DOWNLOAD.KYC_BULK_DOWNLOAD)) kycBulkDownloadItems.push({ component: CNavItem, name: 'KYC Bulk Download', to: '/kyc-bulk-download/kyc-bulk-download' })
    if (kycBulkDownloadItems.length > 0)
        _nav.push({
            component: CNavGroup,
            name: 'KYC Bulk Download',
            icon: < CIcon icon = { cilShieldAlt }
            customClassName = "nav-icon" / > ,
            items: kycBulkDownloadItems
        })

    // ---- DMS Punching ----
    const dmsPunchingSystemItems = []
    if (canView(MODULES.DMS_PUNCHING_SYSTEM, PAGES.DMS_PUNCHING_SYSTEM.INTERESTED_VEHICLES_MAPPING))
        dmsPunchingSystemItems.push({ component: CNavItem, name: 'Interested Vehicles Mapping', to: '/dms-punching-system/interested-vehicles-mapping' })
    if (dmsPunchingSystemItems.length > 0)
        _nav.push({
            component: CNavGroup,
            name: 'DMS Punching System',
            icon: < CIcon icon = { cilShieldAlt }
            customClassName = "nav-icon" / > ,
            items: dmsPunchingSystemItems
        })

    // ---- Sales ----
    const salesItems = []
    if (canView(MODULES.SALES, PAGES.SALES.NEW_BOOKING)) salesItems.push({ component: CNavItem, name: 'New Booking', to: '/new-booking' })
    if (canView(MODULES.SALES, PAGES.SALES.ALL_BOOKING)) salesItems.push({ component: CNavItem, name: 'All Booking', to: '/booking-list' })
    if (canView(MODULES.SALES, PAGES.SALES.SELF_INSURANCE)) salesItems.push({ component: CNavItem, name: 'Self Insurance', to: '/self-insurance' })
    if (canView(MODULES.SALES, PAGES.SALES.DELIVERY_CHALLAN)) salesItems.push({ component: CNavItem, name: 'Delivery Challan', to: '/delivery-challan' })
    if (canView(MODULES.SALES, PAGES.SALES.GST_INVOICE)) salesItems.push({ component: CNavItem, name: 'TAX Invoice', to: '/invoice' })
    if (canView(MODULES.SALES, PAGES.SALES.DUMMY_INVOICE)) salesItems.push({ component: CNavItem, name: 'Proforma Invoice', to: '/dummy-invoice' })
    if (canView(MODULES.SALES, PAGES.SALES.HELMET_INVOICE)) salesItems.push({ component: CNavItem, name: 'Helmet Invoice', to: '/helmet-invoice' })
    if (canView(MODULES.SALES, PAGES.SALES.DEAL_FORM)) salesItems.push({ component: CNavItem, name: 'Deal Form', to: '/deal-form' })
    if (canView(MODULES.SALES, PAGES.SALES.UPLOAD_DEAL_FORM)) salesItems.push({ component: CNavItem, name: 'Upload Deal Form & Delivery Challan', to: '/upload-deal' })
    if (salesItems.length > 0)
        _nav.push({
            component: CNavGroup,
            name: 'Sales',
            to: '/sales',
            icon: < CIcon icon = { cilDescription }
            customClassName = "nav-icon" / > ,
            items: salesItems
        })

    // ---- Sales Report ----
    const salesReportItems = []
    if (canView(MODULES.SALES_REPORT, PAGES.SALES_REPORT.SALES_PERSON_WISE)) salesReportItems.push({ component: CNavItem, name: 'Sales Person Wise', to: '/sales-report' })
    if (canView(MODULES.SALES_REPORT, PAGES.SALES_REPORT.SALES_DASHBOARD)) salesReportItems.push({ component: CNavItem, name: 'Sales Dashboard', to: '/sales-dashboard' })
    if (canView(MODULES.SALES_REPORT, PAGES.SALES_REPORT.CLAIM_DASHBOARD)) salesReportItems.push({ component: CNavItem, name: 'Claim Dashboard', to: '/claim-dashboard' })
    if (canView(MODULES.SALES_REPORT, PAGES.SALES_REPORT.SALES_DETAILED_REPORT)) salesReportItems.push({ component: CNavItem, name: 'Sales Detailed Report', to: '/sales-detailed-report' })
    if (canView(MODULES.SALES_REPORT, PAGES.SALES_REPORT.PERIODIC_REPORT)) salesReportItems.push({ component: CNavItem, name: 'Periodic Report', to: '/periodic-report' })
    if (salesReportItems.length > 0)
        _nav.push({
            component: CNavGroup,
            name: 'Sales Report',
            to: '/sales-report',
            icon: < CIcon icon = { cilChartLine }
            customClassName = "nav-icon" / > ,
            items: salesReportItems
        })

    // ---- Quotation ----
    if (canView(MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST))
        _nav.push({
            component: CNavItem,
            name: 'Quotation',
            to: '/quotation-list',
            icon: < CIcon icon = { cilDescription }
            customClassName = "nav-icon" / >
        })

    // ---- Enquiry Punch ----
    if (canView(MODULES.ENQUIRY_PUNCH, PAGES.ENQUIRY_PUNCH.ENQUIRY_PUNCH))
        _nav.push({
            component: CNavItem,
            name: 'Enquiry Punch',
            to: '/enquiry-punch',
            icon: < CIcon icon = { cilDescription }
            customClassName = "nav-icon" / >
        })

    // ---- Account ----
    const accountItems = []
    if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.DASHBOARD)) accountItems.push({ component: CNavItem, name: 'Dashboard', to: '/account-dashboard' })
    if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.RECEIPTS)) accountItems.push({ component: CNavItem, name: 'Receipts', to: '/account/receipt' })
    if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.DEBIT_NOTE)) accountItems.push({ component: CNavItem, name: 'Debit Note', to: '/debit-note' })
    if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.REFUND)) accountItems.push({ component: CNavItem, name: 'Refund', to: '/refund' })
    if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.CLAIMS)) accountItems.push({ component: CNavItem, name: 'Claims', to: '/claims' })
    if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.HSRP_BRACKET_SALES_INVOICE)) accountItems.push({ component: CNavItem, name: 'HSRP Bracket Sales Invoice', to: '/hsrpbracketsalesinvoice' })
    if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.CANCELLED_BOOKING)) accountItems.push({ component: CNavItem, name: 'Cancelled Booking', to: '/cancelled-booking' })
    if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.ALL_RECEIPTS)) accountItems.push({ component: CNavItem, name: 'All Receipts', to: '/account/all-receipt' })
    if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.LEDGERS)) accountItems.push({ component: CNavItem, name: 'Ledgers', to: '/view-ledgers' })
    if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.EXCHANGE_LEDGER)) accountItems.push({ component: CNavItem, name: 'Exchange Ledger', to: '/exchange-ledgers' })
    if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.BROKER_PAYMENT_VERIFICATION)) accountItems.push({ component: CNavItem, name: 'Broker Payment Verification', to: '/broker-payment' })
    if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.DP_RECEIPT)) accountItems.push({ component: CNavItem, name: 'DP Receipt', to: '/downpayment-receipt' })
    if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.RECEIPTS_DASHBOARD)) accountItems.push({ component: CNavItem, name: 'Receipts Dashboard', to: '/finance-receipts-dashboard' })
    if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.REPORT_DASHBOARD)) accountItems.push({ component: CNavItem, name: 'Report Dashboard', to: '/finance-report-dashboard' })
    if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.REPORT_DISBURSEMENT)) accountItems.push({ component: CNavItem, name: 'Report Disbursement', to: '/finance-disbursement' })
    if (canView(MODULES.ACCOUNT, PAGES.ACCOUNT.REPORT)) accountItems.push({ component: CNavItem, name: 'Report', to: '/receipt-report' })
    if (accountItems.length > 0)
        _nav.push({
            component: CNavGroup,
            name: 'Account',
            icon: < CIcon icon = { cilMoney }
            customClassName = "nav-icon" / > ,
            items: accountItems
        })

    // ---- Insurance ----
    const insuranceItems = []
    if (canView(MODULES.INSURANCE, PAGES.INSURANCE.DASHBOARD)) insuranceItems.push({ component: CNavItem, name: 'Dashboard', to: '/insurance-dashboard' })
    if (canView(MODULES.INSURANCE, PAGES.INSURANCE.INSURANCE_DETAILS)) insuranceItems.push({ component: CNavItem, name: 'Insurance Details', to: '/insurance-details' })
    if (canView(MODULES.INSURANCE, PAGES.INSURANCE.AI_INSURANCE_DASHBOARD)) insuranceItems.push({ component: CNavItem, name: 'AI Insurance Dashboard', to: '/ai-insurance-dashboard' })
    if (canView(MODULES.INSURANCE, PAGES.INSURANCE.DOWNLOAD_INSURANCE)) insuranceItems.push({ component: CNavItem, name: 'Download Insurance', to: '/downloadinsurance/downloadinsurance' })
    if (canView(MODULES.INSURANCE, PAGES.INSURANCE.INSURANCE_ISSUES)) insuranceItems.push({ component: CNavItem, name: 'Insurance Issues', to: '/insurance-issues' })
    if (insuranceItems.length > 0)
        _nav.push({
            component: CNavGroup,
            name: 'Insurance',
            to: '/insurance',
            icon: < CIcon icon = { cilShieldAlt }
            customClassName = "nav-icon" / > ,
            items: insuranceItems
        })

    // ---- RTO ----
    const rtoItems = []
    if (canView(MODULES.RTO, PAGES.RTO.DASHBOARD)) rtoItems.push({ component: CNavItem, name: 'Dashboard', to: '/rto-dashboard' })
    if (canView(MODULES.RTO, PAGES.RTO.RTO_INVOICE)) rtoItems.push({ component: CNavItem, name: 'RTO Invoice', to: '/rto-invoice' })
    if (canView(MODULES.RTO, PAGES.RTO.APPLICATION)) rtoItems.push({ component: CNavItem, name: 'Application', to: '/rto/application' })
        // RTO Punching is not in the Pro Excel (shares RTO_PAPER key, so hide it for Pro here)
    if (plan !== 'pro' && canView(MODULES.RTO, PAGES.RTO.RTO_PAPER)) rtoItems.push({ component: CNavItem, name: 'RTO Punching', to: '/rto/rto-punching' })
    if (canView(MODULES.RTO, PAGES.RTO.RTO_PAPER)) rtoItems.push({ component: CNavItem, name: 'RTO Paper', to: '/rto/rto-paper' })
    if (canView(MODULES.RTO, PAGES.RTO.RTO_TAX)) rtoItems.push({ component: CNavItem, name: 'RTO Tax', to: '/rto/rto-tax' })
    if (canView(MODULES.RTO, PAGES.RTO.HSRP_ORDERING)) rtoItems.push({ component: CNavItem, name: 'HSRP Ordering', to: '/rto/hsrp-ordering' })
    if (canView(MODULES.RTO, PAGES.RTO.HSRP_INSTALLATION)) rtoItems.push({ component: CNavItem, name: 'HSRP Installation', to: '/rto/hsrp-installation' })
    if (canView(MODULES.RTO, PAGES.RTO.RC_CONFIRMATION)) rtoItems.push({ component: CNavItem, name: 'RC Confirmation', to: '/rto/rc-confirmation' })
    if (canView(MODULES.RTO, PAGES.RTO.VAHAN_PORTAL)) rtoItems.push({ component: CNavItem, name: 'HSRP Update On Vahan Portal', to: '/rto/vahanportal' })
    if (canView(MODULES.RTO, PAGES.RTO.REPORT)) rtoItems.push({ component: CNavItem, name: 'Report', to: '/rto/rto-report' })
    if (rtoItems.length > 0)
        _nav.push({
            component: CNavGroup,
            name: 'RTO',
            icon: < CIcon icon = { cilCarAlt }
            customClassName = "nav-icon" / > ,
            items: rtoItems
        })

    // ---- Fund Management ----
    const fundManagementItems = []
    if (canView(MODULES.FUND_MANAGEMENT, PAGES.FUND_MANAGEMENT.CASH_VOUCHER)) fundManagementItems.push({ component: CNavItem, name: 'Cash Voucher', to: '/cash-voucher' })
    if (canView(MODULES.FUND_MANAGEMENT, PAGES.FUND_MANAGEMENT.CONTRA_VOUCHER)) fundManagementItems.push({ component: CNavItem, name: 'Contra Voucher', to: '/contra-voucher' })
    if (canView(MODULES.FUND_MANAGEMENT, PAGES.FUND_MANAGEMENT.CONTRA_APPROVAL)) fundManagementItems.push({ component: CNavItem, name: 'Contra Approval', to: '/contra-approval' })
    if (canView(MODULES.FUND_MANAGEMENT, PAGES.FUND_MANAGEMENT.WORKSHOP_CASH_RECEIPT)) fundManagementItems.push({ component: CNavItem, name: 'Workshop Cash Receipt', to: '/workshop-receipt' })
    if (canView(MODULES.FUND_MANAGEMENT, PAGES.FUND_MANAGEMENT.ALL_CASH_RECEIPT)) fundManagementItems.push({ component: CNavItem, name: 'All Cash Receipt', to: '/cash-receipt' })
    if (canView(MODULES.FUND_MANAGEMENT, PAGES.FUND_MANAGEMENT.CASH_BOOK)) fundManagementItems.push({ component: CNavItem, name: 'Cash Book', to: '/cash-book' })
    if (canView(MODULES.FUND_MANAGEMENT, PAGES.FUND_MANAGEMENT.DAY_BOOK)) fundManagementItems.push({ component: CNavItem, name: 'Day Book', to: '/day-book' })
    if (canView(MODULES.FUND_MANAGEMENT, PAGES.FUND_MANAGEMENT.REPORT)) fundManagementItems.push({ component: CNavItem, name: 'Report', to: '/fund-report' })
    if (fundManagementItems.length > 0)
        _nav.push({
            component: CNavGroup,
            name: 'Fund Management',
            icon: < CIcon icon = { cilBank }
            customClassName = "nav-icon" / > ,
            items: fundManagementItems
        })

    // ---- AI Masters ----
    const aiMasterItems = []
    if (canView(MODULES.AI_MASTERS, PAGES.AI_MASTERS.RSA_PLAN)) aiMasterItems.push({ component: CNavItem, name: 'RSA Plan', to: '/rsa-plan/rsa-plan-list' })
    if (aiMasterItems.length > 0)
        _nav.push({
            component: CNavGroup,
            name: 'AI Masters',
            icon: < CIcon icon = { cilLibrary }
            customClassName = "nav-icon" / > ,
            items: aiMasterItems
        })

    // ---- Stock Audit ----
    const stockAuditItems = []
    if (canView(MODULES.STOCK_AUDIT, PAGES.STOCK_AUDIT.STOCK_AUDIT_LIST)) stockAuditItems.push({ component: CNavItem, name: 'Stock Audit List', to: '/stockaudit/stock-audit-list' })
    if (stockAuditItems.length > 0)
        _nav.push({
            component: CNavGroup,
            name: 'Stock Audit',
            icon: < CIcon icon = { cilLibrary }
            customClassName = "nav-icon" / > ,
            items: stockAuditItems
        })

    // ---- Masters ----
    const mastersItems = []
    if (canView(MODULES.MASTERS, PAGES.MASTERS.LOCATION)) mastersItems.push({ component: CNavItem, name: 'Location', to: '/branch/branch-list' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.BRANCH_AUDIT_LIST)) mastersItems.push({ component: CNavItem, name: 'Branch Audit List', to: '/branchauditlist/branch-audit-list' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.HEADERS)) mastersItems.push({ component: CNavItem, name: 'Headers', to: '/headers/headers-list' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.VEHICLES)) mastersItems.push({ component: CNavItem, name: 'Vehicles', to: '/model/model-list' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.MODEL_ANALYTICS)) mastersItems.push({ component: CNavItem, name: 'Model Analytics', to: '/modelanalytics/model-analytics' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.STOCK_AUDITOR_LIST)) mastersItems.push({ component: CNavItem, name: 'Stock Auditor List', to: '/stock-auditor/stock-auditor-list' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.MINIMUM_BOOKING_AMOUNT)) mastersItems.push({ component: CNavItem, name: 'Minimum Booking Amount', to: '/minimumbookingamount/minimum-booking-amount-list' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.TEMPLATE_LIST)) mastersItems.push({ component: CNavItem, name: 'Template List', to: '/templateform/template-list' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.ACCESSORIES)) mastersItems.push({ component: CNavItem, name: 'Accessories', to: '/accessories/accessories-list' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.COLOUR)) mastersItems.push({ component: CNavItem, name: 'Colour', to: '/color/color-list' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.DOCUMENTS)) mastersItems.push({ component: CNavItem, name: 'Documents', to: '/documents/documents-list' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.WALLPAPER)) mastersItems.push({ component: CNavItem, name: 'Wallpaper', to: '/wallpaper/wallpaper' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.TERMS_CONDITIONS)) mastersItems.push({ component: CNavItem, name: 'Terms & Conditions', to: '/conditions/conditions-list' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.OFFER)) mastersItems.push({ component: CNavItem, name: 'Offer', to: '/offers/offer-list' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.SCHEMES_LIST)) mastersItems.push({ component: CNavItem, name: 'Scheme List', to: '/schemes/scheme-list' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.HARITA_MODELS)) mastersItems.push({ component: CNavItem, name: 'Harita Models List', to: '/harita-models' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.ATTACHMENTS)) mastersItems.push({ component: CNavItem, name: 'Attachments', to: '/attachments/attachments-list' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.DECLARATION)) mastersItems.push({ component: CNavItem, name: 'Declaration', to: '/declaration-master' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.RTO_MASTER)) mastersItems.push({ component: CNavItem, name: 'RTO', to: '/rto/rto-list' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.DELIVERY_MASTER)) mastersItems.push({ component: CNavItem, name: 'Delivery Master', to: '/delivery-master/delivery-master-list' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.GODOWNS_MASTER)) mastersItems.push({ component: CNavItem, name: 'Gowdowns Master', to: '/godowns/godowns-list' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.FINANCER)) mastersItems.push({ component: CNavItem, name: 'Financer', to: '/financer/financer-list' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.FINANCE_RATES)) mastersItems.push({ component: CNavItem, name: 'Finance Rates', to: '/financer-rates/rates-list' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.INSURANCE_PROVIDERS)) mastersItems.push({ component: CNavItem, name: 'Insurance Providers', to: '/insurance-provider/provider-list' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.BROKERS)) mastersItems.push({ component: CNavItem, name: 'Brokers', to: '/broker/broker-list' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.BROKER_COMMISSION_RANGE)) mastersItems.push({ component: CNavItem, name: 'Broker Commission Range', to: '/broker/commission-range' })
    if (canView(MODULES.MASTERS, PAGES.MASTERS.VERTICAL_MASTERS)) mastersItems.push({ component: CNavItem, name: 'Vertical Masters', to: '/vertical-master/vertical-master-list' })
    if (mastersItems.length > 0)
        _nav.push({
            component: CNavGroup,
            name: 'Masters',
            icon: < CIcon icon = { cilLibrary }
            customClassName = "nav-icon" / > ,
            items: mastersItems
        })

    // ---- Branch Stock Audit ----
    if (canView(MODULES.BRANCH_STOCK_AUDIT, PAGES.BRANCH_STOCK_AUDIT.LIST))
        _nav.push({
            component: CNavItem,
            name: 'Branch Stock Audit',
            to: '/branch-stock-audit',
            icon: < CIcon icon = { cilInbox }
            customClassName = "nav-icon" / >
        })

    // ---- Fund Master ----
    const fundMasterItems = []
    if (canView(MODULES.FUND_MASTER, PAGES.FUND_MASTER.CASH_ACCOUNT_MASTER)) fundMasterItems.push({ component: CNavItem, name: 'Cash Account Master', to: '/cash-master' })
    if (canView(MODULES.FUND_MASTER, PAGES.FUND_MASTER.BANK_ACCOUNT_MASTER)) fundMasterItems.push({ component: CNavItem, name: 'Bank Account Master', to: '/bank-master' })
    if (canView(MODULES.FUND_MASTER, PAGES.FUND_MASTER.PAYMENT_MODE)) fundMasterItems.push({ component: CNavItem, name: 'Payment Mode', to: '/payment-mode' })
    if (canView(MODULES.FUND_MASTER, PAGES.FUND_MASTER.EXPENSE_MASTER)) fundMasterItems.push({ component: CNavItem, name: 'Expense Master', to: '/expense' })
    if (canView(MODULES.FUND_MASTER, PAGES.FUND_MASTER.ADD_OPENING_BALANCE)) fundMasterItems.push({ component: CNavItem, name: 'Add Opening Balance', to: '/opening-balance' })
    if (fundMasterItems.length > 0)
        _nav.push({
            component: CNavGroup,
            name: 'Fund Master',
            icon: < CIcon icon = { cilDollar }
            customClassName = "nav-icon" / > ,
            items: fundMasterItems
        })

    // ---- Accessories Billing ----
    if (canView(MODULES.ACCESSORIES_BILLING, PAGES.ACCESSORIES_BILLING.ACCESSORIES_BILLING))
        _nav.push({
            component: CNavItem,
            name: 'Accessories Billing',
            to: '/accessories-billing',
            icon: < CIcon icon = { cilSettings }
            customClassName = "nav-icon" / >
        })

    // ---- Customers ----
    if (canView(MODULES.CUSTOMERS, PAGES.CUSTOMERS.ALL_CUSTOMERS))
        _nav.push({
            component: CNavItem,
            name: 'Customers',
            to: '/all-customers',
            icon: < CIcon icon = { cilUser }
            customClassName = "nav-icon" / >
        })

    // ---- SUBDEALER ----
    const hasAnySubdealerPermission =
        canView(MODULES.SUBDEALER, PAGES.SUBDEALER.STOCK_AUDIT) ||
        canView(MODULES.SUBDEALER_MASTER, PAGES.SUBDEALER_MASTER.SUBDEALER_LIST) ||
        canView(MODULES.SUBDEALER_MASTER, PAGES.SUBDEALER_MASTER.SUBDEALER_AUDIT_LIST) ||
        canView(MODULES.SUBDEALER_MASTER, PAGES.SUBDEALER_MASTER.SUBDEALER_COMMISSION) ||
        canView(MODULES.SUBDEALER_MASTER, PAGES.SUBDEALER_MASTER.CALCULATE_COMMISSION) ||
        canView(MODULES.SUBDEALER_BOOKING, PAGES.SUBDEALER_BOOKING.NEW_BOOKING) ||
        canView(MODULES.SUBDEALER_BOOKING, PAGES.SUBDEALER_BOOKING.ALL_BOOKING) ||
        canView(MODULES.SUBDEALER_BOOKING, PAGES.SUBDEALER_BOOKING.DELIVERY_CHALLAN) ||
        canView(MODULES.SUBDEALER_BOOKING, PAGES.SUBDEALER_BOOKING.SUBDEALER_INSURANCE_DOWNLOAD) ||
        canView(MODULES.SUBDEALER_BOOKING, PAGES.SUBDEALER_BOOKING.TAX_INVOICE) ||
        canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.ADD_BALANCE) ||
        canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.ONACCOUNT_BALANCE) ||
        canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.ADD_AMOUNT) ||
        canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.FINANCE_PAYMENT) ||
        canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.PAYMENT_VERIFICATION) ||
        canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.SUBDEALER_COMMISSION) ||
        canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.PAYMENT_SUMMARY) ||
        canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.SUBDEALER_LEDGER) ||
        canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.CUSTOMER_LEDGER) ||
        canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.SUMMARY)

    if (hasAnySubdealerPermission) {
        _nav.push({ component: CNavTitle, name: 'SUBDEALER' })

        if (canView(MODULES.SUBDEALER, PAGES.SUBDEALER.STOCK_AUDIT))
            _nav.push({
                component: CNavItem,
                name: 'Subdealer Stock Audit',
                to: '/stock-audit-list',
                icon: < CIcon icon = { cilInbox }
                customClassName = "nav-icon" / >
            })

        const subdealerMasterItems = []
        if (canView(MODULES.SUBDEALER_MASTER, PAGES.SUBDEALER_MASTER.SUBDEALER_LIST)) subdealerMasterItems.push({ component: CNavItem, name: 'Subdealer List', to: '/subdealer-list' })
        if (canView(MODULES.SUBDEALER_MASTER, PAGES.SUBDEALER_MASTER.SUBDEALER_AUDIT_LIST)) subdealerMasterItems.push({ component: CNavItem, name: 'Subdealer Audit List', to: '/subdealer-audit-list' })
        if (canView(MODULES.SUBDEALER_MASTER, PAGES.SUBDEALER_MASTER.SUBDEALER_COMMISSION)) subdealerMasterItems.push({ component: CNavItem, name: 'Subdealer Commission', to: '/subdealer-commission' })
        if (canView(MODULES.SUBDEALER_MASTER, PAGES.SUBDEALER_MASTER.CALCULATE_COMMISSION)) subdealerMasterItems.push({ component: CNavItem, name: 'Calculate Commission', to: '/subdealer/calculate-commission' })
        if (subdealerMasterItems.length > 0)
            _nav.push({
                component: CNavGroup,
                name: 'Master',
                icon: < CIcon icon = { cilApps }
                customClassName = "nav-icon" / > ,
                items: subdealerMasterItems
            })

        const subdealerBookingItems = []
        if (canView(MODULES.SUBDEALER_BOOKING, PAGES.SUBDEALER_BOOKING.NEW_BOOKING)) subdealerBookingItems.push({ component: CNavItem, name: 'New Booking', to: '/subdealer-booking' })
        if (canView(MODULES.SUBDEALER_BOOKING, PAGES.SUBDEALER_BOOKING.ALL_BOOKING)) subdealerBookingItems.push({ component: CNavItem, name: 'All Booking', to: '/subdealer-all-bookings' })
        if (canView(MODULES.SUBDEALER_BOOKING, PAGES.SUBDEALER_BOOKING.TAX_INVOICE)) subdealerBookingItems.push({ component: CNavItem, name: 'Tax Invoice', to: '/subdealer-tax-invoice' })
        if (canView(MODULES.SUBDEALER_BOOKING, PAGES.SUBDEALER_BOOKING.SUBDEALER_INSURANCE_DOWNLOAD)) subdealerBookingItems.push({ component: CNavItem, name: 'Subdealer Insurance Download', to: '/subdealer-insurance-download' })
        if (canView(MODULES.SUBDEALER_BOOKING, PAGES.SUBDEALER_BOOKING.DELIVERY_CHALLAN)) subdealerBookingItems.push({ component: CNavItem, name: 'Delivery Challan', to: '/subdealer/delivery-challan' })
        if (subdealerBookingItems.length > 0)
            _nav.push({
                component: CNavGroup,
                name: 'Booking',
                icon: < CIcon icon = { cilDescription }
                customClassName = "nav-icon" / > ,
                items: subdealerBookingItems
            })

        const subdealerAccountItems = []
        if (canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.ADD_BALANCE)) subdealerAccountItems.push({ component: CNavItem, name: 'Add Balance', to: '/subdealer-account/add-balance' })
        if (canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.ONACCOUNT_BALANCE)) subdealerAccountItems.push({ component: CNavItem, name: 'OnAccount Balance', to: '/subdealer-account/onaccount-balance' })
        if (canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.ADD_AMOUNT)) subdealerAccountItems.push({ component: CNavItem, name: 'Add Amount', to: '/subdealer-account/add-amount' })
        if (canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.FINANCE_PAYMENT)) subdealerAccountItems.push({ component: CNavItem, name: 'Finance Payment', to: '/subdealer-account/receipt' })
        if (canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.PAYMENT_VERIFICATION)) subdealerAccountItems.push({ component: CNavItem, name: 'Payment Verification', to: '/subdealer/payment-verification' })
        if (canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.SUBDEALER_COMMISSION)) subdealerAccountItems.push({ component: CNavItem, name: 'Subdealer Commission', to: '/subdealer/payment' })
        if (canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.PAYMENT_SUMMARY)) subdealerAccountItems.push({ component: CNavItem, name: 'Payment Summary', to: '/subdealer/payment-summary' })
        if (canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.SUBDEALER_LEDGER)) subdealerAccountItems.push({ component: CNavItem, name: 'Subdealer Ledger', to: '/subdealer-ledger' })
        if (canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.CUSTOMER_LEDGER)) subdealerAccountItems.push({ component: CNavItem, name: 'Customer Ledger', to: '/subdealer/customer-ledger' })
        if (canView(MODULES.SUBDEALER_ACCOUNT, PAGES.SUBDEALER_ACCOUNT.SUMMARY)) subdealerAccountItems.push({ component: CNavItem, name: 'Summary', to: '/subdealer/summary' })
        if (subdealerAccountItems.length > 0)
            _nav.push({
                component: CNavGroup,
                name: 'Account',
                icon: < CIcon icon = { cilMoney }
                customClassName = "nav-icon" / > ,
                items: subdealerAccountItems
            })
    }

    // ---- Subdealer Report ----
    const subdealerReportItems = []
    if (canView(MODULES.SUBDEALER_REPORT, PAGES.SUBDEALER_REPORT.SUBDEALER_REPORT))
        subdealerReportItems.push({ component: CNavItem, name: 'Subdealer Report', to: '/subdealer/subdealer-report' })
    if (subdealerReportItems.length > 0)
        _nav.push({
            component: CNavGroup,
            name: 'Subdealer Reports',
            icon: < CIcon icon = { cilChartLine }
            customClassName = "nav-icon" / > ,
            items: subdealerReportItems
        })

    // ---- USER MANAGEMENT ----
    const hasAnyUserManagementPermission =
        canView(MODULES.USER_MANAGEMENT, PAGES.ROLES.CREATE_ROLE) ||
        canView(MODULES.USER_MANAGEMENT, PAGES.ROLES.ALL_ROLE) ||
        canView(MODULES.USER_MANAGEMENT, PAGES.USER.ADD_USER) ||
        canView(MODULES.USER_MANAGEMENT, PAGES.USER.USER_LIST) ||
        canView(MODULES.USER_MANAGEMENT, PAGES.BUFFER_REPORT.BUFFER_LIST) ||
        canView(MODULES.USER_MANAGEMENT, PAGES.MANAGER_DEVIATION.MANAGER_DEVIATION)

    if (hasAnyUserManagementPermission) {
        const hasRoleOrUserAccess =
            canView(MODULES.USER_MANAGEMENT, PAGES.ROLES.CREATE_ROLE) ||
            canView(MODULES.USER_MANAGEMENT, PAGES.ROLES.ALL_ROLE) ||
            canView(MODULES.USER_MANAGEMENT, PAGES.USER.ADD_USER) ||
            canView(MODULES.USER_MANAGEMENT, PAGES.USER.USER_LIST)
        _nav.push({
            component: CNavTitle,
            name: hasRoleOrUserAccess ? 'USER MANAGEMENT' : 'BUFFERS & DEVIATIONS',
        })

        const rolesItems = []
        if (canView(MODULES.USER_MANAGEMENT, PAGES.ROLES.CREATE_ROLE)) rolesItems.push({ component: CNavItem, name: 'Create Role', to: '/roles/create-role' })
        if (canView(MODULES.USER_MANAGEMENT, PAGES.ROLES.ALL_ROLE)) rolesItems.push({ component: CNavItem, name: 'All Role', to: '/roles/all-role' })
        if (rolesItems.length > 0)
            _nav.push({
                component: CNavGroup,
                name: 'Roles',
                icon: < CIcon icon = { cilPeople }
                customClassName = "nav-icon" / > ,
                items: rolesItems
            })

        const userItems = []
        if (canView(MODULES.USER_MANAGEMENT, PAGES.USER.ADD_USER)) userItems.push({ component: CNavItem, name: 'Add User', to: '/users/add-user' })
        if (canView(MODULES.USER_MANAGEMENT, PAGES.USER.USER_LIST)) userItems.push({ component: CNavItem, name: 'User List', to: '/users/users-list' })
        if (userItems.length > 0)
            _nav.push({
                component: CNavGroup,
                name: 'User',
                icon: < CIcon icon = { cilUser }
                customClassName = "nav-icon" / > ,
                items: userItems
            })

        if (canView(MODULES.USER_MANAGEMENT, PAGES.BUFFER_REPORT.BUFFER_LIST))
            _nav.push({
                component: CNavItem,
                name: 'Buffer Report',
                to: '/buffer/buffer-list',
                icon: < CIcon icon = { cilDescription }
                customClassName = "nav-icon" / >
            })

        if (canView(MODULES.USER_MANAGEMENT, PAGES.MANAGER_DEVIATION.MANAGER_DEVIATION))
            _nav.push({
                component: CNavItem,
                name: 'Manager Deviation',
                to: '/manager-deviation',
                icon: < CIcon icon = { cilWarning }
                customClassName = "nav-icon" / >
            })
    }

    if (_nav.length > navLengthBeforeComponents) {
        _nav.splice(navLengthBeforeComponents, 0, {
            component: CNavTitle,
            name: 'Components',
        })
    }

    return _nav
}

export default getNav