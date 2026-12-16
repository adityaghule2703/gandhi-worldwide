// import React, { useState, useEffect } from 'react';
// import {
//   CInputGroup,
//   CInputGroupText,
//   CFormInput,
//   CButton,
//   CFormCheck,
//   CButtonGroup,
//   CFormSwitch,
//   CTable,
//   CTableHead,
//   CTableRow,
//   CTableHeaderCell,
//   CTableBody,
//   CTableDataCell,
//   CAccordion,
//   CAccordionItem,
//   CAccordionHeader,
//   CAccordionBody,
//   CSpinner,
//   CAlert,
//   CBadge,
//   CCollapse,
//   CCard,
//   CCardBody
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilListRich, cilUser, cilCheck, cilX } from '@coreui/icons';
// import { useNavigate, useParams } from 'react-router-dom';
// import { showFormSubmitError, showFormSubmitToast } from 'src/utils/sweetAlerts';
// import axiosInstance from 'src/axiosInstance';
// import FormButtons from 'src/utils/FormButtons';
// import '../../css/form.css';
// import '../../css/table.css';

// // Complete sidebar structure with all pages and their tabs
// const sidebarStructure = {
//   "Dashboard": {
//     pages: [{
//       name: "Dashboard",
//       tabs: null
//     }],
//     availablePermissions: ["VIEW"]
//   },
//   "Purchase": {
//     pages: [
//       { name: "Inward Stock", tabs: null },
//       { 
//         name: "Stock Verification", 
//         tabs: ["PENDING VERIFICATION", "VERIFIED STOCK"]
//       },
//       { name: "Stock Transfer", tabs: null },
//       { name: "Upload Challan", tabs: null },
//       { name: "RTO Chassis", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Sales": {
//     pages: [
//       { name: "New Booking", tabs: null },
//       { 
//         name: "All Booking", 
//         tabs: ["PENDING APPROVALS", "APPROVED", "PENDING ALLOCATED", "ALLOCATED", "REJECTED DISCOUNT", "CANCELLED BOOKING", "REJECTED CANCELLED BOOKING"]
//       },
//       { name: "Self Insurance", tabs: null },
//       { name: "Delivery Challan", tabs: null },
//       { name: "GST Invoice", tabs: null },
//       { name: "Helmet Invoice", tabs: null },
//       { name: "Deal Form", tabs: null },
//       { name: "Upload Deal Form & Delivery Challan", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Sales Report": {
//     pages: [
//       { name: "Sales Person Wise", tabs: null },
//       { name: "Periodic Report", tabs: null }
//     ],
//     availablePermissions: ["VIEW"]
//   },
//   "Quotation": {
//     pages: [
//       { name: "Quotation", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Account": {
//     pages: [
//       { name: "Dashboard", tabs: null },
//       { 
//         name: "Receipts", 
//         tabs: ["CUSTOMER", "PAYMENT VERIFICATION", "COMPLETE PAYMENT", "PENDING LIST", "VERIFIED LIST"]
//       },
//       { name: "Debit Note", tabs: null },
//       { name: "Refund", tabs: null },
//       { 
//         name: "Cancelled Booking", 
//         tabs: ["PROCESS REFUND", "COMPLETED REFUND"]
//       },
//       { name: "All Receipts", tabs: null },
//       { name: "Ledgers", tabs: null },
//       { name: "Exchange Ledger", tabs: null },
//       { 
//         name: "Broker Payment Verification", 
//         tabs: ["PENDING VERIFICATION", "VERIFIED PAYMENTS"]
//       },
//       { name: "Report", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Insurance": {
//     pages: [
//       { name: "Dashboard", tabs: null },
//       { 
//         name: "Insurance Details", 
//         tabs: ["PENDING INSURANCE", "COMPLETE INSURANCE", "UPDATE LATER"]
//       }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "RTO": {
//     pages: [
//       { name: "Dashboard", tabs: null },
//       { 
//         name: "Application", 
//         tabs: ["RTO PENDING", "APPLIED FOR"]
//       },
//       { 
//         name: "RTO Paper", 
//         tabs: ["RTO PAPER PENDING", "COMPLETED"]
//       },
//       { 
//         name: "RTO Tax", 
//         tabs: ["RTO PENDING TAX", "TAX PAID"]
//       },
//       { 
//         name: "HSRP Ordering", 
//         tabs: ["RTO PENDING HSRP ORDERING", "COMPLETED HSRP ORDERING"]
//       },
//       { 
//         name: "HSRP Installation", 
//         tabs: ["RTO PENDING HSRP INSTALLATION", "COMPLETED HSRP INSTALLATION"]
//       },
//       { 
//         name: "RC Confirmation", 
//         tabs: ["RTO PENDING RC CONFIRMATION", "COMPLETED RC"]
//       },
//       { name: "Report", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Fund Management": {
//     pages: [
//       { name: "Cash Voucher", tabs: null },
//       { name: "Contra Voucher", tabs: null },
//       { 
//         name: "Contra Approval", 
//         tabs: ["PENDING APPROVAL", "COMPLETE REPORT", "REJECT REPORT"]
//       },
//       { name: "Workshop Cash Receipt", tabs: null },
//       { name: "All Cash Receipt", tabs: null },
//       { name: "Cash Book", tabs: null },
//       { name: "Day Book", tabs: null },
//       { name: "Report", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Masters": {
//     pages: [
//       { name: "Location", tabs: null },
//       { name: "Headers", tabs: null },
//       { name: "Vehicles", tabs: null },
//       { name: "Minimum Booking Amount", tabs: null },
//       { name: "Template List", tabs: null },
//       { name: "Accessories", tabs: null },
//       { name: "Colour", tabs: null },
//       { name: "Documents", tabs: null },
//       { name: "Terms & Conditions", tabs: null },
//       { name: "Offer", tabs: null },
//       { name: "Attachments", tabs: null },
//       { name: "Declaration", tabs: null },
//       { name: "RTO", tabs: null },
//       { name: "Financer", tabs: null },
//       { name: "Finance Rates", tabs: null },
//       { name: "Insurance Providers", tabs: null },
//       { name: "Brokers", tabs: null },
//       { name: "Broker Commission Range", tabs: null },
//       { name: "Vertical Masters", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Fund Master": {
//     pages: [
//       { name: "Cash Account Master", tabs: null },
//       { name: "Bank Account Master", tabs: null },
//       { name: "Payment Mode", tabs: null },
//       { name: "Expense Master", tabs: null },
//       { name: "Add Opening Balance", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Accessories Billing": {
//     pages: [
//       { name: "Accessories Billing", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Customers": {
//     pages: [
//       { name: "Customers", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Subdealer": {
//     pages: [
//       { 
//         name: "Subdealer Stock Audit", 
//         tabs: ["SUBMITTED", "APPROVED", "REJECTED"]
//       }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Subdealer Master": {
//     pages: [
//       { name: "Subdealer List", tabs: null },
//       { name: "Subdealer Audit List", tabs: null },
//       { name: "Subdealer Commission", tabs: null },
//       { name: "Calculate Commission", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Subdealer Booking": {
//     pages: [
//       { name: "New Booking", tabs: null },
//       { 
//         name: "All Booking", 
//         tabs: ["PENDING APPROVALS", "APPROVED", "PENDING ALLOCATED", "ALLOCATED"]
//       },
//       { name: "Delivery Challan", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Subdealer Management": {
//     pages: [
//       { 
//         name: "Subdealer Management", 
//         tabs: ["REJECTED DISCOUNT", "CANCELLED BOOKING", "REJECTED CANCELLED BOOKING"]
//       }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Subdealer Account": {
//     pages: [
//       { name: "Add Balance", tabs: null },
//       { name: "OnAccount Balance", tabs: null },
//       { name: "Add Amount", tabs: null },
//       { 
//         name: "Finance Payment", 
//         tabs: ["PENDING PAYMENT", "COMPLETE PAYMENT"]
//       },
//       { 
//         name: "Payment Verification", 
//         tabs: ["PAYMENT VERIFICATION", "VERIFIED LIST"]
//       },
//       { name: "Subdealer Commission", tabs: null },
//       { name: "Payment Summary", tabs: null },
//       { 
//         name: "Subdealer Ledger", 
//         tabs: ["SUB DEALER", "SUB DEALER UTR"]
//       },
//       { name: "Customer Ledger", tabs: null },
//       { 
//         name: "Summary", 
//         tabs: ["CUSTOMER", "SUB DEALER", "COMPLETE PAYMENT", "PENDING LIST"]
//       }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "User Management": {
//     pages: [
//       { name: "Create Role", tabs: null },
//       { name: "All Role", tabs: null },
//       { name: "Add User", tabs: null },
//       { name: "User List", tabs: null },
//       { name: "Buffer Report", tabs: null },
//       { name: "Manager Deviation", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   }
// };

// // Map sidebar module names to API module names (both formats)
// const moduleNameMap = {
//   "Dashboard": ["DASHBOARD"],
//   "Purchase": ["PURCHASE"],
//   "Sales": ["SALES"],
//   "Sales Report": ["SALES REPORT", "SALES_REPORT"],
//   "Quotation": ["QUOTATION"],
//   "Account": ["ACCOUNT"],
//   "Insurance": ["INSURANCE"],
//   "RTO": ["RTO"],
//   "Fund Management": ["FUND MANAGEMENT", "FUND_MANAGEMENT"],
//   "Masters": ["MASTERS"],
//   "Fund Master": ["FUND MASTER", "FUND_MASTER"],
//   "Accessories Billing": ["ACCESSORIES BILLING", "ACCESSORIES_BILLING"],
//   "Customers": ["CUSTOMERS"],
//   "Subdealer": ["SUBDEALER"],
//   "Subdealer Master": ["SUBDEALER MASTER", "SUBDEALER_MASTER"],
//   "Subdealer Booking": ["SUBDEALER BOOKING", "SUBDEALER_BOOKING"],
//   "Subdealer Management": ["SUBDEALER MANAGEMENT", "SUBDEALER_MANAGEMENT"],
//   "Subdealer Account": ["SUBDEaler ACCOUNT", "SUBDEALER_ACCOUNT"],
//   "User Management": ["USER MANAGEMENT", "USER_MANAGEMENT"]
// };

// // Permission label mapping for display only
// const permissionLabelMap = {
//   "CREATE": "Add",
//   "VIEW": "View",
//   "UPDATE": "Edit",
//   "DELETE": "Delete"
// };

// // Tab permission label mapping (only show "Access" instead of "VIEW")
// const tabPermissionLabelMap = {
//   "VIEW": "Access",
//   "CREATE": "Create",
//   "UPDATE": "Update", 
//   "DELETE": "Delete"
// };

// // Helper to normalize tab names
// const normalizeTabName = (tabName) => {
//   if (!tabName) return '';
//   return tabName.trim().toUpperCase();
// };

// // Helper function to get display label for permission based on context
// const getPermissionDisplayLabel = (permission, isTab = false) => {
//   if (isTab) {
//     return tabPermissionLabelMap[permission] || permission;
//   }
//   return permissionLabelMap[permission] || permission;
// };

// const CreateRoleWithHierarchy = () => {
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const [formData, setFormData] = useState({
//     name: '',
//     description: '',
//     is_active: true
//   });

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [errors, setErrors] = useState({});
//   const [activeModule, setActiveModule] = useState(null);
//   const [expandedPages, setExpandedPages] = useState({});
//   const [pagePermissions, setPagePermissions] = useState({});
//   const [tabPermissions, setTabPermissions] = useState({});
//   const [mainHeaderAccess, setMainHeaderAccess] = useState({});
//   const [permissionsList, setPermissionsList] = useState([]);
//   const [permissionsLoading, setPermissionsLoading] = useState(true);

//   useEffect(() => {
//     fetchPermissions();
//   }, []);

//   useEffect(() => {
//     if (permissionsList.length > 0) {
//       if (id) {
//         fetchRole(id);
//       } else {
//         initializeEmptyPermissions();
//         setLoading(false);
//       }
//     }
//   }, [id, permissionsList]);

//   const fetchPermissions = async () => {
//     try {
//       setPermissionsLoading(true);
//       const res = await axiosInstance.get('/roles/permissions');
//       setPermissionsList(res.data.data || []);
//       setPermissionsLoading(false);
//     } catch (error) {
//       console.error('Error fetching permissions:', error);
//       setError('Failed to fetch permissions. Please try again.');
//       setPermissionsLoading(false);
//     }
//   };

//   const initializeEmptyPermissions = () => {
//     const initialMainHeaderAccess = {};
//     const initialPagePermissions = {};
//     const initialTabPermissions = {};

//     Object.keys(sidebarStructure).forEach(mainHeader => {
//       initialMainHeaderAccess[mainHeader] = false;
      
//       const headerPages = sidebarStructure[mainHeader].pages;
//       headerPages.forEach(page => {
//         const pageKey = `${mainHeader}_${page.name}`;
        
//         // Initialize page permissions
//         initialPagePermissions[pageKey] = {};
//         sidebarStructure[mainHeader].availablePermissions.forEach(permType => {
//           initialPagePermissions[pageKey][permType] = false;
//         });
        
//         // Initialize tab permissions if page has tabs
//         if (page.tabs && page.tabs.length > 0) {
//           page.tabs.forEach(tab => {
//             const tabKey = `${mainHeader}_${page.name}_${tab}`;
//             initialTabPermissions[tabKey] = {};
            
//             sidebarStructure[mainHeader].availablePermissions.forEach(permType => {
//               initialTabPermissions[tabKey][permType] = false;
//             });
//           });
//         }
//       });
//     });

//     setMainHeaderAccess(initialMainHeaderAccess);
//     setPagePermissions(initialPagePermissions);
//     setTabPermissions(initialTabPermissions);
//   };

//   const fetchRole = async (roleId) => {
//     try {
//       setLoading(true);
//       const res = await axiosInstance.get(`/roles/${roleId}`);
//       const roleData = res.data.data;

//       // Set form data
//       setFormData({
//         name: roleData.name || '',
//         description: roleData.description || '',
//         is_active: roleData.is_active !== undefined ? roleData.is_active : true
//       });

//       // Initialize empty permissions first
//       initializeEmptyPermissions();

//       // Process moduleAccess (convert from uppercase to display format)
//       const newMainHeaderAccess = { ...mainHeaderAccess };
//       if (roleData.moduleAccess) {
//         console.log('moduleAccess from API:', roleData.moduleAccess);
//         Object.keys(roleData.moduleAccess).forEach(apiModuleName => {
//           // Find the display main header name
//           const mainHeader = Object.keys(moduleNameMap).find(key => {
//             const variants = moduleNameMap[key];
//             return variants && variants.some(variant => 
//               variant.toUpperCase() === apiModuleName.toUpperCase()
//             );
//           }) || Object.keys(sidebarStructure).find(key => 
//             key.toUpperCase() === apiModuleName.toUpperCase()
//           );
          
//           if (mainHeader && sidebarStructure[mainHeader]) {
//             newMainHeaderAccess[mainHeader] = roleData.moduleAccess[apiModuleName];
//           }
//         });
//       }
//       setMainHeaderAccess(newMainHeaderAccess);

//       // Process pageAccess
//       if (roleData.pageAccess) {
//         console.log('pageAccess from API:', roleData.pageAccess);
//         const newPagePermissions = { ...pagePermissions };
//         Object.keys(roleData.pageAccess).forEach(apiModuleName => {
//           const mainHeader = findMainHeaderByModule(apiModuleName);
//           if (!mainHeader || !newMainHeaderAccess[mainHeader]) return;
          
//           Object.keys(roleData.pageAccess[apiModuleName]).forEach(pageName => {
//             const pageKey = `${mainHeader}_${pageName}`;
//             const permissions = roleData.pageAccess[apiModuleName][pageName];
            
//             if (!newPagePermissions[pageKey]) {
//               newPagePermissions[pageKey] = {};
//             }
            
//             permissions.forEach(perm => {
//               const permKey = perm.toUpperCase() === 'ADD' ? 'CREATE' : perm.toUpperCase();
//               newPagePermissions[pageKey][permKey] = true;
//             });
//           });
//         });
//         setPagePermissions(newPagePermissions);
//       }

//       // Process tabAccess
//       if (roleData.tabAccess) {
//         console.log('=== DEBUG: Processing tabAccess ===');
//         console.log('Raw tabAccess from API:', roleData.tabAccess);
        
//         const newTabPermissions = { ...tabPermissions };
//         Object.keys(roleData.tabAccess).forEach(apiModuleName => {
//           const mainHeader = findMainHeaderByModule(apiModuleName);
//           console.log(`Processing module: ${apiModuleName} -> ${mainHeader}`);
          
//           if (!mainHeader || !newMainHeaderAccess[mainHeader]) {
//             console.log(`Skipping module ${apiModuleName} - no mainHeader or no access`);
//             return;
//           }
          
//           Object.keys(roleData.tabAccess[apiModuleName]).forEach(pageName => {
//             console.log(`  Processing page: ${pageName}`);
//             Object.keys(roleData.tabAccess[apiModuleName][pageName]).forEach(tabName => {
//               console.log(`    Processing tab: ${tabName}`);
              
//               // Find the page config in sidebarStructure
//               const pageConfig = sidebarStructure[mainHeader]?.pages?.find(p => p.name === pageName);
//               if (!pageConfig) {
//                 console.log(`    Page ${pageName} not found in sidebarStructure`);
//                 return;
//               }
              
//               // Check if this exact tab exists in sidebarStructure (case-insensitive)
//               let matchingTab = null;
//               if (pageConfig.tabs && pageConfig.tabs.length > 0) {
//                 matchingTab = pageConfig.tabs.find(tab => 
//                   tab.toUpperCase() === tabName.toUpperCase()
//                 );
                
//                 if (!matchingTab) {
//                   // Try fuzzy matching for common variations
//                   const fuzzyMatches = {
//                     'PENDING APPROVALS': 'PENDING APPROVALS',
//                     'PENDING APPROVAL': 'PENDING APPROVALS',
//                     'APPROVED': 'APPROVED',
//                     'PENDING ALLOCATED': 'PENDING ALLOCATED',
//                     'ALLOCATED': 'ALLOCATED',
//                     'REJECTED DISCOUNT': 'REJECTED DISCOUNT',
//                     'CANCELLED BOOKING': 'CANCELLED BOOKING',
//                     'REJECTED CANCELLED BOOKING': 'REJECTED CANCELLED BOOKING',
//                     'SUBMITTED': 'SUBMITTED',
//                     'REJECTED': 'REJECTED'
//                   };
                  
//                   const upperTabName = tabName.toUpperCase();
//                   if (fuzzyMatches[upperTabName]) {
//                     matchingTab = fuzzyMatches[upperTabName];
//                     console.log(`    Using fuzzy match: ${tabName} -> ${matchingTab}`);
//                   }
//                 }
//               }
              
//               if (matchingTab) {
//                 const tabKey = `${mainHeader}_${pageName}_${matchingTab}`;
//                 const permissions = roleData.tabAccess[apiModuleName][pageName][tabName];
                
//                 if (!newTabPermissions[tabKey]) {
//                   newTabPermissions[tabKey] = {};
//                 }
                
//                 permissions.forEach(perm => {
//                   const permKey = perm.toUpperCase() === 'ADD' ? 'CREATE' : perm.toUpperCase();
//                   newTabPermissions[tabKey][permKey] = true;
//                 });
                
//                 console.log(`    Set permissions for ${tabKey}:`, permissions);
//               } else {
//                 console.log(`    No matching tab found for ${tabName} in page ${pageName}`);
//               }
//             });
//           });
//         });
        
//         console.log('Final tabPermissions after processing:', newTabPermissions);
//         setTabPermissions(newTabPermissions);
//       }

//       setLoading(false);
//     } catch (error) {
//       console.error('Error fetching role:', error);
//       setError('Failed to fetch role data. Please try again.');
//       setLoading(false);
//     }
//   };

//   // Helper to find main header by module name
//   const findMainHeaderByModule = (moduleName) => {
//     const moduleUpper = moduleName.toUpperCase();
//     for (const [mainHeader, moduleVariants] of Object.entries(moduleNameMap)) {
//       if (moduleVariants.some(variant => variant.toUpperCase() === moduleUpper)) {
//         return mainHeader;
//       }
//     }
    
//     // If not found, try direct match with module name
//     for (const mainHeader of Object.keys(sidebarStructure)) {
//       if (mainHeader.toUpperCase() === moduleUpper) {
//         return mainHeader;
//       }
//     }
    
//     return null;
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//     setErrors((prev) => ({ ...prev, [name]: '' }));
//   };

//   const togglePageExpansion = (pageKey) => {
//     setExpandedPages(prev => ({
//       ...prev,
//       [pageKey]: !prev[pageKey]
//     }));
//   };

//   const handleMainHeaderAccessChange = (mainHeader, hasAccess) => {
//     setMainHeaderAccess(prev => ({
//       ...prev,
//       [mainHeader]: hasAccess
//     }));

//     // If access is removed, clear all permissions for pages and tabs in this header
//     if (!hasAccess) {
//       const newPagePermissions = { ...pagePermissions };
//       const newTabPermissions = { ...tabPermissions };
      
//       sidebarStructure[mainHeader].pages.forEach(page => {
//         const pageKey = `${mainHeader}_${page.name}`;
//         const perms = {};
//         sidebarStructure[mainHeader].availablePermissions.forEach(perm => {
//           perms[perm] = false;
//         });
//         newPagePermissions[pageKey] = perms;
        
//         // Clear tab permissions
//         if (page.tabs && page.tabs.length > 0) {
//           page.tabs.forEach(tab => {
//             const tabKey = `${mainHeader}_${page.name}_${tab}`;
//             const tabPerms = {};
//             sidebarStructure[mainHeader].availablePermissions.forEach(perm => {
//               tabPerms[perm] = false;
//             });
//             newTabPermissions[tabKey] = tabPerms;
//           });
//         }
//       });
      
//       setPagePermissions(newPagePermissions);
//       setTabPermissions(newTabPermissions);
//     }
//   };

//   const handlePagePermissionChange = (mainHeader, page, permissionType, value) => {
//     const pageKey = `${mainHeader}_${page}`;
//     setPagePermissions(prev => ({
//       ...prev,
//       [pageKey]: {
//         ...prev[pageKey],
//         [permissionType]: value
//       }
//     }));
//   };

//   const handleTabPermissionChange = (mainHeader, page, tab, permissionType, value) => {
//     const tabKey = `${mainHeader}_${page}_${tab}`;
//     setTabPermissions(prev => ({
//       ...prev,
//       [tabKey]: {
//         ...prev[tabKey],
//         [permissionType]: value
//       }
//     }));
//   };

//   const handleSelectAllPagePermissions = (mainHeader, page) => {
//     const pageKey = `${mainHeader}_${page}`;
//     const availablePermissions = sidebarStructure[mainHeader].availablePermissions;
    
//     // Only select permissions that exist in the API
//     const newPerms = {};
//     availablePermissions.forEach(perm => {
//       const exists = checkPermissionExists(mainHeader, page, perm, null);
//       newPerms[perm] = exists;
//     });
    
//     setPagePermissions(prev => ({
//       ...prev,
//       [pageKey]: newPerms
//     }));
//   };

//   const handleClearAllPagePermissions = (mainHeader, page) => {
//     const pageKey = `${mainHeader}_${page}`;
//     setPagePermissions(prev => ({
//       ...prev,
//       [pageKey]: sidebarStructure[mainHeader].availablePermissions.reduce((acc, perm) => {
//         acc[perm] = false;
//         return acc;
//       }, {})
//     }));
//   };

//   const handleSelectAllTabPermissions = (mainHeader, page, tab) => {
//     const tabKey = `${mainHeader}_${page}_${tab}`;
//     const availablePermissions = sidebarStructure[mainHeader].availablePermissions;
    
//     // For tabs, when clicking "All", only select VIEW permission
//     const newPerms = {};
//     availablePermissions.forEach(perm => {
//       const exists = checkPermissionExists(mainHeader, page, perm, tab);
//       // Only set VIEW to true, others to false
//       newPerms[perm] = perm === "VIEW" ? exists : false;
//     });
    
//     setTabPermissions(prev => ({
//       ...prev,
//       [tabKey]: newPerms
//     }));
//   };

//   const handleClearAllTabPermissions = (mainHeader, page, tab) => {
//     const tabKey = `${mainHeader}_${page}_${tab}`;
//     setTabPermissions(prev => ({
//       ...prev,
//       [tabKey]: sidebarStructure[mainHeader].availablePermissions.reduce((acc, perm) => {
//         acc[perm] = false;
//         return acc;
//       }, {})
//     }));
//   };

//   const validate = () => {
//     const { name } = formData;
//     const errs = {};

//     if (!name.trim()) errs.name = 'Role name is required';

//     setErrors(errs);
//     return Object.keys(errs).length === 0;
//   };

//   const generatePayload = () => {
//     const payload = {
//       name: formData.name,
//       description: formData.description,
//       is_active: formData.is_active,
//       moduleAccess: {},
//       pageAccess: {},
//       tabAccess: {},
//       permissions: []
//     };

//     // Helper function to convert main header to API module name format
//     const getApiModuleName = (mainHeader) => {
//       // Use the first variant from moduleNameMap, or convert to uppercase
//       const variants = moduleNameMap[mainHeader];
//       if (variants && variants.length > 0) {
//         // Return the first variant in uppercase (as per your API example)
//         return variants[0].toUpperCase();
//       }
//       // Fallback: convert to uppercase
//       return mainHeader.toUpperCase();
//     };

//     // Build moduleAccess, pageAccess, tabAccess and permissions
//     Object.keys(sidebarStructure).forEach(mainHeader => {
//       const hasAccess = mainHeaderAccess[mainHeader] || false;
//       const apiModuleName = getApiModuleName(mainHeader);
      
//       // Set module access (uppercase keys)
//       payload.moduleAccess[apiModuleName] = hasAccess;
      
//       if (hasAccess) {
//         // Initialize page access for this module
//         payload.pageAccess[apiModuleName] = {};
//         payload.tabAccess[apiModuleName] = {};
        
//         sidebarStructure[mainHeader].pages.forEach(page => {
//           const pageKey = `${mainHeader}_${page.name}`;
//           const pagePerms = pagePermissions[pageKey] || {};
          
//           // Get selected permissions for this page
//           const selectedPagePermissions = [];
//           sidebarStructure[mainHeader].availablePermissions.forEach(permType => {
//             if (pagePerms[permType]) {
//               selectedPagePermissions.push(permType.toUpperCase());
//             }
//           });
          
//           // Add to pageAccess if there are selected permissions
//           if (selectedPagePermissions.length > 0) {
//             payload.pageAccess[apiModuleName][page.name] = selectedPagePermissions;
//           }
          
//           // Check for tab permissions
//           if (page.tabs && page.tabs.length > 0) {
//             // Initialize tab access for this page
//             payload.tabAccess[apiModuleName][page.name] = {};
            
//             page.tabs.forEach(tab => {
//               const tabKey = `${mainHeader}_${page.name}_${tab}`;
//               const tabPerms = tabPermissions[tabKey] || {};
              
//               // Get selected permissions for this tab
//               const selectedTabPermissions = [];
//               sidebarStructure[mainHeader].availablePermissions.forEach(permType => {
//                 if (tabPerms[permType]) {
//                   selectedTabPermissions.push(permType.toUpperCase());
//                 }
//               });
              
//               // Add to tabAccess if there are selected permissions
//               if (selectedTabPermissions.length > 0) {
//                 payload.tabAccess[apiModuleName][page.name][tab] = selectedTabPermissions;
//               }
              
//               // Add to permissions array for each selected tab permission
//               selectedTabPermissions.forEach(permType => {
//                 if (checkPermissionExists(mainHeader, page.name, permType, tab)) {
//                   payload.permissions.push({
//                     module: apiModuleName,
//                     page: page.name,
//                     tab: tab,
//                     action: permType.toUpperCase()
//                   });
//                 }
//               });
//             });
            
//             // Remove empty tab access objects
//             if (Object.keys(payload.tabAccess[apiModuleName][page.name]).length === 0) {
//               delete payload.tabAccess[apiModuleName][page.name];
//             }
//           } else {
//             // No tabs - add page-level permissions to permissions array
//             selectedPagePermissions.forEach(permType => {
//               if (checkPermissionExists(mainHeader, page.name, permType, null)) {
//                 payload.permissions.push({
//                   module: apiModuleName,
//                   page: page.name,
//                   action: permType.toUpperCase()
//                 });
//               }
//             });
//           }
//         });
        
//         // Remove empty module entries
//         if (Object.keys(payload.pageAccess[apiModuleName]).length === 0) {
//           delete payload.pageAccess[apiModuleName];
//         }
//         if (Object.keys(payload.tabAccess[apiModuleName]).length === 0) {
//           delete payload.tabAccess[apiModuleName];
//         }
//       }
//     });

//     console.log('Generated Payload:', payload);
//     return payload;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validate()) return;

//     const payload = generatePayload();
    
//     try {
//       if (id) {
//         await axiosInstance.put(`/roles/${id}`, payload);
//         await showFormSubmitToast('Role updated successfully!', () => navigate('/roles/all-role'));
//       } else {
//         await axiosInstance.post('/roles', payload);
//         await showFormSubmitToast('Role created successfully!', () => navigate('/roles/all-role'));
//       }
//     } catch (error) {
//       console.error('Role save error:', error);
//       showFormSubmitError(error);
//     }
//   };

//   const handleCancel = () => navigate('/roles/all-role');

//   // Check if a permission exists in the API
//   const checkPermissionExists = (mainHeader, page, permissionType, tab = null) => {
//     const apiModuleNames = moduleNameMap[mainHeader];
//     if (!apiModuleNames || !apiModuleNames.length) return false;
    
//     // Try to find permission with any of the module name variants
//     return permissionsList.some(perm => 
//       apiModuleNames.some(apiModuleName => 
//         perm.module.toUpperCase() === apiModuleName.toUpperCase()
//       ) && 
//       perm.page === page && 
//       perm.action === permissionType.toUpperCase() &&
//       ((tab === null && !perm.tab) || (tab !== null && perm.tab === tab))
//     );
//   };

//   // Get all tab permissions that exist in API for a page
//   const getAvailableTabsForPage = (mainHeader, page) => {
//     const apiModuleNames = moduleNameMap[mainHeader];
//     if (!apiModuleNames || !apiModuleNames.length) return [];
    
//     const tabs = new Set();
//     permissionsList.forEach(perm => {
//       if (apiModuleNames.some(apiModuleName => 
//         perm.module.toUpperCase() === apiModuleName.toUpperCase()
//       ) && 
//       perm.page === page && 
//       perm.tab) {
//         tabs.add(perm.tab);
//       }
//     });
    
//     return Array.from(tabs);
//   };

//   // Render permissions table for a page
//   const renderPermissionsTable = (mainHeader, page, isTab = false, tabName = null) => {
//     const pageKey = tabName ? `${mainHeader}_${page}_${tabName}` : `${mainHeader}_${page}`;
//     const permissions = isTab ? tabPermissions[pageKey] || {} : pagePermissions[pageKey] || {};
//     const availablePermissions = sidebarStructure[mainHeader].availablePermissions;
    
//     // For tabs, only show VIEW permission (renamed to "Access")
//     const displayPermissions = isTab ? ["VIEW"] : availablePermissions;
    
//     return (
//       <CTable bordered responsive hover small className="permission-table mt-2">
//         <CTableHead color="light">
//           <CTableRow>
//             <CTableHeaderCell scope="col" className="text-nowrap">
//               {isTab ? `Tab: ${tabName}` : `Page: ${page}`}
//             </CTableHeaderCell>
//             {displayPermissions.map((perm) => (
//               <CTableHeaderCell key={perm} scope="col" className="text-center text-nowrap">
//                 {getPermissionDisplayLabel(perm, isTab)}
//               </CTableHeaderCell>
//             ))}
//             <CTableHeaderCell scope="col" className="text-center text-nowrap">Actions</CTableHeaderCell>
//           </CTableRow>
//         </CTableHead>
//         <CTableBody>
//           <CTableRow>
//             <CTableDataCell>
//               <strong>{isTab ? tabName : page}</strong>
//             </CTableDataCell>
//             {displayPermissions.map((perm) => {
//               const permissionExists = checkPermissionExists(mainHeader, page, perm, isTab ? tabName : null);
//               const isChecked = permissions[perm] || false;
              
//               return (
//                 <CTableDataCell key={`${pageKey}-${perm}`} className="text-center">
//                   {permissionExists ? (
//                     <CFormCheck
//                       type="checkbox"
//                       checked={isChecked}
//                       onChange={(e) => {
//                         if (isTab) {
//                           handleTabPermissionChange(mainHeader, page, tabName, perm, e.target.checked);
//                         } else {
//                           handlePagePermissionChange(mainHeader, page, perm, e.target.checked);
//                         }
//                       }}
//                       aria-label={`${page}-${perm}`}
//                       title={`${getPermissionDisplayLabel(perm, isTab)} permission for ${isTab ? `${page} - ${tabName}` : page}`}
//                     />
//                   ) : (
//                     <span className="text-muted" title="Permission not available in system">
//                       N/A
//                     </span>
//                   )}
//                 </CTableDataCell>
//               );
//             })}
//             <CTableDataCell className="text-center">
//               <CButtonGroup size="sm">
//                 <CButton 
//                   color="primary" 
//                   size="sm" 
//                   variant="outline"
//                   onClick={() => {
//                     if (isTab) {
//                       handleSelectAllTabPermissions(mainHeader, page, tabName);
//                     } else {
//                       handleSelectAllPagePermissions(mainHeader, page);
//                     }
//                   }}
//                   title="Select all available permissions"
//                 >
//                   All
//                 </CButton>
//                 <CButton 
//                   color="secondary" 
//                   size="sm" 
//                   variant="outline"
//                   onClick={() => {
//                     if (isTab) {
//                       handleClearAllTabPermissions(mainHeader, page, tabName);
//                     } else {
//                       handleClearAllPagePermissions(mainHeader, page);
//                     }
//                   }}
//                   title="Clear all permissions"
//                 >
//                   None
//                 </CButton>
//               </CButtonGroup>
//             </CTableDataCell>
//           </CTableRow>
//         </CTableBody>
//       </CTable>
//     );
//   };

//   if (permissionsLoading || loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <CSpinner color="primary" size="lg" />
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="container my-4">
//         <CAlert color="danger">{error}</CAlert>
//       </div>
//     );
//   }

//   return (
//     <div className='form-container'>
//       <div className='title'>{id ? 'Edit' : 'Add'} Role</div>
//       <div className="form-card">
//         <div className="form-body">
//           <form onSubmit={handleSubmit}>
//             {/* ------------ Details block ------------- */}
//             <div className="user-details">
//               <div className="input-box">
//                 <div className="details-container">
//                   <span className="details">Role Name</span>
//                   <span className="required">*</span>
//                 </div>
//                 <CInputGroup>
//                   <CInputGroupText className="input-icon">
//                     <CIcon icon={cilUser} />
//                   </CInputGroupText>
//                   <CFormInput 
//                     type="text" 
//                     name="name" 
//                     value={formData.name} 
//                     onChange={handleChange} 
//                     placeholder="Enter role name" 
//                   />
//                 </CInputGroup>
//                 {errors.name && <p className="error">{errors.name}</p>}
//               </div>

//               {/* Description */}
//               <div className="input-box">
//                 <span className="details">Description</span>
//                 <CInputGroup>
//                   <CInputGroupText className="input-icon">
//                     <CIcon icon={cilListRich} />
//                   </CInputGroupText>
//                   <CFormInput
//                     type="text"
//                     name="description"
//                     value={formData.description}
//                     onChange={handleChange}
//                     placeholder="Enter role description"
//                   />
//                 </CInputGroup>
//               </div>

//               <div className="input-box">
//                 <span className="details">Active Status</span>
//                 <CFormSwitch
//                   label={formData.is_active ? 'Active' : 'Inactive'}
//                   checked={formData.is_active}
//                   onChange={() => setFormData((prev) => ({ ...prev, is_active: !prev.is_active }))}
//                   style={{ height: '20px' }}
//                 />
//               </div>
//             </div>

//             {/* ------------ Permissions Section ------------- */}
//             <div className="permissions-container mt-4">
//               <h5 className="mb-3">Permissions Configuration</h5>
//               <p className="text-muted mb-4">
//                 Total permissions available: {permissionsList.length}
//               </p>
              
//               <CAccordion activeItemKey={activeModule}>
//                 {Object.keys(sidebarStructure).map((mainHeader) => {
//                   const hasAccess = mainHeaderAccess[mainHeader] || false;
//                   const pageCount = sidebarStructure[mainHeader].pages.length;

//                   return (
//                     <CAccordionItem key={mainHeader} itemKey={mainHeader}>
//                       <CAccordionHeader>
//                         <div className="d-flex justify-content-between w-100 me-3 align-items-center">
//                           <div>
//                             <h6 className="mb-0">{mainHeader}</h6>
//                             <small className="text-muted">{pageCount} pages</small>
//                           </div>
//                           <div className="d-flex align-items-center gap-2">
//                             <CBadge color={hasAccess ? "success" : "secondary"} className="me-2">
//                               {hasAccess ? 'Access Granted' : 'No Access'}
//                             </CBadge>
//                             <CButtonGroup size="sm">
//                               <CButton 
//                                 color={hasAccess ? "success" : "secondary"} 
//                                 variant={hasAccess ? "outline" : "outline"}
//                                 onClick={(e) => {
//                                   e.stopPropagation();
//                                   e.preventDefault();
//                                   handleMainHeaderAccessChange(mainHeader, true);
//                                 }}
//                               >
//                                 <CIcon icon={cilCheck} /> Yes
//                               </CButton>
//                               <CButton 
//                                 color={!hasAccess ? "danger" : "secondary"} 
//                                 variant={!hasAccess ? "outline" : "outline"}
//                                 onClick={(e) => {
//                                   e.stopPropagation();
//                                   e.preventDefault();
//                                   handleMainHeaderAccessChange(mainHeader, false);
//                                 }}
//                               >
//                                 <CIcon icon={cilX} /> No
//                               </CButton>
//                             </CButtonGroup>
//                           </div>
//                         </div>
//                       </CAccordionHeader>
//                       <CAccordionBody>
//                         {hasAccess ? (
//                           <div className="pages-permissions">
//                             {sidebarStructure[mainHeader].pages.map((page) => {
//                               const pageKey = `${mainHeader}_${page.name}`;
//                               const isExpanded = expandedPages[pageKey] || false;
//                               const pageHasTabs = page.tabs && page.tabs.length > 0;
//                               const availableTabs = getAvailableTabsForPage(mainHeader, page.name);
//                               const hasTabPermissions = availableTabs.length > 0;
                              
//                               return (
//                                 <CCard key={pageKey} className="mb-3">
//                                   <CCardBody>
//                                     <div className="d-flex justify-content-between align-items-center mb-2">
//                                       <h6 className="mb-0">{page.name}</h6>
//                                       <div className="d-flex align-items-center gap-2">
//                                         {pageHasTabs && hasTabPermissions && (
//                                           <CButton
//                                             size="sm"
//                                             color="link"
//                                             onClick={() => togglePageExpansion(pageKey)}
//                                             className="p-0"
//                                           >
//                                             {isExpanded ? 'Hide Tabs' : 'Show Tabs'}
//                                           </CButton>
//                                         )}
//                                       </div>
//                                     </div>
                                    
//                                     {/* Page-level permissions */}
//                                     {renderPermissionsTable(mainHeader, page.name, false)}
                                    
//                                     {/* Tab-level permissions (if available) */}
//                                     {pageHasTabs && hasTabPermissions && (
//                                       <CCollapse visible={isExpanded}>
//                                         <div className="mt-3">
//                                           <h6 className="mb-2">Tab Permissions</h6>
//                                           {availableTabs.map((tab) => (
//                                             <div key={`${pageKey}_${tab}`} className="mb-3">
//                                               {renderPermissionsTable(mainHeader, page.name, true, tab)}
//                                             </div>
//                                           ))}
//                                         </div>
//                                       </CCollapse>
//                                     )}
//                                   </CCardBody>
//                                 </CCard>
//                               );
//                             })}
//                           </div>
//                         ) : (
//                           <div className="text-center py-4">
//                             <CIcon icon={cilX} size="xl" className="text-muted mb-2" />
//                             <p className="text-muted mb-0">No access granted for {mainHeader}</p>
//                             <small>Click "Yes" to grant access and configure permissions</small>
//                           </div>
//                         )}
//                       </CAccordionBody>
//                     </CAccordionItem>
//                   );
//                 })}
//               </CAccordion>
//             </div>

//             {/* ------------ Buttons ------------- */}
//             <FormButtons onCancel={handleCancel} />
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CreateRoleWithHierarchy;





// import React, { useState, useEffect } from 'react';
// import {
//   CInputGroup,
//   CInputGroupText,
//   CFormInput,
//   CButton,
//   CFormCheck,
//   CButtonGroup,
//   CFormSwitch,
//   CTable,
//   CTableHead,
//   CTableRow,
//   CTableHeaderCell,
//   CTableBody,
//   CTableDataCell,
//   CAccordion,
//   CAccordionItem,
//   CAccordionHeader,
//   CAccordionBody,
//   CSpinner,
//   CAlert,
//   CBadge,
//   CCollapse,
//   CCard,
//   CCardBody
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilListRich, cilUser, cilCheck, cilX, cilWarning } from '@coreui/icons';
// import { useNavigate, useParams } from 'react-router-dom';
// import { showFormSubmitError, showFormSubmitToast } from 'src/utils/sweetAlerts';
// import axiosInstance from 'src/axiosInstance';
// import FormButtons from 'src/utils/FormButtons';
// import '../../css/form.css';
// import '../../css/table.css';

// // Complete sidebar structure with all pages and their tabs
// const sidebarStructure = {
//   "Dashboard": {
//     pages: [{
//       name: "Dashboard",
//       tabs: null
//     }],
//     availablePermissions: ["VIEW"]
//   },
//   "Purchase": {
//     pages: [
//       { name: "Inward Stock", tabs: null },
//       { 
//         name: "Stock Verification", 
//         tabs: ["PENDING VERIFICATION", "VERIFIED STOCK"]
//       },
//       { name: "Stock Transfer", tabs: null },
//       { name: "Upload Challan", tabs: null },
//       { name: "RTO Chassis", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Sales": {
//     pages: [
//       { name: "New Booking", tabs: null },
//       { 
//         name: "All Booking", 
//         tabs: ["PENDING APPROVALS", "APPROVED", "PENDING ALLOCATED", "ALLOCATED", "REJECTED DISCOUNT", "CANCELLED BOOKING", "REJECTED CANCELLED BOOKING"]
//       },
//       { name: "Self Insurance", tabs: null },
//       { name: "Delivery Challan", tabs: null },
//       { name: "GST Invoice", tabs: null },
//       { name: "Helmet Invoice", tabs: null },
//       { name: "Deal Form", tabs: null },
//       { name: "Upload Deal Form & Delivery Challan", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Sales Report": {
//     pages: [
//       { name: "Sales Person Wise", tabs: null },
//       { name: "Periodic Report", tabs: null }
//     ],
//     availablePermissions: ["VIEW"]
//   },
//   "Quotation": {
//     pages: [
//       { name: "Quotation", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Account": {
//     pages: [
//       { name: "Dashboard", tabs: null },
//       { 
//         name: "Receipts", 
//         tabs: ["CUSTOMER", "PAYMENT VERIFICATION", "COMPLETE PAYMENT", "PENDING LIST", "VERIFIED LIST"]
//       },
//       { name: "Debit Note", tabs: null },
//       { name: "Refund", tabs: null },
//       { 
//         name: "Cancelled Booking", 
//         tabs: ["PROCESS REFUND", "COMPLETED REFUND"]
//       },
//       { name: "All Receipts", tabs: null },
//       { name: "Ledgers", tabs: null },
//       { name: "Exchange Ledger", tabs: null },
//       { 
//         name: "Broker Payment Verification", 
//         tabs: ["PENDING VERIFICATION", "VERIFIED PAYMENTS"]
//       },
//       { name: "Report", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Insurance": {
//     pages: [
//       { name: "Dashboard", tabs: null },
//       { 
//         name: "Insurance Details", 
//         tabs: ["PENDING INSURANCE", "COMPLETE INSURANCE", "UPDATE LATER"]
//       }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "RTO": {
//     pages: [
//       { name: "Dashboard", tabs: null },
//       { 
//         name: "Application", 
//         tabs: ["RTO PENDING", "APPLIED FOR"]
//       },
//       { 
//         name: "RTO Paper", 
//         tabs: ["RTO PAPER PENDING", "COMPLETED"]
//       },
//       { 
//         name: "RTO Tax", 
//         tabs: ["RTO PENDING TAX", "TAX PAID"]
//       },
//       { 
//         name: "HSRP Ordering", 
//         tabs: ["RTO PENDING HSRP ORDERING", "COMPLETED HSRP ORDERING"]
//       },
//       { 
//         name: "HSRP Installation", 
//         tabs: ["RTO PENDING HSRP INSTALLATION", "COMPLETED HSRP INSTALLATION"]
//       },
//       { 
//         name: "RC Confirmation", 
//         tabs: ["RTO PENDING RC CONFIRMATION", "COMPLETED RC"]
//       },
//       { name: "Report", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Fund Management": {
//     pages: [
//       { name: "Cash Voucher", tabs: null },
//       { name: "Contra Voucher", tabs: null },
//       { 
//         name: "Contra Approval", 
//         tabs: ["PENDING APPROVAL", "COMPLETE REPORT", "REJECT REPORT"]
//       },
//       { name: "Workshop Cash Receipt", tabs: null },
//       { name: "All Cash Receipt", tabs: null },
//       { name: "Cash Book", tabs: null },
//       { name: "Day Book", tabs: null },
//       { name: "Report", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Masters": {
//     pages: [
//       { name: "Location", tabs: null },
//       { name: "Headers", tabs: null },
//       { name: "Vehicles", tabs: null },
//       { name: "Minimum Booking Amount", tabs: null },
//       { name: "Template List", tabs: null },
//       { name: "Accessories", tabs: null },
//       { name: "Colour", tabs: null },
//       { name: "Documents", tabs: null },
//       { name: "Terms & Conditions", tabs: null },
//       { name: "Offer", tabs: null },
//       { name: "Attachments", tabs: null },
//       { name: "Declaration", tabs: null },
//       { name: "RTO", tabs: null },
//       { name: "Financer", tabs: null },
//       { name: "Finance Rates", tabs: null },
//       { name: "Insurance Providers", tabs: null },
//       { name: "Brokers", tabs: null },
//       { name: "Broker Commission Range", tabs: null },
//       { name: "Vertical Masters", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Fund Master": {
//     pages: [
//       { name: "Cash Account Master", tabs: null },
//       { name: "Bank Account Master", tabs: null },
//       { name: "Payment Mode", tabs: null },
//       { name: "Expense Master", tabs: null },
//       { name: "Add Opening Balance", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Accessories Billing": {
//     pages: [
//       { name: "Accessories Billing", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Customers": {
//     pages: [
//       { name: "Customers", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Subdealer": {
//     pages: [
//       { 
//         name: "Subdealer Stock Audit", 
//         tabs: ["SUBMITTED", "APPROVED", "REJECTED"]
//       }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Subdealer Master": {
//     pages: [
//       { name: "Subdealer List", tabs: null },
//       { name: "Subdealer Audit List", tabs: null },
//       { name: "Subdealer Commission", tabs: null },
//       { name: "Calculate Commission", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Subdealer Booking": {
//     pages: [
//       { name: "New Booking", tabs: null },
//       { 
//         name: "All Booking", 
//         tabs: ["PENDING APPROVALS", "APPROVED", "PENDING ALLOCATED", "ALLOCATED"]
//       },
//       { name: "Delivery Challan", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Subdealer Management": {
//     pages: [
//       { 
//         name: "Subdealer Management", 
//         tabs: ["REJECTED DISCOUNT", "CANCELLED BOOKING", "REJECTED CANCELLED BOOKING"]
//       }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Subdealer Account": {
//     pages: [
//       { name: "Add Balance", tabs: null },
//       { name: "OnAccount Balance", tabs: null },
//       { name: "Add Amount", tabs: null },
//       { 
//         name: "Finance Payment", 
//         tabs: ["PENDING PAYMENT", "COMPLETE PAYMENT"]
//       },
//       { 
//         name: "Payment Verification", 
//         tabs: ["PAYMENT VERIFICATION", "VERIFIED LIST"]
//       },
//       { name: "Subdealer Commission", tabs: null },
//       { name: "Payment Summary", tabs: null },
//       { 
//         name: "Subdealer Ledger", 
//         tabs: ["SUB DEALER", "SUB DEALER UTR"]
//       },
//       { name: "Customer Ledger", tabs: null },
//       { 
//         name: "Summary", 
//         tabs: ["CUSTOMER", "SUB DEALER", "COMPLETE PAYMENT", "PENDING LIST"]
//       }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "User Management": {
//     pages: [
//       { name: "Create Role", tabs: null },
//       { name: "All Role", tabs: null },
//       { name: "Add User", tabs: null },
//       { name: "User List", tabs: null },
//       { name: "Buffer Report", tabs: null },
//       { name: "Manager Deviation", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   }
// };

// // Map sidebar module names to API module names (both formats)
// const moduleNameMap = {
//   "Dashboard": ["DASHBOARD"],
//   "Purchase": ["PURCHASE"],
//   "Sales": ["SALES"],
//   "Sales Report": ["SALES REPORT", "SALES_REPORT"],
//   "Quotation": ["QUOTATION"],
//   "Account": ["ACCOUNT"],
//   "Insurance": ["INSURANCE"],
//   "RTO": ["RTO"],
//   "Fund Management": ["FUND MANAGEMENT", "FUND_MANAGEMENT"],
//   "Masters": ["MASTERS"],
//   "Fund Master": ["FUND MASTER", "FUND_MASTER"],
//   "Accessories Billing": ["ACCESSORIES BILLING", "ACCESSORIES_BILLING"],
//   "Customers": ["CUSTOMERS"],
//   "Subdealer": ["SUBDEALER"],
//   "Subdealer Master": ["SUBDEALER MASTER", "SUBDEALER_MASTER"],
//   "Subdealer Booking": ["SUBDEALER BOOKING", "SUBDEALER_BOOKING"],
//   "Subdealer Management": ["SUBDEALER MANAGEMENT", "SUBDEALER_MANAGEMENT"],
//   "Subdealer Account": ["SUBDEaler ACCOUNT", "SUBDEALER_ACCOUNT"],
//   "User Management": ["USER MANAGEMENT", "USER_MANAGEMENT"]
// };

// // Permission label mapping for display only
// const permissionLabelMap = {
//   "CREATE": "Add",
//   "VIEW": "View",
//   "UPDATE": "Edit",
//   "DELETE": "Delete"
// };

// // Tab permission label mapping (only show "Access" instead of "VIEW")
// const tabPermissionLabelMap = {
//   "VIEW": "Access",
//   "CREATE": "Create",
//   "UPDATE": "Update", 
//   "DELETE": "Delete"
// };

// // Helper to normalize tab names
// const normalizeTabName = (tabName) => {
//   if (!tabName) return '';
//   return tabName.trim().toUpperCase();
// };

// // Helper function to get display label for permission based on context
// const getPermissionDisplayLabel = (permission, isTab = false) => {
//   if (isTab) {
//     return tabPermissionLabelMap[permission] || permission;
//   }
//   return permissionLabelMap[permission] || permission;
// };

// // Error handling utility function
// const handleApiError = (error, context = 'Operation') => {
//   console.error(`${context} error:`, error);
  
//   let errorMessage = 'An unexpected error occurred';
  
//   if (error.response) {
//     // Server responded with error status
//     const { data, status } = error.response;
    
//     if (data && data.message) {
//       errorMessage = data.message;
//     } else if (status === 401) {
//       errorMessage = 'Authentication failed. Please login again.';
//     } else if (status === 403) {
//       errorMessage = 'You do not have permission to perform this action.';
//     } else if (status === 404) {
//       errorMessage = 'Resource not found.';
//     } else if (status >= 500) {
//       errorMessage = 'Server error. Please try again later.';
//     } else {
//       errorMessage = `Request failed with status ${status}`;
//     }
//   } else if (error.request) {
//     // Request made but no response
//     errorMessage = 'Network error. Please check your connection.';
//   } else {
//     // Something else happened
//     errorMessage = error.message || errorMessage;
//   }
  
//   return errorMessage;
// };

// const CreateRoleWithHierarchy = () => {
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const [formData, setFormData] = useState({
//     name: '',
//     description: '',
//     is_active: true
//   });

//   const [loading, setLoading] = useState(true);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [apiError, setApiError] = useState(null);
//   const [errors, setErrors] = useState({});
//   const [activeModule, setActiveModule] = useState(null);
//   const [expandedPages, setExpandedPages] = useState({});
//   const [pagePermissions, setPagePermissions] = useState({});
//   const [tabPermissions, setTabPermissions] = useState({});
//   const [mainHeaderAccess, setMainHeaderAccess] = useState({});
//   const [permissionsList, setPermissionsList] = useState([]);
//   const [permissionsLoading, setPermissionsLoading] = useState(true);
//   const [fetchError, setFetchError] = useState(null);

//   useEffect(() => {
//     fetchPermissions();
//   }, []);

//   useEffect(() => {
//     if (permissionsList.length > 0) {
//       if (id) {
//         fetchRole(id);
//       } else {
//         initializeEmptyPermissions();
//         setLoading(false);
//       }
//     }
//   }, [id, permissionsList]);

//   const showErrorAlert = (errorMessage, context = 'Error') => {
//     setApiError({
//       message: errorMessage,
//       context: context,
//       timestamp: new Date().toISOString()
//     });
    
//     // Auto-clear after 10 seconds
//     setTimeout(() => {
//       setApiError(null);
//     }, 10000);
//   };

//   const fetchPermissions = async () => {
//     try {
//       setPermissionsLoading(true);
//       const res = await axiosInstance.get('/roles/permissions');
//       setPermissionsList(res.data.data || []);
//       setPermissionsLoading(false);
//     } catch (error) {
//       const errorMessage = handleApiError(error, 'Fetch Permissions');
//       showErrorAlert(errorMessage, 'Permissions Load Error');
//       setFetchError(errorMessage);
//       setPermissionsLoading(false);
//     }
//   };

//   const initializeEmptyPermissions = () => {
//     try {
//       const initialMainHeaderAccess = {};
//       const initialPagePermissions = {};
//       const initialTabPermissions = {};

//       Object.keys(sidebarStructure).forEach(mainHeader => {
//         initialMainHeaderAccess[mainHeader] = false;
        
//         const headerPages = sidebarStructure[mainHeader].pages;
//         headerPages.forEach(page => {
//           const pageKey = `${mainHeader}_${page.name}`;
          
//           // Initialize page permissions
//           initialPagePermissions[pageKey] = {};
//           sidebarStructure[mainHeader].availablePermissions.forEach(permType => {
//             initialPagePermissions[pageKey][permType] = false;
//           });
          
//           // Initialize tab permissions if page has tabs
//           if (page.tabs && page.tabs.length > 0) {
//             page.tabs.forEach(tab => {
//               const tabKey = `${mainHeader}_${page.name}_${tab}`;
//               initialTabPermissions[tabKey] = {};
              
//               sidebarStructure[mainHeader].availablePermissions.forEach(permType => {
//                 initialTabPermissions[tabKey][permType] = false;
//               });
//             });
//           }
//         });
//       });

//       setMainHeaderAccess(initialMainHeaderAccess);
//       setPagePermissions(initialPagePermissions);
//       setTabPermissions(initialTabPermissions);
//     } catch (error) {
//       console.error('Error initializing permissions:', error);
//       showErrorAlert('Failed to initialize permissions. Please refresh the page.', 'Initialization Error');
//     }
//   };

//   const fetchRole = async (roleId) => {
//     try {
//       setLoading(true);
//       const res = await axiosInstance.get(`/roles/${roleId}`);
//       const roleData = res.data.data;

//       if (!roleData) {
//         throw new Error('Role data not found');
//       }

//       // Set form data
//       setFormData({
//         name: roleData.name || '',
//         description: roleData.description || '',
//         is_active: roleData.is_active !== undefined ? roleData.is_active : true
//       });

//       // Initialize empty permissions first
//       initializeEmptyPermissions();

//       // Process moduleAccess (convert from uppercase to display format)
//       const newMainHeaderAccess = { ...mainHeaderAccess };
//       if (roleData.moduleAccess) {
//         console.log('moduleAccess from API:', roleData.moduleAccess);
//         Object.keys(roleData.moduleAccess).forEach(apiModuleName => {
//           try {
//             // Find the display main header name
//             const mainHeader = Object.keys(moduleNameMap).find(key => {
//               const variants = moduleNameMap[key];
//               return variants && variants.some(variant => 
//                 variant.toUpperCase() === apiModuleName.toUpperCase()
//               );
//             }) || Object.keys(sidebarStructure).find(key => 
//               key.toUpperCase() === apiModuleName.toUpperCase()
//             );
            
//             if (mainHeader && sidebarStructure[mainHeader]) {
//               newMainHeaderAccess[mainHeader] = roleData.moduleAccess[apiModuleName];
//             }
//           } catch (error) {
//             console.error(`Error processing module ${apiModuleName}:`, error);
//           }
//         });
//       }
//       setMainHeaderAccess(newMainHeaderAccess);

//       // Process pageAccess
//       if (roleData.pageAccess) {
//         console.log('pageAccess from API:', roleData.pageAccess);
//         const newPagePermissions = { ...pagePermissions };
//         Object.keys(roleData.pageAccess).forEach(apiModuleName => {
//           try {
//             const mainHeader = findMainHeaderByModule(apiModuleName);
//             if (!mainHeader || !newMainHeaderAccess[mainHeader]) return;
            
//             Object.keys(roleData.pageAccess[apiModuleName]).forEach(pageName => {
//               const pageKey = `${mainHeader}_${pageName}`;
//               const permissions = roleData.pageAccess[apiModuleName][pageName];
              
//               if (!newPagePermissions[pageKey]) {
//                 newPagePermissions[pageKey] = {};
//               }
              
//               if (Array.isArray(permissions)) {
//                 permissions.forEach(perm => {
//                   const permKey = perm.toUpperCase() === 'ADD' ? 'CREATE' : perm.toUpperCase();
//                   newPagePermissions[pageKey][permKey] = true;
//                 });
//               }
//             });
//           } catch (error) {
//             console.error(`Error processing page access for module ${apiModuleName}:`, error);
//           }
//         });
//         setPagePermissions(newPagePermissions);
//       }

//       // Process tabAccess
//       if (roleData.tabAccess) {
//         console.log('=== DEBUG: Processing tabAccess ===');
//         console.log('Raw tabAccess from API:', roleData.tabAccess);
        
//         const newTabPermissions = { ...tabPermissions };
//         Object.keys(roleData.tabAccess).forEach(apiModuleName => {
//           try {
//             const mainHeader = findMainHeaderByModule(apiModuleName);
//             console.log(`Processing module: ${apiModuleName} -> ${mainHeader}`);
            
//             if (!mainHeader || !newMainHeaderAccess[mainHeader]) {
//               console.log(`Skipping module ${apiModuleName} - no mainHeader or no access`);
//               return;
//             }
            
//             Object.keys(roleData.tabAccess[apiModuleName]).forEach(pageName => {
//               console.log(`  Processing page: ${pageName}`);
//               Object.keys(roleData.tabAccess[apiModuleName][pageName]).forEach(tabName => {
//                 console.log(`    Processing tab: ${tabName}`);
                
//                 // Find the page config in sidebarStructure
//                 const pageConfig = sidebarStructure[mainHeader]?.pages?.find(p => p.name === pageName);
//                 if (!pageConfig) {
//                   console.log(`    Page ${pageName} not found in sidebarStructure`);
//                   return;
//                 }
                
//                 // Check if this exact tab exists in sidebarStructure (case-insensitive)
//                 let matchingTab = null;
//                 if (pageConfig.tabs && pageConfig.tabs.length > 0) {
//                   matchingTab = pageConfig.tabs.find(tab => 
//                     tab.toUpperCase() === tabName.toUpperCase()
//                   );
                  
//                   if (!matchingTab) {
//                     // Try fuzzy matching for common variations
//                     const fuzzyMatches = {
//                       'PENDING APPROVALS': 'PENDING APPROVALS',
//                       'PENDING APPROVAL': 'PENDING APPROVALS',
//                       'APPROVED': 'APPROVED',
//                       'PENDING ALLOCATED': 'PENDING ALLOCATED',
//                       'ALLOCATED': 'ALLOCATED',
//                       'REJECTED DISCOUNT': 'REJECTED DISCOUNT',
//                       'CANCELLED BOOKING': 'CANCELLED BOOKING',
//                       'REJECTED CANCELLED BOOKING': 'REJECTED CANCELLED BOOKING',
//                       'SUBMITTED': 'SUBMITTED',
//                       'REJECTED': 'REJECTED'
//                     };
                    
//                     const upperTabName = tabName.toUpperCase();
//                     if (fuzzyMatches[upperTabName]) {
//                       matchingTab = fuzzyMatches[upperTabName];
//                       console.log(`    Using fuzzy match: ${tabName} -> ${matchingTab}`);
//                     }
//                   }
//                 }
                
//                 if (matchingTab) {
//                   const tabKey = `${mainHeader}_${pageName}_${matchingTab}`;
//                   const permissions = roleData.tabAccess[apiModuleName][pageName][tabName];
                  
//                   if (!newTabPermissions[tabKey]) {
//                     newTabPermissions[tabKey] = {};
//                   }
                  
//                   if (Array.isArray(permissions)) {
//                     permissions.forEach(perm => {
//                       const permKey = perm.toUpperCase() === 'ADD' ? 'CREATE' : perm.toUpperCase();
//                       newTabPermissions[tabKey][permKey] = true;
//                     });
//                   }
                  
//                   console.log(`    Set permissions for ${tabKey}:`, permissions);
//                 } else {
//                   console.log(`    No matching tab found for ${tabName} in page ${pageName}`);
//                 }
//               });
//             });
//           } catch (error) {
//             console.error(`Error processing tab access for module ${apiModuleName}:`, error);
//           }
//         });
        
//         console.log('Final tabPermissions after processing:', newTabPermissions);
//         setTabPermissions(newTabPermissions);
//       }

//       setLoading(false);
//     } catch (error) {
//       const errorMessage = handleApiError(error, 'Fetch Role');
//       showErrorAlert(errorMessage, 'Role Fetch Error');
//       setFetchError(errorMessage);
//       setLoading(false);
//     }
//   };

//   // Helper to find main header by module name
//   const findMainHeaderByModule = (moduleName) => {
//     if (!moduleName) return null;
    
//     try {
//       const moduleUpper = moduleName.toUpperCase();
//       for (const [mainHeader, moduleVariants] of Object.entries(moduleNameMap)) {
//         if (moduleVariants.some(variant => variant.toUpperCase() === moduleUpper)) {
//           return mainHeader;
//         }
//       }
      
//       // If not found, try direct match with module name
//       for (const mainHeader of Object.keys(sidebarStructure)) {
//         if (mainHeader.toUpperCase() === moduleUpper) {
//           return mainHeader;
//         }
//       }
      
//       return null;
//     } catch (error) {
//       console.error('Error finding main header:', error);
//       return null;
//     }
//   };

//   const handleChange = (e) => {
//     try {
//       const { name, value } = e.target;
//       setFormData((prev) => ({ ...prev, [name]: value }));
//       setErrors((prev) => ({ ...prev, [name]: '' }));
//     } catch (error) {
//       console.error('Error handling form change:', error);
//     }
//   };

//   const togglePageExpansion = (pageKey) => {
//     try {
//       setExpandedPages(prev => ({
//         ...prev,
//         [pageKey]: !prev[pageKey]
//       }));
//     } catch (error) {
//       console.error('Error toggling page expansion:', error);
//     }
//   };

//   const handleMainHeaderAccessChange = (mainHeader, hasAccess) => {
//     try {
//       setMainHeaderAccess(prev => ({
//         ...prev,
//         [mainHeader]: hasAccess
//       }));

//       // If access is removed, clear all permissions for pages and tabs in this header
//       if (!hasAccess) {
//         const newPagePermissions = { ...pagePermissions };
//         const newTabPermissions = { ...tabPermissions };
        
//         sidebarStructure[mainHeader].pages.forEach(page => {
//           const pageKey = `${mainHeader}_${page.name}`;
//           const perms = {};
//           sidebarStructure[mainHeader].availablePermissions.forEach(perm => {
//             perms[perm] = false;
//           });
//           newPagePermissions[pageKey] = perms;
          
//           // Clear tab permissions
//           if (page.tabs && page.tabs.length > 0) {
//             page.tabs.forEach(tab => {
//               const tabKey = `${mainHeader}_${page.name}_${tab}`;
//               const tabPerms = {};
//               sidebarStructure[mainHeader].availablePermissions.forEach(perm => {
//                 tabPerms[perm] = false;
//               });
//               newTabPermissions[tabKey] = tabPerms;
//             });
//           }
//         });
        
//         setPagePermissions(newPagePermissions);
//         setTabPermissions(newTabPermissions);
//       }
//     } catch (error) {
//       console.error('Error handling main header access change:', error);
//       showErrorAlert('Failed to update access. Please try again.', 'Access Control Error');
//     }
//   };

//   const handlePagePermissionChange = (mainHeader, page, permissionType, value) => {
//     try {
//       const pageKey = `${mainHeader}_${page}`;
//       setPagePermissions(prev => ({
//         ...prev,
//         [pageKey]: {
//           ...prev[pageKey],
//           [permissionType]: value
//         }
//       }));
//     } catch (error) {
//       console.error('Error handling page permission change:', error);
//     }
//   };

//   const handleTabPermissionChange = (mainHeader, page, tab, permissionType, value) => {
//     try {
//       const tabKey = `${mainHeader}_${page}_${tab}`;
//       setTabPermissions(prev => ({
//         ...prev,
//         [tabKey]: {
//           ...prev[tabKey],
//           [permissionType]: value
//         }
//       }));
//     } catch (error) {
//       console.error('Error handling tab permission change:', error);
//     }
//   };

//   const handleSelectAllPagePermissions = (mainHeader, page) => {
//     try {
//       const pageKey = `${mainHeader}_${page}`;
//       const availablePermissions = sidebarStructure[mainHeader].availablePermissions;
      
//       // Only select permissions that exist in the API
//       const newPerms = {};
//       availablePermissions.forEach(perm => {
//         const exists = checkPermissionExists(mainHeader, page, perm, null);
//         newPerms[perm] = exists;
//       });
      
//       setPagePermissions(prev => ({
//         ...prev,
//         [pageKey]: newPerms
//       }));
//     } catch (error) {
//       console.error('Error selecting all page permissions:', error);
//     }
//   };

//   const handleClearAllPagePermissions = (mainHeader, page) => {
//     try {
//       const pageKey = `${mainHeader}_${page}`;
//       setPagePermissions(prev => ({
//         ...prev,
//         [pageKey]: sidebarStructure[mainHeader].availablePermissions.reduce((acc, perm) => {
//           acc[perm] = false;
//           return acc;
//         }, {})
//       }));
//     } catch (error) {
//       console.error('Error clearing all page permissions:', error);
//     }
//   };

//   const handleSelectAllTabPermissions = (mainHeader, page, tab) => {
//     try {
//       const tabKey = `${mainHeader}_${page}_${tab}`;
//       const availablePermissions = sidebarStructure[mainHeader].availablePermissions;
      
//       // For tabs, when clicking "All", only select VIEW permission
//       const newPerms = {};
//       availablePermissions.forEach(perm => {
//         const exists = checkPermissionExists(mainHeader, page, perm, tab);
//         // Only set VIEW to true, others to false
//         newPerms[perm] = perm === "VIEW" ? exists : false;
//       });
      
//       setTabPermissions(prev => ({
//         ...prev,
//         [tabKey]: newPerms
//       }));
//     } catch (error) {
//       console.error('Error selecting all tab permissions:', error);
//     }
//   };

//   const handleClearAllTabPermissions = (mainHeader, page, tab) => {
//     try {
//       const tabKey = `${mainHeader}_${page}_${tab}`;
//       setTabPermissions(prev => ({
//         ...prev,
//         [tabKey]: sidebarStructure[mainHeader].availablePermissions.reduce((acc, perm) => {
//           acc[perm] = false;
//           return acc;
//         }, {})
//       }));
//     } catch (error) {
//       console.error('Error clearing all tab permissions:', error);
//     }
//   };

//   const validate = () => {
//     try {
//       const { name } = formData;
//       const errs = {};

//       if (!name.trim()) errs.name = 'Role name is required';

//       setErrors(errs);
//       return Object.keys(errs).length === 0;
//     } catch (error) {
//       console.error('Validation error:', error);
//       showErrorAlert('Form validation failed. Please check your inputs.', 'Validation Error');
//       return false;
//     }
//   };

//   const generatePayload = () => {
//     try {
//       const payload = {
//         name: formData.name,
//         description: formData.description,
//         is_active: formData.is_active,
//         moduleAccess: {},
//         pageAccess: {},
//         tabAccess: {},
//         permissions: []
//       };

//       // Helper function to convert main header to API module name format
//       const getApiModuleName = (mainHeader) => {
//         // Use the first variant from moduleNameMap, or convert to uppercase
//         const variants = moduleNameMap[mainHeader];
//         if (variants && variants.length > 0) {
//           // Return the first variant in uppercase (as per your API example)
//           return variants[0].toUpperCase();
//         }
//         // Fallback: convert to uppercase
//         return mainHeader.toUpperCase();
//       };

//       // Build moduleAccess, pageAccess, tabAccess and permissions
//       Object.keys(sidebarStructure).forEach(mainHeader => {
//         const hasAccess = mainHeaderAccess[mainHeader] || false;
//         const apiModuleName = getApiModuleName(mainHeader);
        
//         // Set module access (uppercase keys)
//         payload.moduleAccess[apiModuleName] = hasAccess;
        
//         if (hasAccess) {
//           // Initialize page access for this module
//           payload.pageAccess[apiModuleName] = {};
//           payload.tabAccess[apiModuleName] = {};
          
//           sidebarStructure[mainHeader].pages.forEach(page => {
//             const pageKey = `${mainHeader}_${page.name}`;
//             const pagePerms = pagePermissions[pageKey] || {};
            
//             // Get selected permissions for this page
//             const selectedPagePermissions = [];
//             sidebarStructure[mainHeader].availablePermissions.forEach(permType => {
//               if (pagePerms[permType]) {
//                 selectedPagePermissions.push(permType.toUpperCase());
//               }
//             });
            
//             // Add to pageAccess if there are selected permissions
//             if (selectedPagePermissions.length > 0) {
//               payload.pageAccess[apiModuleName][page.name] = selectedPagePermissions;
//             }
            
//             // Check for tab permissions
//             if (page.tabs && page.tabs.length > 0) {
//               // Initialize tab access for this page
//               payload.tabAccess[apiModuleName][page.name] = {};
              
//               page.tabs.forEach(tab => {
//                 const tabKey = `${mainHeader}_${page.name}_${tab}`;
//                 const tabPerms = tabPermissions[tabKey] || {};
                
//                 // Get selected permissions for this tab
//                 const selectedTabPermissions = [];
//                 sidebarStructure[mainHeader].availablePermissions.forEach(permType => {
//                   if (tabPerms[permType]) {
//                     selectedTabPermissions.push(permType.toUpperCase());
//                   }
//                 });
                
//                 // Add to tabAccess if there are selected permissions
//                 if (selectedTabPermissions.length > 0) {
//                   payload.tabAccess[apiModuleName][page.name][tab] = selectedTabPermissions;
//                 }
                
//                 // Add to permissions array for each selected tab permission
//                 selectedTabPermissions.forEach(permType => {
//                   if (checkPermissionExists(mainHeader, page.name, permType, tab)) {
//                     payload.permissions.push({
//                       module: apiModuleName,
//                       page: page.name,
//                       tab: tab,
//                       action: permType.toUpperCase()
//                     });
//                   }
//                 });
//               });
              
//               // Remove empty tab access objects
//               if (Object.keys(payload.tabAccess[apiModuleName][page.name]).length === 0) {
//                 delete payload.tabAccess[apiModuleName][page.name];
//               }
//             } else {
//               // No tabs - add page-level permissions to permissions array
//               selectedPagePermissions.forEach(permType => {
//                 if (checkPermissionExists(mainHeader, page.name, permType, null)) {
//                   payload.permissions.push({
//                     module: apiModuleName,
//                     page: page.name,
//                     action: permType.toUpperCase()
//                   });
//                 }
//               });
//             }
//           });
          
//           // Remove empty module entries
//           if (Object.keys(payload.pageAccess[apiModuleName]).length === 0) {
//             delete payload.pageAccess[apiModuleName];
//           }
//           if (Object.keys(payload.tabAccess[apiModuleName]).length === 0) {
//             delete payload.tabAccess[apiModuleName];
//           }
//         }
//       });

//       console.log('Generated Payload:', payload);
//       return payload;
//     } catch (error) {
//       console.error('Error generating payload:', error);
//       showErrorAlert('Failed to generate form data. Please try again.', 'Data Generation Error');
//       return null;
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validate()) return;

//     const payload = generatePayload();
//     if (!payload) return;
    
//     setIsSubmitting(true);
    
//     try {
//       if (id) {
//         await axiosInstance.put(`/roles/${id}`, payload);
//         await showFormSubmitToast('Role updated successfully!', () => navigate('/roles/all-role'));
//       } else {
//         await axiosInstance.post('/roles', payload);
//         await showFormSubmitToast('Role created successfully!', () => navigate('/roles/all-role'));
//       }
//     } catch (error) {
//       const errorMessage = handleApiError(error, 'Save Role');
//       showErrorAlert(errorMessage, 'Save Error');
//       showFormSubmitError(error);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleCancel = () => navigate('/roles/all-role');

//   // Check if a permission exists in the API
//   const checkPermissionExists = (mainHeader, page, permissionType, tab = null) => {
//     try {
//       const apiModuleNames = moduleNameMap[mainHeader];
//       if (!apiModuleNames || !apiModuleNames.length) return false;
      
//       // Try to find permission with any of the module name variants
//       return permissionsList.some(perm => 
//         apiModuleNames.some(apiModuleName => 
//           perm.module.toUpperCase() === apiModuleName.toUpperCase()
//         ) && 
//         perm.page === page && 
//         perm.action === permissionType.toUpperCase() &&
//         ((tab === null && !perm.tab) || (tab !== null && perm.tab === tab))
//       );
//     } catch (error) {
//       console.error('Error checking permission existence:', error);
//       return false;
//     }
//   };

//   // Get all tab permissions that exist in API for a page
//   const getAvailableTabsForPage = (mainHeader, page) => {
//     try {
//       const apiModuleNames = moduleNameMap[mainHeader];
//       if (!apiModuleNames || !apiModuleNames.length) return [];
      
//       const tabs = new Set();
//       permissionsList.forEach(perm => {
//         if (apiModuleNames.some(apiModuleName => 
//           perm.module.toUpperCase() === apiModuleName.toUpperCase()
//         ) && 
//         perm.page === page && 
//         perm.tab) {
//           tabs.add(perm.tab);
//         }
//       });
      
//       return Array.from(tabs);
//     } catch (error) {
//       console.error('Error getting available tabs:', error);
//       return [];
//     }
//   };

//   // Render permissions table for a page
//   const renderPermissionsTable = (mainHeader, page, isTab = false, tabName = null) => {
//     try {
//       const pageKey = tabName ? `${mainHeader}_${page}_${tabName}` : `${mainHeader}_${page}`;
//       const permissions = isTab ? tabPermissions[pageKey] || {} : pagePermissions[pageKey] || {};
//       const availablePermissions = sidebarStructure[mainHeader].availablePermissions;
      
//       // For tabs, only show VIEW permission (renamed to "Access")
//       const displayPermissions = isTab ? ["VIEW"] : availablePermissions;
      
//       return (
//         <CTable bordered responsive hover small className="permission-table mt-2">
//           <CTableHead color="light">
//             <CTableRow>
//               <CTableHeaderCell scope="col" className="text-nowrap">
//                 {isTab ? `Tab: ${tabName}` : `Page: ${page}`}
//               </CTableHeaderCell>
//               {displayPermissions.map((perm) => (
//                 <CTableHeaderCell key={perm} scope="col" className="text-center text-nowrap">
//                   {getPermissionDisplayLabel(perm, isTab)}
//                 </CTableHeaderCell>
//               ))}
//               <CTableHeaderCell scope="col" className="text-center text-nowrap">Actions</CTableHeaderCell>
//             </CTableRow>
//           </CTableHead>
//           <CTableBody>
//             <CTableRow>
//               <CTableDataCell>
//                 <strong>{isTab ? tabName : page}</strong>
//               </CTableDataCell>
//               {displayPermissions.map((perm) => {
//                 const permissionExists = checkPermissionExists(mainHeader, page, perm, isTab ? tabName : null);
//                 const isChecked = permissions[perm] || false;
                
//                 return (
//                   <CTableDataCell key={`${pageKey}-${perm}`} className="text-center">
//                     {permissionExists ? (
//                       <CFormCheck
//                         type="checkbox"
//                         checked={isChecked}
//                         onChange={(e) => {
//                           if (isTab) {
//                             handleTabPermissionChange(mainHeader, page, tabName, perm, e.target.checked);
//                           } else {
//                             handlePagePermissionChange(mainHeader, page, perm, e.target.checked);
//                           }
//                         }}
//                         aria-label={`${page}-${perm}`}
//                         title={`${getPermissionDisplayLabel(perm, isTab)} permission for ${isTab ? `${page} - ${tabName}` : page}`}
//                         disabled={isSubmitting}
//                       />
//                     ) : (
//                       <span className="text-muted" title="Permission not available in system">
//                         N/A
//                       </span>
//                     )}
//                   </CTableDataCell>
//                 );
//               })}
//               <CTableDataCell className="text-center">
//                 <CButtonGroup size="sm">
//                   <CButton 
//                     color="primary" 
//                     size="sm" 
//                     variant="outline"
//                     onClick={() => {
//                       if (isTab) {
//                         handleSelectAllTabPermissions(mainHeader, page, tabName);
//                       } else {
//                         handleSelectAllPagePermissions(mainHeader, page);
//                       }
//                     }}
//                     title="Select all available permissions"
//                     disabled={isSubmitting}
//                   >
//                     All
//                   </CButton>
//                   <CButton 
//                     color="secondary" 
//                     size="sm" 
//                     variant="outline"
//                     onClick={() => {
//                       if (isTab) {
//                         handleClearAllTabPermissions(mainHeader, page, tabName);
//                       } else {
//                         handleClearAllPagePermissions(mainHeader, page);
//                       }
//                     }}
//                     title="Clear all permissions"
//                     disabled={isSubmitting}
//                   >
//                     None
//                   </CButton>
//                 </CButtonGroup>
//               </CTableDataCell>
//             </CTableRow>
//           </CTableBody>
//         </CTable>
//       );
//     } catch (error) {
//       console.error('Error rendering permissions table:', error);
//       return (
//         <CAlert color="danger" size="sm">
//           Error rendering permissions table. Please refresh the page.
//         </CAlert>
//       );
//     }
//   };

//   if (permissionsLoading || loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <CSpinner color="primary" size="lg" />
//         <span className="ms-2">Loading...</span>
//       </div>
//     );
//   }

//   return (
//     <div className='form-container'>
//       {/* Global API Error Alert */}
//       {apiError && (
//         <CAlert 
//           color="danger" 
//           className="mb-3" 
//           dismissible
//           onClose={() => setApiError(null)}
//         >
//           <div className="d-flex align-items-center">
//             <CIcon icon={cilWarning} className="me-2" />
//             <div>
//               <strong>{apiError.context}</strong>
//               <p className="mb-0">{apiError.message}</p>
//             </div>
//           </div>
//         </CAlert>
//       )}

//       {/* Fetch Error Alert */}
//       {fetchError && (
//         <CAlert 
//           color="warning" 
//           className="mb-3"
//         >
//           <div className="d-flex align-items-center">
//             <CIcon icon={cilWarning} className="me-2" />
//             <div>
//               <strong>Data Load Error</strong>
//               <p className="mb-0">{fetchError}</p>
//               <small>Some features may be limited. You can still create/edit roles with basic functionality.</small>
//             </div>
//           </div>
//         </CAlert>
//       )}

//       <div className='title'>{id ? 'Edit' : 'Add'} Role</div>
//       <div className="form-card">
//         <div className="form-body">
//           <form onSubmit={handleSubmit}>
//             {/* ------------ Details block ------------- */}
//             <div className="user-details">
//               <div className="input-box">
//                 <div className="details-container">
//                   <span className="details">Role Name</span>
//                   <span className="required">*</span>
//                 </div>
//                 <CInputGroup>
//                   <CInputGroupText className="input-icon">
//                     <CIcon icon={cilUser} />
//                   </CInputGroupText>
//                   <CFormInput 
//                     type="text" 
//                     name="name" 
//                     value={formData.name} 
//                     onChange={handleChange} 
//                     placeholder="Enter role name"
//                     disabled={isSubmitting}
//                   />
//                 </CInputGroup>
//                 {errors.name && <p className="error">{errors.name}</p>}
//               </div>

//               {/* Description */}
//               <div className="input-box">
//                 <span className="details">Description</span>
//                 <CInputGroup>
//                   <CInputGroupText className="input-icon">
//                     <CIcon icon={cilListRich} />
//                   </CInputGroupText>
//                   <CFormInput
//                     type="text"
//                     name="description"
//                     value={formData.description}
//                     onChange={handleChange}
//                     placeholder="Enter role description"
//                     disabled={isSubmitting}
//                   />
//                 </CInputGroup>
//               </div>

//               <div className="input-box">
//                 <span className="details">Active Status</span>
//                 <CFormSwitch
//                   label={formData.is_active ? 'Active' : 'Inactive'}
//                   checked={formData.is_active}
//                   onChange={() => setFormData((prev) => ({ ...prev, is_active: !prev.is_active }))}
//                   style={{ height: '20px' }}
//                   disabled={isSubmitting}
//                 />
//               </div>
//             </div>

//             {/* ------------ Permissions Section ------------- */}
//             <div className="permissions-container mt-4">
//               <h5 className="mb-3">Permissions Configuration</h5>
//               <p className="text-muted mb-4">
//                 Total permissions available: {permissionsList.length}
//                 {fetchError && (
//                   <span className="text-warning ms-2">(Permissions data may be incomplete)</span>
//                 )}
//               </p>
              
//               {/* <CAccordion activeItemKey={activeModule}>
//                 {Object.keys(sidebarStructure).map((mainHeader) => { */}
//                 <CAccordion activeItemKey={activeModule}>
//   {Object.keys(sidebarStructure)
//     .filter(mainHeader => mainHeader !== "Dashboard") // Add this filter
//     .map((mainHeader) => {
//                   const hasAccess = mainHeaderAccess[mainHeader] || false;
//                   const pageCount = sidebarStructure[mainHeader].pages.length;

//                   return (
//                     <CAccordionItem key={mainHeader} itemKey={mainHeader}>
//                       <CAccordionHeader>
//                         <div className="d-flex justify-content-between w-100 me-3 align-items-center">
//                           <div>
//                             <h6 className="mb-0">{mainHeader}</h6>
//                             <small className="text-muted">{pageCount} pages</small>
//                           </div>
//                           <div className="d-flex align-items-center gap-2">
//                             <CBadge color={hasAccess ? "success" : "secondary"} className="me-2">
//                               {hasAccess ? 'Access Granted' : 'No Access'}
//                             </CBadge>
//                             <CButtonGroup size="sm">
//                               <CButton 
//                                 color={hasAccess ? "success" : "secondary"} 
//                                 variant={hasAccess ? "outline" : "outline"}
//                                 onClick={(e) => {
//                                   e.stopPropagation();
//                                   e.preventDefault();
//                                   handleMainHeaderAccessChange(mainHeader, true);
//                                 }}
//                                 disabled={isSubmitting}
//                               >
//                                 <CIcon icon={cilCheck} /> Yes
//                               </CButton>
//                               <CButton 
//                                 color={!hasAccess ? "danger" : "secondary"} 
//                                 variant={!hasAccess ? "outline" : "outline"}
//                                 onClick={(e) => {
//                                   e.stopPropagation();
//                                   e.preventDefault();
//                                   handleMainHeaderAccessChange(mainHeader, false);
//                                 }}
//                                 disabled={isSubmitting}
//                               >
//                                 <CIcon icon={cilX} /> No
//                               </CButton>
//                             </CButtonGroup>
//                           </div>
//                         </div>
//                       </CAccordionHeader>
//                       <CAccordionBody>
//                         {hasAccess ? (
//                           <div className="pages-permissions">
//                             {sidebarStructure[mainHeader].pages.map((page) => {
//                               const pageKey = `${mainHeader}_${page.name}`;
//                               const isExpanded = expandedPages[pageKey] || false;
//                               const pageHasTabs = page.tabs && page.tabs.length > 0;
//                               const availableTabs = getAvailableTabsForPage(mainHeader, page.name);
//                               const hasTabPermissions = availableTabs.length > 0;
                              
//                               return (
//                                 <CCard key={pageKey} className="mb-3">
//                                   <CCardBody>
//                                     <div className="d-flex justify-content-between align-items-center mb-2">
//                                       <h6 className="mb-0">{page.name}</h6>
//                                       <div className="d-flex align-items-center gap-2">
//                                         {pageHasTabs && hasTabPermissions && (
//                                           <CButton
//                                             size="sm"
//                                             color="link"
//                                             onClick={() => togglePageExpansion(pageKey)}
//                                             className="p-0"
//                                             disabled={isSubmitting}
//                                           >
//                                             {isExpanded ? 'Hide Tabs' : 'Show Tabs'}
//                                           </CButton>
//                                         )}
//                                       </div>
//                                     </div>
                                    
//                                     {/* Page-level permissions */}
//                                     {renderPermissionsTable(mainHeader, page.name, false)}
                                    
//                                     {/* Tab-level permissions (if available) */}
//                                     {pageHasTabs && hasTabPermissions && (
//                                       <CCollapse visible={isExpanded}>
//                                         <div className="mt-3">
//                                           <h6 className="mb-2">Tab Permissions</h6>
//                                           {availableTabs.map((tab) => (
//                                             <div key={`${pageKey}_${tab}`} className="mb-3">
//                                               {renderPermissionsTable(mainHeader, page.name, true, tab)}
//                                             </div>
//                                           ))}
//                                         </div>
//                                       </CCollapse>
//                                     )}
//                                   </CCardBody>
//                                 </CCard>
//                               );
//                             })}
//                           </div>
//                         ) : (
//                           <div className="text-center py-4">
//                             <CIcon icon={cilX} size="xl" className="text-muted mb-2" />
//                             <p className="text-muted mb-0">No access granted for {mainHeader}</p>
//                             <small>Click "Yes" to grant access and configure permissions</small>
//                           </div>
//                         )}
//                       </CAccordionBody>
//                     </CAccordionItem>
//                   );
//                 })}
//               </CAccordion>
//             </div>

//             {/* ------------ Buttons ------------- */}
//             <FormButtons 
//               onCancel={handleCancel} 
//               submitLabel={isSubmitting ? (id ? 'Updating...' : 'Creating...') : undefined}
//               isSubmitting={isSubmitting}
//             />
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CreateRoleWithHierarchy;




// import React, { useState, useEffect } from 'react';
// import {
//   CInputGroup,
//   CInputGroupText,
//   CFormInput,
//   CButton,
//   CFormCheck,
//   CButtonGroup,
//   CFormSwitch,
//   CTable,
//   CTableHead,
//   CTableRow,
//   CTableHeaderCell,
//   CTableBody,
//   CTableDataCell,
//   CAccordion,
//   CAccordionItem,
//   CAccordionHeader,
//   CAccordionBody,
//   CSpinner,
//   CAlert,
//   CBadge,
//   CCollapse,
//   CCard,
//   CCardBody
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilListRich, cilUser, cilCheck, cilX, cilWarning } from '@coreui/icons';
// import { useNavigate, useParams } from 'react-router-dom';
// import { showFormSubmitError, showFormSubmitToast } from 'src/utils/sweetAlerts';
// import axiosInstance from 'src/axiosInstance';
// import FormButtons from 'src/utils/FormButtons';
// import '../../css/form.css';
// import '../../css/table.css';

// // Complete sidebar structure with all pages and their tabs
// const sidebarStructure = {
//   "Dashboard": {
//     pages: [{
//       name: "Dashboard",
//       tabs: null
//     }],
//     availablePermissions: ["VIEW"]
//   },
//   "Purchase": {
//     pages: [
//       { name: "Inward Stock", tabs: null },
//       { 
//         name: "Stock Verification", 
//         tabs: ["PENDING VERIFICATION", "VERIFIED STOCK"]
//       },
//       { name: "Stock Transfer", tabs: null },
//       { name: "Upload Challan", tabs: null },
//       { name: "RTO Chassis", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Sales": {
//     pages: [
//       { name: "New Booking", tabs: null },
//       { 
//         name: "All Booking", 
//         tabs: ["PENDING APPROVALS", "APPROVED", "PENDING ALLOCATED", "ALLOCATED", "REJECTED DISCOUNT", "CANCELLED BOOKING", "REJECTED CANCELLED BOOKING"]
//       },
//       { name: "Self Insurance", tabs: null },
//       { name: "Delivery Challan", tabs: null },
//       { name: "GST Invoice", tabs: null },
//       { name: "Helmet Invoice", tabs: null },
//       { name: "Deal Form", tabs: null },
//       { name: "Upload Deal Form & Delivery Challan", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Sales Report": {
//     pages: [
//       { name: "Sales Person Wise", tabs: null },
//       { name: "Periodic Report", tabs: null }
//     ],
//     availablePermissions: ["VIEW"]
//   },
//   "Quotation": {
//     pages: [
//       { name: "Quotation", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Account": {
//     pages: [
//       { name: "Dashboard", tabs: null },
//       { 
//         name: "Receipts", 
//         tabs: ["CUSTOMER", "PAYMENT VERIFICATION", "COMPLETE PAYMENT", "PENDING LIST", "VERIFIED LIST"]
//       },
//       { name: "Debit Note", tabs: null },
//       { name: "Refund", tabs: null },
//       { 
//         name: "Cancelled Booking", 
//         tabs: ["PROCESS REFUND", "COMPLETED REFUND"]
//       },
//       { name: "All Receipts", tabs: null },
//       { name: "Ledgers", tabs: null },
//       { name: "Exchange Ledger", tabs: null },
//       { 
//         name: "Broker Payment Verification", 
//         tabs: ["PENDING VERIFICATION", "VERIFIED PAYMENTS"]
//       },
//       { name: "Report", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Insurance": {
//     pages: [
//       { name: "Dashboard", tabs: null },
//       { 
//         name: "Insurance Details", 
//         tabs: ["PENDING INSURANCE", "COMPLETE INSURANCE", "UPDATE LATER"]
//       }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "RTO": {
//     pages: [
//       { name: "Dashboard", tabs: null },
//       { 
//         name: "Application", 
//         tabs: ["RTO PENDING", "APPLIED FOR"]
//       },
//       { 
//         name: "RTO Paper", 
//         tabs: ["RTO PAPER PENDING", "COMPLETED"]
//       },
//       { 
//         name: "RTO Tax", 
//         tabs: ["RTO PENDING TAX", "TAX PAID"]
//       },
//       { 
//         name: "HSRP Ordering", 
//         tabs: ["RTO PENDING HSRP ORDERING", "COMPLETED HSRP ORDERING"]
//       },
//       { 
//         name: "HSRP Installation", 
//         tabs: ["RTO PENDING HSRP INSTALLATION", "COMPLETED HSRP INSTALLATION"]
//       },
//       { 
//         name: "RC Confirmation", 
//         tabs: ["RTO PENDING RC CONFIRMATION", "COMPLETED RC"]
//       },
//       { name: "Report", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Fund Management": {
//     pages: [
//       { name: "Cash Voucher", tabs: null },
//       { name: "Contra Voucher", tabs: null },
//       { 
//         name: "Contra Approval", 
//         tabs: ["PENDING APPROVAL", "COMPLETE REPORT", "REJECT REPORT"]
//       },
//       { name: "Workshop Cash Receipt", tabs: null },
//       { name: "All Cash Receipt", tabs: null },
//       { name: "Cash Book", tabs: null },
//       { name: "Day Book", tabs: null },
//       { name: "Report", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Masters": {
//     pages: [
//       { name: "Location", tabs: null },
//       { name: "Headers", tabs: null },
//       { name: "Vehicles", tabs: null },
//       { name: "Minimum Booking Amount", tabs: null },
//       { name: "Template List", tabs: null },
//       { name: "Accessories", tabs: null },
//       { name: "Colour", tabs: null },
//       { name: "Documents", tabs: null },
//       { name: "Terms & Conditions", tabs: null },
//       { name: "Offer", tabs: null },
//       { name: "Attachments", tabs: null },
//       { name: "Declaration", tabs: null },
//       { name: "RTO", tabs: null },
//       { name: "Financer", tabs: null },
//       { name: "Finance Rates", tabs: null },
//       { name: "Insurance Providers", tabs: null },
//       { name: "Brokers", tabs: null },
//       { name: "Broker Commission Range", tabs: null },
//       { name: "Vertical Masters", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Fund Master": {
//     pages: [
//       { name: "Cash Account Master", tabs: null },
//       { name: "Bank Account Master", tabs: null },
//       { name: "Payment Mode", tabs: null },
//       { name: "Expense Master", tabs: null },
//       { name: "Add Opening Balance", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Accessories Billing": {
//     pages: [
//       { name: "Accessories Billing", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Customers": {
//     pages: [
//       { name: "Customers", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Subdealer": {
//     pages: [
//       { 
//         name: "Subdealer Stock Audit", 
//         tabs: ["SUBMITTED", "APPROVED", "REJECTED"]
//       }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Subdealer Master": {
//     pages: [
//       { name: "Subdealer List", tabs: null },
//       { name: "Subdealer Audit List", tabs: null },
//       { name: "Subdealer Commission", tabs: null },
//       { name: "Calculate Commission", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Subdealer Booking": {
//     pages: [
//       { name: "New Booking", tabs: null },
//       { 
//         name: "All Booking", 
//         tabs: ["PENDING APPROVALS", "APPROVED", "PENDING ALLOCATED", "ALLOCATED"]
//       },
//       { name: "Delivery Challan", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Subdealer Management": {
//     pages: [
//       { 
//         name: "Subdealer Management", 
//         tabs: ["REJECTED DISCOUNT", "CANCELLED BOOKING", "REJECTED CANCELLED BOOKING"]
//       }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Subdealer Account": {
//     pages: [
//       { name: "Add Balance", tabs: null },
//       { name: "OnAccount Balance", tabs: null },
//       { name: "Add Amount", tabs: null },
//       { 
//         name: "Finance Payment", 
//         tabs: ["PENDING PAYMENT", "COMPLETE PAYMENT"]
//       },
//       { 
//         name: "Payment Verification", 
//         tabs: ["PAYMENT VERIFICATION", "VERIFIED LIST"]
//       },
//       { name: "Subdealer Commission", tabs: null },
//       { name: "Payment Summary", tabs: null },
//       { 
//         name: "Subdealer Ledger", 
//         tabs: ["SUB DEALER", "SUB DEALER UTR"]
//       },
//       { name: "Customer Ledger", tabs: null },
//       { 
//         name: "Summary", 
//         tabs: ["CUSTOMER", "SUB DEALER", "COMPLETE PAYMENT", "PENDING LIST"]
//       }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "User Management": {
//     pages: [
//       { name: "Create Role", tabs: null },
//       { name: "All Role", tabs: null },
//       { name: "Add User", tabs: null },
//       { name: "User List", tabs: null },
//       { name: "Buffer Report", tabs: null },
//       { name: "Manager Deviation", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   }
// };

// // Map sidebar module names to API module names (both formats)
// const moduleNameMap = {
//   "Dashboard": ["DASHBOARD"],
//   "Purchase": ["PURCHASE"],
//   "Sales": ["SALES"],
//   "Sales Report": ["SALES REPORT", "SALES_REPORT"],
//   "Quotation": ["QUOTATION"],
//   "Account": ["ACCOUNT"],
//   "Insurance": ["INSURANCE"],
//   "RTO": ["RTO"],
//   "Fund Management": ["FUND MANAGEMENT", "FUND_MANAGEMENT"],
//   "Masters": ["MASTERS"],
//   "Fund Master": ["FUND MASTER", "FUND_MASTER"],
//   "Accessories Billing": ["ACCESSORIES BILLING", "ACCESSORIES_BILLING"],
//   "Customers": ["CUSTOMERS"],
//   "Subdealer": ["SUBDEALER"],
//   "Subdealer Master": ["SUBDEALER MASTER", "SUBDEALER_MASTER"],
//   "Subdealer Booking": ["SUBDEALER BOOKING", "SUBDEALER_BOOKING"],
//   "Subdealer Management": ["SUBDEALER MANAGEMENT", "SUBDEALER_MANAGEMENT"],
//   "Subdealer Account": ["SUBDEaler ACCOUNT", "SUBDEALER_ACCOUNT"],
//   "User Management": ["USER MANAGEMENT", "USER_MANAGEMENT"]
// };

// // Permission label mapping for display only
// const permissionLabelMap = {
//   "CREATE": "Add",
//   "VIEW": "View",
//   "UPDATE": "Edit",
//   "DELETE": "Delete"
// };

// // Tab permission label mapping - SAME AS PAGES
// const tabPermissionLabelMap = {
//   "CREATE": "Add",
//   "VIEW": "View",
//   "UPDATE": "Edit", 
//   "DELETE": "Delete"
// };

// // Helper to normalize tab names
// const normalizeTabName = (tabName) => {
//   if (!tabName) return '';
//   return tabName.trim().toUpperCase();
// };

// // Helper function to get display label for permission based on context
// const getPermissionDisplayLabel = (permission, isTab = false) => {
//   // Use the same labels for both pages and tabs
//   return permissionLabelMap[permission] || permission;
// };

// // Error handling utility function
// const handleApiError = (error, context = 'Operation') => {
//   console.error(`${context} error:`, error);
  
//   let errorMessage = 'An unexpected error occurred';
  
//   if (error.response) {
//     // Server responded with error status
//     const { data, status } = error.response;
    
//     if (data && data.message) {
//       errorMessage = data.message;
//     } else if (status === 401) {
//       errorMessage = 'Authentication failed. Please login again.';
//     } else if (status === 403) {
//       errorMessage = 'You do not have permission to perform this action.';
//     } else if (status === 404) {
//       errorMessage = 'Resource not found.';
//     } else if (status >= 500) {
//       errorMessage = 'Server error. Please try again later.';
//     } else {
//       errorMessage = `Request failed with status ${status}`;
//     }
//   } else if (error.request) {
//     // Request made but no response
//     errorMessage = 'Network error. Please check your connection.';
//   } else {
//     // Something else happened
//     errorMessage = error.message || errorMessage;
//   }
  
//   return errorMessage;
// };

// const CreateRoleWithHierarchy = () => {
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const [formData, setFormData] = useState({
//     name: '',
//     description: '',
//     is_active: true
//   });

//   const [loading, setLoading] = useState(true);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [apiError, setApiError] = useState(null);
//   const [errors, setErrors] = useState({});
//   const [activeModule, setActiveModule] = useState(null);
//   const [expandedPages, setExpandedPages] = useState({});
//   const [pagePermissions, setPagePermissions] = useState({});
//   const [tabPermissions, setTabPermissions] = useState({});
//   const [mainHeaderAccess, setMainHeaderAccess] = useState({});
//   const [permissionsList, setPermissionsList] = useState([]);
//   const [permissionsLoading, setPermissionsLoading] = useState(true);
//   const [fetchError, setFetchError] = useState(null);

//   useEffect(() => {
//     fetchPermissions();
//   }, []);

//   useEffect(() => {
//     if (permissionsList.length > 0) {
//       if (id) {
//         fetchRole(id);
//       } else {
//         initializeEmptyPermissions();
//         setLoading(false);
//       }
//     }
//   }, [id, permissionsList]);

//   const showErrorAlert = (errorMessage, context = 'Error') => {
//     setApiError({
//       message: errorMessage,
//       context: context,
//       timestamp: new Date().toISOString()
//     });
    
//     // Auto-clear after 10 seconds
//     setTimeout(() => {
//       setApiError(null);
//     }, 10000);
//   };

//   const fetchPermissions = async () => {
//     try {
//       setPermissionsLoading(true);
//       const res = await axiosInstance.get('/roles/permissions');
//       setPermissionsList(res.data.data || []);
//       setPermissionsLoading(false);
//     } catch (error) {
//       const errorMessage = handleApiError(error, 'Fetch Permissions');
//       showErrorAlert(errorMessage, 'Permissions Load Error');
//       setFetchError(errorMessage);
//       setPermissionsLoading(false);
//     }
//   };

//   const initializeEmptyPermissions = () => {
//     try {
//       const initialMainHeaderAccess = {};
//       const initialPagePermissions = {};
//       const initialTabPermissions = {};

//       Object.keys(sidebarStructure).forEach(mainHeader => {
//         initialMainHeaderAccess[mainHeader] = false;
        
//         const headerPages = sidebarStructure[mainHeader].pages;
//         headerPages.forEach(page => {
//           const pageKey = `${mainHeader}_${page.name}`;
          
//           // Initialize page permissions
//           initialPagePermissions[pageKey] = {};
//           sidebarStructure[mainHeader].availablePermissions.forEach(permType => {
//             initialPagePermissions[pageKey][permType] = false;
//           });
          
//           // Initialize tab permissions if page has tabs
//           if (page.tabs && page.tabs.length > 0) {
//             page.tabs.forEach(tab => {
//               const tabKey = `${mainHeader}_${page.name}_${tab}`;
//               initialTabPermissions[tabKey] = {};
              
//               sidebarStructure[mainHeader].availablePermissions.forEach(permType => {
//                 initialTabPermissions[tabKey][permType] = false;
//               });
//             });
//           }
//         });
//       });

//       setMainHeaderAccess(initialMainHeaderAccess);
//       setPagePermissions(initialPagePermissions);
//       setTabPermissions(initialTabPermissions);
//     } catch (error) {
//       console.error('Error initializing permissions:', error);
//       showErrorAlert('Failed to initialize permissions. Please refresh the page.', 'Initialization Error');
//     }
//   };

//   const fetchRole = async (roleId) => {
//     try {
//       setLoading(true);
//       const res = await axiosInstance.get(`/roles/${roleId}`);
//       const roleData = res.data.data;

//       if (!roleData) {
//         throw new Error('Role data not found');
//       }

//       // Set form data
//       setFormData({
//         name: roleData.name || '',
//         description: roleData.description || '',
//         is_active: roleData.is_active !== undefined ? roleData.is_active : true
//       });

//       // Initialize empty permissions first
//       initializeEmptyPermissions();

//       // Process moduleAccess (convert from uppercase to display format)
//       const newMainHeaderAccess = { ...mainHeaderAccess };
//       if (roleData.moduleAccess) {
//         console.log('moduleAccess from API:', roleData.moduleAccess);
//         Object.keys(roleData.moduleAccess).forEach(apiModuleName => {
//           try {
//             // Find the display main header name
//             const mainHeader = Object.keys(moduleNameMap).find(key => {
//               const variants = moduleNameMap[key];
//               return variants && variants.some(variant => 
//                 variant.toUpperCase() === apiModuleName.toUpperCase()
//               );
//             }) || Object.keys(sidebarStructure).find(key => 
//               key.toUpperCase() === apiModuleName.toUpperCase()
//             );
            
//             if (mainHeader && sidebarStructure[mainHeader]) {
//               newMainHeaderAccess[mainHeader] = roleData.moduleAccess[apiModuleName];
//             }
//           } catch (error) {
//             console.error(`Error processing module ${apiModuleName}:`, error);
//           }
//         });
//       }
//       setMainHeaderAccess(newMainHeaderAccess);

//       // Process pageAccess
//       if (roleData.pageAccess) {
//         console.log('pageAccess from API:', roleData.pageAccess);
//         const newPagePermissions = { ...pagePermissions };
//         Object.keys(roleData.pageAccess).forEach(apiModuleName => {
//           try {
//             const mainHeader = findMainHeaderByModule(apiModuleName);
//             if (!mainHeader || !newMainHeaderAccess[mainHeader]) return;
            
//             Object.keys(roleData.pageAccess[apiModuleName]).forEach(pageName => {
//               const pageKey = `${mainHeader}_${pageName}`;
//               const permissions = roleData.pageAccess[apiModuleName][pageName];
              
//               if (!newPagePermissions[pageKey]) {
//                 newPagePermissions[pageKey] = {};
//               }
              
//               if (Array.isArray(permissions)) {
//                 permissions.forEach(perm => {
//                   const permKey = perm.toUpperCase() === 'ADD' ? 'CREATE' : perm.toUpperCase();
//                   newPagePermissions[pageKey][permKey] = true;
//                 });
//               }
//             });
//           } catch (error) {
//             console.error(`Error processing page access for module ${apiModuleName}:`, error);
//           }
//         });
//         setPagePermissions(newPagePermissions);
//       }

//       // Process tabAccess
//       if (roleData.tabAccess) {
//         console.log('=== DEBUG: Processing tabAccess ===');
//         console.log('Raw tabAccess from API:', roleData.tabAccess);
        
//         const newTabPermissions = { ...tabPermissions };
//         Object.keys(roleData.tabAccess).forEach(apiModuleName => {
//           try {
//             const mainHeader = findMainHeaderByModule(apiModuleName);
//             console.log(`Processing module: ${apiModuleName} -> ${mainHeader}`);
            
//             if (!mainHeader || !newMainHeaderAccess[mainHeader]) {
//               console.log(`Skipping module ${apiModuleName} - no mainHeader or no access`);
//               return;
//             }
            
//             Object.keys(roleData.tabAccess[apiModuleName]).forEach(pageName => {
//               console.log(`  Processing page: ${pageName}`);
//               Object.keys(roleData.tabAccess[apiModuleName][pageName]).forEach(tabName => {
//                 console.log(`    Processing tab: ${tabName}`);
                
//                 // Find the page config in sidebarStructure
//                 const pageConfig = sidebarStructure[mainHeader]?.pages?.find(p => p.name === pageName);
//                 if (!pageConfig) {
//                   console.log(`    Page ${pageName} not found in sidebarStructure`);
//                   return;
//                 }
                
//                 // Check if this exact tab exists in sidebarStructure (case-insensitive)
//                 let matchingTab = null;
//                 if (pageConfig.tabs && pageConfig.tabs.length > 0) {
//                   matchingTab = pageConfig.tabs.find(tab => 
//                     tab.toUpperCase() === tabName.toUpperCase()
//                   );
                  
//                   if (!matchingTab) {
//                     // Try fuzzy matching for common variations
//                     const fuzzyMatches = {
//                       'PENDING APPROVALS': 'PENDING APPROVALS',
//                       'PENDING APPROVAL': 'PENDING APPROVALS',
//                       'APPROVED': 'APPROVED',
//                       'PENDING ALLOCATED': 'PENDING ALLOCATED',
//                       'ALLOCATED': 'ALLOCATED',
//                       'REJECTED DISCOUNT': 'REJECTED DISCOUNT',
//                       'CANCELLED BOOKING': 'CANCELLED BOOKING',
//                       'REJECTED CANCELLED BOOKING': 'REJECTED CANCELLED BOOKING',
//                       'SUBMITTED': 'SUBMITTED',
//                       'REJECTED': 'REJECTED'
//                     };
                    
//                     const upperTabName = tabName.toUpperCase();
//                     if (fuzzyMatches[upperTabName]) {
//                       matchingTab = fuzzyMatches[upperTabName];
//                       console.log(`    Using fuzzy match: ${tabName} -> ${matchingTab}`);
//                     }
//                   }
//                 }
                
//                 if (matchingTab) {
//                   const tabKey = `${mainHeader}_${pageName}_${matchingTab}`;
//                   const permissions = roleData.tabAccess[apiModuleName][pageName][tabName];
                  
//                   if (!newTabPermissions[tabKey]) {
//                     newTabPermissions[tabKey] = {};
//                   }
                  
//                   if (Array.isArray(permissions)) {
//                     permissions.forEach(perm => {
//                       const permKey = perm.toUpperCase() === 'ADD' ? 'CREATE' : perm.toUpperCase();
//                       newTabPermissions[tabKey][permKey] = true;
//                     });
//                   }
                  
//                   console.log(`    Set permissions for ${tabKey}:`, permissions);
//                 } else {
//                   console.log(`    No matching tab found for ${tabName} in page ${pageName}`);
//                 }
//               });
//             });
//           } catch (error) {
//             console.error(`Error processing tab access for module ${apiModuleName}:`, error);
//           }
//         });
        
//         console.log('Final tabPermissions after processing:', newTabPermissions);
//         setTabPermissions(newTabPermissions);
//       }

//       setLoading(false);
//     } catch (error) {
//       const errorMessage = handleApiError(error, 'Fetch Role');
//       showErrorAlert(errorMessage, 'Role Fetch Error');
//       setFetchError(errorMessage);
//       setLoading(false);
//     }
//   };

//   // Helper to find main header by module name
//   const findMainHeaderByModule = (moduleName) => {
//     if (!moduleName) return null;
    
//     try {
//       const moduleUpper = moduleName.toUpperCase();
//       for (const [mainHeader, moduleVariants] of Object.entries(moduleNameMap)) {
//         if (moduleVariants.some(variant => variant.toUpperCase() === moduleUpper)) {
//           return mainHeader;
//         }
//       }
      
//       // If not found, try direct match with module name
//       for (const mainHeader of Object.keys(sidebarStructure)) {
//         if (mainHeader.toUpperCase() === moduleUpper) {
//           return mainHeader;
//         }
//       }
      
//       return null;
//     } catch (error) {
//       console.error('Error finding main header:', error);
//       return null;
//     }
//   };

//   const handleChange = (e) => {
//     try {
//       const { name, value } = e.target;
//       setFormData((prev) => ({ ...prev, [name]: value }));
//       setErrors((prev) => ({ ...prev, [name]: '' }));
//     } catch (error) {
//       console.error('Error handling form change:', error);
//     }
//   };

//   const togglePageExpansion = (pageKey) => {
//     try {
//       setExpandedPages(prev => ({
//         ...prev,
//         [pageKey]: !prev[pageKey]
//       }));
//     } catch (error) {
//       console.error('Error toggling page expansion:', error);
//     }
//   };

//   const handleMainHeaderAccessChange = (mainHeader, hasAccess) => {
//     try {
//       setMainHeaderAccess(prev => ({
//         ...prev,
//         [mainHeader]: hasAccess
//       }));

//       // If access is removed, clear all permissions for pages and tabs in this header
//       if (!hasAccess) {
//         const newPagePermissions = { ...pagePermissions };
//         const newTabPermissions = { ...tabPermissions };
        
//         sidebarStructure[mainHeader].pages.forEach(page => {
//           const pageKey = `${mainHeader}_${page.name}`;
//           const perms = {};
//           sidebarStructure[mainHeader].availablePermissions.forEach(perm => {
//             perms[perm] = false;
//           });
//           newPagePermissions[pageKey] = perms;
          
//           // Clear tab permissions
//           if (page.tabs && page.tabs.length > 0) {
//             page.tabs.forEach(tab => {
//               const tabKey = `${mainHeader}_${page.name}_${tab}`;
//               const tabPerms = {};
//               sidebarStructure[mainHeader].availablePermissions.forEach(perm => {
//                 tabPerms[perm] = false;
//               });
//               newTabPermissions[tabKey] = tabPerms;
//             });
//           }
//         });
        
//         setPagePermissions(newPagePermissions);
//         setTabPermissions(newTabPermissions);
//       }
//     } catch (error) {
//       console.error('Error handling main header access change:', error);
//       showErrorAlert('Failed to update access. Please try again.', 'Access Control Error');
//     }
//   };

//   const handlePagePermissionChange = (mainHeader, page, permissionType, value) => {
//     try {
//       const pageKey = `${mainHeader}_${page}`;
//       setPagePermissions(prev => ({
//         ...prev,
//         [pageKey]: {
//           ...prev[pageKey],
//           [permissionType]: value
//         }
//       }));
//     } catch (error) {
//       console.error('Error handling page permission change:', error);
//     }
//   };

//   const handleTabPermissionChange = (mainHeader, page, tab, permissionType, value) => {
//     try {
//       const tabKey = `${mainHeader}_${page}_${tab}`;
//       setTabPermissions(prev => ({
//         ...prev,
//         [tabKey]: {
//           ...prev[tabKey],
//           [permissionType]: value
//         }
//       }));
//     } catch (error) {
//       console.error('Error handling tab permission change:', error);
//     }
//   };

//   const handleSelectAllPagePermissions = (mainHeader, page) => {
//     try {
//       const pageKey = `${mainHeader}_${page}`;
//       const availablePermissions = sidebarStructure[mainHeader].availablePermissions;
      
//       // Select all permissions that exist in the API
//       const newPerms = {};
//       availablePermissions.forEach(perm => {
//         const exists = checkPermissionExists(mainHeader, page, perm, null);
//         newPerms[perm] = exists; // Set to true if permission exists
//       });
      
//       setPagePermissions(prev => ({
//         ...prev,
//         [pageKey]: newPerms
//       }));
//     } catch (error) {
//       console.error('Error selecting all page permissions:', error);
//     }
//   };

//   const handleClearAllPagePermissions = (mainHeader, page) => {
//     try {
//       const pageKey = `${mainHeader}_${page}`;
//       setPagePermissions(prev => ({
//         ...prev,
//         [pageKey]: sidebarStructure[mainHeader].availablePermissions.reduce((acc, perm) => {
//           acc[perm] = false;
//           return acc;
//         }, {})
//       }));
//     } catch (error) {
//       console.error('Error clearing all page permissions:', error);
//     }
//   };

//   const handleSelectAllTabPermissions = (mainHeader, page, tab) => {
//     try {
//       const tabKey = `${mainHeader}_${page}_${tab}`;
//       const availablePermissions = sidebarStructure[mainHeader].availablePermissions;
      
//       // Select all permissions that exist in the API for this tab
//       const newPerms = {};
//       availablePermissions.forEach(perm => {
//         const exists = checkPermissionExists(mainHeader, page, perm, tab);
//         newPerms[perm] = exists; // Set to true if permission exists
//       });
      
//       setTabPermissions(prev => ({
//         ...prev,
//         [tabKey]: newPerms
//       }));
//     } catch (error) {
//       console.error('Error selecting all tab permissions:', error);
//     }
//   };

//   const handleClearAllTabPermissions = (mainHeader, page, tab) => {
//     try {
//       const tabKey = `${mainHeader}_${page}_${tab}`;
//       setTabPermissions(prev => ({
//         ...prev,
//         [tabKey]: sidebarStructure[mainHeader].availablePermissions.reduce((acc, perm) => {
//           acc[perm] = false;
//           return acc;
//         }, {})
//       }));
//     } catch (error) {
//       console.error('Error clearing all tab permissions:', error);
//     }
//   };

//   const validate = () => {
//     try {
//       const { name } = formData;
//       const errs = {};

//       if (!name.trim()) errs.name = 'Role name is required';

//       setErrors(errs);
//       return Object.keys(errs).length === 0;
//     } catch (error) {
//       console.error('Validation error:', error);
//       showErrorAlert('Form validation failed. Please check your inputs.', 'Validation Error');
//       return false;
//     }
//   };

//   const generatePayload = () => {
//     try {
//       const payload = {
//         name: formData.name,
//         description: formData.description,
//         is_active: formData.is_active,
//         moduleAccess: {},
//         pageAccess: {},
//         tabAccess: {},
//         permissions: []
//       };

//       // Helper function to convert main header to API module name format
//       const getApiModuleName = (mainHeader) => {
//         // Use the first variant from moduleNameMap, or convert to uppercase
//         const variants = moduleNameMap[mainHeader];
//         if (variants && variants.length > 0) {
//           // Return the first variant in uppercase (as per your API example)
//           return variants[0].toUpperCase();
//         }
//         // Fallback: convert to uppercase
//         return mainHeader.toUpperCase();
//       };

//       // Build moduleAccess, pageAccess, tabAccess and permissions
//       Object.keys(sidebarStructure).forEach(mainHeader => {
//         const hasAccess = mainHeaderAccess[mainHeader] || false;
//         const apiModuleName = getApiModuleName(mainHeader);
        
//         // Set module access (uppercase keys)
//         payload.moduleAccess[apiModuleName] = hasAccess;
        
//         if (hasAccess) {
//           // Initialize page access for this module
//           payload.pageAccess[apiModuleName] = {};
//           payload.tabAccess[apiModuleName] = {};
          
//           sidebarStructure[mainHeader].pages.forEach(page => {
//             const pageKey = `${mainHeader}_${page.name}`;
//             const pagePerms = pagePermissions[pageKey] || {};
            
//             // Get selected permissions for this page
//             const selectedPagePermissions = [];
//             sidebarStructure[mainHeader].availablePermissions.forEach(permType => {
//               if (pagePerms[permType]) {
//                 selectedPagePermissions.push(permType.toUpperCase());
//               }
//             });
            
//             // Add to pageAccess if there are selected permissions
//             if (selectedPagePermissions.length > 0) {
//               payload.pageAccess[apiModuleName][page.name] = selectedPagePermissions;
//             }
            
//             // Check for tab permissions
//             if (page.tabs && page.tabs.length > 0) {
//               // Initialize tab access for this page
//               payload.tabAccess[apiModuleName][page.name] = {};
              
//               page.tabs.forEach(tab => {
//                 const tabKey = `${mainHeader}_${page.name}_${tab}`;
//                 const tabPerms = tabPermissions[tabKey] || {};
                
//                 // Get selected permissions for this tab
//                 const selectedTabPermissions = [];
//                 sidebarStructure[mainHeader].availablePermissions.forEach(permType => {
//                   if (tabPerms[permType]) {
//                     selectedTabPermissions.push(permType.toUpperCase());
//                   }
//                 });
                
//                 // Add to tabAccess if there are selected permissions
//                 if (selectedTabPermissions.length > 0) {
//                   payload.tabAccess[apiModuleName][page.name][tab] = selectedTabPermissions;
//                 }
                
//                 // Add to permissions array for each selected tab permission
//                 selectedTabPermissions.forEach(permType => {
//                   if (checkPermissionExists(mainHeader, page.name, permType, tab)) {
//                     payload.permissions.push({
//                       module: apiModuleName,
//                       page: page.name,
//                       tab: tab,
//                       action: permType.toUpperCase()
//                     });
//                   }
//                 });
//               });
              
//               // Remove empty tab access objects
//               if (Object.keys(payload.tabAccess[apiModuleName][page.name]).length === 0) {
//                 delete payload.tabAccess[apiModuleName][page.name];
//               }
//             } else {
//               // No tabs - add page-level permissions to permissions array
//               selectedPagePermissions.forEach(permType => {
//                 if (checkPermissionExists(mainHeader, page.name, permType, null)) {
//                   payload.permissions.push({
//                     module: apiModuleName,
//                     page: page.name,
//                     action: permType.toUpperCase()
//                   });
//                 }
//               });
//             }
//           });
          
//           // Remove empty module entries
//           if (Object.keys(payload.pageAccess[apiModuleName]).length === 0) {
//             delete payload.pageAccess[apiModuleName];
//           }
//           if (Object.keys(payload.tabAccess[apiModuleName]).length === 0) {
//             delete payload.tabAccess[apiModuleName];
//           }
//         }
//       });

//       console.log('Generated Payload:', payload);
//       return payload;
//     } catch (error) {
//       console.error('Error generating payload:', error);
//       showErrorAlert('Failed to generate form data. Please try again.', 'Data Generation Error');
//       return null;
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validate()) return;

//     const payload = generatePayload();
//     if (!payload) return;
    
//     setIsSubmitting(true);
    
//     try {
//       if (id) {
//         await axiosInstance.put(`/roles/${id}`, payload);
//         await showFormSubmitToast('Role updated successfully!', () => navigate('/roles/all-role'));
//       } else {
//         await axiosInstance.post('/roles', payload);
//         await showFormSubmitToast('Role created successfully!', () => navigate('/roles/all-role'));
//       }
//     } catch (error) {
//       const errorMessage = handleApiError(error, 'Save Role');
//       showErrorAlert(errorMessage, 'Save Error');
//       showFormSubmitError(error);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleCancel = () => navigate('/roles/all-role');

//   // Check if a permission exists in the API
//   const checkPermissionExists = (mainHeader, page, permissionType, tab = null) => {
//     try {
//       const apiModuleNames = moduleNameMap[mainHeader];
//       if (!apiModuleNames || !apiModuleNames.length) return false;
      
//       // Try to find permission with any of the module name variants
//       return permissionsList.some(perm => 
//         apiModuleNames.some(apiModuleName => 
//           perm.module.toUpperCase() === apiModuleName.toUpperCase()
//         ) && 
//         perm.page === page && 
//         perm.action === permissionType.toUpperCase() &&
//         ((tab === null && !perm.tab) || (tab !== null && perm.tab === tab))
//       );
//     } catch (error) {
//       console.error('Error checking permission existence:', error);
//       return false;
//     }
//   };

//   // Get all tab permissions that exist in API for a page
//   const getAvailableTabsForPage = (mainHeader, page) => {
//     try {
//       const apiModuleNames = moduleNameMap[mainHeader];
//       if (!apiModuleNames || !apiModuleNames.length) return [];
      
//       const tabs = new Set();
//       permissionsList.forEach(perm => {
//         if (apiModuleNames.some(apiModuleName => 
//           perm.module.toUpperCase() === apiModuleName.toUpperCase()
//         ) && 
//         perm.page === page && 
//         perm.tab) {
//           tabs.add(perm.tab);
//         }
//       });
      
//       return Array.from(tabs);
//     } catch (error) {
//       console.error('Error getting available tabs:', error);
//       return [];
//     }
//   };

//   // Render permissions table for a page
//   const renderPermissionsTable = (mainHeader, page, isTab = false, tabName = null) => {
//     try {
//       const pageKey = tabName ? `${mainHeader}_${page}_${tabName}` : `${mainHeader}_${page}`;
//       const permissions = isTab ? tabPermissions[pageKey] || {} : pagePermissions[pageKey] || {};
//       const availablePermissions = sidebarStructure[mainHeader].availablePermissions;
      
//       // For tabs, show ALL available permissions, not just VIEW
//       const displayPermissions = availablePermissions;
      
//       return (
//         <CTable bordered responsive hover small className="permission-table mt-2">
//           <CTableHead color="light">
//             <CTableRow>
//               <CTableHeaderCell scope="col" className="text-nowrap">
//                 {isTab ? `Tab: ${tabName}` : `Page: ${page}`}
//               </CTableHeaderCell>
//               {displayPermissions.map((perm) => (
//                 <CTableHeaderCell key={perm} scope="col" className="text-center text-nowrap">
//                   {getPermissionDisplayLabel(perm, isTab)}
//                 </CTableHeaderCell>
//               ))}
//               <CTableHeaderCell scope="col" className="text-center text-nowrap">Actions</CTableHeaderCell>
//             </CTableRow>
//           </CTableHead>
//           <CTableBody>
//             <CTableRow>
//               <CTableDataCell>
//                 <strong>{isTab ? tabName : page}</strong>
//               </CTableDataCell>
//               {displayPermissions.map((perm) => {
//                 const permissionExists = checkPermissionExists(mainHeader, page, perm, isTab ? tabName : null);
//                 const isChecked = permissions[perm] || false;
                
//                 return (
//                   <CTableDataCell key={`${pageKey}-${perm}`} className="text-center">
//                     {permissionExists ? (
//                       <CFormCheck
//                         type="checkbox"
//                         checked={isChecked}
//                         onChange={(e) => {
//                           if (isTab) {
//                             handleTabPermissionChange(mainHeader, page, tabName, perm, e.target.checked);
//                           } else {
//                             handlePagePermissionChange(mainHeader, page, perm, e.target.checked);
//                           }
//                         }}
//                         aria-label={`${page}-${perm}`}
//                         title={`${getPermissionDisplayLabel(perm, isTab)} permission for ${isTab ? `${page} - ${tabName}` : page}`}
//                         disabled={isSubmitting}
//                       />
//                     ) : (
//                       <span className="text-muted" title="Permission not available in system">
//                         N/A
//                       </span>
//                     )}
//                   </CTableDataCell>
//                 );
//               })}
//               <CTableDataCell className="text-center">
//                 <CButtonGroup size="sm">
//                   <CButton 
//                     color="primary" 
//                     size="sm" 
//                     variant="outline"
//                     onClick={() => {
//                       if (isTab) {
//                         handleSelectAllTabPermissions(mainHeader, page, tabName);
//                       } else {
//                         handleSelectAllPagePermissions(mainHeader, page);
//                       }
//                     }}
//                     title="Select all available permissions"
//                     disabled={isSubmitting}
//                   >
//                     All
//                   </CButton>
//                   <CButton 
//                     color="secondary" 
//                     size="sm" 
//                     variant="outline"
//                     onClick={() => {
//                       if (isTab) {
//                         handleClearAllTabPermissions(mainHeader, page, tabName);
//                       } else {
//                         handleClearAllPagePermissions(mainHeader, page);
//                       }
//                     }}
//                     title="Clear all permissions"
//                     disabled={isSubmitting}
//                   >
//                     None
//                   </CButton>
//                 </CButtonGroup>
//               </CTableDataCell>
//             </CTableRow>
//           </CTableBody>
//         </CTable>
//       );
//     } catch (error) {
//       console.error('Error rendering permissions table:', error);
//       return (
//         <CAlert color="danger" size="sm">
//           Error rendering permissions table. Please refresh the page.
//         </CAlert>
//       );
//     }
//   };

//   if (permissionsLoading || loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <CSpinner color="primary" size="lg" />
//         <span className="ms-2">Loading...</span>
//       </div>
//     );
//   }

//   return (
//     <div className='form-container'>
//       {/* Global API Error Alert */}
//       {apiError && (
//         <CAlert 
//           color="danger" 
//           className="mb-3" 
//           dismissible
//           onClose={() => setApiError(null)}
//         >
//           <div className="d-flex align-items-center">
//             <CIcon icon={cilWarning} className="me-2" />
//             <div>
//               <strong>{apiError.context}</strong>
//               <p className="mb-0">{apiError.message}</p>
//             </div>
//           </div>
//         </CAlert>
//       )}

//       {/* Fetch Error Alert */}
//       {fetchError && (
//         <CAlert 
//           color="warning" 
//           className="mb-3"
//         >
//           <div className="d-flex align-items-center">
//             <CIcon icon={cilWarning} className="me-2" />
//             <div>
//               <strong>Data Load Error</strong>
//               <p className="mb-0">{fetchError}</p>
//               <small>Some features may be limited. You can still create/edit roles with basic functionality.</small>
//             </div>
//           </div>
//         </CAlert>
//       )}

//       <div className='title'>{id ? 'Edit' : 'Add'} Role</div>
//       <div className="form-card">
//         <div className="form-body">
//           <form onSubmit={handleSubmit}>
//             {/* ------------ Details block ------------- */}
//             <div className="user-details">
//               <div className="input-box">
//                 <div className="details-container">
//                   <span className="details">Role Name</span>
//                   <span className="required">*</span>
//                 </div>
//                 <CInputGroup>
//                   <CInputGroupText className="input-icon">
//                     <CIcon icon={cilUser} />
//                   </CInputGroupText>
//                   <CFormInput 
//                     type="text" 
//                     name="name" 
//                     value={formData.name} 
//                     onChange={handleChange} 
//                     placeholder="Enter role name"
//                     disabled={isSubmitting}
//                   />
//                 </CInputGroup>
//                 {errors.name && <p className="error">{errors.name}</p>}
//               </div>

//               {/* Description */}
//               <div className="input-box">
//                 <span className="details">Description</span>
//                 <CInputGroup>
//                   <CInputGroupText className="input-icon">
//                     <CIcon icon={cilListRich} />
//                   </CInputGroupText>
//                   <CFormInput
//                     type="text"
//                     name="description"
//                     value={formData.description}
//                     onChange={handleChange}
//                     placeholder="Enter role description"
//                     disabled={isSubmitting}
//                   />
//                 </CInputGroup>
//               </div>

//               <div className="input-box">
//                 <span className="details">Active Status</span>
//                 <CFormSwitch
//                   label={formData.is_active ? 'Active' : 'Inactive'}
//                   checked={formData.is_active}
//                   onChange={() => setFormData((prev) => ({ ...prev, is_active: !prev.is_active }))}
//                   style={{ height: '20px' }}
//                   disabled={isSubmitting}
//                 />
//               </div>
//             </div>

//             {/* ------------ Permissions Section ------------- */}
//             <div className="permissions-container mt-4">
//               <h5 className="mb-3">Permissions Configuration</h5>
//               <p className="text-muted mb-4">
//                 Total permissions available: {permissionsList.length}
//                 {fetchError && (
//                   <span className="text-warning ms-2">(Permissions data may be incomplete)</span>
//                 )}
//               </p>
              
//               <CAccordion activeItemKey={activeModule}>
//                 {Object.keys(sidebarStructure)
//                   .filter(mainHeader => mainHeader !== "Dashboard")
//                   .map((mainHeader) => {
//                   const hasAccess = mainHeaderAccess[mainHeader] || false;
//                   const pageCount = sidebarStructure[mainHeader].pages.length;

//                   return (
//                     <CAccordionItem key={mainHeader} itemKey={mainHeader}>
//                       <CAccordionHeader>
//                         <div className="d-flex justify-content-between w-100 me-3 align-items-center">
//                           <div>
//                             <h6 className="mb-0">{mainHeader}</h6>
//                             <small className="text-muted">{pageCount} pages</small>
//                           </div>
//                           <div className="d-flex align-items-center gap-2">
//                             <CBadge color={hasAccess ? "success" : "secondary"} className="me-2">
//                               {hasAccess ? 'Access Granted' : 'No Access'}
//                             </CBadge>
//                             <CButtonGroup size="sm">
//                               <CButton 
//                                 color={hasAccess ? "success" : "secondary"} 
//                                 variant={hasAccess ? "outline" : "outline"}
//                                 onClick={(e) => {
//                                   e.stopPropagation();
//                                   e.preventDefault();
//                                   handleMainHeaderAccessChange(mainHeader, true);
//                                 }}
//                                 disabled={isSubmitting}
//                               >
//                                 <CIcon icon={cilCheck} /> Yes
//                               </CButton>
//                               <CButton 
//                                 color={!hasAccess ? "danger" : "secondary"} 
//                                 variant={!hasAccess ? "outline" : "outline"}
//                                 onClick={(e) => {
//                                   e.stopPropagation();
//                                   e.preventDefault();
//                                   handleMainHeaderAccessChange(mainHeader, false);
//                                 }}
//                                 disabled={isSubmitting}
//                               >
//                                 <CIcon icon={cilX} /> No
//                               </CButton>
//                             </CButtonGroup>
//                           </div>
//                         </div>
//                       </CAccordionHeader>
//                       <CAccordionBody>
//                         {hasAccess ? (
//                           <div className="pages-permissions">
//                             {sidebarStructure[mainHeader].pages.map((page) => {
//                               const pageKey = `${mainHeader}_${page.name}`;
//                               const isExpanded = expandedPages[pageKey] || false;
//                               const pageHasTabs = page.tabs && page.tabs.length > 0;
//                               const availableTabs = getAvailableTabsForPage(mainHeader, page.name);
//                               const hasTabPermissions = availableTabs.length > 0;
                              
//                               return (
//                                 <CCard key={pageKey} className="mb-3">
//                                   <CCardBody>
//                                     <div className="d-flex justify-content-between align-items-center mb-2">
//                                       <h6 className="mb-0">{page.name}</h6>
//                                       <div className="d-flex align-items-center gap-2">
//                                         {pageHasTabs && hasTabPermissions && (
//                                           <CButton
//                                             size="sm"
//                                             color="link"
//                                             onClick={() => togglePageExpansion(pageKey)}
//                                             className="p-0"
//                                             disabled={isSubmitting}
//                                           >
//                                             {isExpanded ? 'Hide Tabs' : 'Show Tabs'}
//                                           </CButton>
//                                         )}
//                                       </div>
//                                     </div>
                                    
//                                     {/* Page-level permissions */}
//                                     {renderPermissionsTable(mainHeader, page.name, false)}
                                    
//                                     {/* Tab-level permissions (if available) */}
//                                     {pageHasTabs && hasTabPermissions && (
//                                       <CCollapse visible={isExpanded}>
//                                         <div className="mt-3">
//                                           <h6 className="mb-2">Tab Permissions</h6>
//                                           {availableTabs.map((tab) => (
//                                             <div key={`${pageKey}_${tab}`} className="mb-3">
//                                               {renderPermissionsTable(mainHeader, page.name, true, tab)}
//                                             </div>
//                                           ))}
//                                         </div>
//                                       </CCollapse>
//                                     )}
//                                   </CCardBody>
//                                 </CCard>
//                               );
//                             })}
//                           </div>
//                         ) : (
//                           <div className="text-center py-4">
//                             <CIcon icon={cilX} size="xl" className="text-muted mb-2" />
//                             <p className="text-muted mb-0">No access granted for {mainHeader}</p>
//                             <small>Click "Yes" to grant access and configure permissions</small>
//                           </div>
//                         )}
//                       </CAccordionBody>
//                     </CAccordionItem>
//                   );
//                 })}
//               </CAccordion>
//             </div>

//             {/* ------------ Buttons ------------- */}
//             <FormButtons 
//               onCancel={handleCancel} 
//               submitLabel={isSubmitting ? (id ? 'Updating...' : 'Creating...') : undefined}
//               isSubmitting={isSubmitting}
//             />
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CreateRoleWithHierarchy;









// import React, { useState, useEffect } from 'react';
// import {
//   CInputGroup,
//   CInputGroupText,
//   CFormInput,
//   CButton,
//   CFormCheck,
//   CButtonGroup,
//   CFormSwitch,
//   CTable,
//   CTableHead,
//   CTableRow,
//   CTableHeaderCell,
//   CTableBody,
//   CTableDataCell,
//   CAccordion,
//   CAccordionItem,
//   CAccordionHeader,
//   CAccordionBody,
//   CSpinner,
//   CAlert,
//   CBadge,
//   CCollapse,
//   CCard,
//   CCardBody,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilListRich, cilUser, cilCheck, cilX, cilWarning, cilInfo } from '@coreui/icons';
// import { useNavigate, useParams } from 'react-router-dom';
// import { showFormSubmitError, showFormSubmitToast } from 'src/utils/sweetAlerts';
// import axiosInstance from 'src/axiosInstance';
// import FormButtons from 'src/utils/FormButtons';
// import '../../css/form.css';
// import '../../css/table.css';

// // Complete sidebar structure with all pages and their tabs
// const sidebarStructure = {
//   "Dashboard": {
//     pages: [{
//       name: "Dashboard",
//       tabs: null
//     }],
//     availablePermissions: ["VIEW"]
//   },
//   "Purchase": {
//     pages: [
//       { name: "Inward Stock", tabs: null },
//       { 
//         name: "Stock Verification", 
//         tabs: ["PENDING VERIFICATION", "VERIFIED STOCK"]
//       },
//       { name: "Stock Transfer", tabs: null },
//       { name: "Upload Challan", tabs: null },
//       { name: "RTO Chassis", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Sales": {
//     pages: [
//       { name: "New Booking", tabs: null },
//       { 
//         name: "All Booking", 
//         tabs: ["PENDING APPROVALS", "APPROVED", "PENDING ALLOCATED", "ALLOCATED", "REJECTED DISCOUNT", "CANCELLED BOOKING", "REJECTED CANCELLED BOOKING"]
//       },
//       { name: "Self Insurance", tabs: null },
//       { name: "Delivery Challan", tabs: null },
//       { name: "GST Invoice", tabs: null },
//       { name: "Helmet Invoice", tabs: null },
//       { name: "Deal Form", tabs: null },
//       { name: "Upload Deal Form & Delivery Challan", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Sales Report": {
//     pages: [
//       { name: "Sales Person Wise", tabs: null },
//       { name: "Periodic Report", tabs: null }
//     ],
//     availablePermissions: ["VIEW"]
//   },
//   "Quotation": {
//     pages: [
//       { name: "Quotation", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Account": {
//     pages: [
//       { name: "Dashboard", tabs: null },
//       { 
//         name: "Receipts", 
//         tabs: ["CUSTOMER", "PAYMENT VERIFICATION", "COMPLETE PAYMENT", "PENDING LIST", "VERIFIED LIST"]
//       },
//       { name: "Debit Note", tabs: null },
//       { name: "Refund", tabs: null },
//       { 
//         name: "Cancelled Booking", 
//         tabs: ["PROCESS REFUND", "COMPLETED REFUND"]
//       },
//       { name: "All Receipts", tabs: null },
//       { name: "Ledgers", tabs: null },
//       { name: "Exchange Ledger", tabs: null },
//       { 
//         name: "Broker Payment Verification", 
//         tabs: ["PENDING VERIFICATION", "VERIFIED PAYMENTS"]
//       },
//       { name: "Report", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Insurance": {
//     pages: [
//       { name: "Dashboard", tabs: null },
//       { 
//         name: "Insurance Details", 
//         tabs: ["PENDING INSURANCE", "COMPLETE INSURANCE", "UPDATE LATER"]
//       }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "RTO": {
//     pages: [
//       { name: "Dashboard", tabs: null },
//       { 
//         name: "Application", 
//         tabs: ["RTO PENDING", "APPLIED FOR"]
//       },
//       { 
//         name: "RTO Paper", 
//         tabs: ["RTO PAPER PENDING", "COMPLETED"]
//       },
//       { 
//         name: "RTO Tax", 
//         tabs: ["RTO PENDING TAX", "TAX PAID"]
//       },
//       { 
//         name: "HSRP Ordering", 
//         tabs: ["RTO PENDING HSRP ORDERING", "COMPLETED HSRP ORDERING"]
//       },
//       { 
//         name: "HSRP Installation", 
//         tabs: ["RTO PENDING HSRP INSTALLATION", "COMPLETED HSRP INSTALLATION"]
//       },
//       { 
//         name: "RC Confirmation", 
//         tabs: ["RTO PENDING RC CONFIRMATION", "COMPLETED RC"]
//       },
//       { name: "Report", tabs: null },
//       { name: "RTO Invoice", tabs: null } 
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Fund Management": {
//     pages: [
//       { name: "Cash Voucher", tabs: null },
//       { name: "Contra Voucher", tabs: null },
//       { 
//         name: "Contra Approval", 
//         tabs: ["PENDING APPROVAL", "COMPLETE REPORT", "REJECT REPORT"]
//       },
//       { name: "Workshop Cash Receipt", tabs: null },
//       { name: "All Cash Receipt", tabs: null },
//       { name: "Cash Book", tabs: null },
//       { name: "Day Book", tabs: null },
//       { name: "Report", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Masters": {
//     pages: [
//       { name: "Location", tabs: null },
//       { name: "Branch Audit List", tabs: null },
//       { name: "Headers", tabs: null },
//       { name: "Vehicles", tabs: null },
//       { name: "Minimum Booking Amount", tabs: null },
//       { name: "Template List", tabs: null },
//       { name: "Accessories", tabs: null },
//       { name: "Colour", tabs: null },
//       { name: "Documents", tabs: null },
//       { name: "Terms & Conditions", tabs: null },
//       { name: "Offer", tabs: null },
//       { name: "Attachments", tabs: null },
//       { name: "Declaration", tabs: null },
//       { name: "RTO", tabs: null },
//       { name: "Financer", tabs: null },
//       { name: "Finance Rates", tabs: null },
//       { name: "Insurance Providers", tabs: null },
//       { name: "Brokers", tabs: null },
//       { name: "Broker Commission Range", tabs: null },
//       { name: "Vertical Masters", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },

// "BRANCH STOCK AUDIT": {
//   pages: [
//     { name: "Branch Stock Audit", tabs: null }
//   ],
//   availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
// },
//   "Fund Master": {
//     pages: [
//       { name: "Cash Account Master", tabs: null },
//       { name: "Bank Account Master", tabs: null },
//       { name: "Payment Mode", tabs: null },
//       { name: "Expense Master", tabs: null },
//       { name: "Add Opening Balance", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Accessories Billing": {
//     pages: [
//       { name: "Accessories Billing", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Customers": {
//     pages: [
//       { name: "Customers", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Subdealer": {
//     pages: [
//       { 
//         name: "Subdealer Stock Audit", 
//         tabs: ["SUBMITTED", "APPROVED", "REJECTED"]
//       }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Subdealer Master": {
//     pages: [
//       { name: "Subdealer List", tabs: null },
//       { name: "Subdealer Audit List", tabs: null },
//       { name: "Subdealer Commission", tabs: null },
//       { name: "Calculate Commission", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Subdealer Booking": {
//     pages: [
//       { name: "New Booking", tabs: null },
//       { 
//         name: "All Booking", 
//         tabs: ["PENDING APPROVALS", "APPROVED", "PENDING ALLOCATED", "ALLOCATED"]
//       },
//       { name: "Delivery Challan", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Subdealer Management": {
//     pages: [
//       { 
//         name: "Subdealer Management", 
//         tabs: ["REJECTED DISCOUNT", "CANCELLED BOOKING", "REJECTED CANCELLED BOOKING"]
//       }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//   "Subdealer Account": {
//     pages: [
//       { name: "Add Balance", tabs: null },
//       { name: "OnAccount Balance", tabs: null },
//       { name: "Add Amount", tabs: null },
//       { 
//         name: "Finance Payment", 
//         tabs: ["PENDING PAYMENT", "COMPLETE PAYMENT"]
//       },
//        { 
//       name: "Payment Verification", 
//       tabs: ["PAYMENT VERIFICATION", "VERIFIED LIST", "REJECTED LIST"] 
//     },
//       { name: "Subdealer Commission", tabs: null },
//       { name: "Payment Summary", tabs: null },
//       { 
//         name: "Subdealer Ledger", 
//         tabs: ["SUB DEALER", "SUB DEALER UTR"]
//       },
//       { name: "Customer Ledger", tabs: null },
//       { 
//         name: "Summary", 
//         tabs: ["CUSTOMER", "SUB DEALER", "COMPLETE PAYMENT", "PENDING LIST"]
//       }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   },
//     "Subdealer Report": {
//     pages: [
//       { 
//         name: "Subdealer Report", 
//         tabs: ["Sales Report", "Outstanding Report", "Booking Report"]
//       }
//     ],
//     availablePermissions: ["VIEW"]
//   },
//   "User Management": {
//     pages: [
//       { name: "Create Role", tabs: null },
//       { name: "All Role", tabs: null },
//       { name: "Add User", tabs: null },
//       { name: "User List", tabs: null },
//       { name: "Buffer Report", tabs: null },
//       { name: "Manager Deviation", tabs: null }
//     ],
//     availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
//   }
// };

// // Map sidebar module names to API module names (both formats)
// const moduleNameMap = {
//   "Dashboard": ["DASHBOARD"],
//   "Purchase": ["PURCHASE"],
//   "Sales": ["SALES"],
//   "Sales Report": ["SALES REPORT", "SALES_REPORT"],
//   "Quotation": ["QUOTATION"],
//   "Account": ["ACCOUNT"],
//   "Insurance": ["INSURANCE"],
//   "RTO": ["RTO"],
//   "Fund Management": ["FUND MANAGEMENT", "FUND_MANAGEMENT"],
//   "Masters": ["MASTERS"],
//   "BRANCH STOCK AUDIT": ["BRANCH STOCK AUDIT"],
//   "Fund Master": ["FUND MASTER", "FUND_MASTER"],
//   "Accessories Billing": ["ACCESSORIES BILLING", "ACCESSORIES_BILLING"],
//   "Customers": ["CUSTOMERS"],
//   "Subdealer": ["SUBDEALER"],
//   "Subdealer Master": ["SUBDEALER MASTER", "SUBDEALER_MASTER"],
//   "Subdealer Booking": ["SUBDEALER BOOKING", "SUBDEALER_BOOKING"],
//   "Subdealer Management": ["SUBDEALER MANAGEMENT", "SUBDEALER_MANAGEMENT"],
//   "Subdealer Account": ["SUBDEALER ACCOUNT", "SUBDEALER_ACCOUNT"],
//    "Subdealer Report": ["SUBDEALER REPORT", "SUBDEALER_REPORT"],
//   "User Management": ["USER MANAGEMENT", "USER_MANAGEMENT"]
// };

// // Permission label mapping for display only
// const permissionLabelMap = {
//   "CREATE": "Add",
//   "VIEW": "View",
//   "UPDATE": "Edit",
//   "DELETE": "Delete"
// };

// // Tab permission label mapping - SAME AS PAGES
// const tabPermissionLabelMap = {
//   "CREATE": "Add",
//   "VIEW": "View",
//   "UPDATE": "Edit", 
//   "DELETE": "Delete"
// };

// // Permission descriptions mapping
// const permissionDescriptions = {
//   "Purchase": {
//     "Inward Stock": {
//       "CREATE": "New Stock, Export Excel, Import Excel, Print QR",
//       "VIEW": "Search",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Stock Verification": {
//       "CREATE": "Verify",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Stock Transfer": {
//       "CREATE": "Transfer",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Upload Challan": {
//       "CREATE": "Upload",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "RTO Chassis": {
//       "CREATE": "Download Template, Upload CSV, Export to Excel",
//       "VIEW": "View Details, Filter by Batch",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     }
//   },
//   "Sales": {
//     "New Booking": {
//       "CREATE": "Create new bookings",
//       "VIEW": "View booking form",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "All Booking": {
//       "CREATE": "New Booking, Upload Finance, Upload KYC, Print,Approve Chassis,Reject Chassis,Back To Normal, Approve, Reject",
//       "VIEW": "View Booking, Available Documents, View Finance Letter, View KYC",
//       "UPDATE": "Edit, Allocate Chassis, Change Vehicle",
//       "DELETE": "Delete"
//     },
//     "Self Insurance": {
//       "CREATE": "Approve, Reject",
//       "VIEW": "View Self Insurance",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Delivery Challan": {
//       "CREATE": "Print",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "GST Invoice": {
//       "CREATE": "Print, Clear",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Helmet Invoice": {
//       "CREATE": "Print, Clear",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Deal Form": {
//       "CREATE": "Print, Clear",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Upload Deal Form & Delivery Challan": {
//       "CREATE": "Upload",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     }
//   },
//   "Sales Report": {
//     "Sales Person Wise": {
//       "VIEW": "Export to Excel"
//     },
//     "Periodic Report": {
//       "VIEW": "Export to Excel"
//     }
//   },
//   "Quotation": {
//     "Quotation": {
//       "CREATE": "New, Export Excel, Download",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     }
//   },
//   "Account": {
//     "Dashboard": {
//       "VIEW": "View account dashboard (overview, summary)"
//     },
//     "Receipts": {
//       "CREATE": "Add Payment, Receipt, Verify",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Debit Note": {
//       "CREATE": "Add",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Refund": {
//       "CREATE": "Add",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Cancelled Booking": {
//       "CREATE": "Process Refund",
//       "VIEW": "View",
//       "UPDATE": "edit",
//       "DELETE": "Delete"
//     },
//     "All Receipts": {
//       "VIEW": "View"
//     },
//     "Ledgers": {
//       "VIEW": "View"
//     },
//     "Exchange Ledger": {
//       "CREATE":"Add Payment",
//       "VIEW": "View ledger, Search"
//     },
//     "Broker Payment Verification": {
//       "CREATE": "Verify",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Report": {
//       "VIEW": "Export to Excel"
//     }
//   },
//   "Insurance": {
//     "Dashboard": {
//       "VIEW": "View insurance dashboard (overview, summary)"
//     },
//     "Insurance Details": {
//       "CREATE": "Add",
//       "VIEW": "View",
//       "UPDATE": "Update",
//       "DELETE": "Delete"
//     }
//   },
//   "RTO": {
//     "Dashboard": {
//       "VIEW": "View RTO dashboard (overview, summary)"
//     },
//     "Application": {
//       "CREATE": "Add Deviation, Update RTO Application",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "RTO Paper": {
//       "CREATE": "Upload KYC",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "RTO Tax": {
//       "CREATE": "Update",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "HSRP Ordering": {
//       "CREATE": "Verify",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "HSRP Installation": {
//       "CREATE": "Update",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "RC Confirmation": {
//       "CREATE": "Update",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Report": {
//       "VIEW": "Export"
//     },
//     "RTO Invoice": {  // Add this section
//     "CREATE": "Generate and print RTO Invoice",
//     "VIEW": "View RTO Invoice page and search by chassis number",
//     "UPDATE": "Edit invoice details (if applicable)",
//     "DELETE": "Delete invoice records (if applicable)"
//   }
//   },
//   "Fund Management": {
//     "Cash Voucher": {
//       "CREATE": "Save, Cancel",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Contra Voucher": {
//       "CREATE": "Save, Cancel",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Contra Approval": {
//       "CREATE": "Approve, Reject",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Workshop Cash Receipt": {
//       "CREATE": "Save, Cancel",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "All Cash Receipt": {
//       "VIEW": "View PDF"
//     },
//     "Cash Book": {
//       "VIEW": "Search"
//     },
//     "Day Book": {
//       "VIEW": "Search"
//     },
//     "Report": {
//       "VIEW": "Export"
//     }
//   },
//   "Masters": {
//     "Location": {
//       "CREATE": "New Branch, Deactivate",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Headers": {
//       "CREATE": "New Header, Export Excel",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Vehicles": {
//       "CREATE": "New Model, Import Excel, Mark as Inactive",
//       "VIEW": "View, Filter",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Minimum Booking Amount": {
//       "CREATE": "Set minimum booking amounts (configure)",
//       "VIEW": "View booking amount settings",
//       "UPDATE": "Edit booking amounts",
//       "DELETE": "Delete amount settings"
//     },
//     "Template List": {
//       "CREATE": "Add",
//       "VIEW": "Preview",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Accessories": {
//       "CREATE": "New Accessory, Part Number Status",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Colour": {
//       "CREATE": "New Color",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Documents": {
//       "CREATE": "New Document",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Terms & Conditions": {
//       "CREATE": "New Condition",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Offer": {
//       "CREATE": "New Offer",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Attachments": {
//       "CREATE": "New Attachment, Documents",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Declaration": {
//       "CREATE": "New Declaration, Deactivate",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "RTO": {
//       "CREATE": "New RTO",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Financer": {
//       "CREATE": "New Financer",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Finance Rates": {
//       "CREATE": "New Rates",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Insurance Providers": {
//       "CREATE": "New Provider",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Brokers": {
//       "CREATE": "New Broker, OTP Required",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Broker Commission Range": {
//       "CREATE": "New Range",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Vertical Masters": {
//       "CREATE": "New Verticle Master, Mark as Inactive",
//       "VIEW": "View, Filter",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     }
//   },

// "BRANCH STOCK AUDIT": {
//   "Branch Stock Audit": {
//     "CREATE": "Create new branch stock audits",
//     "VIEW": "View branch stock audit list and details",
//     "UPDATE": "Edit branch stock audit details, Approve/Reject audits",
//     "DELETE": "Delete branch stock audit records"
//   }
// },
//   "Fund Master": {
//     "Cash Account Master": {
//       "CREATE": "New, Deactivate",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Bank Account Master": {
//       "CREATE": "New, Deactivate",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Payment Mode": {
//       "CREATE": "New",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Expense Master": {
//       "CREATE": "New",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Add Opening Balance": {
//       "CREATE": "New, Reset Balance",
//       "VIEW": "View History",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     }
//   },
//   "Accessories Billing": {
//     "Accessories Billing": {
//       "CREATE": "Save, Cancel",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     }
//   },
//   "Customers": {
//     "Customers": {
//       "CREATE": "New Customer",
//       "VIEW": "View Ledger",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     }
//   },
//   "Subdealer": {
//     "Subdealer Stock Audit": {
//       "CREATE": "New Audit Schedule",
//       "VIEW": "Filter",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     }
//   },
//   "Subdealer Master": {
//     "Subdealer List": {
//       "CREATE": "New Subdealer, Apply Penalty, Deactivate",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Subdealer Audit List": {
//       "CREATE": "New Audit Schedule, Deactivate",
//       "VIEW": "Filter",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Subdealer Commission": {
//       "CREATE": "Add, Date Range, Import, Export",
//       "VIEW": "Filter",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Calculate Commission": {
//       "CREATE": "Generate Report",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     }
//   },
//   "Subdealer Booking": {
//     "New Booking": {
//       "CREATE": "New Booking",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Cancel"
//     },
//     "All Booking": {
//       "CREATE": "Upload KYC, Print, Allocate Chassis, Change Vehicle",
//       "VIEW": "View Booking, Available Documents, View Finance Letter",
//       "UPDATE": "Edit",
//       "DELETE": "Delete booking records"
//     },
//     "Delivery Challan": {
//       "CREATE": "Generate delivery challans for subdealers",
//       "VIEW": "View subdealer challan history",
//       "UPDATE": "Edit challan details",
//       "DELETE": "Delete challan records"
//     }
//   },
//   "Subdealer Management": {
//     "Subdealer Management": {
//       "CREATE": "Approve, Reject, Back to Normal",
//       "VIEW": "View subdealer management console",
//       "UPDATE": "Edit management settings",
//       "DELETE": "Delete management records"
//     }
//   },
//   "Subdealer Account": {
//     "Add Balance": {
//       "CREATE": "Add",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "OnAccount Balance": {
//       "CREATE":"New Balance",
//       "VIEW": "ViewLedgeron-account balances"
//     },
//     "Add Amount": {
//       "CREATE": "Save, Cancel",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Finance Payment": {
//       "CREATE": "Add",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Payment Verification": {
//     "CREATE": "Verify, Reject",  
//     "VIEW": "View",
//     "UPDATE": "Edit",
//     "DELETE": "Delete"
//   },
//     "Subdealer Commission": {
//       "CREATE": "Save, Cancel",
//       "VIEW": "View commission records",
//       "UPDATE": "Edit commission details",
//       "DELETE": "Delete commission records"
//     },
//     "Payment Summary": {
//       "VIEW": "Generate Receipt"
//     },
//     "Subdealer Ledger": {
//       "VIEW": "View Ledger"
//     },
//     "Customer Ledger": {
//       "VIEW": "View Ledger"
//     },
//     "Summary": {
//       "VIEW": "View"
//     }
//   },
//   "Subdealer Report": {
//     "Subdealer Report": {
//       "VIEW": "Export Sales Report, Outstanding Report, and Booking Report for subdealers"
//     }
//   },
//   "User Management": {
//     "Create Role": {
//       "CREATE": "Save, Cancel",
//       "VIEW": "View role creation interface",
//       "UPDATE": "Edit role during creation",
//       "DELETE": "Cancel role creation"
//     },
//     "All Role": {
//       "CREATE": "New Role",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Add User": {
//       "CREATE": "Save, Cancel",
//       "VIEW": "View user addition interface",
//       "UPDATE": "Edit user during creation",
//       "DELETE": "Cancel user addition"
//     },
//     "User List": {
//       "CREATE": "New User",
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     },
//     "Buffer Report": {
//       "VIEW": "View buffer reports"
//     },
//     "Manager Deviation": {
     
//       "VIEW": "View",
//       "UPDATE": "Edit",
//       "DELETE": "Delete"
//     }
//   }
// };

// // Helper to normalize tab names
// const normalizeTabName = (tabName) => {
//   if (!tabName) return '';
//   return tabName.trim().toUpperCase();
// };

// // Helper function to get display label for permission based on context
// const getPermissionDisplayLabel = (permission, isTab = false) => {
//   // Use the same labels for both pages and tabs
//   return permissionLabelMap[permission] || permission;
// };

// // Helper to get permission description
// const getPermissionDescription = (module, page, permission) => {
//   if (permissionDescriptions[module] && 
//       permissionDescriptions[module][page] && 
//       permissionDescriptions[module][page][permission]) {
//     return permissionDescriptions[module][page][permission];
//   }
//   return "No description available";
// };

// // Error handling utility function
// const handleApiError = (error, context = 'Operation') => {
//   console.error(`${context} error:`, error);
  
//   let errorMessage = 'An unexpected error occurred';
  
//   if (error.response) {
//     // Server responded with error status
//     const { data, status } = error.response;
    
//     if (data && data.message) {
//       errorMessage = data.message;
//     } else if (status === 401) {
//       errorMessage = 'Authentication failed. Please login again.';
//     } else if (status === 403) {
//       errorMessage = 'You do not have permission to perform this action.';
//     } else if (status === 404) {
//       errorMessage = 'Resource not found.';
//     } else if (status >= 500) {
//       errorMessage = 'Server error. Please try again later.';
//     } else {
//       errorMessage = `Request failed with status ${status}`;
//     }
//   } else if (error.request) {
//     // Request made but no response
//     errorMessage = 'Network error. Please check your connection.';
//   } else {
//     // Something else happened
//     errorMessage = error.message || errorMessage;
//   }
  
//   return errorMessage;
// };

// const CreateRoleWithHierarchy = () => {
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const [formData, setFormData] = useState({
//     name: '',
//     description: '',
//     is_active: true
//   });

//   const [loading, setLoading] = useState(true);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [apiError, setApiError] = useState(null);
//   const [errors, setErrors] = useState({});
//   const [activeModule, setActiveModule] = useState(null);
//   const [expandedPages, setExpandedPages] = useState({});
//   const [pagePermissions, setPagePermissions] = useState({});
//   const [tabPermissions, setTabPermissions] = useState({});
//   const [mainHeaderAccess, setMainHeaderAccess] = useState({});
//   const [permissionsList, setPermissionsList] = useState([]);
//   const [permissionsLoading, setPermissionsLoading] = useState(true);
//   const [fetchError, setFetchError] = useState(null);
//   const [showPermissionGuide, setShowPermissionGuide] = useState(false);

//   useEffect(() => {
//     fetchPermissions();
//   }, []);

//   useEffect(() => {
//     if (permissionsList.length > 0) {
//       if (id) {
//         fetchRole(id);
//       } else {
//         initializeEmptyPermissions();
//         setLoading(false);
//       }
//     }
//   }, [id, permissionsList]);

//   const showErrorAlert = (errorMessage, context = 'Error') => {
//     setApiError({
//       message: errorMessage,
//       context: context,
//       timestamp: new Date().toISOString()
//     });
    
//     // Auto-clear after 10 seconds
//     setTimeout(() => {
//       setApiError(null);
//     }, 10000);
//   };

//   const fetchPermissions = async () => {
//     try {
//       setPermissionsLoading(true);
//       const res = await axiosInstance.get('/roles/permissions');
//       setPermissionsList(res.data.data || []);
//       setPermissionsLoading(false);
//     } catch (error) {
//       const errorMessage = handleApiError(error, 'Fetch Permissions');
//       showErrorAlert(errorMessage, 'Permissions Load Error');
//       setFetchError(errorMessage);
//       setPermissionsLoading(false);
//     }
//   };

//   const initializeEmptyPermissions = () => {
//     try {
//       const initialMainHeaderAccess = {};
//       const initialPagePermissions = {};
//       const initialTabPermissions = {};

//       Object.keys(sidebarStructure).forEach(mainHeader => {
//         initialMainHeaderAccess[mainHeader] = false;
        
//         const headerPages = sidebarStructure[mainHeader].pages;
//         headerPages.forEach(page => {
//           const pageKey = `${mainHeader}_${page.name}`;
          
//           // Initialize page permissions
//           initialPagePermissions[pageKey] = {};
//           sidebarStructure[mainHeader].availablePermissions.forEach(permType => {
//             initialPagePermissions[pageKey][permType] = false;
//           });
          
//           // Initialize tab permissions if page has tabs
//           if (page.tabs && page.tabs.length > 0) {
//             page.tabs.forEach(tab => {
//               const tabKey = `${mainHeader}_${page.name}_${tab}`;
//               initialTabPermissions[tabKey] = {};
              
//               sidebarStructure[mainHeader].availablePermissions.forEach(permType => {
//                 initialTabPermissions[tabKey][permType] = false;
//               });
//             });
//           }
//         });
//       });

//       setMainHeaderAccess(initialMainHeaderAccess);
//       setPagePermissions(initialPagePermissions);
//       setTabPermissions(initialTabPermissions);
//     } catch (error) {
//       console.error('Error initializing permissions:', error);
//       showErrorAlert('Failed to initialize permissions. Please refresh the page.', 'Initialization Error');
//     }
//   };

//   const fetchRole = async (roleId) => {
//     try {
//       setLoading(true);
//       const res = await axiosInstance.get(`/roles/${roleId}`);
//       const roleData = res.data.data;

//       if (!roleData) {
//         throw new Error('Role data not found');
//       }

//       // Set form data
//       setFormData({
//         name: roleData.name || '',
//         description: roleData.description || '',
//         is_active: roleData.is_active !== undefined ? roleData.is_active : true
//       });

//       // Initialize empty permissions first
//       initializeEmptyPermissions();

//       // Process moduleAccess (convert from uppercase to display format)
//       const newMainHeaderAccess = { ...mainHeaderAccess };
//       if (roleData.moduleAccess) {
//         console.log('moduleAccess from API:', roleData.moduleAccess);
//         Object.keys(roleData.moduleAccess).forEach(apiModuleName => {
//           try {
//             // Find the display main header name
//             const mainHeader = Object.keys(moduleNameMap).find(key => {
//               const variants = moduleNameMap[key];
//               return variants && variants.some(variant => 
//                 variant.toUpperCase() === apiModuleName.toUpperCase()
//               );
//             }) || Object.keys(sidebarStructure).find(key => 
//               key.toUpperCase() === apiModuleName.toUpperCase()
//             );
            
//             if (mainHeader && sidebarStructure[mainHeader]) {
//               newMainHeaderAccess[mainHeader] = roleData.moduleAccess[apiModuleName];
//             }
//           } catch (error) {
//             console.error(`Error processing module ${apiModuleName}:`, error);
//           }
//         });
//       }
//       setMainHeaderAccess(newMainHeaderAccess);

//       // Process pageAccess
//       if (roleData.pageAccess) {
//         console.log('pageAccess from API:', roleData.pageAccess);
//         const newPagePermissions = { ...pagePermissions };
//         Object.keys(roleData.pageAccess).forEach(apiModuleName => {
//           try {
//             const mainHeader = findMainHeaderByModule(apiModuleName);
//             if (!mainHeader || !newMainHeaderAccess[mainHeader]) return;
            
//             Object.keys(roleData.pageAccess[apiModuleName]).forEach(pageName => {
//               const pageKey = `${mainHeader}_${pageName}`;
//               const permissions = roleData.pageAccess[apiModuleName][pageName];
              
//               if (!newPagePermissions[pageKey]) {
//                 newPagePermissions[pageKey] = {};
//               }
              
//               if (Array.isArray(permissions)) {
//                 permissions.forEach(perm => {
//                   const permKey = perm.toUpperCase() === 'ADD' ? 'CREATE' : perm.toUpperCase();
//                   newPagePermissions[pageKey][permKey] = true;
//                 });
//               }
//             });
//           } catch (error) {
//             console.error(`Error processing page access for module ${apiModuleName}:`, error);
//           }
//         });
//         setPagePermissions(newPagePermissions);
//       }

//       // Process tabAccess
//       if (roleData.tabAccess) {
//         console.log('=== DEBUG: Processing tabAccess ===');
//         console.log('Raw tabAccess from API:', roleData.tabAccess);
        
//         const newTabPermissions = { ...tabPermissions };
//         Object.keys(roleData.tabAccess).forEach(apiModuleName => {
//           try {
//             const mainHeader = findMainHeaderByModule(apiModuleName);
//             console.log(`Processing module: ${apiModuleName} -> ${mainHeader}`);
            
//             if (!mainHeader || !newMainHeaderAccess[mainHeader]) {
//               console.log(`Skipping module ${apiModuleName} - no mainHeader or no access`);
//               return;
//             }
            
//             Object.keys(roleData.tabAccess[apiModuleName]).forEach(pageName => {
//               console.log(`  Processing page: ${pageName}`);
//               Object.keys(roleData.tabAccess[apiModuleName][pageName]).forEach(tabName => {
//                 console.log(`    Processing tab: ${tabName}`);
                
//                 // Find the page config in sidebarStructure
//                 const pageConfig = sidebarStructure[mainHeader]?.pages?.find(p => p.name === pageName);
//                 if (!pageConfig) {
//                   console.log(`    Page ${pageName} not found in sidebarStructure`);
//                   return;
//                 }
                
//                 // Check if this exact tab exists in sidebarStructure (case-insensitive)
//                 let matchingTab = null;
//                 if (pageConfig.tabs && pageConfig.tabs.length > 0) {
//                   matchingTab = pageConfig.tabs.find(tab => 
//                     tab.toUpperCase() === tabName.toUpperCase()
//                   );
                  
//                   if (!matchingTab) {
//                     // Try fuzzy matching for common variations
//                     const fuzzyMatches = {
//                       'PENDING APPROVALS': 'PENDING APPROVALS',
//                       'PENDING APPROVAL': 'PENDING APPROVALS',
//                       'APPROVED': 'APPROVED',
//                       'PENDING ALLOCATED': 'PENDING ALLOCATED',
//                       'ALLOCATED': 'ALLOCATED',
//                       'REJECTED DISCOUNT': 'REJECTED DISCOUNT',
//                       'CANCELLED BOOKING': 'CANCELLED BOOKING',
//                       'REJECTED CANCELLED BOOKING': 'REJECTED CANCELLED BOOKING',
//                       'SUBMITTED': 'SUBMITTED',
//                       'REJECTED': 'REJECTED'
//                     };
                    
//                     const upperTabName = tabName.toUpperCase();
//                     if (fuzzyMatches[upperTabName]) {
//                       matchingTab = fuzzyMatches[upperTabName];
//                       console.log(`    Using fuzzy match: ${tabName} -> ${matchingTab}`);
//                     }
//                   }
//                 }
                
//                 if (matchingTab) {
//                   const tabKey = `${mainHeader}_${pageName}_${matchingTab}`;
//                   const permissions = roleData.tabAccess[apiModuleName][pageName][tabName];
                  
//                   if (!newTabPermissions[tabKey]) {
//                     newTabPermissions[tabKey] = {};
//                   }
                  
//                   if (Array.isArray(permissions)) {
//                     permissions.forEach(perm => {
//                       const permKey = perm.toUpperCase() === 'ADD' ? 'CREATE' : perm.toUpperCase();
//                       newTabPermissions[tabKey][permKey] = true;
//                     });
//                   }
                  
//                   console.log(`    Set permissions for ${tabKey}:`, permissions);
//                 } else {
//                   console.log(`    No matching tab found for ${tabName} in page ${pageName}`);
//                 }
//               });
//             });
//           } catch (error) {
//             console.error(`Error processing tab access for module ${apiModuleName}:`, error);
//           }
//         });
        
//         console.log('Final tabPermissions after processing:', newTabPermissions);
//         setTabPermissions(newTabPermissions);
//       }

//       setLoading(false);
//     } catch (error) {
//       const errorMessage = handleApiError(error, 'Fetch Role');
//       showErrorAlert(errorMessage, 'Role Fetch Error');
//       setFetchError(errorMessage);
//       setLoading(false);
//     }
//   };

//   // Helper to find main header by module name
//   const findMainHeaderByModule = (moduleName) => {
//     if (!moduleName) return null;
    
//     try {
//       const moduleUpper = moduleName.toUpperCase();
//       for (const [mainHeader, moduleVariants] of Object.entries(moduleNameMap)) {
//         if (moduleVariants.some(variant => variant.toUpperCase() === moduleUpper)) {
//           return mainHeader;
//         }
//       }
      
//       // If not found, try direct match with module name
//       for (const mainHeader of Object.keys(sidebarStructure)) {
//         if (mainHeader.toUpperCase() === moduleUpper) {
//           return mainHeader;
//         }
//       }
      
//       return null;
//     } catch (error) {
//       console.error('Error finding main header:', error);
//       return null;
//     }
//   };

//   const handleChange = (e) => {
//     try {
//       const { name, value } = e.target;
//       setFormData((prev) => ({ ...prev, [name]: value }));
//       setErrors((prev) => ({ ...prev, [name]: '' }));
//     } catch (error) {
//       console.error('Error handling form change:', error);
//     }
//   };

//   const togglePageExpansion = (pageKey) => {
//     try {
//       setExpandedPages(prev => ({
//         ...prev,
//         [pageKey]: !prev[pageKey]
//       }));
//     } catch (error) {
//       console.error('Error toggling page expansion:', error);
//     }
//   };

//   const handleMainHeaderAccessChange = (mainHeader, hasAccess) => {
//     try {
//       setMainHeaderAccess(prev => ({
//         ...prev,
//         [mainHeader]: hasAccess
//       }));

//       // If access is removed, clear all permissions for pages and tabs in this header
//       if (!hasAccess) {
//         const newPagePermissions = { ...pagePermissions };
//         const newTabPermissions = { ...tabPermissions };
        
//         sidebarStructure[mainHeader].pages.forEach(page => {
//           const pageKey = `${mainHeader}_${page.name}`;
//           const perms = {};
//           sidebarStructure[mainHeader].availablePermissions.forEach(perm => {
//             perms[perm] = false;
//           });
//           newPagePermissions[pageKey] = perms;
          
//           // Clear tab permissions
//           if (page.tabs && page.tabs.length > 0) {
//             page.tabs.forEach(tab => {
//               const tabKey = `${mainHeader}_${page.name}_${tab}`;
//               const tabPerms = {};
//               sidebarStructure[mainHeader].availablePermissions.forEach(perm => {
//                 tabPerms[perm] = false;
//               });
//               newTabPermissions[tabKey] = tabPerms;
//             });
//           }
//         });
        
//         setPagePermissions(newPagePermissions);
//         setTabPermissions(newTabPermissions);
//       }
//     } catch (error) {
//       console.error('Error handling main header access change:', error);
//       showErrorAlert('Failed to update access. Please try again.', 'Access Control Error');
//     }
//   };

//   const handlePagePermissionChange = (mainHeader, page, permissionType, value) => {
//     try {
//       const pageKey = `${mainHeader}_${page}`;
//       setPagePermissions(prev => ({
//         ...prev,
//         [pageKey]: {
//           ...prev[pageKey],
//           [permissionType]: value
//         }
//       }));
//     } catch (error) {
//       console.error('Error handling page permission change:', error);
//     }
//   };

//   const handleTabPermissionChange = (mainHeader, page, tab, permissionType, value) => {
//     try {
//       const tabKey = `${mainHeader}_${page}_${tab}`;
//       setTabPermissions(prev => ({
//         ...prev,
//         [tabKey]: {
//           ...prev[tabKey],
//           [permissionType]: value
//         }
//       }));
//     } catch (error) {
//       console.error('Error handling tab permission change:', error);
//     }
//   };

//   const handleSelectAllPagePermissions = (mainHeader, page) => {
//     try {
//       const pageKey = `${mainHeader}_${page}`;
//       const availablePermissions = sidebarStructure[mainHeader].availablePermissions;
      
//       // Select all permissions that exist in the API
//       const newPerms = {};
//       availablePermissions.forEach(perm => {
//         const exists = checkPermissionExists(mainHeader, page, perm, null);
//         newPerms[perm] = exists; // Set to true if permission exists
//       });
      
//       setPagePermissions(prev => ({
//         ...prev,
//         [pageKey]: newPerms
//       }));
//     } catch (error) {
//       console.error('Error selecting all page permissions:', error);
//     }
//   };

//   const handleClearAllPagePermissions = (mainHeader, page) => {
//     try {
//       const pageKey = `${mainHeader}_${page}`;
//       setPagePermissions(prev => ({
//         ...prev,
//         [pageKey]: sidebarStructure[mainHeader].availablePermissions.reduce((acc, perm) => {
//           acc[perm] = false;
//           return acc;
//         }, {})
//       }));
//     } catch (error) {
//       console.error('Error clearing all page permissions:', error);
//     }
//   };

//   const handleSelectAllTabPermissions = (mainHeader, page, tab) => {
//     try {
//       const tabKey = `${mainHeader}_${page}_${tab}`;
//       const availablePermissions = sidebarStructure[mainHeader].availablePermissions;
      
//       // Select all permissions that exist in the API for this tab
//       const newPerms = {};
//       availablePermissions.forEach(perm => {
//         const exists = checkPermissionExists(mainHeader, page, perm, tab);
//         newPerms[perm] = exists; // Set to true if permission exists
//       });
      
//       setTabPermissions(prev => ({
//         ...prev,
//         [tabKey]: newPerms
//       }));
//     } catch (error) {
//       console.error('Error selecting all tab permissions:', error);
//     }
//   };

//   const handleClearAllTabPermissions = (mainHeader, page, tab) => {
//     try {
//       const tabKey = `${mainHeader}_${page}_${tab}`;
//       setTabPermissions(prev => ({
//         ...prev,
//         [tabKey]: sidebarStructure[mainHeader].availablePermissions.reduce((acc, perm) => {
//           acc[perm] = false;
//           return acc;
//         }, {})
//       }));
//     } catch (error) {
//       console.error('Error clearing all tab permissions:', error);
//     }
//   };

//   const validate = () => {
//     try {
//       const { name } = formData;
//       const errs = {};

//       if (!name.trim()) errs.name = 'Role name is required';

//       setErrors(errs);
//       return Object.keys(errs).length === 0;
//     } catch (error) {
//       console.error('Validation error:', error);
//       showErrorAlert('Form validation failed. Please check your inputs.', 'Validation Error');
//       return false;
//     }
//   };

//   const generatePayload = () => {
//     try {
//       const payload = {
//         name: formData.name,
//         description: formData.description,
//         is_active: formData.is_active,
//         moduleAccess: {},
//         pageAccess: {},
//         tabAccess: {},
//         permissions: []
//       };

//       // Helper function to convert main header to API module name format
//       const getApiModuleName = (mainHeader) => {
//         // Use the first variant from moduleNameMap, or convert to uppercase
//         const variants = moduleNameMap[mainHeader];
//         if (variants && variants.length > 0) {
//           // Return the first variant in uppercase (as per your API example)
//           return variants[0].toUpperCase();
//         }
//         // Fallback: convert to uppercase
//         return mainHeader.toUpperCase();
//       };

//       // Build moduleAccess, pageAccess, tabAccess and permissions
//       Object.keys(sidebarStructure).forEach(mainHeader => {
//         const hasAccess = mainHeaderAccess[mainHeader] || false;
//         const apiModuleName = getApiModuleName(mainHeader);
        
//         // Set module access (uppercase keys)
//         payload.moduleAccess[apiModuleName] = hasAccess;
        
//         if (hasAccess) {
//           // Initialize page access for this module
//           payload.pageAccess[apiModuleName] = {};
//           payload.tabAccess[apiModuleName] = {};
          
//           sidebarStructure[mainHeader].pages.forEach(page => {
//             const pageKey = `${mainHeader}_${page.name}`;
//             const pagePerms = pagePermissions[pageKey] || {};
            
//             // Get selected permissions for this page
//             const selectedPagePermissions = [];
//             sidebarStructure[mainHeader].availablePermissions.forEach(permType => {
//               if (pagePerms[permType]) {
//                 selectedPagePermissions.push(permType.toUpperCase());
//               }
//             });
            
//             // Add to pageAccess if there are selected permissions
//             if (selectedPagePermissions.length > 0) {
//               payload.pageAccess[apiModuleName][page.name] = selectedPagePermissions;
//             }
            
//             // Check for tab permissions
//             if (page.tabs && page.tabs.length > 0) {
//               // Initialize tab access for this page
//               payload.tabAccess[apiModuleName][page.name] = {};
              
//               page.tabs.forEach(tab => {
//                 const tabKey = `${mainHeader}_${page.name}_${tab}`;
//                 const tabPerms = tabPermissions[tabKey] || {};
                
//                 // Get selected permissions for this tab
//                 const selectedTabPermissions = [];
//                 sidebarStructure[mainHeader].availablePermissions.forEach(permType => {
//                   if (tabPerms[permType]) {
//                     selectedTabPermissions.push(permType.toUpperCase());
//                   }
//                 });
                
//                 // Add to tabAccess if there are selected permissions
//                 if (selectedTabPermissions.length > 0) {
//                   payload.tabAccess[apiModuleName][page.name][tab] = selectedTabPermissions;
//                 }
                
//                 // Add to permissions array for each selected tab permission
//                 selectedTabPermissions.forEach(permType => {
//                   if (checkPermissionExists(mainHeader, page.name, permType, tab)) {
//                     payload.permissions.push({
//                       module: apiModuleName,
//                       page: page.name,
//                       tab: tab,
//                       action: permType.toUpperCase()
//                     });
//                   }
//                 });
//               });
              
//               // Remove empty tab access objects
//               if (Object.keys(payload.tabAccess[apiModuleName][page.name]).length === 0) {
//                 delete payload.tabAccess[apiModuleName][page.name];
//               }
//             } else {
//               // No tabs - add page-level permissions to permissions array
//               selectedPagePermissions.forEach(permType => {
//                 if (checkPermissionExists(mainHeader, page.name, permType, null)) {
//                   payload.permissions.push({
//                     module: apiModuleName,
//                     page: page.name,
//                     action: permType.toUpperCase()
//                   });
//                 }
//               });
//             }
//           });
          
//           // Remove empty module entries
//           if (Object.keys(payload.pageAccess[apiModuleName]).length === 0) {
//             delete payload.pageAccess[apiModuleName];
//           }
//           if (Object.keys(payload.tabAccess[apiModuleName]).length === 0) {
//             delete payload.tabAccess[apiModuleName];
//           }
//         }
//       });

//       console.log('Generated Payload:', payload);
//       return payload;
//     } catch (error) {
//       console.error('Error generating payload:', error);
//       showErrorAlert('Failed to generate form data. Please try again.', 'Data Generation Error');
//       return null;
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validate()) return;

//     const payload = generatePayload();
//     if (!payload) return;
    
//     setIsSubmitting(true);
    
//     try {
//       if (id) {
//         await axiosInstance.put(`/roles/${id}`, payload);
//         await showFormSubmitToast('Role updated successfully!', () => navigate('/roles/all-role'));
//       } else {
//         await axiosInstance.post('/roles', payload);
//         await showFormSubmitToast('Role created successfully!', () => navigate('/roles/all-role'));
//       }
//     } catch (error) {
//       const errorMessage = handleApiError(error, 'Save Role');
//       showErrorAlert(errorMessage, 'Save Error');
//       showFormSubmitError(error);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleCancel = () => navigate('/roles/all-role');

//   // Check if a permission exists in the API
//   const checkPermissionExists = (mainHeader, page, permissionType, tab = null) => {
//     try {
//       const apiModuleNames = moduleNameMap[mainHeader];
//       if (!apiModuleNames || !apiModuleNames.length) return false;
      
//       // Try to find permission with any of the module name variants
//       return permissionsList.some(perm => 
//         apiModuleNames.some(apiModuleName => 
//           perm.module.toUpperCase() === apiModuleName.toUpperCase()
//         ) && 
//         perm.page === page && 
//         perm.action === permissionType.toUpperCase() &&
//         ((tab === null && !perm.tab) || (tab !== null && perm.tab === tab))
//       );
//     } catch (error) {
//       console.error('Error checking permission existence:', error);
//       return false;
//     }
//   };

//   // Get all tab permissions that exist in API for a page
//   const getAvailableTabsForPage = (mainHeader, page) => {
//     try {
//       const apiModuleNames = moduleNameMap[mainHeader];
//       if (!apiModuleNames || !apiModuleNames.length) return [];
      
//       const tabs = new Set();
//       permissionsList.forEach(perm => {
//         if (apiModuleNames.some(apiModuleName => 
//           perm.module.toUpperCase() === apiModuleName.toUpperCase()
//         ) && 
//         perm.page === page && 
//         perm.tab) {
//           tabs.add(perm.tab);
//         }
//       });
      
//       return Array.from(tabs);
//     } catch (error) {
//       console.error('Error getting available tabs:', error);
//       return [];
//     }
//   };

//   // Render permission guide modal
//   const renderPermissionGuideModal = () => {
//     return (
//       <CModal 
//         visible={showPermissionGuide} 
//         onClose={() => setShowPermissionGuide(false)}
//         size="xl"
//         scrollable
//       >
//         <CModalHeader>
//           <CModalTitle>Permissions Guide - What Each Permission Allows</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="permission-guide-container">
//             {Object.keys(sidebarStructure)
//               .filter(module => module !== "Dashboard")
//               .map((module) => (
//                 <div key={module} className="mb-4">
//                   <h5 className="text-primary mb-3">{module}</h5>
//                   {sidebarStructure[module].pages.map((page) => (
//                     <CCard key={page.name} className="mb-3">
//                       <CCardBody>
//                         <h6 className="mb-3">{page.name}</h6>
//                         <div className="row">
//                           {sidebarStructure[module].availablePermissions.map((permission) => {
//                             const description = getPermissionDescription(module, page.name, permission);
//                             return (
//                               <div key={permission} className="col-md-6 mb-2">
//                                 <div className="d-flex align-items-start">
//                                   <CBadge 
//                                     color={
//                                       permission === "CREATE" ? "success" :
//                                       permission === "VIEW" ? "info" :
//                                       permission === "UPDATE" ? "warning" :
//                                       "danger"
//                                     }
//                                     className="me-2"
//                                     style={{ minWidth: '70px' }}
//                                   >
//                                     {permissionLabelMap[permission] || permission}
//                                   </CBadge>
//                                   <div>
//                                     <strong>{getPermissionDisplayLabel(permission, false)}</strong>
//                                     <div className="text-muted small">{description}</div>
//                                   </div>
//                                 </div>
//                               </div>
//                             );
//                           })}
//                         </div>
                        
//                         {/* Tab permissions if available */}
//                         {page.tabs && page.tabs.length > 0 && (
//                           <div className="mt-3">
//                             <div className="text-muted small mb-2">Available tabs for this page:</div>
//                             <div className="d-flex flex-wrap gap-2">
//                               {page.tabs.map((tab) => (
//                                 <CBadge key={tab} color="secondary" className="px-2 py-1">
//                                   {tab}
//                                 </CBadge>
//                               ))}
//                             </div>
//                             <div className="text-muted small mt-2">
//                               * Tab permissions inherit page permissions with specific access control
//                             </div>
//                           </div>
//                         )}
//                       </CCardBody>
//                     </CCard>
//                   ))}
//                 </div>
//               ))}
            
//             {/* Legend */}
//             <CCard className="mt-4">
//               <CCardBody>
//                 <h6 className="mb-3">Permission Legend</h6>
//                 <div className="row">
//                   <div className="col-md-3 mb-2">
//                     <div className="d-flex align-items-center">
//                       <CBadge color="success" className="me-2">CREATE</CBadge>
//                       <span>Add new records</span>
//                     </div>
//                   </div>
//                   <div className="col-md-3 mb-2">
//                     <div className="d-flex align-items-center">
//                       <CBadge color="info" className="me-2">VIEW</CBadge>
//                       <span>View/read records</span>
//                     </div>
//                   </div>
//                   <div className="col-md-3 mb-2">
//                     <div className="d-flex align-items-center">
//                       <CBadge color="warning" className="me-2">UPDATE</CBadge>
//                       <span>Edit/modify records</span>
//                     </div>
//                   </div>
//                   <div className="col-md-3 mb-2">
//                     <div className="d-flex align-items-center">
//                       <CBadge color="danger" className="me-2">DELETE</CBadge>
//                       <span>Remove records</span>
//                     </div>
//                   </div>
//                 </div>
//               </CCardBody>
//             </CCard>
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={() => setShowPermissionGuide(false)}>
//             Close
//           </CButton>
//         </CModalFooter>
//       </CModal>
//     );
//   };

//   // Render permissions table for a page
//   const renderPermissionsTable = (mainHeader, page, isTab = false, tabName = null) => {
//     try {
//       const pageKey = tabName ? `${mainHeader}_${page}_${tabName}` : `${mainHeader}_${page}`;
//       const permissions = isTab ? tabPermissions[pageKey] || {} : pagePermissions[pageKey] || {};
//       const availablePermissions = sidebarStructure[mainHeader].availablePermissions;
      
//       // For tabs, show ALL available permissions, not just VIEW
//       const displayPermissions = availablePermissions;
      
//       return (
//         <CTable bordered responsive hover small className="permission-table mt-2">
//           <CTableHead color="light">
//             <CTableRow>
//               <CTableHeaderCell scope="col" className="text-nowrap">
//                 {isTab ? `Tab: ${tabName}` : `Page: ${page}`}
//               </CTableHeaderCell>
//               {displayPermissions.map((perm) => (
//                 <CTableHeaderCell key={perm} scope="col" className="text-center text-nowrap">
//                   {getPermissionDisplayLabel(perm, isTab)}
//                 </CTableHeaderCell>
//               ))}
//               <CTableHeaderCell scope="col" className="text-center text-nowrap">Actions</CTableHeaderCell>
//             </CTableRow>
//           </CTableHead>
//           <CTableBody>
//             <CTableRow>
//               <CTableDataCell>
//                 <strong>{isTab ? tabName : page}</strong>
//               </CTableDataCell>
//               {displayPermissions.map((perm) => {
//                 const permissionExists = checkPermissionExists(mainHeader, page, perm, isTab ? tabName : null);
//                 const isChecked = permissions[perm] || false;
                
//                 return (
//                   <CTableDataCell key={`${pageKey}-${perm}`} className="text-center">
//                     {permissionExists ? (
//                       <CFormCheck
//                         type="checkbox"
//                         checked={isChecked}
//                         onChange={(e) => {
//                           if (isTab) {
//                             handleTabPermissionChange(mainHeader, page, tabName, perm, e.target.checked);
//                           } else {
//                             handlePagePermissionChange(mainHeader, page, perm, e.target.checked);
//                           }
//                         }}
//                         aria-label={`${page}-${perm}`}
//                         title={`${getPermissionDisplayLabel(perm, isTab)} permission for ${isTab ? `${page} - ${tabName}` : page}`}
//                         disabled={isSubmitting}
//                       />
//                     ) : (
//                       <span className="text-muted" title="Permission not available in system">
//                         N/A
//                       </span>
//                     )}
//                   </CTableDataCell>
//                 );
//               })}
//               <CTableDataCell className="text-center">
//                 <CButtonGroup size="sm">
//                   <CButton 
//                     color="primary" 
//                     size="sm" 
//                     variant="outline"
//                     onClick={() => {
//                       if (isTab) {
//                         handleSelectAllTabPermissions(mainHeader, page, tabName);
//                       } else {
//                         handleSelectAllPagePermissions(mainHeader, page);
//                       }
//                     }}
//                     title="Select all available permissions"
//                     disabled={isSubmitting}
//                   >
//                     All
//                   </CButton>
//                   <CButton 
//                     color="secondary" 
//                     size="sm" 
//                     variant="outline"
//                     onClick={() => {
//                       if (isTab) {
//                         handleClearAllTabPermissions(mainHeader, page, tabName);
//                       } else {
//                         handleClearAllPagePermissions(mainHeader, page);
//                       }
//                     }}
//                     title="Clear all permissions"
//                     disabled={isSubmitting}
//                   >
//                     None
//                   </CButton>
//                 </CButtonGroup>
//               </CTableDataCell>
//             </CTableRow>
//           </CTableBody>
//         </CTable>
//       );
//     } catch (error) {
//       console.error('Error rendering permissions table:', error);
//       return (
//         <CAlert color="danger" size="sm">
//           Error rendering permissions table. Please refresh the page.
//         </CAlert>
//       );
//     }
//   };

//   if (permissionsLoading || loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <CSpinner color="primary" size="lg" />
//         <span className="ms-2">Loading...</span>
//       </div>
//     );
//   }

//   return (
//     <div className='form-container'>
//       {/* Global API Error Alert */}
//       {apiError && (
//         <CAlert 
//           color="danger" 
//           className="mb-3" 
//           dismissible
//           onClose={() => setApiError(null)}
//         >
//           <div className="d-flex align-items-center">
//             <CIcon icon={cilWarning} className="me-2" />
//             <div>
//               <strong>{apiError.context}</strong>
//               <p className="mb-0">{apiError.message}</p>
//             </div>
//           </div>
//         </CAlert>
//       )}

//       {/* Fetch Error Alert */}
//       {fetchError && (
//         <CAlert 
//           color="warning" 
//           className="mb-3"
//         >
//           <div className="d-flex align-items-center">
//             <CIcon icon={cilWarning} className="me-2" />
//             <div>
//               <strong>Data Load Error</strong>
//               <p className="mb-0">{fetchError}</p>
//               <small>Some features may be limited. You can still create/edit roles with basic functionality.</small>
//             </div>
//           </div>
//         </CAlert>
//       )}

//       <div className='title'>{id ? 'Edit' : 'Add'} Role</div>
//       <div className="form-card">
//         <div className="form-body">
//           <form onSubmit={handleSubmit}>
//             {/* ------------ Details block ------------- */}
//             <div className="user-details">
//               <div className="input-box">
//                 <div className="details-container">
//                   <span className="details">Role Name</span>
//                   <span className="required">*</span>
//                 </div>
//                 <CInputGroup>
//                   <CInputGroupText className="input-icon">
//                     <CIcon icon={cilUser} />
//                   </CInputGroupText>
//                   <CFormInput 
//                     type="text" 
//                     name="name" 
//                     value={formData.name} 
//                     onChange={handleChange} 
//                     placeholder="Enter role name"
//                     disabled={isSubmitting}
//                   />
//                 </CInputGroup>
//                 {errors.name && <p className="error">{errors.name}</p>}
//               </div>

//               {/* Description */}
//               <div className="input-box">
//                 <span className="details">Description</span>
//                 <CInputGroup>
//                   <CInputGroupText className="input-icon">
//                     <CIcon icon={cilListRich} />
//                   </CInputGroupText>
//                   <CFormInput
//                     type="text"
//                     name="description"
//                     value={formData.description}
//                     onChange={handleChange}
//                     placeholder="Enter role description"
//                     disabled={isSubmitting}
//                   />
//                 </CInputGroup>
//               </div>

//               <div className="input-box">
//                 <span className="details">Active Status</span>
//                 <CFormSwitch
//                   label={formData.is_active ? 'Active' : 'Inactive'}
//                   checked={formData.is_active}
//                   onChange={() => setFormData((prev) => ({ ...prev, is_active: !prev.is_active }))}
//                   style={{ height: '20px' }}
//                   disabled={isSubmitting}
//                 />
//               </div>
//             </div>

//             {/* ------------ Permissions Section ------------- */}
//             <div className="permissions-container mt-4">
//               <div className="d-flex justify-content-between align-items-center mb-3">
//                 <h5 className="mb-0">Permissions Configuration</h5>
//                 <CButton 
//                   color="info" 
//                   variant="outline" 
//                   onClick={() => setShowPermissionGuide(true)}
//                   disabled={isSubmitting}
//                 >
//                   <CIcon icon={cilInfo} className="me-2" />
//                   View Permissions Guide
//                 </CButton>
//               </div>
              
//               <p className="text-muted mb-4">
//                 Total permissions available: {permissionsList.length}
//                 {fetchError && (
//                   <span className="text-warning ms-2">(Permissions data may be incomplete)</span>
//                 )}
//               </p>
              
//               <CAccordion activeItemKey={activeModule}>
//                 {Object.keys(sidebarStructure)
//                   .filter(mainHeader => mainHeader !== "Dashboard")
//                   .map((mainHeader) => {
//                   const hasAccess = mainHeaderAccess[mainHeader] || false;
//                   const pageCount = sidebarStructure[mainHeader].pages.length;

//                   return (
//                     <CAccordionItem key={mainHeader} itemKey={mainHeader}>
//                       <CAccordionHeader>
//                         <div className="d-flex justify-content-between w-100 me-3 align-items-center">
//                           <div>
//                             <h6 className="mb-0">{mainHeader}</h6>
//                             <small className="text-muted">{pageCount} pages</small>
//                           </div>
//                           <div className="d-flex align-items-center gap-2">
//                             <CBadge color={hasAccess ? "success" : "secondary"} className="me-2">
//                               {hasAccess ? 'Access Granted' : 'No Access'}
//                             </CBadge>
//                             <CButtonGroup size="sm">
//                               <CButton 
//                                 color={hasAccess ? "success" : "secondary"} 
//                                 variant={hasAccess ? "outline" : "outline"}
//                                 onClick={(e) => {
//                                   e.stopPropagation();
//                                   e.preventDefault();
//                                   handleMainHeaderAccessChange(mainHeader, true);
//                                 }}
//                                 disabled={isSubmitting}
//                               >
//                                 <CIcon icon={cilCheck} /> Yes
//                               </CButton>
//                               <CButton 
//                                 color={!hasAccess ? "danger" : "secondary"} 
//                                 variant={!hasAccess ? "outline" : "outline"}
//                                 onClick={(e) => {
//                                   e.stopPropagation();
//                                   e.preventDefault();
//                                   handleMainHeaderAccessChange(mainHeader, false);
//                                 }}
//                                 disabled={isSubmitting}
//                               >
//                                 <CIcon icon={cilX} /> No
//                               </CButton>
//                             </CButtonGroup>
//                           </div>
//                         </div>
//                       </CAccordionHeader>
//                       <CAccordionBody>
//                         {hasAccess ? (
//                           <div className="pages-permissions">
//                             {sidebarStructure[mainHeader].pages.map((page) => {
//                               const pageKey = `${mainHeader}_${page.name}`;
//                               const isExpanded = expandedPages[pageKey] || false;
//                               const pageHasTabs = page.tabs && page.tabs.length > 0;
//                               const availableTabs = getAvailableTabsForPage(mainHeader, page.name);
//                               const hasTabPermissions = availableTabs.length > 0;
                              
//                               return (
//                                 <CCard key={pageKey} className="mb-3">
//                                   <CCardBody>
//                                     <div className="d-flex justify-content-between align-items-center mb-2">
//                                       <h6 className="mb-0">{page.name}</h6>
//                                       <div className="d-flex align-items-center gap-2">
//                                         {pageHasTabs && hasTabPermissions && (
//                                           <CButton
//                                             size="sm"
//                                             color="link"
//                                             onClick={() => togglePageExpansion(pageKey)}
//                                             className="p-0"
//                                             disabled={isSubmitting}
//                                           >
//                                             {isExpanded ? 'Hide Tabs' : 'Show Tabs'}
//                                           </CButton>
//                                         )}
//                                       </div>
//                                     </div>
                                    
//                                     {/* Page-level permissions */}
//                                     {renderPermissionsTable(mainHeader, page.name, false)}
                                    
//                                     {/* Tab-level permissions (if available) */}
//                                     {pageHasTabs && hasTabPermissions && (
//                                       <CCollapse visible={isExpanded}>
//                                         <div className="mt-3">
//                                           <h6 className="mb-2">Tab Permissions</h6>
//                                           {availableTabs.map((tab) => (
//                                             <div key={`${pageKey}_${tab}`} className="mb-3">
//                                               {renderPermissionsTable(mainHeader, page.name, true, tab)}
//                                             </div>
//                                           ))}
//                                         </div>
//                                       </CCollapse>
//                                     )}
//                                   </CCardBody>
//                                 </CCard>
//                               );
//                             })}
//                           </div>
//                         ) : (
//                           <div className="text-center py-4">
//                             <CIcon icon={cilX} size="xl" className="text-muted mb-2" />
//                             <p className="text-muted mb-0">No access granted for {mainHeader}</p>
//                             <small>Click "Yes" to grant access and configure permissions</small>
//                           </div>
//                         )}
//                       </CAccordionBody>
//                     </CAccordionItem>
//                   );
//                 })}
//               </CAccordion>
//             </div>

//             {/* ------------ Buttons ------------- */}
//             <FormButtons 
//               onCancel={handleCancel} 
//               submitLabel={isSubmitting ? (id ? 'Updating...' : 'Creating...') : undefined}
//               isSubmitting={isSubmitting}
//             />
//           </form>
//         </div>
//       </div>

//       {/* Permission Guide Modal */}
//       {renderPermissionGuideModal()}
//     </div>
//   );
// };

// export default CreateRoleWithHierarchy;



import React, { useState, useEffect, useMemo } from 'react';
import {
  CInputGroup,
  CInputGroupText,
  CFormInput,
  CButton,
  CFormCheck,
  CButtonGroup,
  CFormSwitch,
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
  CAccordion,
  CAccordionItem,
  CAccordionHeader,
  CAccordionBody,
  CSpinner,
  CAlert,
  CBadge,
  CCollapse,
  CCard,
  CCardBody,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilListRich, cilUser, cilCheck, cilX, cilWarning, cilInfo } from '@coreui/icons';
import { useNavigate, useParams } from 'react-router-dom';
import { showFormSubmitError, showFormSubmitToast } from 'src/utils/sweetAlerts';
import axiosInstance from 'src/axiosInstance';
import FormButtons from 'src/utils/FormButtons';
import { MODULES, PAGES } from 'src/utils/modulePermissions';
import {
  SUBSCRIPTION_PLANS,
  getSubscriptionPlan,
  isPageAllowedBySubscription,
} from 'src/utils/subscriptionPermissions'; // <- change to the actual path of your plan file
import '../../css/form.css';
import '../../css/table.css';

// Complete sidebar structure with all pages and their tabs
const sidebarStructure = {
  "Dashboard": {
    pages: [{
      name: "Dashboard",
      tabs: null
    }],
    availablePermissions: ["VIEW"]
  },
  "Purchase": {
    pages: [
      { name: "Stock Dashboard", tabs: null },
      { name: "Purchase Order Dashboard", tabs: null },
      { name: "Purchase Order Config", tabs: null },
      { name: "Purchase Config List", tabs: null },
      { name: "Inward Stock", tabs: null },
      { name: "Stock Alert", tabs: null },
      { 
        name: "Stock Verification", 
        tabs: ["PENDING VERIFICATION", "VERIFIED STOCK"]
      },
      { name: "Stock Transfer", tabs: null },
      { name: "Upload Challan", tabs: null },
      { name: "RTO Chassis", tabs: null }
    ],
    availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
  },
  "Sales": {
    pages: [
      { name: "New Booking", tabs: null },
      { 
        name: "All Booking", 
        tabs: ["PENDING APPROVALS", "APPROVED", "PENDING ALLOCATED", "ALLOCATED", "REJECTED DISCOUNT", "CANCELLED BOOKING", "REJECTED CANCELLED BOOKING", "REJECTED LIST"]
      },
      { name: "Self Insurance", tabs: null },
      { name: "Delivery Challan", tabs: null },
      { name: "GST Invoice", tabs: null },
      { name: "Helmet Invoice", tabs: null },
      { name: "Deal Form", tabs: null },
      { name: "Upload Deal Form & Delivery Challan", tabs: null },
      { name: "DUMMY Invoice", tabs: null }
    ],
    availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
  },
  "Sales Report": {
    pages: [
      { name: "Sales Dashboard", tabs: null },
      { name: "Claim Dashboard", tabs: null },
      { name: "Sales Detailed Report", tabs: null },
      { name: "Sales Person Wise", tabs: null },
      { name: "Periodic Report", tabs: null }
    ],
    availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
  },
  "Quotation": {
    pages: [
      { name: "Quotation", tabs: null }
    ],
    availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
  },
  "Account": {
    pages: [
      { name: "Dashboard", tabs: null },
      { name: "Claims", tabs: null },
      { 
        name: "Receipts", 
        tabs: ["CUSTOMER", "PAYMENT VERIFICATION", "COMPLETE PAYMENT", "PENDING LIST", "VERIFIED LIST"]
      },
      { name: "Receipts Dashboard", tabs: null },
      { name: "Report Dashboard", tabs: null },
      { name: "Report Disbursement", tabs: null },
      { name: "Debit Note", tabs: null },
      { name: "Refund", tabs: null },
      { 
        name: "Cancelled Booking", 
        tabs: ["PROCESS REFUND", "COMPLETED REFUND"]
      },
      { name: "All Receipts", tabs: null },
      { name: "Ledgers", tabs: null },
      { name: "Exchange Ledger", tabs: null },
      { 
        name: "Broker Payment Verification", 
        tabs: ["PENDING VERIFICATION", "VERIFIED PAYMENTS"]
      },
      { name: "Report", tabs: null },
      { name: "DP Receipt", tabs: null }
    ],
    availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
  },
  "Insurance": {
    pages: [
      { name: "Dashboard", tabs: null },
      { 
        name: "Insurance Details", 
        tabs: ["PENDING INSURANCE", "COMPLETE INSURANCE", "UPDATE LATER", "INSURANCE RENEWAL"]
      }
    ],
    availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
  },
  "RTO": {
    pages: [
      { name: "Dashboard", tabs: null },
      { 
        name: "Application", 
        tabs: ["RTO PENDING", "APPLIED FOR"]
      },
      { 
        name: "RTO Paper", 
        tabs: ["RTO PAPER PENDING", "COMPLETED"]
      },
      { 
        name: "RTO Tax", 
        tabs: ["RTO PENDING TAX", "TAX PAID"]
      },
      { 
        name: "HSRP Ordering", 
        tabs: ["RTO PENDING HSRP ORDERING", "COMPLETED HSRP ORDERING"]
      },
      { 
        name: "HSRP Installation", 
        tabs: ["RTO PENDING HSRP INSTALLATION", "COMPLETED HSRP INSTALLATION"]
      },
      { 
        name: "RC Confirmation", 
        tabs: ["RTO PENDING RC CONFIRMATION", "COMPLETED RC"]
      },
      { name: "HSRP Update On Vahan Portal", tabs: null },
      { name: "Report", tabs: null },
      { name: "RTO Invoice", tabs: null }
    ],
    availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
  },
  "Fund Management": {
    pages: [
      { name: "Cash Voucher", tabs: null },
      { name: "Contra Voucher", tabs: null },
      { 
        name: "Contra Approval", 
        tabs: ["PENDING APPROVAL", "COMPLETE REPORT", "REJECT REPORT"]
      },
      { name: "Workshop Cash Receipt", tabs: null },
      { name: "All Cash Receipt", tabs: null },
      { name: "Cash Book", tabs: null },
      { name: "Day Book", tabs: null },
      { name: "Report", tabs: null }
    ],
    availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
  },
  "Masters": {
    pages: [
      { name: "Location", tabs: null },
      { name: "Branch Audit List", tabs: null },
      { name: "Headers", tabs: null },
      { name: "Vehicles", tabs: null },
      { name: "Model Analytics", tabs: null },
      { name: "Minimum Booking Amount", tabs: null },
      { name: "Template List", tabs: null },
      { name: "Accessories", tabs: null },
      { name: "Colour", tabs: null },
      { name: "Documents", tabs: null },
      { name: "Wallpaper", tabs: null },
      { name: "Terms & Conditions", tabs: null },
      { name: "Offer", tabs: null },
      { name: "Attachments", tabs: null },
      { name: "Declaration", tabs: null },
      { name: "RTO", tabs: null },
      { name: "Financer", tabs: null },
      { name: "Finance Rates", tabs: null },
      { name: "Insurance Providers", tabs: null },
      { name: "Brokers", tabs: null },
      { name: "Broker Commission Range", tabs: null },
      { name: "Vertical Masters", tabs: null }
    ],
    availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
  },
  "BRANCH STOCK AUDIT": {
    pages: [
      { name: "Branch Stock Audit", tabs: null }
    ],
    availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
  },
  "Fund Master": {
    pages: [
      { name: "Cash Account Master", tabs: null },
      { name: "Bank Account Master", tabs: null },
      { name: "Payment Mode", tabs: null },
      { name: "Expense Master", tabs: null },
      { name: "Add Opening Balance", tabs: null }
    ],
    availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
  },
  "Accessories Billing": {
    pages: [
      { name: "Accessories Billing", tabs: null }
    ],
    availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
  },
  "Customers": {
    pages: [
      { name: "Customers", tabs: null }
    ],
    availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
  },
  "Subdealer": {
    pages: [
      { 
        name: "Subdealer Stock Audit", 
        tabs: ["SUBMITTED", "APPROVED", "REJECTED"]
      }
    ],
    availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
  },
  "Subdealer Master": {
    pages: [
      { name: "Subdealer List", tabs: null },
      { name: "Subdealer Audit List", tabs: null },
      { name: "Subdealer Commission", tabs: null },
      { name: "Calculate Commission", tabs: null }
    ],
    availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
  },
  "Subdealer Booking": {
    pages: [
      { name: "New Booking", tabs: null },
      { 
        name: "All Booking", 
        tabs: ["PENDING APPROVALS", "APPROVED", "PENDING ALLOCATED", "ALLOCATED"]
      },
      { name: "Delivery Challan", tabs: null }
    ],
    availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
  },
  "Subdealer Management": {
    pages: [
      { 
        name: "Subdealer Management", 
        tabs: ["REJECTED DISCOUNT", "CANCELLED BOOKING", "REJECTED CANCELLED BOOKING"]
      }
    ],
    availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
  },
  "Subdealer Account": {
    pages: [
      { name: "Add Balance", tabs: null },
      { name: "OnAccount Balance", tabs: null },
      { name: "Add Amount", tabs: null },
      { 
        name: "Finance Payment", 
        tabs: ["PENDING PAYMENT", "COMPLETE PAYMENT"]
      },
      { 
        name: "Payment Verification", 
        tabs: ["PAYMENT VERIFICATION", "VERIFIED LIST", "REJECTED LIST"] 
      },
      { name: "Subdealer Commission", tabs: null },
      { name: "Payment Summary", tabs: null },
      { 
        name: "Subdealer Ledger", 
        tabs: ["SUB DEALER", "SUB DEALER UTR"]
      },
      { name: "Customer Ledger", tabs: null },
      { 
        name: "Summary", 
        tabs: ["CUSTOMER", "SUB DEALER", "COMPLETE PAYMENT", "PENDING LIST"]
      }
    ],
    availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
  },
  "Subdealer Report": {
    pages: [
      { 
        name: "Subdealer Report", 
        tabs: ["Sales Report", "Outstanding Report", "Booking Report"]
      }
    ],
    availablePermissions: ["VIEW"]
  },
  "User Management": {
    pages: [
      { name: "Create Role", tabs: null },
      { name: "All Role", tabs: null },
      { name: "Add User", tabs: null },
      { name: "User List", tabs: null },
      { name: "Buffer Report", tabs: null },
      { name: "Manager Deviation", tabs: null }
    ],
    availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
  },
  // ===== NEW MODULES =====
  "IDT": {
    pages: [
      { name: "IDT List", tabs: null },
      { name: "IDT History", tabs: null },
      { name: "IDT Requests", tabs: null }
    ],
    availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
  },
  "Service Management": {
    pages: [
      { name: "Parts List", tabs: null },
      { name: "Labour List", tabs: null },
      { name: "Invoice List", tabs: null }
    ],
    availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
  },
  "HR Management": {
    pages: [
      { name: "Incentives List", tabs: null },
      { name: "Apply Incentive", tabs: null },
      { name: "Incentive Transactions", tabs: null }
    ],
    availablePermissions: ["CREATE", "UPDATE", "DELETE", "VIEW"]
  }
};

// Map sidebar module names to API module names (both formats)
const moduleNameMap = {
  "Dashboard": ["DASHBOARD"],
  "Purchase": ["PURCHASE"],
  "Sales": ["SALES"],
  "Sales Report": ["SALES REPORT", "SALES_REPORT"],
  "Quotation": ["QUOTATION"],
  "Account": ["ACCOUNT"],
  "Insurance": ["INSURANCE"],
  "RTO": ["RTO"],
  "Fund Management": ["FUND MANAGEMENT", "FUND_MANAGEMENT"],
  "Masters": ["MASTERS"],
  "BRANCH STOCK AUDIT": ["BRANCH STOCK AUDIT"],
  "Fund Master": ["FUND MASTER", "FUND_MASTER"],
  "Accessories Billing": ["ACCESSORIES BILLING", "ACCESSORIES_BILLING"],
  "Customers": ["CUSTOMERS"],
  "Subdealer": ["SUBDEALER"],
  "Subdealer Master": ["SUBDEALER MASTER", "SUBDEALER_MASTER"],
  "Subdealer Booking": ["SUBDEALER BOOKING", "SUBDEALER_BOOKING"],
  "Subdealer Management": ["SUBDEALER MANAGEMENT", "SUBDEALER_MANAGEMENT"],
  "Subdealer Account": ["SUBDEALER ACCOUNT", "SUBDEALER_ACCOUNT"],
  "Subdealer Report": ["SUBDEALER REPORT", "SUBDEALER_REPORT"],
  "User Management": ["USER MANAGEMENT", "USER_MANAGEMENT"],
  // ===== NEW MODULES MAPPINGS =====
  "IDT": ["STOCK MOVEMENT", "STOCK_MOVEMENT"],
  "Service Management": ["SERVICE MANAGEMENT", "SERVICE_MANAGEMENT"],
  "HR Management": ["HR MANAGEMENT", "HR_MANAGEMENT"]
};

// Permission label mapping for display only
const permissionLabelMap = {
  "CREATE": "Add",
  "VIEW": "View",
  "UPDATE": "Edit",
  "DELETE": "Delete"
};

// Tab permission label mapping - SAME AS PAGES
const tabPermissionLabelMap = {
  "CREATE": "Add",
  "VIEW": "View",
  "UPDATE": "Edit", 
  "DELETE": "Delete"
};

// Permission descriptions mapping
const permissionDescriptions = {
  "Purchase": {
    "Inward Stock": {
      "CREATE": "New Stock, Export Excel, Import Excel, Print QR",
      "VIEW": "Search",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Stock Verification": {
      "CREATE": "Verify",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Stock Transfer": {
      "CREATE": "Transfer",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Upload Challan": {
      "CREATE": "Upload",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "RTO Chassis": {
      "CREATE": "Download Template, Upload CSV, Export to Excel",
      "VIEW": "View Details, Filter by Batch",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    // New Purchase pages
    "Stock Dashboard": {
      "CREATE": "Create stock dashboard reports",
      "VIEW": "View stock dashboard analytics",
      "UPDATE": "Edit dashboard settings",
      "DELETE": "Delete dashboard reports"
    },
    "Purchase Order Dashboard": {
      "CREATE": "Create purchase order reports",
      "VIEW": "View purchase order analytics",
      "UPDATE": "Edit purchase order settings",
      "DELETE": "Delete purchase orders"
    },
    "Purchase Order Config": {
      "CREATE": "Create purchase order configurations",
      "VIEW": "View purchase order configurations",
      "UPDATE": "Edit purchase order configurations",
      "DELETE": "Delete purchase order configurations"
    },
    "Purchase Config List": {
      "VIEW": "View purchase configuration list",
      "UPDATE": "Edit purchase configurations",
      "DELETE": "Delete purchase configurations"
    },
    "Stock Alert": {
      "CREATE": "Set stock alerts",
      "VIEW": "View stock alerts",
      "UPDATE": "Edit stock alert thresholds",
      "DELETE": "Delete stock alerts"
    }
  },
  "Sales": {
    "New Booking": {
      "CREATE": "Create new bookings",
      "VIEW": "View booking form",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "All Booking": {
      "CREATE": "New Booking, Upload Finance, Upload KYC, Print, Approve Chassis, Reject Chassis, Back To Normal, Approve, Reject, Allocate Chassis",
      "VIEW": "View Booking, Available Documents, View Finance Letter, View KYC",
      "UPDATE": "Edit, Change Vehicle",
      "DELETE": "Delete"
    },
    "Self Insurance": {
      "CREATE": "Approve, Reject",
      "VIEW": "View Self Insurance",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Delivery Challan": {
      "CREATE": "Print",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "GST Invoice": {
      "CREATE": "Print, Clear",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Helmet Invoice": {
      "CREATE": "Print, Clear",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Deal Form": {
      "CREATE": "Print, Clear",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Upload Deal Form & Delivery Challan": {
      "CREATE": "Upload",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "DUMMY Invoice": {
      "CREATE": "Create dummy invoices for testing/training purposes",
      "VIEW": "View dummy invoices",
      "UPDATE": "Edit dummy invoice details",
      "DELETE": "Delete dummy invoices"
    }
  },
  "Sales Report": {
    "Sales Person Wise": {
      "VIEW": "Export to Excel"
    },
    "Periodic Report": {
      "VIEW": "Export to Excel"
    },
    // New Sales Report pages
    "Sales Dashboard": {
      "CREATE": "Create sales dashboard reports",
      "VIEW": "View sales dashboard analytics",
      "UPDATE": "Edit dashboard settings",
      "DELETE": "Delete dashboard reports"
    },
    "Claim Dashboard": {
      "CREATE": "Create claim reports",
      "VIEW": "View claim dashboard analytics",
      "UPDATE": "Edit claim settings",
      "DELETE": "Delete claim records"
    },
    "Sales Detailed Report": {
      "CREATE": "Generate detailed sales reports",
      "VIEW": "View detailed sales reports",
      "UPDATE": "Edit report parameters",
      "DELETE": "Delete report records"
    }
  },
  "Quotation": {
    "Quotation": {
      "CREATE": "New, Export Excel, Download",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    }
  },
  "Account": {
    "Dashboard": {
      "VIEW": "View account dashboard (overview, summary)"
    },
    "Receipts": {
      "CREATE": "Add Payment, Receipt, Verify",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Debit Note": {
      "CREATE": "Add",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Refund": {
      "CREATE": "Add",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Cancelled Booking": {
      "CREATE": "Process Refund",
      "VIEW": "View",
      "UPDATE": "edit",
      "DELETE": "Delete"
    },
    "All Receipts": {
      "VIEW": "View"
    },
    "Ledgers": {
      "VIEW": "View"
    },
    "Exchange Ledger": {
      "CREATE":"Add Payment",
      "VIEW": "View ledger, Search"
    },
    "Broker Payment Verification": {
      "CREATE": "Verify",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Report": {
      "VIEW": "Export to Excel"
    },
    "DP Receipt": {
      "CREATE": "Create DP receipts for down payment processing",
      "VIEW": "View DP receipts",
      "UPDATE": "Edit DP receipt details",
      "DELETE": "Delete DP receipts"
    },
    // New Account pages
    "Claims": {
      "CREATE": "Create new claims",
      "VIEW": "View claims",
      "UPDATE": "Edit claim details, Process claims",
      "DELETE": "Delete claims"
    },
    "Receipts Dashboard": {
      "CREATE": "Create receipt dashboard reports",
      "VIEW": "View receipt dashboard analytics",
      "UPDATE": "Edit dashboard settings",
      "DELETE": "Delete dashboard reports"
    },
    "Report Dashboard": {
      "CREATE": "Create financial report dashboards",
      "VIEW": "View financial report analytics",
      "UPDATE": "Edit report settings",
      "DELETE": "Delete report data"
    },
    "Report Disbursement": {
      "CREATE": "Create disbursement reports",
      "VIEW": "View disbursement reports",
      "UPDATE": "Edit disbursement settings",
      "DELETE": "Delete disbursement records"
    }
  },
  "Insurance": {
    "Dashboard": {
      "VIEW": "View insurance dashboard (overview, summary)"
    },
    "Insurance Details": {
      "CREATE": "Add",
      "VIEW": "View",
      "UPDATE": "Update",
      "DELETE": "Delete"
    }
  },
  "RTO": {
    "Dashboard": {
      "VIEW": "View RTO dashboard (overview, summary)"
    },
    "Application": {
      "CREATE": "Add Deviation, Update RTO Application",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "RTO Paper": {
      "CREATE": "Upload KYC",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "RTO Tax": {
      "CREATE": "Update",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "HSRP Ordering": {
      "CREATE": "Verify",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "HSRP Installation": {
      "CREATE": "Update",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "RC Confirmation": {
      "CREATE": "Update",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Report": {
      "VIEW": "Export"
    },
    "RTO Invoice": {
      "CREATE": "Generate and print RTO Invoice",
      "VIEW": "View RTO Invoice page and search by chassis number",
      "UPDATE": "Edit invoice details (if applicable)",
      "DELETE": "Delete invoice records (if applicable)"
    },
    "HSRP Update On Vahan Portal": {
      "CREATE": "Update HSRP status on Vahan Portal",
      "VIEW": "View HSRP update status",
      "UPDATE": "Edit HSRP details",
      "DELETE": "Delete HSRP records"
    }
  },
  "Fund Management": {
    "Cash Voucher": {
      "CREATE": "Save, Cancel",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Contra Voucher": {
      "CREATE": "Save, Cancel",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Contra Approval": {
      "CREATE": "Approve, Reject",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Workshop Cash Receipt": {
      "CREATE": "Save, Cancel",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "All Cash Receipt": {
      "VIEW": "View PDF"
    },
    "Cash Book": {
      "VIEW": "Search"
    },
    "Day Book": {
      "VIEW": "Search"
    },
    "Report": {
      "VIEW": "Export"
    }
  },
  "Masters": {
    "Location": {
      "CREATE": "New Branch, Deactivate",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Headers": {
      "CREATE": "New Header, Export Excel",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Vehicles": {
      "CREATE": "New Model, Import Excel, Mark as Inactive",
      "VIEW": "View, Filter",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Minimum Booking Amount": {
      "CREATE": "Set minimum booking amounts (configure)",
      "VIEW": "View booking amount settings",
      "UPDATE": "Edit booking amounts",
      "DELETE": "Delete amount settings"
    },
    "Template List": {
      "CREATE": "Add",
      "VIEW": "Preview",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Accessories": {
      "CREATE": "New Accessory, Part Number Status",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Colour": {
      "CREATE": "New Color",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Documents": {
      "CREATE": "New Document",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Terms & Conditions": {
      "CREATE": "New Condition",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Offer": {
      "CREATE": "New Offer",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Attachments": {
      "CREATE": "New Attachment, Documents",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Declaration": {
      "CREATE": "New Declaration, Deactivate",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "RTO": {
      "CREATE": "New RTO",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Financer": {
      "CREATE": "New Financer",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Finance Rates": {
      "CREATE": "New Rates",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Insurance Providers": {
      "CREATE": "New Provider",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Brokers": {
      "CREATE": "New Broker, OTP Required",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Broker Commission Range": {
      "CREATE": "New Range",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Vertical Masters": {
      "CREATE": "New Verticle Master, Mark as Inactive",
      "VIEW": "View, Filter",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    // New Masters pages
    "Model Analytics": {
      "CREATE": "Create model analytics reports",
      "VIEW": "View model analytics",
      "UPDATE": "Edit analytics settings",
      "DELETE": "Delete analytics data"
    },
    "Wallpaper": {
      "CREATE": "Upload new wallpaper",
      "VIEW": "View wallpapers",
      "UPDATE": "Edit wallpaper settings",
      "DELETE": "Delete wallpaper"
    }
  },
  "BRANCH STOCK AUDIT": {
    "Branch Stock Audit": {
      "CREATE": "Create new branch stock audits",
      "VIEW": "View branch stock audit list and details",
      "UPDATE": "Edit branch stock audit details, Approve/Reject audits",
      "DELETE": "Delete branch stock audit records"
    }
  },
  "Fund Master": {
    "Cash Account Master": {
      "CREATE": "New, Deactivate",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Bank Account Master": {
      "CREATE": "New, Deactivate",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Payment Mode": {
      "CREATE": "New",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Expense Master": {
      "CREATE": "New",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Add Opening Balance": {
      "CREATE": "New, Reset Balance",
      "VIEW": "View History",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    }
  },
  "Accessories Billing": {
    "Accessories Billing": {
      "CREATE": "Save, Cancel",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    }
  },
  "Customers": {
    "Customers": {
      "CREATE": "New Customer",
      "VIEW": "View Ledger",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    }
  },
  "Subdealer": {
    "Subdealer Stock Audit": {
      "CREATE": "New Audit Schedule",
      "VIEW": "Filter",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    }
  },
  "Subdealer Master": {
    "Subdealer List": {
      "CREATE": "New Subdealer, Apply Penalty, Deactivate",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Subdealer Audit List": {
      "CREATE": "New Audit Schedule, Deactivate",
      "VIEW": "Filter",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Subdealer Commission": {
      "CREATE": "Add, Date Range, Import, Export",
      "VIEW": "Filter",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Calculate Commission": {
      "CREATE": "Generate Report",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    }
  },
  "Subdealer Booking": {
    "New Booking": {
      "CREATE": "New Booking",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Cancel"
    },
    "All Booking": {
      "CREATE": "Upload KYC, Print, Allocate Chassis, Change Vehicle",
      "VIEW": "View Booking, Available Documents, View Finance Letter",
      "UPDATE": "Edit",
      "DELETE": "Delete booking records"
    },
    "Delivery Challan": {
      "CREATE": "Generate delivery challans for subdealers",
      "VIEW": "View subdealer challan history",
      "UPDATE": "Edit challan details",
      "DELETE": "Delete challan records"
    }
  },
  "Subdealer Management": {
    "Subdealer Management": {
      "CREATE": "Approve, Reject, Back to Normal",
      "VIEW": "View subdealer management console",
      "UPDATE": "Edit management settings",
      "DELETE": "Delete management records"
    }
  },
  "Subdealer Account": {
    "Add Balance": {
      "CREATE": "Add",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "OnAccount Balance": {
      "CREATE":"New Balance",
      "VIEW": "View Ledger on-account balances"
    },
    "Add Amount": {
      "CREATE": "Save, Cancel",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Finance Payment": {
      "CREATE": "Add",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Payment Verification": {
      "CREATE": "Verify, Reject",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Subdealer Commission": {
      "CREATE": "Save, Cancel",
      "VIEW": "View commission records",
      "UPDATE": "Edit commission details",
      "DELETE": "Delete commission records"
    },
    "Payment Summary": {
      "VIEW": "Generate Receipt"
    },
    "Subdealer Ledger": {
      "VIEW": "View Ledger"
    },
    "Customer Ledger": {
      "VIEW": "View Ledger"
    },
    "Summary": {
      "VIEW": "View"
    }
  },
  "Subdealer Report": {
    "Subdealer Report": {
      "VIEW": "Export Sales Report, Outstanding Report, and Booking Report for subdealers. Allows viewing and exporting subdealer-wise reports including sales, outstanding, and booking data across different date ranges."
    }
  },
  "User Management": {
    "Create Role": {
      "CREATE": "Save, Cancel",
      "VIEW": "View role creation interface",
      "UPDATE": "Edit role during creation",
      "DELETE": "Cancel role creation"
    },
    "All Role": {
      "CREATE": "New Role",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Add User": {
      "CREATE": "Save, Cancel",
      "VIEW": "View user addition interface",
      "UPDATE": "Edit user during creation",
      "DELETE": "Cancel user addition"
    },
    "User List": {
      "CREATE": "New User",
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    },
    "Buffer Report": {
      "VIEW": "View buffer reports"
    },
    "Manager Deviation": {
      "VIEW": "View",
      "UPDATE": "Edit",
      "DELETE": "Delete"
    }
  },
  // ===== NEW MODULES PERMISSION DESCRIPTIONS =====
  "IDT": {
    "IDT List": {
      "CREATE": "Create new IDT (Inter-Dealer Transfer) requests",
      "VIEW": "View IDT list and details",
      "UPDATE": "Edit IDT details",
      "DELETE": "Delete IDT records"
    },
    "IDT History": {
      "VIEW": "View IDT history and audit trail",
      "UPDATE": "Update IDT history records",
      "DELETE": "Delete history records"
    },
    "IDT Requests": {
      "CREATE": "Create new IDT requests",
      "VIEW": "View pending IDT requests",
      "UPDATE": "Approve/Reject IDT requests",
      "DELETE": "Delete IDT requests"
    }
  },
  "Service Management": {
    "Parts List": {
      "CREATE": "Add new parts, Import parts",
      "VIEW": "View parts list",
      "UPDATE": "Edit part details",
      "DELETE": "Delete parts"
    },
    "Labour List": {
      "CREATE": "Add new labour charges",
      "VIEW": "View labour list",
      "UPDATE": "Edit labour charges",
      "DELETE": "Delete labour records"
    },
    "Invoice List": {
      "CREATE": "Create service invoices",
      "VIEW": "View service invoices",
      "UPDATE": "Edit invoice details",
      "DELETE": "Delete service invoices"
    }
  },
  "HR Management": {
    "Incentives List": {
      "VIEW": "View incentives list",
      "UPDATE": "Edit incentive details",
      "DELETE": "Delete incentive records"
    },
    "Apply Incentive": {
      "CREATE": "Apply new incentives for employees",
      "VIEW": "View incentive application form",
      "UPDATE": "Edit incentive applications",
      "DELETE": "Delete incentive applications"
    },
    "Incentive Transactions": {
      "VIEW": "View all incentive transactions",
      "UPDATE": "Update transaction status",
      "DELETE": "Delete transaction records"
    }
  }
};

// Helper to normalize tab names
const normalizeTabName = (tabName) => {
  if (!tabName) return '';
  return tabName.trim().toUpperCase();
};

// Helper function to get display label for permission based on context
const getPermissionDisplayLabel = (permission, isTab = false) => {
  // Use the same labels for both pages and tabs
  return permissionLabelMap[permission] || permission;
};

// Helper to get permission description
const getPermissionDescription = (module, page, permission) => {
  if (permissionDescriptions[module] && 
      permissionDescriptions[module][page] && 
      permissionDescriptions[module][page][permission]) {
    return permissionDescriptions[module][page][permission];
  }
  return "No description available";
};

// ===== SUBSCRIPTION PLAN HELPERS =====
const normKey = (s) => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');

// sidebar header name -> MODULES key value
const findModuleKey = (mainHeader) => {
  const target = normKey(mainHeader);
  for (const [k, v] of Object.entries(MODULES)) {
    if (normKey(v) === target || normKey(k) === target) return v;
  }
  return null;
};

// sidebar page name -> PAGES key value(s)
const findPageKeys = (pageName) => {
  const target = normKey(pageName);
  const matches = [];
  Object.values(PAGES).forEach((group) => {
    if (group && typeof group === 'object') {
      Object.entries(group).forEach(([k, v]) => {
        if (normKey(v) === target || normKey(k) === target) matches.push(v);
      });
    }
  });
  return matches;
};

const isSidebarPageAllowed = (plan, mainHeader, pageName) => {
  if (plan !== SUBSCRIPTION_PLANS.BASIC) return true;
  const moduleKey = findModuleKey(mainHeader);
  if (!moduleKey) return false; // module not part of BASIC
  const candidates = findPageKeys(pageName);
  if (candidates.length === 0) {
    return isPageAllowedBySubscription(plan, moduleKey, pageName);
  }
  return candidates.some((pk) => isPageAllowedBySubscription(plan, moduleKey, pk));
};

const getVisibleSidebar = (plan) => {
  if (plan !== SUBSCRIPTION_PLANS.BASIC) return sidebarStructure;
  const result = {};
  Object.entries(sidebarStructure).forEach(([mainHeader, cfg]) => {
    const pages = cfg.pages.filter((p) => isSidebarPageAllowed(plan, mainHeader, p.name));
    if (pages.length > 0) result[mainHeader] = { ...cfg, pages };
  });
  return result;
};

// Error handling utility function
const handleApiError = (error, context = 'Operation') => {
  console.error(`${context} error:`, error);
  
  let errorMessage = 'An unexpected error occurred';
  
  if (error.response) {
    // Server responded with error status
    const { data, status } = error.response;
    
    if (data && data.message) {
      errorMessage = data.message;
    } else if (status === 401) {
      errorMessage = 'Authentication failed. Please login again.';
    } else if (status === 403) {
      errorMessage = 'You do not have permission to perform this action.';
    } else if (status === 404) {
      errorMessage = 'Resource not found.';
    } else if (status >= 500) {
      errorMessage = 'Server error. Please try again later.';
    } else {
      errorMessage = `Request failed with status ${status}`;
    }
  } else if (error.request) {
    // Request made but no response
    errorMessage = 'Network error. Please check your connection.';
  } else {
    // Something else happened
    errorMessage = error.message || errorMessage;
  }
  
  return errorMessage;
};

const CreateRoleWithHierarchy = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    is_active: true
  });

  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState(null);
  const [errors, setErrors] = useState({});
  const [activeModule, setActiveModule] = useState(null);
  const [expandedPages, setExpandedPages] = useState({});
  const [pagePermissions, setPagePermissions] = useState({});
  const [tabPermissions, setTabPermissions] = useState({});
  const [mainHeaderAccess, setMainHeaderAccess] = useState({});
  const [permissionsList, setPermissionsList] = useState([]);
  const [permissionsLoading, setPermissionsLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);
  const [showPermissionGuide, setShowPermissionGuide] = useState(false);
  const [subscriptionPlan, setSubscriptionPlan] = useState(SUBSCRIPTION_PLANS.BASIC); // safe default
  const [planLoading, setPlanLoading] = useState(true);

  // Sidebar filtered by the tenant's subscription plan (BASIC => limited pages)
  const activeSidebar = useMemo(() => getVisibleSidebar(subscriptionPlan), [subscriptionPlan]);

  useEffect(() => {
    fetchSubscriptionPlan();
    fetchPermissions();
  }, []);

  useEffect(() => {
    if (permissionsList.length > 0) {
      if (id) {
        fetchRole(id);
      } else {
        initializeEmptyPermissions();
        setLoading(false);
      }
    }
  }, [id, permissionsList]);

  const showErrorAlert = (errorMessage, context = 'Error') => {
    setApiError({
      message: errorMessage,
      context: context,
      timestamp: new Date().toISOString()
    });
    
    // Auto-clear after 10 seconds
    setTimeout(() => {
      setApiError(null);
    }, 10000);
  };

  // Fetch subscription plan from /auth/me
  const fetchSubscriptionPlan = async () => {
    try {
      setPlanLoading(true);
      const res = await axiosInstance.get('/auth/me');
      const meData = res.data?.data ?? res.data;
      setSubscriptionPlan(getSubscriptionPlan(meData));
    } catch (error) {
      // on failure fall back to BASIC (most restrictive)
      setSubscriptionPlan(SUBSCRIPTION_PLANS.BASIC);
      console.error('Failed to fetch subscription plan', error);
    } finally {
      setPlanLoading(false);
    }
  };

  const fetchPermissions = async () => {
    try {
      setPermissionsLoading(true);
      const res = await axiosInstance.get('/roles/permissions');
      setPermissionsList(res.data.data || []);
      setPermissionsLoading(false);
    } catch (error) {
      const errorMessage = handleApiError(error, 'Fetch Permissions');
      showErrorAlert(errorMessage, 'Permissions Load Error');
      setFetchError(errorMessage);
      setPermissionsLoading(false);
    }
  };

  // NOTE: initialisation/loading below intentionally uses the FULL sidebarStructure.
  // Display and payload generation use activeSidebar (plan-filtered).
  const initializeEmptyPermissions = () => {
    try {
      const initialMainHeaderAccess = {};
      const initialPagePermissions = {};
      const initialTabPermissions = {};

      Object.keys(sidebarStructure).forEach(mainHeader => {
        initialMainHeaderAccess[mainHeader] = false;
        
        const headerPages = sidebarStructure[mainHeader].pages;
        headerPages.forEach(page => {
          const pageKey = `${mainHeader}_${page.name}`;
          
          // Initialize page permissions
          initialPagePermissions[pageKey] = {};
          sidebarStructure[mainHeader].availablePermissions.forEach(permType => {
            initialPagePermissions[pageKey][permType] = false;
          });
          
          // Initialize tab permissions if page has tabs
          if (page.tabs && page.tabs.length > 0) {
            page.tabs.forEach(tab => {
              const tabKey = `${mainHeader}_${page.name}_${tab}`;
              initialTabPermissions[tabKey] = {};
              
              sidebarStructure[mainHeader].availablePermissions.forEach(permType => {
                initialTabPermissions[tabKey][permType] = false;
              });
            });
          }
        });
      });

      setMainHeaderAccess(initialMainHeaderAccess);
      setPagePermissions(initialPagePermissions);
      setTabPermissions(initialTabPermissions);
    } catch (error) {
      console.error('Error initializing permissions:', error);
      showErrorAlert('Failed to initialize permissions. Please refresh the page.', 'Initialization Error');
    }
  };

  const fetchRole = async (roleId) => {
    try {
      setLoading(true);
      const res = await axiosInstance.get(`/roles/${roleId}`);
      const roleData = res.data.data;

      if (!roleData) {
        throw new Error('Role data not found');
      }

      // Set form data
      setFormData({
        name: roleData.name || '',
        description: roleData.description || '',
        is_active: roleData.is_active !== undefined ? roleData.is_active : true
      });

      // Initialize empty permissions first
      initializeEmptyPermissions();

      // Process moduleAccess (convert from uppercase to display format)
      const newMainHeaderAccess = { ...mainHeaderAccess };
      if (roleData.moduleAccess) {
        console.log('moduleAccess from API:', roleData.moduleAccess);
        Object.keys(roleData.moduleAccess).forEach(apiModuleName => {
          try {
            // Find the display main header name
            const mainHeader = Object.keys(moduleNameMap).find(key => {
              const variants = moduleNameMap[key];
              return variants && variants.some(variant => 
                variant.toUpperCase() === apiModuleName.toUpperCase()
              );
            }) || Object.keys(sidebarStructure).find(key => 
              key.toUpperCase() === apiModuleName.toUpperCase()
            );
            
            if (mainHeader && sidebarStructure[mainHeader]) {
              newMainHeaderAccess[mainHeader] = roleData.moduleAccess[apiModuleName];
            }
          } catch (error) {
            console.error(`Error processing module ${apiModuleName}:`, error);
          }
        });
      }
      setMainHeaderAccess(newMainHeaderAccess);

      // Process pageAccess
      if (roleData.pageAccess) {
        console.log('pageAccess from API:', roleData.pageAccess);
        const newPagePermissions = { ...pagePermissions };
        Object.keys(roleData.pageAccess).forEach(apiModuleName => {
          try {
            const mainHeader = findMainHeaderByModule(apiModuleName);
            if (!mainHeader || !newMainHeaderAccess[mainHeader]) return;
            
            Object.keys(roleData.pageAccess[apiModuleName]).forEach(pageName => {
              const pageKey = `${mainHeader}_${pageName}`;
              const permissions = roleData.pageAccess[apiModuleName][pageName];
              
              if (!newPagePermissions[pageKey]) {
                newPagePermissions[pageKey] = {};
              }
              
              if (Array.isArray(permissions)) {
                permissions.forEach(perm => {
                  const permKey = perm.toUpperCase() === 'ADD' ? 'CREATE' : perm.toUpperCase();
                  newPagePermissions[pageKey][permKey] = true;
                });
              }
            });
          } catch (error) {
            console.error(`Error processing page access for module ${apiModuleName}:`, error);
          }
        });
        setPagePermissions(newPagePermissions);
      }

      // Process tabAccess
      if (roleData.tabAccess) {
        console.log('=== DEBUG: Processing tabAccess ===');
        console.log('Raw tabAccess from API:', roleData.tabAccess);
        
        const newTabPermissions = { ...tabPermissions };
        Object.keys(roleData.tabAccess).forEach(apiModuleName => {
          try {
            const mainHeader = findMainHeaderByModule(apiModuleName);
            console.log(`Processing module: ${apiModuleName} -> ${mainHeader}`);
            
            if (!mainHeader || !newMainHeaderAccess[mainHeader]) {
              console.log(`Skipping module ${apiModuleName} - no mainHeader or no access`);
              return;
            }
            
            Object.keys(roleData.tabAccess[apiModuleName]).forEach(pageName => {
              console.log(`  Processing page: ${pageName}`);
              Object.keys(roleData.tabAccess[apiModuleName][pageName]).forEach(tabName => {
                console.log(`    Processing tab: ${tabName}`);
                
                // Find the page config in sidebarStructure
                const pageConfig = sidebarStructure[mainHeader]?.pages?.find(p => p.name === pageName);
                if (!pageConfig) {
                  console.log(`    Page ${pageName} not found in sidebarStructure`);
                  return;
                }
                
                // Check if this exact tab exists in sidebarStructure (case-insensitive)
                let matchingTab = null;
                if (pageConfig.tabs && pageConfig.tabs.length > 0) {
                  matchingTab = pageConfig.tabs.find(tab => 
                    tab.toUpperCase() === tabName.toUpperCase()
                  );
                  
                  if (!matchingTab) {
                    // Try fuzzy matching for common variations
                    const fuzzyMatches = {
                      'PENDING APPROVALS': 'PENDING APPROVALS',
                      'PENDING APPROVAL': 'PENDING APPROVALS',
                      'APPROVED': 'APPROVED',
                      'PENDING ALLOCATED': 'PENDING ALLOCATED',
                      'ALLOCATED': 'ALLOCATED',
                      'REJECTED DISCOUNT': 'REJECTED DISCOUNT',
                      'CANCELLED BOOKING': 'CANCELLED BOOKING',
                      'REJECTED CANCELLED BOOKING': 'REJECTED CANCELLED BOOKING',
                      'REJECTED LIST': 'REJECTED LIST',
                      'SUBMITTED': 'SUBMITTED',
                      'REJECTED': 'REJECTED'
                    };
                    
                    const upperTabName = tabName.toUpperCase();
                    if (fuzzyMatches[upperTabName]) {
                      matchingTab = fuzzyMatches[upperTabName];
                      console.log(`    Using fuzzy match: ${tabName} -> ${matchingTab}`);
                    }
                  }
                }
                
                if (matchingTab) {
                  const tabKey = `${mainHeader}_${pageName}_${matchingTab}`;
                  const permissions = roleData.tabAccess[apiModuleName][pageName][tabName];
                  
                  if (!newTabPermissions[tabKey]) {
                    newTabPermissions[tabKey] = {};
                  }
                  
                  if (Array.isArray(permissions)) {
                    permissions.forEach(perm => {
                      const permKey = perm.toUpperCase() === 'ADD' ? 'CREATE' : perm.toUpperCase();
                      newTabPermissions[tabKey][permKey] = true;
                    });
                  }
                  
                  console.log(`    Set permissions for ${tabKey}:`, permissions);
                } else {
                  console.log(`    No matching tab found for ${tabName} in page ${pageName}`);
                }
              });
            });
          } catch (error) {
            console.error(`Error processing tab access for module ${apiModuleName}:`, error);
          }
        });
        
        console.log('Final tabPermissions after processing:', newTabPermissions);
        setTabPermissions(newTabPermissions);
      }

      setLoading(false);
    } catch (error) {
      const errorMessage = handleApiError(error, 'Fetch Role');
      showErrorAlert(errorMessage, 'Role Fetch Error');
      setFetchError(errorMessage);
      setLoading(false);
    }
  };

  // Helper to find main header by module name
  const findMainHeaderByModule = (moduleName) => {
    if (!moduleName) return null;
    
    try {
      const moduleUpper = moduleName.toUpperCase();
      for (const [mainHeader, moduleVariants] of Object.entries(moduleNameMap)) {
        if (moduleVariants.some(variant => variant.toUpperCase() === moduleUpper)) {
          return mainHeader;
        }
      }
      
      // If not found, try direct match with module name
      for (const mainHeader of Object.keys(sidebarStructure)) {
        if (mainHeader.toUpperCase() === moduleUpper) {
          return mainHeader;
        }
      }
      
      return null;
    } catch (error) {
      console.error('Error finding main header:', error);
      return null;
    }
  };

  const handleChange = (e) => {
    try {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
      setErrors((prev) => ({ ...prev, [name]: '' }));
    } catch (error) {
      console.error('Error handling form change:', error);
    }
  };

  const togglePageExpansion = (pageKey) => {
    try {
      setExpandedPages(prev => ({
        ...prev,
        [pageKey]: !prev[pageKey]
      }));
    } catch (error) {
      console.error('Error toggling page expansion:', error);
    }
  };

  const handleMainHeaderAccessChange = (mainHeader, hasAccess) => {
    try {
      setMainHeaderAccess(prev => ({
        ...prev,
        [mainHeader]: hasAccess
      }));

      // If access is removed, clear all permissions for pages and tabs in this header
      if (!hasAccess) {
        const newPagePermissions = { ...pagePermissions };
        const newTabPermissions = { ...tabPermissions };
        
        sidebarStructure[mainHeader].pages.forEach(page => {
          const pageKey = `${mainHeader}_${page.name}`;
          const perms = {};
          sidebarStructure[mainHeader].availablePermissions.forEach(perm => {
            perms[perm] = false;
          });
          newPagePermissions[pageKey] = perms;
          
          // Clear tab permissions
          if (page.tabs && page.tabs.length > 0) {
            page.tabs.forEach(tab => {
              const tabKey = `${mainHeader}_${page.name}_${tab}`;
              const tabPerms = {};
              sidebarStructure[mainHeader].availablePermissions.forEach(perm => {
                tabPerms[perm] = false;
              });
              newTabPermissions[tabKey] = tabPerms;
            });
          }
        });
        
        setPagePermissions(newPagePermissions);
        setTabPermissions(newTabPermissions);
      }
    } catch (error) {
      console.error('Error handling main header access change:', error);
      showErrorAlert('Failed to update access. Please try again.', 'Access Control Error');
    }
  };

  const handlePagePermissionChange = (mainHeader, page, permissionType, value) => {
    try {
      const pageKey = `${mainHeader}_${page}`;
      setPagePermissions(prev => ({
        ...prev,
        [pageKey]: {
          ...prev[pageKey],
          [permissionType]: value
        }
      }));
    } catch (error) {
      console.error('Error handling page permission change:', error);
    }
  };

  const handleTabPermissionChange = (mainHeader, page, tab, permissionType, value) => {
    try {
      const tabKey = `${mainHeader}_${page}_${tab}`;
      setTabPermissions(prev => ({
        ...prev,
        [tabKey]: {
          ...prev[tabKey],
          [permissionType]: value
        }
      }));
    } catch (error) {
      console.error('Error handling tab permission change:', error);
    }
  };

  const handleSelectAllPagePermissions = (mainHeader, page) => {
    try {
      const pageKey = `${mainHeader}_${page}`;
      const availablePermissions = sidebarStructure[mainHeader].availablePermissions;
      
      // Select all permissions that exist in the API
      const newPerms = {};
      availablePermissions.forEach(perm => {
        const exists = checkPermissionExists(mainHeader, page, perm, null);
        newPerms[perm] = exists; // Set to true if permission exists
      });
      
      setPagePermissions(prev => ({
        ...prev,
        [pageKey]: newPerms
      }));
    } catch (error) {
      console.error('Error selecting all page permissions:', error);
    }
  };

  const handleClearAllPagePermissions = (mainHeader, page) => {
    try {
      const pageKey = `${mainHeader}_${page}`;
      setPagePermissions(prev => ({
        ...prev,
        [pageKey]: sidebarStructure[mainHeader].availablePermissions.reduce((acc, perm) => {
          acc[perm] = false;
          return acc;
        }, {})
      }));
    } catch (error) {
      console.error('Error clearing all page permissions:', error);
    }
  };

  const handleSelectAllTabPermissions = (mainHeader, page, tab) => {
    try {
      const tabKey = `${mainHeader}_${page}_${tab}`;
      const availablePermissions = sidebarStructure[mainHeader].availablePermissions;
      
      // Select all permissions that exist in the API for this tab
      const newPerms = {};
      availablePermissions.forEach(perm => {
        const exists = checkPermissionExists(mainHeader, page, perm, tab);
        newPerms[perm] = exists; // Set to true if permission exists
      });
      
      setTabPermissions(prev => ({
        ...prev,
        [tabKey]: newPerms
      }));
    } catch (error) {
      console.error('Error selecting all tab permissions:', error);
    }
  };

  const handleClearAllTabPermissions = (mainHeader, page, tab) => {
    try {
      const tabKey = `${mainHeader}_${page}_${tab}`;
      setTabPermissions(prev => ({
        ...prev,
        [tabKey]: sidebarStructure[mainHeader].availablePermissions.reduce((acc, perm) => {
          acc[perm] = false;
          return acc;
        }, {})
      }));
    } catch (error) {
      console.error('Error clearing all tab permissions:', error);
    }
  };

  const validate = () => {
    try {
      const { name } = formData;
      const errs = {};

      if (!name.trim()) errs.name = 'Role name is required';

      setErrors(errs);
      return Object.keys(errs).length === 0;
    } catch (error) {
      console.error('Validation error:', error);
      showErrorAlert('Form validation failed. Please check your inputs.', 'Validation Error');
      return false;
    }
  };

  const generatePayload = () => {
    try {
      const payload = {
        name: formData.name,
        description: formData.description,
        is_active: formData.is_active,
        moduleAccess: {},
        pageAccess: {},
        tabAccess: {},
        permissions: []
      };

      // Helper function to convert main header to API module name format
      const getApiModuleName = (mainHeader) => {
        // Use the first variant from moduleNameMap, or convert to uppercase
        const variants = moduleNameMap[mainHeader];
        if (variants && variants.length > 0) {
          // Return the first variant in uppercase (as per your API example)
          return variants[0].toUpperCase();
        }
        // Fallback: convert to uppercase
        return mainHeader.toUpperCase();
      };

      // Build moduleAccess, pageAccess, tabAccess and permissions
      // Only modules/pages allowed by the subscription plan are included (activeSidebar)
      Object.keys(activeSidebar).forEach(mainHeader => {
        const hasAccess = mainHeaderAccess[mainHeader] || false;
        const apiModuleName = getApiModuleName(mainHeader);
        
        // Set module access (uppercase keys)
        payload.moduleAccess[apiModuleName] = hasAccess;
        
        if (hasAccess) {
          // Initialize page access for this module
          payload.pageAccess[apiModuleName] = {};
          payload.tabAccess[apiModuleName] = {};
          
          activeSidebar[mainHeader].pages.forEach(page => {
            const pageKey = `${mainHeader}_${page.name}`;
            const pagePerms = pagePermissions[pageKey] || {};
            
            // Get selected permissions for this page
            const selectedPagePermissions = [];
            activeSidebar[mainHeader].availablePermissions.forEach(permType => {
              if (pagePerms[permType]) {
                selectedPagePermissions.push(permType.toUpperCase());
              }
            });
            
            // Add to pageAccess if there are selected permissions
            if (selectedPagePermissions.length > 0) {
              payload.pageAccess[apiModuleName][page.name] = selectedPagePermissions;
            }
            
            // Check for tab permissions
            if (page.tabs && page.tabs.length > 0) {
              // Initialize tab access for this page
              payload.tabAccess[apiModuleName][page.name] = {};
              
              page.tabs.forEach(tab => {
                const tabKey = `${mainHeader}_${page.name}_${tab}`;
                const tabPerms = tabPermissions[tabKey] || {};
                
                // Get selected permissions for this tab
                const selectedTabPermissions = [];
                activeSidebar[mainHeader].availablePermissions.forEach(permType => {
                  if (tabPerms[permType]) {
                    selectedTabPermissions.push(permType.toUpperCase());
                  }
                });
                
                // Add to tabAccess if there are selected permissions
                if (selectedTabPermissions.length > 0) {
                  payload.tabAccess[apiModuleName][page.name][tab] = selectedTabPermissions;
                }
                
                // Add to permissions array for each selected tab permission
                selectedTabPermissions.forEach(permType => {
                  if (checkPermissionExists(mainHeader, page.name, permType, tab)) {
                    payload.permissions.push({
                      module: apiModuleName,
                      page: page.name,
                      tab: tab,
                      action: permType.toUpperCase()
                    });
                  }
                });
              });
              
              // Remove empty tab access objects
              if (Object.keys(payload.tabAccess[apiModuleName][page.name]).length === 0) {
                delete payload.tabAccess[apiModuleName][page.name];
              }
            } else {
              // No tabs - add page-level permissions to permissions array
              selectedPagePermissions.forEach(permType => {
                if (checkPermissionExists(mainHeader, page.name, permType, null)) {
                  payload.permissions.push({
                    module: apiModuleName,
                    page: page.name,
                    action: permType.toUpperCase()
                  });
                }
              });
            }
          });
          
          // Remove empty module entries
          if (Object.keys(payload.pageAccess[apiModuleName]).length === 0) {
            delete payload.pageAccess[apiModuleName];
          }
          if (Object.keys(payload.tabAccess[apiModuleName]).length === 0) {
            delete payload.tabAccess[apiModuleName];
          }
        }
      });

      console.log('Generated Payload:', payload);
      return payload;
    } catch (error) {
      console.error('Error generating payload:', error);
      showErrorAlert('Failed to generate form data. Please try again.', 'Data Generation Error');
      return null;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = generatePayload();
    if (!payload) return;
    
    setIsSubmitting(true);
    
    try {
      if (id) {
        await axiosInstance.put(`/roles/${id}`, payload);
        await showFormSubmitToast('Role updated successfully!', () => navigate('/roles/all-role'));
      } else {
        await axiosInstance.post('/roles', payload);
        await showFormSubmitToast('Role created successfully!', () => navigate('/roles/all-role'));
      }
    } catch (error) {
      const errorMessage = handleApiError(error, 'Save Role');
      showErrorAlert(errorMessage, 'Save Error');
      showFormSubmitError(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => navigate('/roles/all-role');

  // Check if a permission exists in the API
  const checkPermissionExists = (mainHeader, page, permissionType, tab = null) => {
    try {
      const apiModuleNames = moduleNameMap[mainHeader];
      if (!apiModuleNames || !apiModuleNames.length) return false;
      
      // Try to find permission with any of the module name variants
      return permissionsList.some(perm => 
        apiModuleNames.some(apiModuleName => 
          perm.module.toUpperCase() === apiModuleName.toUpperCase()
        ) && 
        perm.page === page && 
        perm.action === permissionType.toUpperCase() &&
        ((tab === null && !perm.tab) || (tab !== null && perm.tab === tab))
      );
    } catch (error) {
      console.error('Error checking permission existence:', error);
      return false;
    }
  };

  // Get all tab permissions that exist in API for a page
  const getAvailableTabsForPage = (mainHeader, page) => {
    try {
      const apiModuleNames = moduleNameMap[mainHeader];
      if (!apiModuleNames || !apiModuleNames.length) return [];
      
      const tabs = new Set();
      
      // First, check permissionsList for tabs
      permissionsList.forEach(perm => {
        if (apiModuleNames.some(apiModuleName => 
          perm.module.toUpperCase() === apiModuleName.toUpperCase()
        ) && 
        perm.page === page && 
        perm.tab) {
          tabs.add(perm.tab);
        }
      });
      
      // Also check sidebarStructure for tabs defined there
      // This ensures tabs like "INSURANCE RENEWAL" show up even if not in API yet
      const pageConfig = sidebarStructure[mainHeader]?.pages?.find(p => p.name === page);
      if (pageConfig?.tabs) {
        pageConfig.tabs.forEach(tab => {
          // For Insurance Renewal, always show it if it's defined in sidebar
          if (mainHeader === "Insurance" && page === "Insurance Details" && 
              (tab === "INSURANCE RENEWAL" || tab === "INSURANCE_RENEWAL")) {
            tabs.add(tab);
          }
        });
      }
      
      return Array.from(tabs);
    } catch (error) {
      console.error('Error getting available tabs:', error);
      return [];
    }
  };

  // Render permission guide modal (plan-aware)
  const renderPermissionGuideModal = () => {
    return (
      <CModal 
        visible={showPermissionGuide} 
        onClose={() => setShowPermissionGuide(false)}
        size="xl"
        scrollable
      >
        <CModalHeader>
          <CModalTitle>Permissions Guide - What Each Permission Allows</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <div className="permission-guide-container">
            {Object.keys(activeSidebar)
              .filter(module => module !== "Dashboard")
              .map((module) => (
                <div key={module} className="mb-4">
                  <h5 className="text-primary mb-3">{module}</h5>
                  {activeSidebar[module].pages.map((page) => (
                    <CCard key={page.name} className="mb-3">
                      <CCardBody>
                        <h6 className="mb-3">{page.name}</h6>
                        <div className="row">
                          {activeSidebar[module].availablePermissions.map((permission) => {
                            const description = getPermissionDescription(module, page.name, permission);
                            return (
                              <div key={permission} className="col-md-6 mb-2">
                                <div className="d-flex align-items-start">
                                  <CBadge 
                                    color={
                                      permission === "CREATE" ? "success" :
                                      permission === "VIEW" ? "info" :
                                      permission === "UPDATE" ? "warning" :
                                      "danger"
                                    }
                                    className="me-2"
                                    style={{ minWidth: '70px' }}
                                  >
                                    {permissionLabelMap[permission] || permission}
                                  </CBadge>
                                  <div>
                                    <strong>{getPermissionDisplayLabel(permission, false)}</strong>
                                    <div className="text-muted small">{description}</div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        
                        {/* Tab permissions if available */}
                        {page.tabs && page.tabs.length > 0 && (
                          <div className="mt-3">
                            <div className="text-muted small mb-2">Available tabs for this page:</div>
                            <div className="d-flex flex-wrap gap-2">
                              {page.tabs.map((tab) => (
                                <CBadge key={tab} color="secondary" className="px-2 py-1">
                                  {tab}
                                </CBadge>
                              ))}
                            </div>
                            <div className="text-muted small mt-2">
                              * Tab permissions inherit page permissions with specific access control
                            </div>
                          </div>
                        )}
                      </CCardBody>
                    </CCard>
                  ))}
                </div>
              ))}
            
            {/* Legend */}
            <CCard className="mt-4">
              <CCardBody>
                <h6 className="mb-3">Permission Legend</h6>
                <div className="row">
                  <div className="col-md-3 mb-2">
                    <div className="d-flex align-items-center">
                      <CBadge color="success" className="me-2">CREATE</CBadge>
                      <span>Add new records</span>
                    </div>
                  </div>
                  <div className="col-md-3 mb-2">
                    <div className="d-flex align-items-center">
                      <CBadge color="info" className="me-2">VIEW</CBadge>
                      <span>View/read records</span>
                    </div>
                  </div>
                  <div className="col-md-3 mb-2">
                    <div className="d-flex align-items-center">
                      <CBadge color="warning" className="me-2">UPDATE</CBadge>
                      <span>Edit/modify records</span>
                    </div>
                  </div>
                  <div className="col-md-3 mb-2">
                    <div className="d-flex align-items-center">
                      <CBadge color="danger" className="me-2">DELETE</CBadge>
                      <span>Remove records</span>
                    </div>
                  </div>
                </div>
              </CCardBody>
            </CCard>
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setShowPermissionGuide(false)}>
            Close
          </CButton>
        </CModalFooter>
      </CModal>
    );
  };

  // Render permissions table for a page
  const renderPermissionsTable = (mainHeader, page, isTab = false, tabName = null) => {
    try {
      const pageKey = tabName ? `${mainHeader}_${page}_${tabName}` : `${mainHeader}_${page}`;
      const permissions = isTab ? tabPermissions[pageKey] || {} : pagePermissions[pageKey] || {};
      const availablePermissions = activeSidebar[mainHeader].availablePermissions;
      
      // For tabs, show ALL available permissions, not just VIEW
      const displayPermissions = availablePermissions;
      
      return (
        <CTable bordered responsive hover small className="permission-table mt-2">
          <CTableHead color="light">
            <CTableRow>
              <CTableHeaderCell scope="col" className="text-nowrap">
                {isTab ? `Tab: ${tabName}` : `Page: ${page}`}
              </CTableHeaderCell>
              {displayPermissions.map((perm) => (
                <CTableHeaderCell key={perm} scope="col" className="text-center text-nowrap">
                  {getPermissionDisplayLabel(perm, isTab)}
                </CTableHeaderCell>
              ))}
              <CTableHeaderCell scope="col" className="text-center text-nowrap">Actions</CTableHeaderCell>
            </CTableRow>
          </CTableHead>
          <CTableBody>
            <CTableRow>
              <CTableDataCell>
                <strong>{isTab ? tabName : page}</strong>
              </CTableDataCell>
              {displayPermissions.map((perm) => {
                const permissionExists = checkPermissionExists(mainHeader, page, perm, isTab ? tabName : null);
                const isChecked = permissions[perm] || false;
                
                return (
                  <CTableDataCell key={`${pageKey}-${perm}`} className="text-center">
                    {permissionExists ? (
                      <CFormCheck
                        type="checkbox"
                        checked={isChecked}
                        onChange={(e) => {
                          if (isTab) {
                            handleTabPermissionChange(mainHeader, page, tabName, perm, e.target.checked);
                          } else {
                            handlePagePermissionChange(mainHeader, page, perm, e.target.checked);
                          }
                        }}
                        aria-label={`${page}-${perm}`}
                        title={`${getPermissionDisplayLabel(perm, isTab)} permission for ${isTab ? `${page} - ${tabName}` : page}`}
                        disabled={isSubmitting}
                      />
                    ) : (
                      <span className="text-muted" title="Permission not available in system">
                        N/A
                      </span>
                    )}
                  </CTableDataCell>
                );
              })}
              <CTableDataCell className="text-center">
                <CButtonGroup size="sm">
                  <CButton 
                    color="primary" 
                    size="sm" 
                    variant="outline"
                    onClick={() => {
                      if (isTab) {
                        handleSelectAllTabPermissions(mainHeader, page, tabName);
                      } else {
                        handleSelectAllPagePermissions(mainHeader, page);
                      }
                    }}
                    title="Select all available permissions"
                    disabled={isSubmitting}
                  >
                    All
                  </CButton>
                  <CButton 
                    color="secondary" 
                    size="sm" 
                    variant="outline"
                    onClick={() => {
                      if (isTab) {
                        handleClearAllTabPermissions(mainHeader, page, tabName);
                      } else {
                        handleClearAllPagePermissions(mainHeader, page);
                      }
                    }}
                    title="Clear all permissions"
                    disabled={isSubmitting}
                  >
                    None
                  </CButton>
                </CButtonGroup>
              </CTableDataCell>
            </CTableRow>
          </CTableBody>
        </CTable>
      );
    } catch (error) {
      console.error('Error rendering permissions table:', error);
      return (
        <CAlert color="danger" size="sm">
          Error rendering permissions table. Please refresh the page.
        </CAlert>
      );
    }
  };

  if (permissionsLoading || loading || planLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <CSpinner color="primary" size="lg" />
        <span className="ms-2">Loading...</span>
      </div>
    );
  }

  return (
    <div className='form-container'>
      {/* Global API Error Alert */}
      {apiError && (
        <CAlert 
          color="danger" 
          className="mb-3" 
          dismissible
          onClose={() => setApiError(null)}
        >
          <div className="d-flex align-items-center">
            <CIcon icon={cilWarning} className="me-2" />
            <div>
              <strong>{apiError.context}</strong>
              <p className="mb-0">{apiError.message}</p>
            </div>
          </div>
        </CAlert>
      )}

      {/* Fetch Error Alert */}
      {fetchError && (
        <CAlert 
          color="warning" 
          className="mb-3"
        >
          <div className="d-flex align-items-center">
            <CIcon icon={cilWarning} className="me-2" />
            <div>
              <strong>Data Load Error</strong>
              <p className="mb-0">{fetchError}</p>
              <small>Some features may be limited. You can still create/edit roles with basic functionality.</small>
            </div>
          </div>
        </CAlert>
      )}

      <div className='title'>{id ? 'Edit' : 'Add'} Role</div>
      <div className="form-card">
        <div className="form-body">
          <form onSubmit={handleSubmit}>
            {/* ------------ Details block ------------- */}
            <div className="user-details">
              <div className="input-box">
                <div className="details-container">
                  <span className="details">Role Name</span>
                  <span className="required">*</span>
                </div>
                <CInputGroup>
                  <CInputGroupText className="input-icon">
                    <CIcon icon={cilUser} />
                  </CInputGroupText>
                  <CFormInput 
                    type="text" 
                    name="name" 
                    value={formData.name} 
                    onChange={handleChange} 
                    placeholder="Enter role name"
                    disabled={isSubmitting}
                  />
                </CInputGroup>
                {errors.name && <p className="error">{errors.name}</p>}
              </div>

              {/* Description */}
              <div className="input-box">
                <span className="details">Description</span>
                <CInputGroup>
                  <CInputGroupText className="input-icon">
                    <CIcon icon={cilListRich} />
                  </CInputGroupText>
                  <CFormInput
                    type="text"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Enter role description"
                    disabled={isSubmitting}
                  />
                </CInputGroup>
              </div>

              <div className="input-box">
                <span className="details">Active Status</span>
                <CFormSwitch
                  label={formData.is_active ? 'Active' : 'Inactive'}
                  checked={formData.is_active}
                  onChange={() => setFormData((prev) => ({ ...prev, is_active: !prev.is_active }))}
                  style={{ height: '20px' }}
                  disabled={isSubmitting}
                />
              </div>
            </div>

            {/* ------------ Permissions Section ------------- */}
            <div className="permissions-container mt-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="mb-0">Permissions Configuration</h5>
                <CButton 
                  color="info" 
                  variant="outline" 
                  onClick={() => setShowPermissionGuide(true)}
                  disabled={isSubmitting}
                >
                  <CIcon icon={cilInfo} className="me-2" />
                  View Permissions Guide
                </CButton>
              </div>
              
              <p className="text-muted mb-4">
                Total permissions available: {permissionsList.length}
                {fetchError && (
                  <span className="text-warning ms-2">(Permissions data may be incomplete)</span>
                )}
              </p>
              
              <CAccordion activeItemKey={activeModule}>
                {Object.keys(activeSidebar)
                  .filter(mainHeader => mainHeader !== "Dashboard")
                  .map((mainHeader) => {
                  const hasAccess = mainHeaderAccess[mainHeader] || false;
                  const pageCount = activeSidebar[mainHeader].pages.length;

                  return (
                    <CAccordionItem key={mainHeader} itemKey={mainHeader}>
                      <CAccordionHeader>
                        <div className="d-flex justify-content-between w-100 me-3 align-items-center">
                          <div>
                            <h6 className="mb-0">{mainHeader}</h6>
                            <small className="text-muted">{pageCount} pages</small>
                          </div>
                          <div className="d-flex align-items-center gap-2">
                            <CBadge color={hasAccess ? "success" : "secondary"} className="me-2">
                              {hasAccess ? 'Access Granted' : 'No Access'}
                            </CBadge>
                            <CButtonGroup size="sm">
                              <CButton 
                                color={hasAccess ? "success" : "secondary"} 
                                variant={hasAccess ? "outline" : "outline"}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  e.preventDefault();
                                  handleMainHeaderAccessChange(mainHeader, true);
                                }}
                                disabled={isSubmitting}
                              >
                                <CIcon icon={cilCheck} /> Yes
                              </CButton>
                              <CButton 
                                color={!hasAccess ? "danger" : "secondary"} 
                                variant={!hasAccess ? "outline" : "outline"}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  e.preventDefault();
                                  handleMainHeaderAccessChange(mainHeader, false);
                                }}
                                disabled={isSubmitting}
                              >
                                <CIcon icon={cilX} /> No
                              </CButton>
                            </CButtonGroup>
                          </div>
                        </div>
                      </CAccordionHeader>
                      <CAccordionBody>
                        {hasAccess ? (
                          <div className="pages-permissions">
                            {activeSidebar[mainHeader].pages.map((page) => {
                              const pageKey = `${mainHeader}_${page.name}`;
                              const isExpanded = expandedPages[pageKey] || false;
                              const pageHasTabs = page.tabs && page.tabs.length > 0;
                              const availableTabs = getAvailableTabsForPage(mainHeader, page.name);
                              const hasTabPermissions = availableTabs.length > 0;
                              
                              return (
                                <CCard key={pageKey} className="mb-3">
                                  <CCardBody>
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                      <h6 className="mb-0">{page.name}</h6>
                                      <div className="d-flex align-items-center gap-2">
                                        {pageHasTabs && hasTabPermissions && (
                                          <CButton
                                            size="sm"
                                            color="link"
                                            onClick={() => togglePageExpansion(pageKey)}
                                            className="p-0"
                                            disabled={isSubmitting}
                                          >
                                            {isExpanded ? 'Hide Tabs' : 'Show Tabs'}
                                          </CButton>
                                        )}
                                      </div>
                                    </div>
                                    
                                    {/* Page-level permissions */}
                                    {renderPermissionsTable(mainHeader, page.name, false)}
                                    
                                    {/* Tab-level permissions (if available) */}
                                    {pageHasTabs && hasTabPermissions && (
                                      <CCollapse visible={isExpanded}>
                                        <div className="mt-3">
                                          <h6 className="mb-2">Tab Permissions</h6>
                                          {availableTabs.map((tab) => (
                                            <div key={`${pageKey}_${tab}`} className="mb-3">
                                              {renderPermissionsTable(mainHeader, page.name, true, tab)}
                                            </div>
                                          ))}
                                        </div>
                                      </CCollapse>
                                    )}
                                  </CCardBody>
                                </CCard>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="text-center py-4">
                            <CIcon icon={cilX} size="xl" className="text-muted mb-2" />
                            <p className="text-muted mb-0">No access granted for {mainHeader}</p>
                            <small>Click "Yes" to grant access and configure permissions</small>
                          </div>
                        )}
                      </CAccordionBody>
                    </CAccordionItem>
                  );
                })}
              </CAccordion>
            </div>

            {/* ------------ Buttons ------------- */}
            <FormButtons 
              onCancel={handleCancel} 
              submitLabel={isSubmitting ? (id ? 'Updating...' : 'Creating...') : undefined}
              isSubmitting={isSubmitting}
            />
          </form>
        </div>
      </div>

      {/* Permission Guide Modal */}
      {renderPermissionGuideModal()}
    </div>
  );
};

export default CreateRoleWithHierarchy;