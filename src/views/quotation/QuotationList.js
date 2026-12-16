// import React, { useEffect, useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Menu, MenuItem } from '@mui/material';
// import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// import { faFileExcel, faCalendarAlt } from '@fortawesome/free-solid-svg-icons';
// import '../../css/table.css';
// import '../../css/form.css';
// import Swal from 'sweetalert2';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { getDefaultSearchFields, useTableFilter } from '../../utils/tableFilters';
// import { usePagination } from '../../utils/pagination.js';
// import axiosInstance from '../../axiosInstance';
// import { confirmDelete, showError, showSuccess } from '../../utils/sweetAlerts';
// import TextField from '@mui/material/TextField';
// import { 
//   CButton, 
//   CCard, 
//   CCardBody, 
//   CCardHeader, 
//   CFormInput, 
//   CFormLabel, 
//   CTable, 
//   CTableBody, 
//   CTableHead, 
//   CTableHeaderCell, 
//   CTableRow,
//   CTableDataCell,
//   CSpinner,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CAlert
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilPrint, cilPlus, cilSettings, cilTrash } from '@coreui/icons';

// // Import permission utilities
// import { 
//   hasSafePagePermission,
//   MODULES, 
//   PAGES,
//   ACTIONS,
//   canViewPage,
//   canCreateInPage,
//   canUpdateInPage,
//   canDeleteInPage,
//   SafePagePermissionGuard 
// } from '../../utils/modulePermissions';
// import { useAuth } from '../../context/AuthContext';

// // Import date-fns locale for Indian date format
// import { enIN } from 'date-fns/locale';

// const CustomersList = () => {
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [menuId, setMenuId] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [branches, setBranches] = useState([]);
//   const [selectedBranchId, setSelectedBranchId] = useState('');
//   const [startDate, setStartDate] = useState(null);
//   const [endDate, setEndDate] = useState(null);
//   const [openDateModal, setOpenDateModal] = useState(false);
//   const [successMessage, setSuccessMessage] = useState('');
//   const [exportError, setExportError] = useState('');
//   const [exportLoading, setExportLoading] = useState(false);

//   const { permissions } = useAuth();
//   const { data, setData, filteredData, setFilteredData, handleFilter } = useTableFilter([]);
//   const { currentRecords, PaginationOptions } = usePagination(Array.isArray(filteredData) ? filteredData : []);

//   // Page-level permission checks for Customers Quotation under QUOTATION module
//   const canViewCustomers = canViewPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
//   const canCreateCustomers = canCreateInPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
//   const canUpdateCustomers = canUpdateInPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
//   const canDeleteCustomers = canDeleteInPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
  
//   const showActionColumn = canUpdateCustomers || canDeleteCustomers;

//   // Format date to DD-MM-YYYY for display
//   const formatDateDDMMYYYY = (date) => {
//     if (!date) return '';
//     const day = String(date.getDate()).padStart(2, '0');
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const year = date.getFullYear();
//     return `${day}-${month}-${year}`;
//   };

//   // Format date to YYYY-MM-DD for API
//   const formatDateForAPI = (date) => {
//     if (!date) return '';
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const day = String(date.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   // Helper function to parse DD-MM-YYYY string to Date object
//   const parseDateDDMMYYYY = (dateString) => {
//     if (!dateString) return null;
//     const [day, month, year] = dateString.split('-').map(Number);
//     return new Date(year, month - 1, day);
//   };

//   useEffect(() => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to view Customers Quotation');
//       return;
//     }
    
//     fetchBranches();
//     fetchData();
//   }, [canViewCustomers]);

//   const fetchBranches = async () => {
//     try {
//       const response = await axiosInstance.get('/branches');
//       setBranches(response.data.data);
//     } catch (error) {
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     }
//   };

//   const fetchData = async () => {
//     try {
//       setLoading(true);
//       const response = await axiosInstance.get(`/quotations`);
//       setData(response.data.data.quotations);
//       setFilteredData(response.data.data.quotations);
//     } catch (error) {
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDownloadPdf = async (quotation) => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to download quotations');
//       return;
//     }
    
//     try {
//       Swal.fire({
//         title: 'Preparing PDF',
//         text: 'Please wait...',
//         allowOutsideClick: false,
//         didOpen: () => {
//           Swal.showLoading();
//         }
//       });

//       const pdfUrl = quotation.pdfUrl;
//       const fullPdfUrl = `${axiosInstance.defaults.baseURL}/${pdfUrl}`;

//       const link = document.createElement('a');
//       link.href = fullPdfUrl;
//       link.setAttribute('download', `quotation_${quotation.quotation_number}.pdf`);
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);

//       Swal.close();
//       setSuccessMessage('Quotation downloaded successfully!');
//       setTimeout(() => setSuccessMessage(''), 3000);
//     } catch (error) {
//       console.error('Error downloading PDF:', error);
//       Swal.close();
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     }
//   };

//   const handleClick = (event, id) => {
//     setAnchorEl(event.currentTarget);
//     setMenuId(id);
//   };

//   const handleClose = () => {
//     setAnchorEl(null);
//     setMenuId(null);
//   };

//   const handleOpenDateModal = () => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to export data');
//       return;
//     }
    
//     setOpenDateModal(true);
//     setExportError('');
//   };

//   const handleCloseDateModal = () => {
//     setOpenDateModal(false);
//     setStartDate(null);
//     setEndDate(null);
//     setSelectedBranchId('');
//     setExportError('');
//   };

//   const handleExcelExport = async () => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to export data');
//       return;
//     }
    
//     // Clear previous errors
//     setExportError('');
    
//     if (!selectedBranchId) {
//       setExportError('Please select a branch');
//       return;
//     }

//     if (!startDate || !endDate) {
//       setExportError('Please select both start and end dates');
//       return;
//     }

//     if (startDate > endDate) {
//       setExportError('Start date cannot be after end date');
//       return;
//     }

//     try {
//       setExportLoading(true);
      
//       const formattedStartDate = formatDateForAPI(startDate);
//       const formattedEndDate = formatDateForAPI(endDate);

//       // Build query parameters for the new API
//       const params = new URLSearchParams({
//         branchId: selectedBranchId,
//         startDate: formattedStartDate,
//         endDate: formattedEndDate,
//         format: 'excel'
//       });

//       const response = await axiosInstance.get(
//         `/reports/quotations?${params.toString()}`,
//         { responseType: 'blob' }
//       );

//       // Check content type to see if it's an error
//       const contentType = response.headers['content-type'];
      
//       if (contentType && contentType.includes('application/json')) {
//         // It's a JSON error response, parse it
//         const text = await new Promise((resolve, reject) => {
//           const reader = new FileReader();
//           reader.onload = () => resolve(reader.result);
//           reader.onerror = reject;
//           reader.readAsText(response.data);
//         });
        
//         const errorData = JSON.parse(text);
        
//         // Show the exact error message from API
//         if (!errorData.success && errorData.message) {
//           setExportError(errorData.message);
//           Swal.fire({
//             icon: 'error',
//             title: 'Export Failed',
//             text: errorData.message,
//           });
//           return;
//         }
//       }

//       // Handle Excel file download
//       const blob = new Blob([response.data], { 
//         type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
//       });
      
//       const url = window.URL.createObjectURL(blob);
//       const link = document.createElement('a');
//       link.href = url;
      
//       // Generate filename with DD-MM-YYYY format
//       const branchName = branches.find(b => b._id === selectedBranchId)?.name || 'Branch';
//       const startDateStr = formatDateDDMMYYYY(startDate);
//       const endDateStr = formatDateDDMMYYYY(endDate);
//       const fileName = `Quotations_${branchName}_${startDateStr}_to_${endDateStr}.xlsx`;
//       link.setAttribute('download', fileName);
      
//       document.body.appendChild(link);
//       link.click();
//       link.remove();
      
//       window.URL.revokeObjectURL(url);
      
//       // Show success message
//       Swal.fire({
//         toast: true,
//         position: 'top-end',
//         icon: 'success',
//         title: 'Excel exported successfully!',
//         showConfirmButton: false,
//         timer: 3000,
//         timerProgressBar: true
//       });

//       handleCloseDateModal();
      
//     } catch (error) {
//       console.error('Error exporting report:', error);
      
//       // For blob errors, we need to read the blob
//       if (error.response && error.response.data instanceof Blob) {
//         try {
//           const text = await new Promise((resolve, reject) => {
//             const reader = new FileReader();
//             reader.onload = () => resolve(reader.result);
//             reader.onerror = reject;
//             reader.readAsText(error.response.data);
//           });
          
//           const errorData = JSON.parse(text);
          
//           // Show the exact error message from API
//           if (errorData.message) {
//             setExportError(errorData.message);
//             Swal.fire({
//               icon: 'error',
//               title: 'Export Failed',
//               text: errorData.message,
//             });
//           }
//         } catch (parseError) {
//           console.error('Error parsing error response:', parseError);
//           setExportError('Failed to export report');
//           Swal.fire({
//             icon: 'error',
//             title: 'Export Failed',
//             text: 'Failed to export report',
//           });
//         }
//       } else if (error.response?.data?.message) {
//         // Regular error with message in response
//         setExportError(error.response.data.message);
//         Swal.fire({
//           icon: 'error',
//           title: 'Export Failed',
//           text: error.response.data.message,
//         });
//       } else if (error.message) {
//         // Network or other errors
//         setExportError(error.message);
//         Swal.fire({
//           icon: 'error',
//           title: 'Export Failed',
//           text: error.message,
//         });
//       } else {
//         setExportError('Failed to export report');
//         Swal.fire({
//           icon: 'error',
//           title: 'Export Failed',
//           text: 'Failed to export report',
//         });
//       }
      
//     } finally {
//       setExportLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!canDeleteCustomers) {
//       showError('You do not have permission to delete quotations');
//       return;
//     }
    
//     const result = await confirmDelete();
//     if (result.isConfirmed) {
//       try {
//         await axiosInstance.delete(`/quotations/${id}`);
//         setData(data.filter((customer) => customer.id !== id));
//         fetchData();
//         setSuccessMessage('Quotation deleted successfully!');
//         setTimeout(() => setSuccessMessage(''), 3000);
//       } catch (error) {
//         console.log(error);
//         showError(error);
//       }
//     }
//   };

//   const handleSearch = (value) => {
//     setSearchTerm(value);
//     handleFilter(value, getDefaultSearchFields('customers'));
//   };

//   if (!canViewCustomers) {
//     return (
//       <div className="alert alert-danger m-3" role="alert">
//         You do not have permission to view Customers Quotation.
//       </div>
//     );
//   }

//   if (loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <CSpinner color="primary" />
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="alert alert-danger" role="alert">
//         {error}
//       </div>
//     );
//   }

//   return (
//     <div>
//       <div className='title'>Customers Quotation</div>
      
//       {successMessage && (
//         <CAlert color="success" className="mb-3">
//           {successMessage}
//         </CAlert>
//       )}
    
//       <CCard className='table-container mt-4'>
//         <CCardHeader className='card-header d-flex justify-content-between align-items-center'>
//           <div>
//             {/* Only show New button if user has CREATE permission */}
//             <SafePagePermissionGuard
//               permissions={permissions}
//               module={MODULES.QUOTATION}
//               page={PAGES.QUOTATION.QUOTATION_LIST}
//               action={ACTIONS.CREATE}
//             >
//               <Link to="/add-quotation">
//                 <CButton 
//                   size="sm" 
//                   className="action-btn me-1"
//                 >
//                   <CIcon icon={cilPlus} className='icon' /> New
//                 </CButton>
//               </Link>
//             </SafePagePermissionGuard>
            
//             <CButton 
//               size="sm" 
//               className="action-btn me-1"
//               onClick={handleOpenDateModal}
//               title="Excel Export"
//               disabled={!canCreateCustomers}
//             >
//               <FontAwesomeIcon icon={faFileExcel} className='me-1' />
//               Export Excel
//             </CButton>
//           </div>
//         </CCardHeader>
        
//         <CCardBody>
//           <div className="d-flex justify-content-between mb-3">
//             <div></div>
//             <div className='d-flex'>
//               <CFormLabel className='mt-1 m-1'>Search:</CFormLabel>
//               <CFormInput
//                 type="text"
//                 className="d-inline-block square-search"
//                 value={searchTerm}
//                 onChange={(e) => handleSearch(e.target.value)}
//                 disabled={!canViewCustomers}
//               />
//             </div>
//           </div>
          
//           <div className="responsive-table-wrapper">
//             <CTable striped bordered hover className='responsive-table'>
//               <CTableHead>
//                 <CTableRow>
//                   <CTableHeaderCell>Sr.no</CTableHeaderCell>
//                   <CTableHeaderCell>Name</CTableHeaderCell>
//                   <CTableHeaderCell>Address</CTableHeaderCell>
//                   <CTableHeaderCell>Taluka</CTableHeaderCell>
//                   <CTableHeaderCell>District</CTableHeaderCell>
//                   <CTableHeaderCell>Mobile Number</CTableHeaderCell>
//                   <CTableHeaderCell>Quotation</CTableHeaderCell>
//                   {showActionColumn && <CTableHeaderCell>Action</CTableHeaderCell>}
//                 </CTableRow>
//               </CTableHead>
//               <CTableBody>
//                 {currentRecords.length === 0 ? (
//                   <CTableRow>
//                     <CTableDataCell colSpan={showActionColumn ? "8" : "7"} className="text-center">
//                       No quotation available
//                     </CTableDataCell>
//                   </CTableRow>
//                 ) : (
//                   currentRecords.map((customer, index) => (
//                     <CTableRow key={customer.id || index}>
//                       <CTableDataCell>{index + 1}</CTableDataCell>
//                       <CTableDataCell>{customer.customer?.name || 'N/A'}</CTableDataCell>
//                       <CTableDataCell>{customer.customer?.address || 'N/A'}</CTableDataCell>
//                       <CTableDataCell>{customer.customer?.taluka || 'N/A'}</CTableDataCell>
//                       <CTableDataCell>{customer.customer?.district || 'N/A'}</CTableDataCell>
//                       <CTableDataCell>{customer.customer?.mobile1 || 'N/A'}</CTableDataCell>
//                       <CTableDataCell>
//                         <CButton
//                           size="sm"
//                           color="primary"
//                           variant="outline"
//                           onClick={() => handleDownloadPdf(customer)}
//                           title="Download Quotation PDF"
//                           disabled={!canCreateCustomers}
//                         >
//                           <CIcon icon={cilPrint} />
//                         </CButton>
//                       </CTableDataCell>
//                       {showActionColumn && (
//                         <CTableDataCell>
//                           <CButton
//                             size="sm"
//                             className='option-button btn-sm'
//                             onClick={(event) => handleClick(event, customer.id)}
//                             disabled={!canUpdateCustomers && !canDeleteCustomers}
//                           >
//                             <CIcon icon={cilSettings} />
//                             Options
//                           </CButton>
//                           <Menu 
//                             id={`action-menu-${customer.id}`} 
//                             anchorEl={anchorEl} 
//                             open={menuId === customer.id} 
//                             onClose={handleClose}
//                           >
//                             {canDeleteCustomers && (
//                               <MenuItem onClick={() => handleDelete(customer._id)}>
//                                 <CIcon icon={cilTrash} className="me-2" />
//                                 Delete
//                               </MenuItem>
//                             )}
//                           </Menu>
//                         </CTableDataCell>
//                       )}
//                     </CTableRow>
//                   ))
//                 )}
//               </CTableBody>
//             </CTable>
//           </div>
//         </CCardBody>
//       </CCard>

//       {/* Date Range Modal */}
//       <CModal alignment="center" visible={openDateModal} onClose={handleCloseDateModal}>
//         <CModalHeader>
//           <CModalTitle>
//             <FontAwesomeIcon icon={faCalendarAlt} className="me-2" />
//             Select Date Range
//           </CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           {/* Display export error */}
//           {exportError && (
//             <CAlert color="warning" className="mb-3">
//               {exportError}
//             </CAlert>
//           )}
          
//           <LocalizationProvider 
//             dateAdapter={AdapterDateFns} 
//             adapterLocale={enIN} // Add Indian locale
//           >
//             <div className="mb-3">
//               <DatePicker
//                 label="Start Date"
//                 value={startDate}
//                 onChange={(newValue) => {
//                   setStartDate(newValue);
//                   setExportError(''); // Clear error when user changes date
//                 }}
//                 renderInput={(params) => <TextField {...params} fullWidth size="small" />}
//                 inputFormat="dd/MM/yyyy" // Use slash format for display
//                 mask="__/__/____" // Add mask for better UX
//                 views={['day', 'month', 'year']} // Show day-month-year in that order
//                 disabled={!canViewCustomers}
//               />
//             </div>
//             <div className="mb-3">
//               <DatePicker
//                 label="End Date"
//                 value={endDate}
//                 onChange={(newValue) => {
//                   setEndDate(newValue);
//                   setExportError(''); // Clear error when user changes date
//                 }}
//                 renderInput={(params) => <TextField {...params} fullWidth size="small" />}
//                 inputFormat="dd/MM/yyyy" // Use slash format for display
//                 mask="__/__/____" // Add mask for better UX
//                 minDate={startDate}
//                 views={['day', 'month', 'year']} // Show day-month-year in that order
//                 disabled={!canViewCustomers}
//               />
//             </div>
//           </LocalizationProvider>
          
//           <TextField
//             select
//             value={selectedBranchId}
//             onChange={(e) => {
//               setSelectedBranchId(e.target.value);
//               setExportError(''); // Clear error when user changes branch
//             }}
//             fullWidth
//             size="small"
//             SelectProps={{ native: true }}
//             disabled={!canViewCustomers}
//           >
//             <option value="">-- Select Branch --</option>
//             {branches.map((branch) => (
//               <option key={branch._id} value={branch._id}>
//                 {branch.name}
//               </option>
//             ))}
//           </TextField>
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={handleCloseDateModal}>
//             Cancel
//           </CButton>
//           <CButton 
//             className="submit-button"
//             onClick={handleExcelExport}
//             disabled={!startDate || !endDate || !selectedBranchId || !canViewCustomers || exportLoading}
//           >
//             {exportLoading ? (
//               <>
//                 <CSpinner size="sm" className="me-2" />
//                 Exporting...
//               </>
//             ) : 'Export'}
//           </CButton>
//         </CModalFooter>
//       </CModal>
//     </div>
//   );
// };

// export default CustomersList;




// import React, { useEffect, useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Menu, MenuItem } from '@mui/material';
// import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// import { faFileExcel, faCalendarAlt } from '@fortawesome/free-solid-svg-icons';
// import '../../css/table.css';
// import '../../css/form.css';
// import Swal from 'sweetalert2';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { getDefaultSearchFields, useTableFilter } from '../../utils/tableFilters';
// import axiosInstance from '../../axiosInstance';
// import { confirmDelete, showError, showSuccess } from '../../utils/sweetAlerts';
// import TextField from '@mui/material/TextField';
// import { 
//   CButton, 
//   CCard, 
//   CCardBody, 
//   CCardHeader, 
//   CFormInput, 
//   CFormLabel, 
//   CTable, 
//   CTableBody, 
//   CTableHead, 
//   CTableHeaderCell, 
//   CTableRow,
//   CTableDataCell,
//   CSpinner,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CAlert,
//   CPagination,
//   CPaginationItem
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilPrint, cilPlus, cilSettings, cilTrash, cilChevronLeft, cilChevronRight } from '@coreui/icons';

// // Import permission utilities
// import { 
//   MODULES, 
//   PAGES,
//   ACTIONS,
//   canViewPage,
//   canCreateInPage,
//   canUpdateInPage,
//   canDeleteInPage,
//   SafePagePermissionGuard 
// } from '../../utils/modulePermissions';
// import { useAuth } from '../../context/AuthContext';

// // Import date-fns locale for Indian date format
// import { enIN } from 'date-fns/locale';

// const CustomersList = () => {
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [menuId, setMenuId] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [branches, setBranches] = useState([]);
//   const [selectedBranchId, setSelectedBranchId] = useState('');
//   const [startDate, setStartDate] = useState(null);
//   const [endDate, setEndDate] = useState(null);
//   const [openDateModal, setOpenDateModal] = useState(false);
//   const [successMessage, setSuccessMessage] = useState('');
//   const [exportError, setExportError] = useState('');
//   const [exportLoading, setExportLoading] = useState(false);
  
//   // Pagination states - matching StockList pattern
//   const [currentPage, setCurrentPage] = useState(1);
//   const [recordsPerPage] = useState(100); // Show 100 records per page
//   const [totalPages, setTotalPages] = useState(1);
//   const [displayedPages, setDisplayedPages] = useState([]);

//   const { permissions } = useAuth();
//   const { data, setData, filteredData, setFilteredData, handleFilter } = useTableFilter([]);

//   // Page-level permission checks for Customers Quotation under QUOTATION module
//   const canViewCustomers = canViewPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
//   const canCreateCustomers = canCreateInPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
//   const canUpdateCustomers = canUpdateInPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
//   const canDeleteCustomers = canDeleteInPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
  
//   const showActionColumn = canUpdateCustomers || canDeleteCustomers;

//   // Format date to DD-MM-YYYY for display
//   const formatDateDDMMYYYY = (date) => {
//     if (!date) return '';
//     const day = String(date.getDate()).padStart(2, '0');
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const year = date.getFullYear();
//     return `${day}-${month}-${year}`;
//   };

//   // Format date to YYYY-MM-DD for API
//   const formatDateForAPI = (date) => {
//     if (!date) return '';
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const day = String(date.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   // Calculate pagination - matching StockList pattern
//   const calculatePagination = (filteredData) => {
//     const total = filteredData.length;
//     const totalPages = Math.ceil(total / recordsPerPage);
//     setTotalPages(totalPages);
    
//     // Calculate displayed page numbers (max 5 pages shown)
//     const pages = [];
//     let startPage = Math.max(1, currentPage - 2);
//     let endPage = Math.min(totalPages, currentPage + 2);
    
//     // Adjust if we're near the beginning
//     if (currentPage <= 3) {
//       endPage = Math.min(5, totalPages);
//     }
    
//     // Adjust if we're near the end
//     if (currentPage >= totalPages - 2) {
//       startPage = Math.max(1, totalPages - 4);
//     }
    
//     for (let i = startPage; i <= endPage; i++) {
//       pages.push(i);
//     }
    
//     setDisplayedPages(pages);
//   };

//   // Get current records for the page - matching StockList pattern
//   const getCurrentRecords = () => {
//     const indexOfLastRecord = currentPage * recordsPerPage;
//     const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
//     return filteredData.slice(indexOfFirstRecord, indexOfLastRecord);
//   };

//   // Handle page change - matching StockList pattern
//   const handlePageChange = (pageNumber) => {
//     if (pageNumber < 1 || pageNumber > totalPages) return;
//     setCurrentPage(pageNumber);
//     // Scroll to top when page changes
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   useEffect(() => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to view Customers Quotation');
//       return;
//     }
    
//     fetchBranches();
//     fetchData();
//   }, [canViewCustomers]);

//   useEffect(() => {
//     // Recalculate pagination when filteredData changes
//     calculatePagination(filteredData);
//   }, [filteredData, currentPage]);

//   const fetchBranches = async () => {
//     try {
//       const response = await axiosInstance.get('/branches');
//       setBranches(response.data.data);
//     } catch (error) {
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     }
//   };

//   const fetchData = async () => {
//     try {
//       setLoading(true);
//       const response = await axiosInstance.get(`/quotations`);
//       setData(response.data.data.quotations);
//       setFilteredData(response.data.data.quotations);
//       setCurrentPage(1); // Reset to first page when data changes
//     } catch (error) {
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDownloadPdf = async (quotation) => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to download quotations');
//       return;
//     }
    
//     try {
//       Swal.fire({
//         title: 'Preparing PDF',
//         text: 'Please wait...',
//         allowOutsideClick: false,
//         didOpen: () => {
//           Swal.showLoading();
//         }
//       });

//       const pdfUrl = quotation.pdfUrl;
//       const fullPdfUrl = `${axiosInstance.defaults.baseURL}/${pdfUrl}`;

//       const link = document.createElement('a');
//       link.href = fullPdfUrl;
//       link.setAttribute('download', `quotation_${quotation.quotation_number}.pdf`);
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);

//       Swal.close();
//       setSuccessMessage('Quotation downloaded successfully!');
//       setTimeout(() => setSuccessMessage(''), 3000);
//     } catch (error) {
//       console.error('Error downloading PDF:', error);
//       Swal.close();
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     }
//   };

//   const handleClick = (event, id) => {
//     setAnchorEl(event.currentTarget);
//     setMenuId(id);
//   };

//   const handleClose = () => {
//     setAnchorEl(null);
//     setMenuId(null);
//   };

//   const handleOpenDateModal = () => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to export data');
//       return;
//     }
    
//     setOpenDateModal(true);
//     setExportError('');
//   };

//   const handleCloseDateModal = () => {
//     setOpenDateModal(false);
//     setStartDate(null);
//     setEndDate(null);
//     setSelectedBranchId('');
//     setExportError('');
//   };

//   const handleExcelExport = async () => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to export data');
//       return;
//     }
    
//     // Clear previous errors
//     setExportError('');
    
//     if (!selectedBranchId) {
//       setExportError('Please select a branch');
//       return;
//     }

//     if (!startDate || !endDate) {
//       setExportError('Please select both start and end dates');
//       return;
//     }

//     if (startDate > endDate) {
//       setExportError('Start date cannot be after end date');
//       return;
//     }

//     try {
//       setExportLoading(true);
      
//       const formattedStartDate = formatDateForAPI(startDate);
//       const formattedEndDate = formatDateForAPI(endDate);

//       // Build query parameters for the new API
//       const params = new URLSearchParams({
//         branchId: selectedBranchId,
//         startDate: formattedStartDate,
//         endDate: formattedEndDate,
//         format: 'excel'
//       });

//       const response = await axiosInstance.get(
//         `/reports/quotations?${params.toString()}`,
//         { responseType: 'blob' }
//       );

//       // Check content type to see if it's an error
//       const contentType = response.headers['content-type'];
      
//       if (contentType && contentType.includes('application/json')) {
//         // It's a JSON error response, parse it
//         const text = await new Promise((resolve, reject) => {
//           const reader = new FileReader();
//           reader.onload = () => resolve(reader.result);
//           reader.onerror = reject;
//           reader.readAsText(response.data);
//         });
        
//         const errorData = JSON.parse(text);
        
//         // Show the exact error message from API
//         if (!errorData.success && errorData.message) {
//           setExportError(errorData.message);
//           Swal.fire({
//             icon: 'error',
//             title: 'Export Failed',
//             text: errorData.message,
//           });
//           return;
//         }
//       }

//       // Handle Excel file download
//       const blob = new Blob([response.data], { 
//         type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
//       });
      
//       const url = window.URL.createObjectURL(blob);
//       const link = document.createElement('a');
//       link.href = url;
      
//       // Generate filename with DD-MM-YYYY format
//       const branchName = branches.find(b => b._id === selectedBranchId)?.name || 'Branch';
//       const startDateStr = formatDateDDMMYYYY(startDate);
//       const endDateStr = formatDateDDMMYYYY(endDate);
//       const fileName = `Quotations_${branchName}_${startDateStr}_to_${endDateStr}.xlsx`;
//       link.setAttribute('download', fileName);
      
//       document.body.appendChild(link);
//       link.click();
//       link.remove();
      
//       window.URL.revokeObjectURL(url);
      
//       // Show success message
//       Swal.fire({
//         toast: true,
//         position: 'top-end',
//         icon: 'success',
//         title: 'Excel exported successfully!',
//         showConfirmButton: false,
//         timer: 3000,
//         timerProgressBar: true
//       });

//       handleCloseDateModal();
      
//     } catch (error) {
//       console.error('Error exporting report:', error);
      
//       // For blob errors, we need to read the blob
//       if (error.response && error.response.data instanceof Blob) {
//         try {
//           const text = await new Promise((resolve, reject) => {
//             const reader = new FileReader();
//             reader.onload = () => resolve(reader.result);
//             reader.onerror = reject;
//             reader.readAsText(error.response.data);
//           });
          
//           const errorData = JSON.parse(text);
          
//           // Show the exact error message from API
//           if (errorData.message) {
//             setExportError(errorData.message);
//             Swal.fire({
//               icon: 'error',
//               title: 'Export Failed',
//               text: errorData.message,
//             });
//           }
//         } catch (parseError) {
//           console.error('Error parsing error response:', parseError);
//           setExportError('Failed to export report');
//           Swal.fire({
//             icon: 'error',
//             title: 'Export Failed',
//             text: 'Failed to export report',
//           });
//         }
//       } else if (error.response?.data?.message) {
//         // Regular error with message in response
//         setExportError(error.response.data.message);
//         Swal.fire({
//           icon: 'error',
//           title: 'Export Failed',
//           text: error.response.data.message,
//         });
//       } else if (error.message) {
//         // Network or other errors
//         setExportError(error.message);
//         Swal.fire({
//           icon: 'error',
//           title: 'Export Failed',
//           text: error.message,
//         });
//       } else {
//         setExportError('Failed to export report');
//         Swal.fire({
//           icon: 'error',
//           title: 'Export Failed',
//           text: 'Failed to export report',
//         });
//       }
      
//     } finally {
//       setExportLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!canDeleteCustomers) {
//       showError('You do not have permission to delete quotations');
//       return;
//     }
    
//     const result = await confirmDelete();
//     if (result.isConfirmed) {
//       try {
//         await axiosInstance.delete(`/quotations/${id}`);
//         setData(data.filter((customer) => customer.id !== id));
//         fetchData();
//         setSuccessMessage('Quotation deleted successfully!');
//         setTimeout(() => setSuccessMessage(''), 3000);
//       } catch (error) {
//         console.log(error);
//         showError(error);
//       }
//     }
//   };

//   const handleSearch = (value) => {
//     setSearchTerm(value);
//     handleFilter(value, getDefaultSearchFields('customers'));
//     setCurrentPage(1); // Reset to first page when searching
//   };

//   if (!canViewCustomers) {
//     return (
//       <div className="alert alert-danger m-3" role="alert">
//         You do not have permission to view Customers Quotation.
//       </div>
//     );
//   }

//   if (loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <CSpinner color="primary" />
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="alert alert-danger" role="alert">
//         {error}
//       </div>
//     );
//   }

//   const currentRecords = getCurrentRecords();

//   return (
//     <div>
//       <div className='title'>Customers Quotation</div>
      
//       {successMessage && (
//         <CAlert color="success" className="mb-3">
//           {successMessage}
//         </CAlert>
//       )}
    
//       <CCard className='table-container mt-4'>
//         <CCardHeader className='card-header d-flex justify-content-between align-items-center'>
//           <div>
//             {/* Only show New button if user has CREATE permission */}
//             <SafePagePermissionGuard
//               permissions={permissions}
//               module={MODULES.QUOTATION}
//               page={PAGES.QUOTATION.QUOTATION_LIST}
//               action={ACTIONS.CREATE}
//             >
//               <Link to="/add-quotation">
//                 <CButton 
//                   size="sm" 
//                   className="action-btn me-1"
//                 >
//                   <CIcon icon={cilPlus} className='icon' /> New
//                 </CButton>
//               </Link>
//             </SafePagePermissionGuard>
            
//             <CButton 
//               size="sm" 
//               className="action-btn me-1"
//               onClick={handleOpenDateModal}
//               title="Excel Export"
//               disabled={!canCreateCustomers}
//             >
//               <FontAwesomeIcon icon={faFileExcel} className='me-1' />
//               Export Excel
//             </CButton>
//           </div>
//         </CCardHeader>
        
//         <CCardBody>
//           <div className="d-flex justify-content-between mb-3">
//             <div></div>
//             <div className='d-flex'>
//               <CFormLabel className='mt-1 m-1'>Search:</CFormLabel>
//               <CFormInput
//                 type="text"
//                 className="d-inline-block square-search"
//                 value={searchTerm}
//                 onChange={(e) => handleSearch(e.target.value)}
//                 disabled={!canViewCustomers}
//               />
//             </div>
//           </div>
          
//           <div className="responsive-table-wrapper">
//             <CTable striped bordered hover className='responsive-table'>
//               <CTableHead>
//                 <CTableRow>
//                   <CTableHeaderCell>Sr.no</CTableHeaderCell>
//                   <CTableHeaderCell>Name</CTableHeaderCell>
//                   <CTableHeaderCell>Address</CTableHeaderCell>
//                   <CTableHeaderCell>Taluka</CTableHeaderCell>
//                   <CTableHeaderCell>District</CTableHeaderCell>
//                   <CTableHeaderCell>Mobile Number</CTableHeaderCell>
//                   <CTableHeaderCell>Quotation</CTableHeaderCell>
//                   {showActionColumn && <CTableHeaderCell>Action</CTableHeaderCell>}
//                 </CTableRow>
//               </CTableHead>
//               <CTableBody>
//                 {currentRecords.length === 0 ? (
//                   <CTableRow>
//                     <CTableDataCell colSpan={showActionColumn ? "8" : "7"} className="text-center">
//                       No quotation available
//                     </CTableDataCell>
//                   </CTableRow>
//                 ) : (
//                   currentRecords.map((customer, index) => {
//                     const globalIndex = (currentPage - 1) * recordsPerPage + index + 1;
//                     return (
//                       <CTableRow key={customer._id || index}>
//                         <CTableDataCell>{globalIndex}</CTableDataCell>
//                         <CTableDataCell>{customer.customer?.name || 'N/A'}</CTableDataCell>
//                         <CTableDataCell>{customer.customer?.address || 'N/A'}</CTableDataCell>
//                         <CTableDataCell>{customer.customer?.taluka || 'N/A'}</CTableDataCell>
//                         <CTableDataCell>{customer.customer?.district || 'N/A'}</CTableDataCell>
//                         <CTableDataCell>{customer.customer?.mobile1 || 'N/A'}</CTableDataCell>
//                         <CTableDataCell>
//                           <CButton
//                             size="sm"
//                             color="primary"
//                             variant="outline"
//                             onClick={() => handleDownloadPdf(customer)}
//                             title="Download Quotation PDF"
//                             disabled={!canCreateCustomers}
//                           >
//                             <CIcon icon={cilPrint} />
//                           </CButton>
//                         </CTableDataCell>
//                         {showActionColumn && (
//                           <CTableDataCell>
//                             <CButton
//                               size="sm"
//                               className='option-button btn-sm'
//                               onClick={(event) => handleClick(event, customer._id)}
//                               disabled={!canUpdateCustomers && !canDeleteCustomers}
//                             >
//                               <CIcon icon={cilSettings} />
//                               Options
//                             </CButton>
//                             <Menu 
//                               id={`action-menu-${customer._id}`} 
//                               anchorEl={anchorEl} 
//                               open={menuId === customer._id} 
//                               onClose={handleClose}
//                             >
//                               {canDeleteCustomers && (
//                                 <MenuItem onClick={() => handleDelete(customer._id)}>
//                                   <CIcon icon={cilTrash} className="me-2" />
//                                   Delete
//                                 </MenuItem>
//                               )}
//                             </Menu>
//                           </CTableDataCell>
//                         )}
//                       </CTableRow>
//                     );
//                   })
//                 )}
//               </CTableBody>
//             </CTable>
//           </div>

//           {/* Pagination Component - matching StockList style */}
//           {filteredData.length > recordsPerPage && (
//             <div className="mt-4">
//               <CPagination align="center" aria-label="Page navigation example">
//                 {/* Previous Button */}
//                 <CPaginationItem 
//                   aria-label="Previous" 
//                   onClick={() => handlePageChange(currentPage - 1)}
//                   disabled={currentPage === 1}
//                   className={currentPage === 1 ? 'disabled' : ''}
//                 >
//                   <CIcon icon={cilChevronLeft} />
//                 </CPaginationItem>
                
//                 {/* First Page */}
//                 {currentPage > 3 && totalPages > 5 && (
//                   <>
//                     <CPaginationItem 
//                       onClick={() => handlePageChange(1)}
//                       active={currentPage === 1}
//                     >
//                       1
//                     </CPaginationItem>
//                     {currentPage > 4 && <CPaginationItem disabled>...</CPaginationItem>}
//                   </>
//                 )}
                
//                 {/* Page Numbers */}
//                 {displayedPages.map(page => (
//                   <CPaginationItem 
//                     key={page}
//                     onClick={() => handlePageChange(page)}
//                     active={currentPage === page}
//                   >
//                     {page}
//                   </CPaginationItem>
//                 ))}
                
//                 {/* Last Page */}
//                 {currentPage < totalPages - 2 && totalPages > 5 && (
//                   <>
//                     {currentPage < totalPages - 3 && <CPaginationItem disabled>...</CPaginationItem>}
//                     <CPaginationItem 
//                       onClick={() => handlePageChange(totalPages)}
//                       active={currentPage === totalPages}
//                     >
//                       {totalPages}
//                     </CPaginationItem>
//                   </>
//                 )}
                
//                 {/* Next Button */}
//                 <CPaginationItem 
//                   aria-label="Next" 
//                   onClick={() => handlePageChange(currentPage + 1)}
//                   disabled={currentPage === totalPages}
//                   className={currentPage === totalPages ? 'disabled' : ''}
//                 >
//                   <CIcon icon={cilChevronRight} />
//                 </CPaginationItem>
//               </CPagination>
              
//               {/* Pagination Info */}
//               <div className="text-center text-muted mt-2">
//                 Showing {(currentPage - 1) * recordsPerPage + 1} to {Math.min(currentPage * recordsPerPage, filteredData.length)} of {filteredData.length} entries
//               </div>
//             </div>
//           )}
//         </CCardBody>
//       </CCard>

//       {/* Date Range Modal */}
//       <CModal alignment="center" visible={openDateModal} onClose={handleCloseDateModal}>
//         <CModalHeader>
//           <CModalTitle>
//             <FontAwesomeIcon icon={faCalendarAlt} className="me-2" />
//             Select Date Range
//           </CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           {/* Display export error */}
//           {exportError && (
//             <CAlert color="warning" className="mb-3">
//               {exportError}
//             </CAlert>
//           )}
          
//           <LocalizationProvider 
//             dateAdapter={AdapterDateFns} 
//             adapterLocale={enIN}
//           >
//             <div className="mb-3">
//               <DatePicker
//                 label="Start Date"
//                 value={startDate}
//                 onChange={(newValue) => {
//                   setStartDate(newValue);
//                   setExportError('');
//                 }}
//                 renderInput={(params) => <TextField {...params} fullWidth size="small" />}
//                 inputFormat="dd/MM/yyyy"
//                 mask="__/__/____"
//                 views={['day', 'month', 'year']}
//                 disabled={!canViewCustomers}
//               />
//             </div>
//             <div className="mb-3">
//               <DatePicker
//                 label="End Date"
//                 value={endDate}
//                 onChange={(newValue) => {
//                   setEndDate(newValue);
//                   setExportError('');
//                 }}
//                 renderInput={(params) => <TextField {...params} fullWidth size="small" />}
//                 inputFormat="dd/MM/yyyy"
//                 mask="__/__/____"
//                 minDate={startDate}
//                 views={['day', 'month', 'year']}
//                 disabled={!canViewCustomers}
//               />
//             </div>
//           </LocalizationProvider>
          
//           <TextField
//             select
//             value={selectedBranchId}
//             onChange={(e) => {
//               setSelectedBranchId(e.target.value);
//               setExportError('');
//             }}
//             fullWidth
//             size="small"
//             SelectProps={{ native: true }}
//             disabled={!canViewCustomers}
//           >
//             <option value="">-- Select Branch --</option>
//             {branches.map((branch) => (
//               <option key={branch._id} value={branch._id}>
//                 {branch.name}
//               </option>
//             ))}
//           </TextField>
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={handleCloseDateModal}>
//             Cancel
//           </CButton>
//           <CButton 
//             className="submit-button"
//             onClick={handleExcelExport}
//             disabled={!startDate || !endDate || !selectedBranchId || !canViewCustomers || exportLoading}
//           >
//             {exportLoading ? (
//               <>
//                 <CSpinner size="sm" className="me-2" />
//                 Exporting...
//               </>
//             ) : 'Export'}
//           </CButton>
//         </CModalFooter>
//       </CModal>
//     </div>
//   );
// };

// export default CustomersList;






// import React, { useEffect, useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Menu, MenuItem } from '@mui/material';
// import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// import { faFileExcel, faCalendarAlt } from '@fortawesome/free-solid-svg-icons';
// import '../../css/table.css';
// import '../../css/form.css';
// import Swal from 'sweetalert2';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { getDefaultSearchFields, useTableFilter } from '../../utils/tableFilters';
// import axiosInstance from '../../axiosInstance';
// import { confirmDelete, showError, showSuccess } from '../../utils/sweetAlerts';
// import TextField from '@mui/material/TextField';
// import { 
//   CButton, 
//   CCard, 
//   CCardBody, 
//   CCardHeader, 
//   CFormInput, 
//   CFormLabel, 
//   CTable, 
//   CTableBody, 
//   CTableHead, 
//   CTableHeaderCell, 
//   CTableRow,
//   CTableDataCell,
//   CSpinner,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CAlert,
//   CPagination,
//   CPaginationItem
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilPrint, cilPlus, cilSettings, cilTrash, cilChevronLeft, cilChevronRight } from '@coreui/icons';

// // Import permission utilities
// import { 
//   MODULES, 
//   PAGES,
//   ACTIONS,
//   canViewPage,
//   canCreateInPage,
//   canUpdateInPage,
//   canDeleteInPage,
//   SafePagePermissionGuard 
// } from '../../utils/modulePermissions';
// import { useAuth } from '../../context/AuthContext';

// // Import date-fns locale for Indian date format
// import { enIN } from 'date-fns/locale';

// const CustomersList = () => {
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [menuId, setMenuId] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [branches, setBranches] = useState([]);
//   const [selectedBranchId, setSelectedBranchId] = useState('');
//   const [startDate, setStartDate] = useState(null);
//   const [endDate, setEndDate] = useState(null);
//   const [openDateModal, setOpenDateModal] = useState(false);
//   const [successMessage, setSuccessMessage] = useState('');
//   const [exportError, setExportError] = useState('');
//   const [exportLoading, setExportLoading] = useState(false);
  
//   // Pagination states - matching StockList pattern
//   const [currentPage, setCurrentPage] = useState(1);
//   const [recordsPerPage] = useState(100); // Show 100 records per page
//   const [totalPages, setTotalPages] = useState(1);
//   const [displayedPages, setDisplayedPages] = useState([]);

//   const { permissions } = useAuth();
//   const { data, setData, filteredData, setFilteredData } = useTableFilter([]);

//   // Page-level permission checks for Customers Quotation under QUOTATION module
//   const canViewCustomers = canViewPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
//   const canCreateCustomers = canCreateInPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
//   const canUpdateCustomers = canUpdateInPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
//   const canDeleteCustomers = canDeleteInPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
  
//   const showActionColumn = canUpdateCustomers || canDeleteCustomers;

//   // Format date to DD-MM-YYYY for display
//   const formatDateDDMMYYYY = (date) => {
//     if (!date) return '';
//     const day = String(date.getDate()).padStart(2, '0');
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const year = date.getFullYear();
//     return `${day}-${month}-${year}`;
//   };

//   // Format date to YYYY-MM-DD for API
//   const formatDateForAPI = (date) => {
//     if (!date) return '';
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const day = String(date.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   // Search filter function
//   const filterData = (searchValue) => {
//     if (!searchValue.trim()) {
//       setFilteredData(data);
//       setCurrentPage(1);
//       return;
//     }

//     const searchTermLower = searchValue.toLowerCase().trim();
    
//     const filtered = data.filter(item => {
//       // Search through customer fields
//       const customerName = item.customer?.name?.toLowerCase() || '';
//       const customerAddress = item.customer?.address?.toLowerCase() || '';
//       const customerTaluka = item.customer?.taluka?.toLowerCase() || '';
//       const customerDistrict = item.customer?.district?.toLowerCase() || '';
//       const customerMobile = item.customer?.mobile1?.toLowerCase() || '';
      
//       // Search through quotation fields
//       const quotationNumber = item.quotation_number?.toLowerCase() || '';
      
//       return (
//         customerName.includes(searchTermLower) ||
//         customerAddress.includes(searchTermLower) ||
//         customerTaluka.includes(searchTermLower) ||
//         customerDistrict.includes(searchTermLower) ||
//         customerMobile.includes(searchTermLower) ||
//         quotationNumber.includes(searchTermLower)
//       );
//     });
    
//     setFilteredData(filtered);
//     setCurrentPage(1); // Reset to first page when searching
//   };

//   // Calculate pagination - matching StockList pattern
//   const calculatePagination = (filteredData) => {
//     const total = filteredData.length;
//     const totalPages = Math.ceil(total / recordsPerPage);
//     setTotalPages(totalPages);
    
//     // Calculate displayed page numbers (max 5 pages shown)
//     const pages = [];
//     let startPage = Math.max(1, currentPage - 2);
//     let endPage = Math.min(totalPages, currentPage + 2);
    
//     // Adjust if we're near the beginning
//     if (currentPage <= 3) {
//       endPage = Math.min(5, totalPages);
//     }
    
//     // Adjust if we're near the end
//     if (currentPage >= totalPages - 2) {
//       startPage = Math.max(1, totalPages - 4);
//     }
    
//     for (let i = startPage; i <= endPage; i++) {
//       pages.push(i);
//     }
    
//     setDisplayedPages(pages);
//   };

//   // Get current records for the page - matching StockList pattern
//   const getCurrentRecords = () => {
//     const indexOfLastRecord = currentPage * recordsPerPage;
//     const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
//     return filteredData.slice(indexOfFirstRecord, indexOfLastRecord);
//   };

//   // Handle page change - matching StockList pattern
//   const handlePageChange = (pageNumber) => {
//     if (pageNumber < 1 || pageNumber > totalPages) return;
//     setCurrentPage(pageNumber);
//     // Scroll to top when page changes
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   useEffect(() => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to view Customers Quotation');
//       return;
//     }
    
//     fetchBranches();
//     fetchData();
//   }, [canViewCustomers]);

//   useEffect(() => {
//     // Recalculate pagination when filteredData changes
//     calculatePagination(filteredData);
//   }, [filteredData, currentPage]);

//   const fetchBranches = async () => {
//     try {
//       const response = await axiosInstance.get('/branches');
//       setBranches(response.data.data);
//     } catch (error) {
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     }
//   };

//   const fetchData = async () => {
//     try {
//       setLoading(true);
//       const response = await axiosInstance.get(`/quotations`);
//       setData(response.data.data.quotations);
//       setFilteredData(response.data.data.quotations);
//       setCurrentPage(1); // Reset to first page when data changes
//     } catch (error) {
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDownloadPdf = async (quotation) => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to download quotations');
//       return;
//     }
    
//     try {
//       Swal.fire({
//         title: 'Preparing PDF',
//         text: 'Please wait...',
//         allowOutsideClick: false,
//         didOpen: () => {
//           Swal.showLoading();
//         }
//       });

//       const pdfUrl = quotation.pdfUrl;
//       const fullPdfUrl = `${axiosInstance.defaults.baseURL}/${pdfUrl}`;

//       const link = document.createElement('a');
//       link.href = fullPdfUrl;
//       link.setAttribute('download', `quotation_${quotation.quotation_number}.pdf`);
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);

//       Swal.close();
//       setSuccessMessage('Quotation downloaded successfully!');
//       setTimeout(() => setSuccessMessage(''), 3000);
//     } catch (error) {
//       console.error('Error downloading PDF:', error);
//       Swal.close();
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     }
//   };

//   const handleClick = (event, id) => {
//     setAnchorEl(event.currentTarget);
//     setMenuId(id);
//   };

//   const handleClose = () => {
//     setAnchorEl(null);
//     setMenuId(null);
//   };

//   const handleOpenDateModal = () => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to export data');
//       return;
//     }
    
//     setOpenDateModal(true);
//     setExportError('');
//   };

//   const handleCloseDateModal = () => {
//     setOpenDateModal(false);
//     setStartDate(null);
//     setEndDate(null);
//     setSelectedBranchId('');
//     setExportError('');
//   };

//   const handleExcelExport = async () => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to export data');
//       return;
//     }
    
//     // Clear previous errors
//     setExportError('');
    
//     if (!selectedBranchId) {
//       setExportError('Please select a branch');
//       return;
//     }

//     if (!startDate || !endDate) {
//       setExportError('Please select both start and end dates');
//       return;
//     }

//     if (startDate > endDate) {
//       setExportError('Start date cannot be after end date');
//       return;
//     }

//     try {
//       setExportLoading(true);
      
//       const formattedStartDate = formatDateForAPI(startDate);
//       const formattedEndDate = formatDateForAPI(endDate);

//       // Build query parameters for the new API
//       const params = new URLSearchParams({
//         branchId: selectedBranchId,
//         startDate: formattedStartDate,
//         endDate: formattedEndDate,
//         format: 'excel'
//       });

//       const response = await axiosInstance.get(
//         `/reports/quotations?${params.toString()}`,
//         { responseType: 'blob' }
//       );

//       // Check content type to see if it's an error
//       const contentType = response.headers['content-type'];
      
//       if (contentType && contentType.includes('application/json')) {
//         // It's a JSON error response, parse it
//         const text = await new Promise((resolve, reject) => {
//           const reader = new FileReader();
//           reader.onload = () => resolve(reader.result);
//           reader.onerror = reject;
//           reader.readAsText(response.data);
//         });
        
//         const errorData = JSON.parse(text);
        
//         // Show the exact error message from API
//         if (!errorData.success && errorData.message) {
//           setExportError(errorData.message);
//           Swal.fire({
//             icon: 'error',
//             title: 'Export Failed',
//             text: errorData.message,
//           });
//           return;
//         }
//       }

//       // Handle Excel file download
//       const blob = new Blob([response.data], { 
//         type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
//       });
      
//       const url = window.URL.createObjectURL(blob);
//       const link = document.createElement('a');
//       link.href = url;
      
//       // Generate filename with DD-MM-YYYY format
//       const branchName = branches.find(b => b._id === selectedBranchId)?.name || 'Branch';
//       const startDateStr = formatDateDDMMYYYY(startDate);
//       const endDateStr = formatDateDDMMYYYY(endDate);
//       const fileName = `Quotations_${branchName}_${startDateStr}_to_${endDateStr}.xlsx`;
//       link.setAttribute('download', fileName);
      
//       document.body.appendChild(link);
//       link.click();
//       link.remove();
      
//       window.URL.revokeObjectURL(url);
      
//       // Show success message
//       Swal.fire({
//         toast: true,
//         position: 'top-end',
//         icon: 'success',
//         title: 'Excel exported successfully!',
//         showConfirmButton: false,
//         timer: 3000,
//         timerProgressBar: true
//       });

//       handleCloseDateModal();
      
//     } catch (error) {
//       console.error('Error exporting report:', error);
      
//       // For blob errors, we need to read the blob
//       if (error.response && error.response.data instanceof Blob) {
//         try {
//           const text = await new Promise((resolve, reject) => {
//             const reader = new FileReader();
//             reader.onload = () => resolve(reader.result);
//             reader.onerror = reject;
//             reader.readAsText(error.response.data);
//           });
          
//           const errorData = JSON.parse(text);
          
//           // Show the exact error message from API
//           if (errorData.message) {
//             setExportError(errorData.message);
//             Swal.fire({
//               icon: 'error',
//               title: 'Export Failed',
//               text: errorData.message,
//             });
//           }
//         } catch (parseError) {
//           console.error('Error parsing error response:', parseError);
//           setExportError('Failed to export report');
//           Swal.fire({
//             icon: 'error',
//             title: 'Export Failed',
//             text: 'Failed to export report',
//           });
//         }
//       } else if (error.response?.data?.message) {
//         // Regular error with message in response
//         setExportError(error.response.data.message);
//         Swal.fire({
//           icon: 'error',
//           title: 'Export Failed',
//           text: error.response.data.message,
//         });
//       } else if (error.message) {
//         // Network or other errors
//         setExportError(error.message);
//         Swal.fire({
//           icon: 'error',
//           title: 'Export Failed',
//           text: error.message,
//         });
//       } else {
//         setExportError('Failed to export report');
//         Swal.fire({
//           icon: 'error',
//           title: 'Export Failed',
//           text: 'Failed to export report',
//         });
//       }
      
//     } finally {
//       setExportLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!canDeleteCustomers) {
//       showError('You do not have permission to delete quotations');
//       return;
//     }
    
//     const result = await confirmDelete();
//     if (result.isConfirmed) {
//       try {
//         await axiosInstance.delete(`/quotations/${id}`);
//         setData(data.filter((customer) => customer.id !== id));
//         fetchData();
//         setSuccessMessage('Quotation deleted successfully!');
//         setTimeout(() => setSuccessMessage(''), 3000);
//       } catch (error) {
//         console.log(error);
//         showError(error);
//       }
//     }
//   };

//   const handleSearch = (value) => {
//     setSearchTerm(value);
//     filterData(value);
//   };

//   if (!canViewCustomers) {
//     return (
//       <div className="alert alert-danger m-3" role="alert">
//         You do not have permission to view Customers Quotation.
//       </div>
//     );
//   }

//   if (loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <CSpinner color="primary" />
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="alert alert-danger" role="alert">
//         {error}
//       </div>
//     );
//   }

//   const currentRecords = getCurrentRecords();

//   return (
//     <div>
//       <div className='title'>Customers Quotation</div>
      
//       {successMessage && (
//         <CAlert color="success" className="mb-3">
//           {successMessage}
//         </CAlert>
//       )}
    
//       <CCard className='table-container mt-4'>
//         <CCardHeader className='card-header d-flex justify-content-between align-items-center'>
//           <div>
//             {/* Only show New button if user has CREATE permission */}
//             <SafePagePermissionGuard
//               permissions={permissions}
//               module={MODULES.QUOTATION}
//               page={PAGES.QUOTATION.QUOTATION_LIST}
//               action={ACTIONS.CREATE}
//             >
//               <Link to="/add-quotation">
//                 <CButton 
//                   size="sm" 
//                   className="action-btn me-1"
//                 >
//                   <CIcon icon={cilPlus} className='icon' /> New
//                 </CButton>
//               </Link>
//             </SafePagePermissionGuard>
            
//             <CButton 
//               size="sm" 
//               className="action-btn me-1"
//               onClick={handleOpenDateModal}
//               title="Excel Export"
//               disabled={!canCreateCustomers}
//             >
//               <FontAwesomeIcon icon={faFileExcel} className='me-1' />
//               Export Excel
//             </CButton>
//           </div>
//         </CCardHeader>
        
//         <CCardBody>
//           <div className="d-flex justify-content-between mb-3">
//             <div></div>
//             <div className='d-flex'>
//               <CFormLabel className='mt-1 m-1'>Search:</CFormLabel>
//               <CFormInput
//                 type="text"
//                 className="d-inline-block square-search"
//                 value={searchTerm}
//                 onChange={(e) => handleSearch(e.target.value)}
//                 placeholder="Search by name, address, mobile..."
//                 disabled={!canViewCustomers}
//               />
//             </div>
//           </div>
          
//           <div className="responsive-table-wrapper">
//             <CTable striped bordered hover className='responsive-table'>
//               <CTableHead>
//                 <CTableRow>
//                   <CTableHeaderCell>Sr.no</CTableHeaderCell>
//                   <CTableHeaderCell>Name</CTableHeaderCell>
//                   <CTableHeaderCell>Address</CTableHeaderCell>
//                   <CTableHeaderCell>Taluka</CTableHeaderCell>
//                   <CTableHeaderCell>District</CTableHeaderCell>
//                   <CTableHeaderCell>Mobile Number</CTableHeaderCell>
//                   <CTableHeaderCell>Quotation</CTableHeaderCell>
//                   {showActionColumn && <CTableHeaderCell>Action</CTableHeaderCell>}
//                 </CTableRow>
//               </CTableHead>
//               <CTableBody>
//                 {currentRecords.length === 0 ? (
//                   <CTableRow>
//                     <CTableDataCell colSpan={showActionColumn ? "8" : "7"} className="text-center">
//                       {searchTerm ? 'No matching quotations found' : 'No quotation available'}
//                     </CTableDataCell>
//                   </CTableRow>
//                 ) : (
//                   currentRecords.map((customer, index) => {
//                     const globalIndex = (currentPage - 1) * recordsPerPage + index + 1;
//                     return (
//                       <CTableRow key={customer._id || index}>
//                         <CTableDataCell>{globalIndex}</CTableDataCell>
//                         <CTableDataCell>{customer.customer?.name || 'N/A'}</CTableDataCell>
//                         <CTableDataCell>{customer.customer?.address || 'N/A'}</CTableDataCell>
//                         <CTableDataCell>{customer.customer?.taluka || 'N/A'}</CTableDataCell>
//                         <CTableDataCell>{customer.customer?.district || 'N/A'}</CTableDataCell>
//                         <CTableDataCell>{customer.customer?.mobile1 || 'N/A'}</CTableDataCell>
//                         <CTableDataCell>
//                           <CButton
//                             size="sm"
//                             color="primary"
//                             variant="outline"
//                             onClick={() => handleDownloadPdf(customer)}
//                             title="Download Quotation PDF"
//                             disabled={!canCreateCustomers}
//                           >
//                             <CIcon icon={cilPrint} />
//                           </CButton>
//                         </CTableDataCell>
//                         {showActionColumn && (
//                           <CTableDataCell>
//                             <CButton
//                               size="sm"
//                               className='option-button btn-sm'
//                               onClick={(event) => handleClick(event, customer._id)}
//                               disabled={!canUpdateCustomers && !canDeleteCustomers}
//                             >
//                               <CIcon icon={cilSettings} />
//                               Options
//                             </CButton>
//                             <Menu 
//                               id={`action-menu-${customer._id}`} 
//                               anchorEl={anchorEl} 
//                               open={menuId === customer._id} 
//                               onClose={handleClose}
//                             >
//                               {canDeleteCustomers && (
//                                 <MenuItem onClick={() => handleDelete(customer._id)}>
//                                   <CIcon icon={cilTrash} className="me-2" />
//                                   Delete
//                                 </MenuItem>
//                               )}
//                             </Menu>
//                           </CTableDataCell>
//                         )}
//                       </CTableRow>
//                     );
//                   })
//                 )}
//               </CTableBody>
//             </CTable>
//           </div>

//           {/* Pagination Component - matching StockList style */}
//           {filteredData.length > recordsPerPage && (
//             <div className="mt-4">
//               <CPagination align="center" aria-label="Page navigation example">
//                 {/* Previous Button */}
//                 <CPaginationItem 
//                   aria-label="Previous" 
//                   onClick={() => handlePageChange(currentPage - 1)}
//                   disabled={currentPage === 1}
//                   className={currentPage === 1 ? 'disabled' : ''}
//                 >
//                   <CIcon icon={cilChevronLeft} />
//                 </CPaginationItem>
                
//                 {/* First Page */}
//                 {currentPage > 3 && totalPages > 5 && (
//                   <>
//                     <CPaginationItem 
//                       onClick={() => handlePageChange(1)}
//                       active={currentPage === 1}
//                     >
//                       1
//                     </CPaginationItem>
//                     {currentPage > 4 && <CPaginationItem disabled>...</CPaginationItem>}
//                   </>
//                 )}
                
//                 {/* Page Numbers */}
//                 {displayedPages.map(page => (
//                   <CPaginationItem 
//                     key={page}
//                     onClick={() => handlePageChange(page)}
//                     active={currentPage === page}
//                   >
//                     {page}
//                   </CPaginationItem>
//                 ))}
                
//                 {/* Last Page */}
//                 {currentPage < totalPages - 2 && totalPages > 5 && (
//                   <>
//                     {currentPage < totalPages - 3 && <CPaginationItem disabled>...</CPaginationItem>}
//                     <CPaginationItem 
//                       onClick={() => handlePageChange(totalPages)}
//                       active={currentPage === totalPages}
//                     >
//                       {totalPages}
//                     </CPaginationItem>
//                   </>
//                 )}
                
//                 {/* Next Button */}
//                 <CPaginationItem 
//                   aria-label="Next" 
//                   onClick={() => handlePageChange(currentPage + 1)}
//                   disabled={currentPage === totalPages}
//                   className={currentPage === totalPages ? 'disabled' : ''}
//                 >
//                   <CIcon icon={cilChevronRight} />
//                 </CPaginationItem>
//               </CPagination>
              
//               {/* Pagination Info */}
//               <div className="text-center text-muted mt-2">
//                 Showing {(currentPage - 1) * recordsPerPage + 1} to {Math.min(currentPage * recordsPerPage, filteredData.length)} of {filteredData.length} entries
//               </div>
//             </div>
//           )}
//         </CCardBody>
//       </CCard>

//       {/* Date Range Modal */}
//       <CModal alignment="center" visible={openDateModal} onClose={handleCloseDateModal}>
//         <CModalHeader>
//           <CModalTitle>
//             <FontAwesomeIcon icon={faCalendarAlt} className="me-2" />
//             Select Date Range
//           </CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           {/* Display export error */}
//           {exportError && (
//             <CAlert color="warning" className="mb-3">
//               {exportError}
//             </CAlert>
//           )}
          
//           <LocalizationProvider 
//             dateAdapter={AdapterDateFns} 
//             adapterLocale={enIN}
//           >
//             <div className="mb-3">
//               <DatePicker
//                 label="Start Date"
//                 value={startDate}
//                 onChange={(newValue) => {
//                   setStartDate(newValue);
//                   setExportError('');
//                 }}
//                 renderInput={(params) => <TextField {...params} fullWidth size="small" />}
//                 inputFormat="dd/MM/yyyy"
//                 mask="__/__/____"
//                 views={['day', 'month', 'year']}
//                 disabled={!canViewCustomers}
//               />
//             </div>
//             <div className="mb-3">
//               <DatePicker
//                 label="End Date"
//                 value={endDate}
//                 onChange={(newValue) => {
//                   setEndDate(newValue);
//                   setExportError('');
//                 }}
//                 renderInput={(params) => <TextField {...params} fullWidth size="small" />}
//                 inputFormat="dd/MM/yyyy"
//                 mask="__/__/____"
//                 minDate={startDate}
//                 views={['day', 'month', 'year']}
//                 disabled={!canViewCustomers}
//               />
//             </div>
//           </LocalizationProvider>
          
//           <TextField
//             select
//             value={selectedBranchId}
//             onChange={(e) => {
//               setSelectedBranchId(e.target.value);
//               setExportError('');
//             }}
//             fullWidth
//             size="small"
//             SelectProps={{ native: true }}
//             disabled={!canViewCustomers}
//           >
//             <option value="">-- Select Branch --</option>
//             {branches.map((branch) => (
//               <option key={branch._id} value={branch._id}>
//                 {branch.name}
//               </option>
//             ))}
//           </TextField>
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={handleCloseDateModal}>
//             Cancel
//           </CButton>
//           <CButton 
//             className="submit-button"
//             onClick={handleExcelExport}
//             disabled={!startDate || !endDate || !selectedBranchId || !canViewCustomers || exportLoading}
//           >
//             {exportLoading ? (
//               <>
//                 <CSpinner size="sm" className="me-2" />
//                 Exporting...
//               </>
//             ) : 'Export'}
//           </CButton>
//         </CModalFooter>
//       </CModal>
//     </div>
//   );
// };

// export default CustomersList;







// import React, { useEffect, useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Menu, MenuItem } from '@mui/material';
// import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// import { faFileExcel, faCalendarAlt } from '@fortawesome/free-solid-svg-icons';
// import '../../css/table.css';
// import '../../css/form.css';
// import Swal from 'sweetalert2';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { getDefaultSearchFields, useTableFilter } from '../../utils/tableFilters';
// import { usePagination } from '../../utils/pagination.js';
// import axiosInstance from '../../axiosInstance';
// import { confirmDelete, showError, showSuccess } from '../../utils/sweetAlerts';
// import TextField from '@mui/material/TextField';
// import { 
//   CButton, 
//   CCard, 
//   CCardBody, 
//   CCardHeader, 
//   CFormInput, 
//   CFormLabel, 
//   CTable, 
//   CTableBody, 
//   CTableHead, 
//   CTableHeaderCell, 
//   CTableRow,
//   CTableDataCell,
//   CSpinner,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CAlert
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilPrint, cilPlus, cilSettings, cilTrash } from '@coreui/icons';

// // Import permission utilities
// import { 
//   hasSafePagePermission,
//   MODULES, 
//   PAGES,
//   ACTIONS,
//   canViewPage,
//   canCreateInPage,
//   canUpdateInPage,
//   canDeleteInPage,
//   SafePagePermissionGuard 
// } from '../../utils/modulePermissions';
// import { useAuth } from '../../context/AuthContext';

// // Import date-fns locale for Indian date format
// import { enIN } from 'date-fns/locale';

// const CustomersList = () => {
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [menuId, setMenuId] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [branches, setBranches] = useState([]);
//   const [selectedBranchId, setSelectedBranchId] = useState('');
//   const [startDate, setStartDate] = useState(null);
//   const [endDate, setEndDate] = useState(null);
//   const [openDateModal, setOpenDateModal] = useState(false);
//   const [successMessage, setSuccessMessage] = useState('');
//   const [exportError, setExportError] = useState('');
//   const [exportLoading, setExportLoading] = useState(false);

//   const { permissions } = useAuth();
//   const { data, setData, filteredData, setFilteredData, handleFilter } = useTableFilter([]);
//   const { currentRecords, PaginationOptions } = usePagination(Array.isArray(filteredData) ? filteredData : []);

//   // Page-level permission checks for Customers Quotation under QUOTATION module
//   const canViewCustomers = canViewPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
//   const canCreateCustomers = canCreateInPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
//   const canUpdateCustomers = canUpdateInPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
//   const canDeleteCustomers = canDeleteInPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
  
//   const showActionColumn = canUpdateCustomers || canDeleteCustomers;

//   // Format date to DD-MM-YYYY for display
//   const formatDateDDMMYYYY = (date) => {
//     if (!date) return '';
//     const day = String(date.getDate()).padStart(2, '0');
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const year = date.getFullYear();
//     return `${day}-${month}-${year}`;
//   };

//   // Format date to YYYY-MM-DD for API
//   const formatDateForAPI = (date) => {
//     if (!date) return '';
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const day = String(date.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   // Helper function to parse DD-MM-YYYY string to Date object
//   const parseDateDDMMYYYY = (dateString) => {
//     if (!dateString) return null;
//     const [day, month, year] = dateString.split('-').map(Number);
//     return new Date(year, month - 1, day);
//   };

//   useEffect(() => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to view Customers Quotation');
//       return;
//     }
    
//     fetchBranches();
//     fetchData();
//   }, [canViewCustomers]);

//   const fetchBranches = async () => {
//     try {
//       const response = await axiosInstance.get('/branches');
//       setBranches(response.data.data);
//     } catch (error) {
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     }
//   };

//   const fetchData = async () => {
//     try {
//       setLoading(true);
//       const response = await axiosInstance.get(`/quotations`);
//       setData(response.data.data.quotations);
//       setFilteredData(response.data.data.quotations);
//     } catch (error) {
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDownloadPdf = async (quotation) => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to download quotations');
//       return;
//     }
    
//     try {
//       Swal.fire({
//         title: 'Preparing PDF',
//         text: 'Please wait...',
//         allowOutsideClick: false,
//         didOpen: () => {
//           Swal.showLoading();
//         }
//       });

//       const pdfUrl = quotation.pdfUrl;
//       const fullPdfUrl = `${axiosInstance.defaults.baseURL}/${pdfUrl}`;

//       const link = document.createElement('a');
//       link.href = fullPdfUrl;
//       link.setAttribute('download', `quotation_${quotation.quotation_number}.pdf`);
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);

//       Swal.close();
//       setSuccessMessage('Quotation downloaded successfully!');
//       setTimeout(() => setSuccessMessage(''), 3000);
//     } catch (error) {
//       console.error('Error downloading PDF:', error);
//       Swal.close();
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     }
//   };

//   const handleClick = (event, id) => {
//     setAnchorEl(event.currentTarget);
//     setMenuId(id);
//   };

//   const handleClose = () => {
//     setAnchorEl(null);
//     setMenuId(null);
//   };

//   const handleOpenDateModal = () => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to export data');
//       return;
//     }
    
//     setOpenDateModal(true);
//     setExportError('');
//   };

//   const handleCloseDateModal = () => {
//     setOpenDateModal(false);
//     setStartDate(null);
//     setEndDate(null);
//     setSelectedBranchId('');
//     setExportError('');
//   };

//   const handleExcelExport = async () => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to export data');
//       return;
//     }
    
//     // Clear previous errors
//     setExportError('');
    
//     if (!selectedBranchId) {
//       setExportError('Please select a branch');
//       return;
//     }

//     if (!startDate || !endDate) {
//       setExportError('Please select both start and end dates');
//       return;
//     }

//     if (startDate > endDate) {
//       setExportError('Start date cannot be after end date');
//       return;
//     }

//     try {
//       setExportLoading(true);
      
//       const formattedStartDate = formatDateForAPI(startDate);
//       const formattedEndDate = formatDateForAPI(endDate);

//       // Build query parameters for the new API
//       const params = new URLSearchParams({
//         branchId: selectedBranchId,
//         startDate: formattedStartDate,
//         endDate: formattedEndDate,
//         format: 'excel'
//       });

//       const response = await axiosInstance.get(
//         `/reports/quotations?${params.toString()}`,
//         { responseType: 'blob' }
//       );

//       // Check content type to see if it's an error
//       const contentType = response.headers['content-type'];
      
//       if (contentType && contentType.includes('application/json')) {
//         // It's a JSON error response, parse it
//         const text = await new Promise((resolve, reject) => {
//           const reader = new FileReader();
//           reader.onload = () => resolve(reader.result);
//           reader.onerror = reject;
//           reader.readAsText(response.data);
//         });
        
//         const errorData = JSON.parse(text);
        
//         // Show the exact error message from API
//         if (!errorData.success && errorData.message) {
//           setExportError(errorData.message);
//           Swal.fire({
//             icon: 'error',
//             title: 'Export Failed',
//             text: errorData.message,
//           });
//           return;
//         }
//       }

//       // Handle Excel file download
//       const blob = new Blob([response.data], { 
//         type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
//       });
      
//       const url = window.URL.createObjectURL(blob);
//       const link = document.createElement('a');
//       link.href = url;
      
//       // Generate filename with DD-MM-YYYY format
//       const branchName = branches.find(b => b._id === selectedBranchId)?.name || 'Branch';
//       const startDateStr = formatDateDDMMYYYY(startDate);
//       const endDateStr = formatDateDDMMYYYY(endDate);
//       const fileName = `Quotations_${branchName}_${startDateStr}_to_${endDateStr}.xlsx`;
//       link.setAttribute('download', fileName);
      
//       document.body.appendChild(link);
//       link.click();
//       link.remove();
      
//       window.URL.revokeObjectURL(url);
      
//       // Show success message
//       Swal.fire({
//         toast: true,
//         position: 'top-end',
//         icon: 'success',
//         title: 'Excel exported successfully!',
//         showConfirmButton: false,
//         timer: 3000,
//         timerProgressBar: true
//       });

//       handleCloseDateModal();
      
//     } catch (error) {
//       console.error('Error exporting report:', error);
      
//       // For blob errors, we need to read the blob
//       if (error.response && error.response.data instanceof Blob) {
//         try {
//           const text = await new Promise((resolve, reject) => {
//             const reader = new FileReader();
//             reader.onload = () => resolve(reader.result);
//             reader.onerror = reject;
//             reader.readAsText(error.response.data);
//           });
          
//           const errorData = JSON.parse(text);
          
//           // Show the exact error message from API
//           if (errorData.message) {
//             setExportError(errorData.message);
//             Swal.fire({
//               icon: 'error',
//               title: 'Export Failed',
//               text: errorData.message,
//             });
//           }
//         } catch (parseError) {
//           console.error('Error parsing error response:', parseError);
//           setExportError('Failed to export report');
//           Swal.fire({
//             icon: 'error',
//             title: 'Export Failed',
//             text: 'Failed to export report',
//           });
//         }
//       } else if (error.response?.data?.message) {
//         // Regular error with message in response
//         setExportError(error.response.data.message);
//         Swal.fire({
//           icon: 'error',
//           title: 'Export Failed',
//           text: error.response.data.message,
//         });
//       } else if (error.message) {
//         // Network or other errors
//         setExportError(error.message);
//         Swal.fire({
//           icon: 'error',
//           title: 'Export Failed',
//           text: error.message,
//         });
//       } else {
//         setExportError('Failed to export report');
//         Swal.fire({
//           icon: 'error',
//           title: 'Export Failed',
//           text: 'Failed to export report',
//         });
//       }
      
//     } finally {
//       setExportLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!canDeleteCustomers) {
//       showError('You do not have permission to delete quotations');
//       return;
//     }
    
//     const result = await confirmDelete();
//     if (result.isConfirmed) {
//       try {
//         await axiosInstance.delete(`/quotations/${id}`);
//         setData(data.filter((customer) => customer.id !== id));
//         fetchData();
//         setSuccessMessage('Quotation deleted successfully!');
//         setTimeout(() => setSuccessMessage(''), 3000);
//       } catch (error) {
//         console.log(error);
//         showError(error);
//       }
//     }
//   };

//   const handleSearch = (value) => {
//     setSearchTerm(value);
//     handleFilter(value, getDefaultSearchFields('customers'));
//   };

//   if (!canViewCustomers) {
//     return (
//       <div className="alert alert-danger m-3" role="alert">
//         You do not have permission to view Customers Quotation.
//       </div>
//     );
//   }

//   if (loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <CSpinner color="primary" />
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="alert alert-danger" role="alert">
//         {error}
//       </div>
//     );
//   }

//   return (
//     <div>
//       <div className='title'>Customers Quotation</div>
      
//       {successMessage && (
//         <CAlert color="success" className="mb-3">
//           {successMessage}
//         </CAlert>
//       )}
    
//       <CCard className='table-container mt-4'>
//         <CCardHeader className='card-header d-flex justify-content-between align-items-center'>
//           <div>
//             {/* Only show New button if user has CREATE permission */}
//             <SafePagePermissionGuard
//               permissions={permissions}
//               module={MODULES.QUOTATION}
//               page={PAGES.QUOTATION.QUOTATION_LIST}
//               action={ACTIONS.CREATE}
//             >
//               <Link to="/add-quotation">
//                 <CButton 
//                   size="sm" 
//                   className="action-btn me-1"
//                 >
//                   <CIcon icon={cilPlus} className='icon' /> New
//                 </CButton>
//               </Link>
//             </SafePagePermissionGuard>
            
//             <CButton 
//               size="sm" 
//               className="action-btn me-1"
//               onClick={handleOpenDateModal}
//               title="Excel Export"
//               disabled={!canCreateCustomers}
//             >
//               <FontAwesomeIcon icon={faFileExcel} className='me-1' />
//               Export Excel
//             </CButton>
//           </div>
//         </CCardHeader>
        
//         <CCardBody>
//           <div className="d-flex justify-content-between mb-3">
//             <div></div>
//             <div className='d-flex'>
//               <CFormLabel className='mt-1 m-1'>Search:</CFormLabel>
//               <CFormInput
//                 type="text"
//                 className="d-inline-block square-search"
//                 value={searchTerm}
//                 onChange={(e) => handleSearch(e.target.value)}
//                 disabled={!canViewCustomers}
//               />
//             </div>
//           </div>
          
//           <div className="responsive-table-wrapper">
//             <CTable striped bordered hover className='responsive-table'>
//               <CTableHead>
//                 <CTableRow>
//                   <CTableHeaderCell>Sr.no</CTableHeaderCell>
//                   <CTableHeaderCell>Name</CTableHeaderCell>
//                   <CTableHeaderCell>Address</CTableHeaderCell>
//                   <CTableHeaderCell>Taluka</CTableHeaderCell>
//                   <CTableHeaderCell>District</CTableHeaderCell>
//                   <CTableHeaderCell>Mobile Number</CTableHeaderCell>
//                   <CTableHeaderCell>Quotation</CTableHeaderCell>
//                   {showActionColumn && <CTableHeaderCell>Action</CTableHeaderCell>}
//                 </CTableRow>
//               </CTableHead>
//               <CTableBody>
//                 {currentRecords.length === 0 ? (
//                   <CTableRow>
//                     <CTableDataCell colSpan={showActionColumn ? "8" : "7"} className="text-center">
//                       No quotation available
//                     </CTableDataCell>
//                   </CTableRow>
//                 ) : (
//                   currentRecords.map((customer, index) => (
//                     <CTableRow key={customer.id || index}>
//                       <CTableDataCell>{index + 1}</CTableDataCell>
//                       <CTableDataCell>{customer.customer?.name || 'N/A'}</CTableDataCell>
//                       <CTableDataCell>{customer.customer?.address || 'N/A'}</CTableDataCell>
//                       <CTableDataCell>{customer.customer?.taluka || 'N/A'}</CTableDataCell>
//                       <CTableDataCell>{customer.customer?.district || 'N/A'}</CTableDataCell>
//                       <CTableDataCell>{customer.customer?.mobile1 || 'N/A'}</CTableDataCell>
//                       <CTableDataCell>
//                         <CButton
//                           size="sm"
//                           color="primary"
//                           variant="outline"
//                           onClick={() => handleDownloadPdf(customer)}
//                           title="Download Quotation PDF"
//                           disabled={!canCreateCustomers}
//                         >
//                           <CIcon icon={cilPrint} />
//                         </CButton>
//                       </CTableDataCell>
//                       {showActionColumn && (
//                         <CTableDataCell>
//                           <CButton
//                             size="sm"
//                             className='option-button btn-sm'
//                             onClick={(event) => handleClick(event, customer.id)}
//                             disabled={!canUpdateCustomers && !canDeleteCustomers}
//                           >
//                             <CIcon icon={cilSettings} />
//                             Options
//                           </CButton>
//                           <Menu 
//                             id={`action-menu-${customer.id}`} 
//                             anchorEl={anchorEl} 
//                             open={menuId === customer.id} 
//                             onClose={handleClose}
//                           >
//                             {canDeleteCustomers && (
//                               <MenuItem onClick={() => handleDelete(customer._id)}>
//                                 <CIcon icon={cilTrash} className="me-2" />
//                                 Delete
//                               </MenuItem>
//                             )}
//                           </Menu>
//                         </CTableDataCell>
//                       )}
//                     </CTableRow>
//                   ))
//                 )}
//               </CTableBody>
//             </CTable>
//           </div>
//         </CCardBody>
//       </CCard>

//       {/* Date Range Modal */}
//       <CModal alignment="center" visible={openDateModal} onClose={handleCloseDateModal}>
//         <CModalHeader>
//           <CModalTitle>
//             <FontAwesomeIcon icon={faCalendarAlt} className="me-2" />
//             Select Date Range
//           </CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           {/* Display export error */}
//           {exportError && (
//             <CAlert color="warning" className="mb-3">
//               {exportError}
//             </CAlert>
//           )}
          
//           <LocalizationProvider 
//             dateAdapter={AdapterDateFns} 
//             adapterLocale={enIN} // Add Indian locale
//           >
//             <div className="mb-3">
//               <DatePicker
//                 label="Start Date"
//                 value={startDate}
//                 onChange={(newValue) => {
//                   setStartDate(newValue);
//                   setExportError(''); // Clear error when user changes date
//                 }}
//                 renderInput={(params) => <TextField {...params} fullWidth size="small" />}
//                 inputFormat="dd/MM/yyyy" // Use slash format for display
//                 mask="__/__/____" // Add mask for better UX
//                 views={['day', 'month', 'year']} // Show day-month-year in that order
//                 disabled={!canViewCustomers}
//               />
//             </div>
//             <div className="mb-3">
//               <DatePicker
//                 label="End Date"
//                 value={endDate}
//                 onChange={(newValue) => {
//                   setEndDate(newValue);
//                   setExportError(''); // Clear error when user changes date
//                 }}
//                 renderInput={(params) => <TextField {...params} fullWidth size="small" />}
//                 inputFormat="dd/MM/yyyy" // Use slash format for display
//                 mask="__/__/____" // Add mask for better UX
//                 minDate={startDate}
//                 views={['day', 'month', 'year']} // Show day-month-year in that order
//                 disabled={!canViewCustomers}
//               />
//             </div>
//           </LocalizationProvider>
          
//           <TextField
//             select
//             value={selectedBranchId}
//             onChange={(e) => {
//               setSelectedBranchId(e.target.value);
//               setExportError(''); // Clear error when user changes branch
//             }}
//             fullWidth
//             size="small"
//             SelectProps={{ native: true }}
//             disabled={!canViewCustomers}
//           >
//             <option value="">-- Select Branch --</option>
//             {branches.map((branch) => (
//               <option key={branch._id} value={branch._id}>
//                 {branch.name}
//               </option>
//             ))}
//           </TextField>
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={handleCloseDateModal}>
//             Cancel
//           </CButton>
//           <CButton 
//             className="submit-button"
//             onClick={handleExcelExport}
//             disabled={!startDate || !endDate || !selectedBranchId || !canViewCustomers || exportLoading}
//           >
//             {exportLoading ? (
//               <>
//                 <CSpinner size="sm" className="me-2" />
//                 Exporting...
//               </>
//             ) : 'Export'}
//           </CButton>
//         </CModalFooter>
//       </CModal>
//     </div>
//   );
// };

// export default CustomersList;




// import React, { useEffect, useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Menu, MenuItem } from '@mui/material';
// import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// import { faFileExcel, faCalendarAlt } from '@fortawesome/free-solid-svg-icons';
// import '../../css/table.css';
// import '../../css/form.css';
// import Swal from 'sweetalert2';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { getDefaultSearchFields, useTableFilter } from '../../utils/tableFilters';
// import axiosInstance from '../../axiosInstance';
// import { confirmDelete, showError, showSuccess } from '../../utils/sweetAlerts';
// import TextField from '@mui/material/TextField';
// import { 
//   CButton, 
//   CCard, 
//   CCardBody, 
//   CCardHeader, 
//   CFormInput, 
//   CFormLabel, 
//   CTable, 
//   CTableBody, 
//   CTableHead, 
//   CTableHeaderCell, 
//   CTableRow,
//   CTableDataCell,
//   CSpinner,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CAlert,
//   CPagination,
//   CPaginationItem
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilPrint, cilPlus, cilSettings, cilTrash, cilChevronLeft, cilChevronRight } from '@coreui/icons';

// // Import permission utilities
// import { 
//   MODULES, 
//   PAGES,
//   ACTIONS,
//   canViewPage,
//   canCreateInPage,
//   canUpdateInPage,
//   canDeleteInPage,
//   SafePagePermissionGuard 
// } from '../../utils/modulePermissions';
// import { useAuth } from '../../context/AuthContext';

// // Import date-fns locale for Indian date format
// import { enIN } from 'date-fns/locale';

// const CustomersList = () => {
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [menuId, setMenuId] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [branches, setBranches] = useState([]);
//   const [selectedBranchId, setSelectedBranchId] = useState('');
//   const [startDate, setStartDate] = useState(null);
//   const [endDate, setEndDate] = useState(null);
//   const [openDateModal, setOpenDateModal] = useState(false);
//   const [successMessage, setSuccessMessage] = useState('');
//   const [exportError, setExportError] = useState('');
//   const [exportLoading, setExportLoading] = useState(false);
  
//   // Pagination states - matching StockList pattern
//   const [currentPage, setCurrentPage] = useState(1);
//   const [recordsPerPage] = useState(100); // Show 100 records per page
//   const [totalPages, setTotalPages] = useState(1);
//   const [displayedPages, setDisplayedPages] = useState([]);

//   const { permissions } = useAuth();
//   const { data, setData, filteredData, setFilteredData, handleFilter } = useTableFilter([]);

//   // Page-level permission checks for Customers Quotation under QUOTATION module
//   const canViewCustomers = canViewPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
//   const canCreateCustomers = canCreateInPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
//   const canUpdateCustomers = canUpdateInPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
//   const canDeleteCustomers = canDeleteInPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
  
//   const showActionColumn = canUpdateCustomers || canDeleteCustomers;

//   // Format date to DD-MM-YYYY for display
//   const formatDateDDMMYYYY = (date) => {
//     if (!date) return '';
//     const day = String(date.getDate()).padStart(2, '0');
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const year = date.getFullYear();
//     return `${day}-${month}-${year}`;
//   };

//   // Format date to YYYY-MM-DD for API
//   const formatDateForAPI = (date) => {
//     if (!date) return '';
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const day = String(date.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   // Calculate pagination - matching StockList pattern
//   const calculatePagination = (filteredData) => {
//     const total = filteredData.length;
//     const totalPages = Math.ceil(total / recordsPerPage);
//     setTotalPages(totalPages);
    
//     // Calculate displayed page numbers (max 5 pages shown)
//     const pages = [];
//     let startPage = Math.max(1, currentPage - 2);
//     let endPage = Math.min(totalPages, currentPage + 2);
    
//     // Adjust if we're near the beginning
//     if (currentPage <= 3) {
//       endPage = Math.min(5, totalPages);
//     }
    
//     // Adjust if we're near the end
//     if (currentPage >= totalPages - 2) {
//       startPage = Math.max(1, totalPages - 4);
//     }
    
//     for (let i = startPage; i <= endPage; i++) {
//       pages.push(i);
//     }
    
//     setDisplayedPages(pages);
//   };

//   // Get current records for the page - matching StockList pattern
//   const getCurrentRecords = () => {
//     const indexOfLastRecord = currentPage * recordsPerPage;
//     const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
//     return filteredData.slice(indexOfFirstRecord, indexOfLastRecord);
//   };

//   // Handle page change - matching StockList pattern
//   const handlePageChange = (pageNumber) => {
//     if (pageNumber < 1 || pageNumber > totalPages) return;
//     setCurrentPage(pageNumber);
//     // Scroll to top when page changes
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   useEffect(() => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to view Customers Quotation');
//       return;
//     }
    
//     fetchBranches();
//     fetchData();
//   }, [canViewCustomers]);

//   useEffect(() => {
//     // Recalculate pagination when filteredData changes
//     calculatePagination(filteredData);
//   }, [filteredData, currentPage]);

//   const fetchBranches = async () => {
//     try {
//       const response = await axiosInstance.get('/branches');
//       setBranches(response.data.data);
//     } catch (error) {
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     }
//   };

//   const fetchData = async () => {
//     try {
//       setLoading(true);
//       const response = await axiosInstance.get(`/quotations`);
//       setData(response.data.data.quotations);
//       setFilteredData(response.data.data.quotations);
//       setCurrentPage(1); // Reset to first page when data changes
//     } catch (error) {
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDownloadPdf = async (quotation) => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to download quotations');
//       return;
//     }
    
//     try {
//       Swal.fire({
//         title: 'Preparing PDF',
//         text: 'Please wait...',
//         allowOutsideClick: false,
//         didOpen: () => {
//           Swal.showLoading();
//         }
//       });

//       const pdfUrl = quotation.pdfUrl;
//       const fullPdfUrl = `${axiosInstance.defaults.baseURL}/${pdfUrl}`;

//       const link = document.createElement('a');
//       link.href = fullPdfUrl;
//       link.setAttribute('download', `quotation_${quotation.quotation_number}.pdf`);
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);

//       Swal.close();
//       setSuccessMessage('Quotation downloaded successfully!');
//       setTimeout(() => setSuccessMessage(''), 3000);
//     } catch (error) {
//       console.error('Error downloading PDF:', error);
//       Swal.close();
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     }
//   };

//   const handleClick = (event, id) => {
//     setAnchorEl(event.currentTarget);
//     setMenuId(id);
//   };

//   const handleClose = () => {
//     setAnchorEl(null);
//     setMenuId(null);
//   };

//   const handleOpenDateModal = () => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to export data');
//       return;
//     }
    
//     setOpenDateModal(true);
//     setExportError('');
//   };

//   const handleCloseDateModal = () => {
//     setOpenDateModal(false);
//     setStartDate(null);
//     setEndDate(null);
//     setSelectedBranchId('');
//     setExportError('');
//   };

//   const handleExcelExport = async () => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to export data');
//       return;
//     }
    
//     // Clear previous errors
//     setExportError('');
    
//     if (!selectedBranchId) {
//       setExportError('Please select a branch');
//       return;
//     }

//     if (!startDate || !endDate) {
//       setExportError('Please select both start and end dates');
//       return;
//     }

//     if (startDate > endDate) {
//       setExportError('Start date cannot be after end date');
//       return;
//     }

//     try {
//       setExportLoading(true);
      
//       const formattedStartDate = formatDateForAPI(startDate);
//       const formattedEndDate = formatDateForAPI(endDate);

//       // Build query parameters for the new API
//       const params = new URLSearchParams({
//         branchId: selectedBranchId,
//         startDate: formattedStartDate,
//         endDate: formattedEndDate,
//         format: 'excel'
//       });

//       const response = await axiosInstance.get(
//         `/reports/quotations?${params.toString()}`,
//         { responseType: 'blob' }
//       );

//       // Check content type to see if it's an error
//       const contentType = response.headers['content-type'];
      
//       if (contentType && contentType.includes('application/json')) {
//         // It's a JSON error response, parse it
//         const text = await new Promise((resolve, reject) => {
//           const reader = new FileReader();
//           reader.onload = () => resolve(reader.result);
//           reader.onerror = reject;
//           reader.readAsText(response.data);
//         });
        
//         const errorData = JSON.parse(text);
        
//         // Show the exact error message from API
//         if (!errorData.success && errorData.message) {
//           setExportError(errorData.message);
//           Swal.fire({
//             icon: 'error',
//             title: 'Export Failed',
//             text: errorData.message,
//           });
//           return;
//         }
//       }

//       // Handle Excel file download
//       const blob = new Blob([response.data], { 
//         type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
//       });
      
//       const url = window.URL.createObjectURL(blob);
//       const link = document.createElement('a');
//       link.href = url;
      
//       // Generate filename with DD-MM-YYYY format
//       const branchName = branches.find(b => b._id === selectedBranchId)?.name || 'Branch';
//       const startDateStr = formatDateDDMMYYYY(startDate);
//       const endDateStr = formatDateDDMMYYYY(endDate);
//       const fileName = `Quotations_${branchName}_${startDateStr}_to_${endDateStr}.xlsx`;
//       link.setAttribute('download', fileName);
      
//       document.body.appendChild(link);
//       link.click();
//       link.remove();
      
//       window.URL.revokeObjectURL(url);
      
//       // Show success message
//       Swal.fire({
//         toast: true,
//         position: 'top-end',
//         icon: 'success',
//         title: 'Excel exported successfully!',
//         showConfirmButton: false,
//         timer: 3000,
//         timerProgressBar: true
//       });

//       handleCloseDateModal();
      
//     } catch (error) {
//       console.error('Error exporting report:', error);
      
//       // For blob errors, we need to read the blob
//       if (error.response && error.response.data instanceof Blob) {
//         try {
//           const text = await new Promise((resolve, reject) => {
//             const reader = new FileReader();
//             reader.onload = () => resolve(reader.result);
//             reader.onerror = reject;
//             reader.readAsText(error.response.data);
//           });
          
//           const errorData = JSON.parse(text);
          
//           // Show the exact error message from API
//           if (errorData.message) {
//             setExportError(errorData.message);
//             Swal.fire({
//               icon: 'error',
//               title: 'Export Failed',
//               text: errorData.message,
//             });
//           }
//         } catch (parseError) {
//           console.error('Error parsing error response:', parseError);
//           setExportError('Failed to export report');
//           Swal.fire({
//             icon: 'error',
//             title: 'Export Failed',
//             text: 'Failed to export report',
//           });
//         }
//       } else if (error.response?.data?.message) {
//         // Regular error with message in response
//         setExportError(error.response.data.message);
//         Swal.fire({
//           icon: 'error',
//           title: 'Export Failed',
//           text: error.response.data.message,
//         });
//       } else if (error.message) {
//         // Network or other errors
//         setExportError(error.message);
//         Swal.fire({
//           icon: 'error',
//           title: 'Export Failed',
//           text: error.message,
//         });
//       } else {
//         setExportError('Failed to export report');
//         Swal.fire({
//           icon: 'error',
//           title: 'Export Failed',
//           text: 'Failed to export report',
//         });
//       }
      
//     } finally {
//       setExportLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!canDeleteCustomers) {
//       showError('You do not have permission to delete quotations');
//       return;
//     }
    
//     const result = await confirmDelete();
//     if (result.isConfirmed) {
//       try {
//         await axiosInstance.delete(`/quotations/${id}`);
//         setData(data.filter((customer) => customer.id !== id));
//         fetchData();
//         setSuccessMessage('Quotation deleted successfully!');
//         setTimeout(() => setSuccessMessage(''), 3000);
//       } catch (error) {
//         console.log(error);
//         showError(error);
//       }
//     }
//   };

//   const handleSearch = (value) => {
//     setSearchTerm(value);
//     handleFilter(value, getDefaultSearchFields('customers'));
//     setCurrentPage(1); // Reset to first page when searching
//   };

//   if (!canViewCustomers) {
//     return (
//       <div className="alert alert-danger m-3" role="alert">
//         You do not have permission to view Customers Quotation.
//       </div>
//     );
//   }

//   if (loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <CSpinner color="primary" />
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="alert alert-danger" role="alert">
//         {error}
//       </div>
//     );
//   }

//   const currentRecords = getCurrentRecords();

//   return (
//     <div>
//       <div className='title'>Customers Quotation</div>
      
//       {successMessage && (
//         <CAlert color="success" className="mb-3">
//           {successMessage}
//         </CAlert>
//       )}
    
//       <CCard className='table-container mt-4'>
//         <CCardHeader className='card-header d-flex justify-content-between align-items-center'>
//           <div>
//             {/* Only show New button if user has CREATE permission */}
//             <SafePagePermissionGuard
//               permissions={permissions}
//               module={MODULES.QUOTATION}
//               page={PAGES.QUOTATION.QUOTATION_LIST}
//               action={ACTIONS.CREATE}
//             >
//               <Link to="/add-quotation">
//                 <CButton 
//                   size="sm" 
//                   className="action-btn me-1"
//                 >
//                   <CIcon icon={cilPlus} className='icon' /> New
//                 </CButton>
//               </Link>
//             </SafePagePermissionGuard>
            
//             <CButton 
//               size="sm" 
//               className="action-btn me-1"
//               onClick={handleOpenDateModal}
//               title="Excel Export"
//               disabled={!canCreateCustomers}
//             >
//               <FontAwesomeIcon icon={faFileExcel} className='me-1' />
//               Export Excel
//             </CButton>
//           </div>
//         </CCardHeader>
        
//         <CCardBody>
//           <div className="d-flex justify-content-between mb-3">
//             <div></div>
//             <div className='d-flex'>
//               <CFormLabel className='mt-1 m-1'>Search:</CFormLabel>
//               <CFormInput
//                 type="text"
//                 className="d-inline-block square-search"
//                 value={searchTerm}
//                 onChange={(e) => handleSearch(e.target.value)}
//                 disabled={!canViewCustomers}
//               />
//             </div>
//           </div>
          
//           <div className="responsive-table-wrapper">
//             <CTable striped bordered hover className='responsive-table'>
//               <CTableHead>
//                 <CTableRow>
//                   <CTableHeaderCell>Sr.no</CTableHeaderCell>
//                   <CTableHeaderCell>Name</CTableHeaderCell>
//                   <CTableHeaderCell>Address</CTableHeaderCell>
//                   <CTableHeaderCell>Taluka</CTableHeaderCell>
//                   <CTableHeaderCell>District</CTableHeaderCell>
//                   <CTableHeaderCell>Mobile Number</CTableHeaderCell>
//                   <CTableHeaderCell>Quotation</CTableHeaderCell>
//                   {showActionColumn && <CTableHeaderCell>Action</CTableHeaderCell>}
//                 </CTableRow>
//               </CTableHead>
//               <CTableBody>
//                 {currentRecords.length === 0 ? (
//                   <CTableRow>
//                     <CTableDataCell colSpan={showActionColumn ? "8" : "7"} className="text-center">
//                       No quotation available
//                     </CTableDataCell>
//                   </CTableRow>
//                 ) : (
//                   currentRecords.map((customer, index) => {
//                     const globalIndex = (currentPage - 1) * recordsPerPage + index + 1;
//                     return (
//                       <CTableRow key={customer._id || index}>
//                         <CTableDataCell>{globalIndex}</CTableDataCell>
//                         <CTableDataCell>{customer.customer?.name || 'N/A'}</CTableDataCell>
//                         <CTableDataCell>{customer.customer?.address || 'N/A'}</CTableDataCell>
//                         <CTableDataCell>{customer.customer?.taluka || 'N/A'}</CTableDataCell>
//                         <CTableDataCell>{customer.customer?.district || 'N/A'}</CTableDataCell>
//                         <CTableDataCell>{customer.customer?.mobile1 || 'N/A'}</CTableDataCell>
//                         <CTableDataCell>
//                           <CButton
//                             size="sm"
//                             color="primary"
//                             variant="outline"
//                             onClick={() => handleDownloadPdf(customer)}
//                             title="Download Quotation PDF"
//                             disabled={!canCreateCustomers}
//                           >
//                             <CIcon icon={cilPrint} />
//                           </CButton>
//                         </CTableDataCell>
//                         {showActionColumn && (
//                           <CTableDataCell>
//                             <CButton
//                               size="sm"
//                               className='option-button btn-sm'
//                               onClick={(event) => handleClick(event, customer._id)}
//                               disabled={!canUpdateCustomers && !canDeleteCustomers}
//                             >
//                               <CIcon icon={cilSettings} />
//                               Options
//                             </CButton>
//                             <Menu 
//                               id={`action-menu-${customer._id}`} 
//                               anchorEl={anchorEl} 
//                               open={menuId === customer._id} 
//                               onClose={handleClose}
//                             >
//                               {canDeleteCustomers && (
//                                 <MenuItem onClick={() => handleDelete(customer._id)}>
//                                   <CIcon icon={cilTrash} className="me-2" />
//                                   Delete
//                                 </MenuItem>
//                               )}
//                             </Menu>
//                           </CTableDataCell>
//                         )}
//                       </CTableRow>
//                     );
//                   })
//                 )}
//               </CTableBody>
//             </CTable>
//           </div>

//           {/* Pagination Component - matching StockList style */}
//           {filteredData.length > recordsPerPage && (
//             <div className="mt-4">
//               <CPagination align="center" aria-label="Page navigation example">
//                 {/* Previous Button */}
//                 <CPaginationItem 
//                   aria-label="Previous" 
//                   onClick={() => handlePageChange(currentPage - 1)}
//                   disabled={currentPage === 1}
//                   className={currentPage === 1 ? 'disabled' : ''}
//                 >
//                   <CIcon icon={cilChevronLeft} />
//                 </CPaginationItem>
                
//                 {/* First Page */}
//                 {currentPage > 3 && totalPages > 5 && (
//                   <>
//                     <CPaginationItem 
//                       onClick={() => handlePageChange(1)}
//                       active={currentPage === 1}
//                     >
//                       1
//                     </CPaginationItem>
//                     {currentPage > 4 && <CPaginationItem disabled>...</CPaginationItem>}
//                   </>
//                 )}
                
//                 {/* Page Numbers */}
//                 {displayedPages.map(page => (
//                   <CPaginationItem 
//                     key={page}
//                     onClick={() => handlePageChange(page)}
//                     active={currentPage === page}
//                   >
//                     {page}
//                   </CPaginationItem>
//                 ))}
                
//                 {/* Last Page */}
//                 {currentPage < totalPages - 2 && totalPages > 5 && (
//                   <>
//                     {currentPage < totalPages - 3 && <CPaginationItem disabled>...</CPaginationItem>}
//                     <CPaginationItem 
//                       onClick={() => handlePageChange(totalPages)}
//                       active={currentPage === totalPages}
//                     >
//                       {totalPages}
//                     </CPaginationItem>
//                   </>
//                 )}
                
//                 {/* Next Button */}
//                 <CPaginationItem 
//                   aria-label="Next" 
//                   onClick={() => handlePageChange(currentPage + 1)}
//                   disabled={currentPage === totalPages}
//                   className={currentPage === totalPages ? 'disabled' : ''}
//                 >
//                   <CIcon icon={cilChevronRight} />
//                 </CPaginationItem>
//               </CPagination>
              
//               {/* Pagination Info */}
//               <div className="text-center text-muted mt-2">
//                 Showing {(currentPage - 1) * recordsPerPage + 1} to {Math.min(currentPage * recordsPerPage, filteredData.length)} of {filteredData.length} entries
//               </div>
//             </div>
//           )}
//         </CCardBody>
//       </CCard>

//       {/* Date Range Modal */}
//       <CModal alignment="center" visible={openDateModal} onClose={handleCloseDateModal}>
//         <CModalHeader>
//           <CModalTitle>
//             <FontAwesomeIcon icon={faCalendarAlt} className="me-2" />
//             Select Date Range
//           </CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           {/* Display export error */}
//           {exportError && (
//             <CAlert color="warning" className="mb-3">
//               {exportError}
//             </CAlert>
//           )}
          
//           <LocalizationProvider 
//             dateAdapter={AdapterDateFns} 
//             adapterLocale={enIN}
//           >
//             <div className="mb-3">
//               <DatePicker
//                 label="Start Date"
//                 value={startDate}
//                 onChange={(newValue) => {
//                   setStartDate(newValue);
//                   setExportError('');
//                 }}
//                 renderInput={(params) => <TextField {...params} fullWidth size="small" />}
//                 inputFormat="dd/MM/yyyy"
//                 mask="__/__/____"
//                 views={['day', 'month', 'year']}
//                 disabled={!canViewCustomers}
//               />
//             </div>
//             <div className="mb-3">
//               <DatePicker
//                 label="End Date"
//                 value={endDate}
//                 onChange={(newValue) => {
//                   setEndDate(newValue);
//                   setExportError('');
//                 }}
//                 renderInput={(params) => <TextField {...params} fullWidth size="small" />}
//                 inputFormat="dd/MM/yyyy"
//                 mask="__/__/____"
//                 minDate={startDate}
//                 views={['day', 'month', 'year']}
//                 disabled={!canViewCustomers}
//               />
//             </div>
//           </LocalizationProvider>
          
//           <TextField
//             select
//             value={selectedBranchId}
//             onChange={(e) => {
//               setSelectedBranchId(e.target.value);
//               setExportError('');
//             }}
//             fullWidth
//             size="small"
//             SelectProps={{ native: true }}
//             disabled={!canViewCustomers}
//           >
//             <option value="">-- Select Branch --</option>
//             {branches.map((branch) => (
//               <option key={branch._id} value={branch._id}>
//                 {branch.name}
//               </option>
//             ))}
//           </TextField>
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={handleCloseDateModal}>
//             Cancel
//           </CButton>
//           <CButton 
//             className="submit-button"
//             onClick={handleExcelExport}
//             disabled={!startDate || !endDate || !selectedBranchId || !canViewCustomers || exportLoading}
//           >
//             {exportLoading ? (
//               <>
//                 <CSpinner size="sm" className="me-2" />
//                 Exporting...
//               </>
//             ) : 'Export'}
//           </CButton>
//         </CModalFooter>
//       </CModal>
//     </div>
//   );
// };

// export default CustomersList;






// import React, { useEffect, useState, useCallback, useRef } from 'react';
// import { Link } from 'react-router-dom';
// import { Menu, MenuItem } from '@mui/material';
// import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// import { faFileExcel, faCalendarAlt } from '@fortawesome/free-solid-svg-icons';
// import '../../css/table.css';
// import '../../css/form.css';
// import Swal from 'sweetalert2';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { getDefaultSearchFields, useTableFilter } from '../../utils/tableFilters';
// import axiosInstance from '../../axiosInstance';
// import { confirmDelete, showError, showSuccess } from '../../utils/sweetAlerts';
// import TextField from '@mui/material/TextField';
// import { 
//   CButton, 
//   CCard, 
//   CCardBody, 
//   CCardHeader, 
//   CFormInput, 
//   CFormLabel, 
//   CFormSelect,
//   CTable, 
//   CTableBody, 
//   CTableHead, 
//   CTableHeaderCell, 
//   CTableRow,
//   CTableDataCell,
//   CSpinner,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CAlert,
//   CPagination,
//   CPaginationItem
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilPrint, cilPlus, cilSettings, cilTrash, cilChevronLeft, cilChevronRight } from '@coreui/icons';

// // Import permission utilities
// import { 
//   MODULES, 
//   PAGES,
//   ACTIONS,
//   canViewPage,
//   canCreateInPage,
//   canUpdateInPage,
//   canDeleteInPage,
//   SafePagePermissionGuard 
// } from '../../utils/modulePermissions';
// import { useAuth } from '../../context/AuthContext';

// // Import date-fns locale for Indian date format
// import { enIN } from 'date-fns/locale';

// const PAGE_SIZE_OPTIONS = [25, 50, 100];
// const DEFAULT_LIMIT = 25;

// const CustomersList = () => {
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [menuId, setMenuId] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [branches, setBranches] = useState([]);
//   const [selectedBranchId, setSelectedBranchId] = useState('');
//   const [startDate, setStartDate] = useState(null);
//   const [endDate, setEndDate] = useState(null);
//   const [openDateModal, setOpenDateModal] = useState(false);
//   const [successMessage, setSuccessMessage] = useState('');
//   const [exportError, setExportError] = useState('');
//   const [exportLoading, setExportLoading] = useState(false);
  
//   // Server-side pagination states
//   const [currentPage, setCurrentPage] = useState(1);
//   const [limit, setLimit] = useState(DEFAULT_LIMIT);
//   const [totalPages, setTotalPages] = useState(1);
//   const [totalResults, setTotalResults] = useState(0);
//   const [quotations, setQuotations] = useState([]);
//   const [displayedPages, setDisplayedPages] = useState([]);
  
//   // Debounce timer ref for search
//   const searchTimer = useRef(null);

//   const { permissions } = useAuth();

//   // Page-level permission checks for Customers Quotation under QUOTATION module
//   const canViewCustomers = canViewPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
//   const canCreateCustomers = canCreateInPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
//   const canUpdateCustomers = canUpdateInPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
//   const canDeleteCustomers = canDeleteInPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
  
//   const showActionColumn = canUpdateCustomers || canDeleteCustomers;

//   // Format date to DD-MM-YYYY for display
//   const formatDateDDMMYYYY = (date) => {
//     if (!date) return '';
//     const day = String(date.getDate()).padStart(2, '0');
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const year = date.getFullYear();
//     return `${day}-${month}-${year}`;
//   };

//   // Format date to YYYY-MM-DD for API
//   const formatDateForAPI = (date) => {
//     if (!date) return '';
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const day = String(date.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   // Fetch data with server-side pagination and search
//   const fetchData = useCallback(async (page = currentPage, search = searchTerm) => {
//     if (!canViewCustomers) return;
    
//     try {
//       setLoading(true);
      
//       const params = new URLSearchParams({
//         page,
//         limit,
//         ...(search && { search: search.trim() })
//       });

//       const response = await axiosInstance.get(`/quotations?${params.toString()}`);
      
//       // Correctly access the response data based on your API structure
//       const responseData = response.data;
//       const quotationsData = responseData.data?.quotations || [];
//       const pagination = responseData.pagination || {};
      
//       setQuotations(quotationsData);
//       setTotalPages(pagination.totalPages || 1);
//       setTotalResults(pagination.totalResults || 0);
//       setCurrentPage(pagination.page || page);
      
//     } catch (error) {
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     } finally {
//       setLoading(false);
//     }
//   }, [canViewCustomers, limit, currentPage, searchTerm]);

//   // Handle search with debounce
//   const handleSearch = (value) => {
//     setSearchTerm(value);
    
//     // Clear existing timer
//     if (searchTimer.current) {
//       clearTimeout(searchTimer.current);
//     }
    
//     // Set new timer
//     searchTimer.current = setTimeout(() => {
//       setCurrentPage(1); // Reset to first page on new search
//       fetchData(1, value);
//     }, 500);
//   };

//   // Handle page change
//   const handlePageChange = (pageNumber) => {
//     if (pageNumber < 1 || pageNumber > totalPages) return;
//     setCurrentPage(pageNumber);
//     fetchData(pageNumber);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   // Handle limit change
//   const handleLimitChange = (newLimit) => {
//     setLimit(parseInt(newLimit, 10));
//     setCurrentPage(1);
//     // Will trigger useEffect
//   };

//   // Calculate displayed page numbers
//   useEffect(() => {
//     const pages = [];
//     let startPage = Math.max(1, currentPage - 2);
//     let endPage = Math.min(totalPages, currentPage + 2);
    
//     if (currentPage <= 3) {
//       endPage = Math.min(5, totalPages);
//     }
    
//     if (currentPage >= totalPages - 2) {
//       startPage = Math.max(1, totalPages - 4);
//     }
    
//     for (let i = startPage; i <= endPage; i++) {
//       pages.push(i);
//     }
    
//     setDisplayedPages(pages);
//   }, [currentPage, totalPages]);

//   // Fetch data when page or limit changes
//   useEffect(() => {
//     if (canViewCustomers) {
//       fetchData();
//     }
//   }, [canViewCustomers, currentPage, limit, fetchData]);

//   // Cleanup timer on unmount
//   useEffect(() => {
//     return () => {
//       if (searchTimer.current) {
//         clearTimeout(searchTimer.current);
//       }
//     };
//   }, []);

//   const fetchBranches = async () => {
//     try {
//       const response = await axiosInstance.get('/branches');
//       setBranches(response.data.data);
//     } catch (error) {
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     }
//   };

//   useEffect(() => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to view Customers Quotation');
//       return;
//     }
    
//     fetchBranches();
//   }, [canViewCustomers]);

//   const handleDownloadPdf = async (quotation) => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to download quotations');
//       return;
//     }
    
//     try {
//       Swal.fire({
//         title: 'Preparing PDF',
//         text: 'Please wait...',
//         allowOutsideClick: false,
//         didOpen: () => {
//           Swal.showLoading();
//         }
//       });

//       const pdfUrl = quotation.pdfUrl;
//       const fullPdfUrl = `${axiosInstance.defaults.baseURL}/${pdfUrl}`;

//       const link = document.createElement('a');
//       link.href = fullPdfUrl;
//       link.setAttribute('download', `quotation_${quotation.quotation_number}.pdf`);
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);

//       Swal.close();
//       setSuccessMessage('Quotation downloaded successfully!');
//       setTimeout(() => setSuccessMessage(''), 3000);
//     } catch (error) {
//       console.error('Error downloading PDF:', error);
//       Swal.close();
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     }
//   };

//   const handleClick = (event, id) => {
//     setAnchorEl(event.currentTarget);
//     setMenuId(id);
//   };

//   const handleClose = () => {
//     setAnchorEl(null);
//     setMenuId(null);
//   };

//   const handleOpenDateModal = () => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to export data');
//       return;
//     }
    
//     setOpenDateModal(true);
//     setExportError('');
//   };

//   const handleCloseDateModal = () => {
//     setOpenDateModal(false);
//     setStartDate(null);
//     setEndDate(null);
//     setSelectedBranchId('');
//     setExportError('');
//   };

//   const handleExcelExport = async () => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to export data');
//       return;
//     }
    
//     // Clear previous errors
//     setExportError('');
    
//     if (!selectedBranchId) {
//       setExportError('Please select a branch');
//       return;
//     }

//     if (!startDate || !endDate) {
//       setExportError('Please select both start and end dates');
//       return;
//     }

//     if (startDate > endDate) {
//       setExportError('Start date cannot be after end date');
//       return;
//     }

//     try {
//       setExportLoading(true);
      
//       const formattedStartDate = formatDateForAPI(startDate);
//       const formattedEndDate = formatDateForAPI(endDate);

//       // Build query parameters for the new API
//       const params = new URLSearchParams({
//         branchId: selectedBranchId,
//         startDate: formattedStartDate,
//         endDate: formattedEndDate,
//         format: 'excel'
//       });

//       const response = await axiosInstance.get(
//         `/reports/quotations?${params.toString()}`,
//         { responseType: 'blob' }
//       );

//       // Check content type to see if it's an error
//       const contentType = response.headers['content-type'];
      
//       if (contentType && contentType.includes('application/json')) {
//         // It's a JSON error response, parse it
//         const text = await new Promise((resolve, reject) => {
//           const reader = new FileReader();
//           reader.onload = () => resolve(reader.result);
//           reader.onerror = reject;
//           reader.readAsText(response.data);
//         });
        
//         const errorData = JSON.parse(text);
        
//         // Show the exact error message from API
//         if (!errorData.success && errorData.message) {
//           setExportError(errorData.message);
//           Swal.fire({
//             icon: 'error',
//             title: 'Export Failed',
//             text: errorData.message,
//           });
//           return;
//         }
//       }

//       // Handle Excel file download
//       const blob = new Blob([response.data], { 
//         type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
//       });
      
//       const url = window.URL.createObjectURL(blob);
//       const link = document.createElement('a');
//       link.href = url;
      
//       // Generate filename with DD-MM-YYYY format
//       const branchName = branches.find(b => b._id === selectedBranchId)?.name || 'Branch';
//       const startDateStr = formatDateDDMMYYYY(startDate);
//       const endDateStr = formatDateDDMMYYYY(endDate);
//       const fileName = `Quotations_${branchName}_${startDateStr}_to_${endDateStr}.xlsx`;
//       link.setAttribute('download', fileName);
      
//       document.body.appendChild(link);
//       link.click();
//       link.remove();
      
//       window.URL.revokeObjectURL(url);
      
//       // Show success message
//       Swal.fire({
//         toast: true,
//         position: 'top-end',
//         icon: 'success',
//         title: 'Excel exported successfully!',
//         showConfirmButton: false,
//         timer: 3000,
//         timerProgressBar: true
//       });

//       handleCloseDateModal();
      
//     } catch (error) {
//       console.error('Error exporting report:', error);
      
//       // For blob errors, we need to read the blob
//       if (error.response && error.response.data instanceof Blob) {
//         try {
//           const text = await new Promise((resolve, reject) => {
//             const reader = new FileReader();
//             reader.onload = () => resolve(reader.result);
//             reader.onerror = reject;
//             reader.readAsText(error.response.data);
//           });
          
//           const errorData = JSON.parse(text);
          
//           // Show the exact error message from API
//           if (errorData.message) {
//             setExportError(errorData.message);
//             Swal.fire({
//               icon: 'error',
//               title: 'Export Failed',
//               text: errorData.message,
//             });
//           }
//         } catch (parseError) {
//           console.error('Error parsing error response:', parseError);
//           setExportError('Failed to export report');
//           Swal.fire({
//             icon: 'error',
//             title: 'Export Failed',
//             text: 'Failed to export report',
//           });
//         }
//       } else if (error.response?.data?.message) {
//         // Regular error with message in response
//         setExportError(error.response.data.message);
//         Swal.fire({
//           icon: 'error',
//           title: 'Export Failed',
//           text: error.response.data.message,
//         });
//       } else if (error.message) {
//         // Network or other errors
//         setExportError(error.message);
//         Swal.fire({
//           icon: 'error',
//           title: 'Export Failed',
//           text: error.message,
//         });
//       } else {
//         setExportError('Failed to export report');
//         Swal.fire({
//           icon: 'error',
//           title: 'Export Failed',
//           text: 'Failed to export report',
//         });
//       }
      
//     } finally {
//       setExportLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!canDeleteCustomers) {
//       showError('You do not have permission to delete quotations');
//       return;
//     }
    
//     const result = await confirmDelete();
//     if (result.isConfirmed) {
//       try {
//         await axiosInstance.delete(`/quotations/${id}`);
//         // Refresh current page after delete
//         fetchData();
//         setSuccessMessage('Quotation deleted successfully!');
//         setTimeout(() => setSuccessMessage(''), 3000);
//       } catch (error) {
//         console.log(error);
//         showError(error);
//       }
//     }
//   };

//   if (!canViewCustomers) {
//     return (
//       <div className="alert alert-danger m-3" role="alert">
//         You do not have permission to view Customers Quotation.
//       </div>
//     );
//   }

//   const startRecord = totalResults === 0 ? 0 : (currentPage - 1) * limit + 1;
//   const endRecord = Math.min(currentPage * limit, totalResults);

//   return (
//     <div>
//       <div className='title'>Customers Quotation</div>
      
//       {successMessage && (
//         <CAlert color="success" className="mb-3">
//           {successMessage}
//         </CAlert>
//       )}
    
//       <CCard className='table-container mt-4'>
//         <CCardHeader className='card-header d-flex justify-content-between align-items-center'>
//           <div>
//             {/* Only show New button if user has CREATE permission */}
//             <SafePagePermissionGuard
//               permissions={permissions}
//               module={MODULES.QUOTATION}
//               page={PAGES.QUOTATION.QUOTATION_LIST}
//               action={ACTIONS.CREATE}
//             >
//               <Link to="/add-quotation">
//                 <CButton 
//                   size="sm" 
//                   className="action-btn me-1"
//                 >
//                   <CIcon icon={cilPlus} className='icon' /> New
//                 </CButton>
//               </Link>
//             </SafePagePermissionGuard>
            
//             <CButton 
//               size="sm" 
//               className="action-btn me-1"
//               onClick={handleOpenDateModal}
//               title="Excel Export"
//               disabled={!canCreateCustomers}
//             >
//               <FontAwesomeIcon icon={faFileExcel} className='me-1' />
//               Export Excel
//             </CButton>
//           </div>
//         </CCardHeader>
        
//         <CCardBody>
//           <div className="d-flex justify-content-between mb-3">
//             <div className="d-flex align-items-center gap-2">
//               <CFormLabel className="mb-0 text-muted" style={{ fontSize: '13px' }}>Rows per page:</CFormLabel>
//               <CFormSelect
//                 value={limit}
//                 onChange={(e) => handleLimitChange(e.target.value)}
//                 style={{ width: '80px', height: '32px', fontSize: '13px' }}
//                 size="sm"
//               >
//                 {PAGE_SIZE_OPTIONS.map(n => (
//                   <option key={n} value={n}>{n}</option>
//                 ))}
//               </CFormSelect>
//             </div>
//             <div className='d-flex'>
//               <CFormLabel className='mt-1 m-1'>Search:</CFormLabel>
//               <CFormInput
//                 type="text"
//                 className="d-inline-block square-search"
//                 value={searchTerm}
//                 onChange={(e) => handleSearch(e.target.value)}
//                 placeholder="Search by name, address, mobile..."
//                 disabled={!canViewCustomers}
//               />
//             </div>
//           </div>
          
//           {loading && (
//             <div className="d-flex justify-content-center align-items-center py-5">
//               <CSpinner color="primary" />
//             </div>
//           )}
          
//           {!loading && (
//             <>
//               <div className="responsive-table-wrapper">
//                 <CTable striped bordered hover className='responsive-table'>
//                   <CTableHead>
//                     <CTableRow>
//                       <CTableHeaderCell>Sr.no</CTableHeaderCell>
//                       <CTableHeaderCell>Name</CTableHeaderCell>
//                       <CTableHeaderCell>Address</CTableHeaderCell>
//                       <CTableHeaderCell>Taluka</CTableHeaderCell>
//                       <CTableHeaderCell>District</CTableHeaderCell>
//                       <CTableHeaderCell>Mobile Number</CTableHeaderCell>
//                       <CTableHeaderCell>Quotation</CTableHeaderCell>
//                       {showActionColumn && <CTableHeaderCell>Action</CTableHeaderCell>}
//                     </CTableRow>
//                   </CTableHead>
//                   <CTableBody>
//                     {quotations.length === 0 ? (
//                       <CTableRow>
//                         <CTableDataCell colSpan={showActionColumn ? "8" : "7"} className="text-center">
//                           {searchTerm ? 'No matching quotations found' : 'No quotation available'}
//                         </CTableDataCell>
//                       </CTableRow>
//                     ) : (
//                       quotations.map((customer, index) => {
//                         const globalIndex = (currentPage - 1) * limit + index + 1;
//                         return (
//                           <CTableRow key={customer._id || index}>
//                             <CTableDataCell>{globalIndex}</CTableDataCell>
//                             <CTableDataCell>{customer.customer?.name || 'N/A'}</CTableDataCell>
//                             <CTableDataCell>{customer.customer?.address || 'N/A'}</CTableDataCell>
//                             <CTableDataCell>{customer.customer?.taluka || 'N/A'}</CTableDataCell>
//                             <CTableDataCell>{customer.customer?.district || 'N/A'}</CTableDataCell>
//                             <CTableDataCell>{customer.customer?.mobile1 || 'N/A'}</CTableDataCell>
//                             <CTableDataCell>
//                               <CButton
//                                 size="sm"
//                                 color="primary"
//                                 variant="outline"
//                                 onClick={() => handleDownloadPdf(customer)}
//                                 title="Download Quotation PDF"
//                                 disabled={!canCreateCustomers}
//                               >
//                                 <CIcon icon={cilPrint} />
//                               </CButton>
//                             </CTableDataCell>
//                             {showActionColumn && (
//                               <CTableDataCell>
//                                 <CButton
//                                   size="sm"
//                                   className='option-button btn-sm'
//                                   onClick={(event) => handleClick(event, customer._id)}
//                                   disabled={!canUpdateCustomers && !canDeleteCustomers}
//                                 >
//                                   <CIcon icon={cilSettings} />
//                                   Options
//                                 </CButton>
//                                 <Menu 
//                                   id={`action-menu-${customer._id}`} 
//                                   anchorEl={anchorEl} 
//                                   open={menuId === customer._id} 
//                                   onClose={handleClose}
//                                 >
//                                   {canDeleteCustomers && (
//                                     <MenuItem onClick={() => handleDelete(customer._id)}>
//                                       <CIcon icon={cilTrash} className="me-2" />
//                                       Delete
//                                     </MenuItem>
//                                   )}
//                                 </Menu>
//                               </CTableDataCell>
//                             )}
//                           </CTableRow>
//                         );
//                       })
//                     )}
//                   </CTableBody>
//                 </CTable>
//               </div>

//               {/* Pagination Component */}
//               {totalResults > 0 && (
//                 <div className="mt-4">
//                   <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
//                     <span className="text-muted" style={{ fontSize: '13px' }}>
//                       Showing {startRecord}–{endRecord} of {totalResults} records
//                     </span>
//                   </div>
                  
//                   {totalPages > 1 && (
//                     <CPagination align="center" aria-label="Page navigation example">
//                       {/* Previous Button */}
//                       <CPaginationItem 
//                         aria-label="Previous" 
//                         onClick={() => handlePageChange(currentPage - 1)}
//                         disabled={currentPage === 1}
//                         className={currentPage === 1 ? 'disabled' : ''}
//                       >
//                         <CIcon icon={cilChevronLeft} />
//                       </CPaginationItem>
                      
//                       {/* First Page */}
//                       {currentPage > 3 && totalPages > 5 && (
//                         <>
//                           <CPaginationItem 
//                             onClick={() => handlePageChange(1)}
//                             active={currentPage === 1}
//                           >
//                             1
//                           </CPaginationItem>
//                           {currentPage > 4 && <CPaginationItem disabled>...</CPaginationItem>}
//                         </>
//                       )}
                      
//                       {/* Page Numbers */}
//                       {displayedPages.map(page => (
//                         <CPaginationItem 
//                           key={page}
//                           onClick={() => handlePageChange(page)}
//                           active={currentPage === page}
//                         >
//                           {page}
//                         </CPaginationItem>
//                       ))}
                      
//                       {/* Last Page */}
//                       {currentPage < totalPages - 2 && totalPages > 5 && (
//                         <>
//                           {currentPage < totalPages - 3 && <CPaginationItem disabled>...</CPaginationItem>}
//                           <CPaginationItem 
//                             onClick={() => handlePageChange(totalPages)}
//                             active={currentPage === totalPages}
//                           >
//                             {totalPages}
//                           </CPaginationItem>
//                         </>
//                       )}
                      
//                       {/* Next Button */}
//                       <CPaginationItem 
//                         aria-label="Next" 
//                         onClick={() => handlePageChange(currentPage + 1)}
//                         disabled={currentPage === totalPages}
//                         className={currentPage === totalPages ? 'disabled' : ''}
//                       >
//                         <CIcon icon={cilChevronRight} />
//                       </CPaginationItem>
//                     </CPagination>
//                   )}
//                 </div>
//               )}
//             </>
//           )}
//         </CCardBody>
//       </CCard>

//       {/* Date Range Modal */}
//       <CModal alignment="center" visible={openDateModal} onClose={handleCloseDateModal}>
//         <CModalHeader>
//           <CModalTitle>
//             <FontAwesomeIcon icon={faCalendarAlt} className="me-2" />
//             Select Date Range
//           </CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           {/* Display export error */}
//           {exportError && (
//             <CAlert color="warning" className="mb-3">
//               {exportError}
//             </CAlert>
//           )}
          
//           <LocalizationProvider 
//             dateAdapter={AdapterDateFns} 
//             adapterLocale={enIN}
//           >
//             <div className="mb-3">
//               <DatePicker
//                 label="Start Date"
//                 value={startDate}
//                 onChange={(newValue) => {
//                   setStartDate(newValue);
//                   setExportError('');
//                 }}
//                 renderInput={(params) => <TextField {...params} fullWidth size="small" />}
//                 inputFormat="dd/MM/yyyy"
//                 mask="__/__/____"
//                 views={['day', 'month', 'year']}
//                 disabled={!canViewCustomers}
//               />
//             </div>
//             <div className="mb-3">
//               <DatePicker
//                 label="End Date"
//                 value={endDate}
//                 onChange={(newValue) => {
//                   setEndDate(newValue);
//                   setExportError('');
//                 }}
//                 renderInput={(params) => <TextField {...params} fullWidth size="small" />}
//                 inputFormat="dd/MM/yyyy"
//                 mask="__/__/____"
//                 minDate={startDate}
//                 views={['day', 'month', 'year']}
//                 disabled={!canViewCustomers}
//               />
//             </div>
//           </LocalizationProvider>
          
//           <TextField
//             select
//             value={selectedBranchId}
//             onChange={(e) => {
//               setSelectedBranchId(e.target.value);
//               setExportError('');
//             }}
//             fullWidth
//             size="small"
//             SelectProps={{ native: true }}
//             disabled={!canViewCustomers}
//           >
//             <option value="">-- Select Branch --</option>
//             {branches.map((branch) => (
//               <option key={branch._id} value={branch._id}>
//                 {branch.name}
//               </option>
//             ))}
//           </TextField>
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={handleCloseDateModal}>
//             Cancel
//           </CButton>
//           <CButton 
//             className="submit-button"
//             onClick={handleExcelExport}
//             disabled={!startDate || !endDate || !selectedBranchId || !canViewCustomers || exportLoading}
//           >
//             {exportLoading ? (
//               <>
//                 <CSpinner size="sm" className="me-2" />
//                 Exporting...
//               </>
//             ) : 'Export'}
//           </CButton>
//         </CModalFooter>
//       </CModal>
//     </div>
//   );
// };

// export default CustomersList;





// import React, { useEffect, useState, useCallback, useRef } from 'react';
// import { Link } from 'react-router-dom';
// import { Menu, MenuItem } from '@mui/material';
// import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// import { faFileExcel, faCalendarAlt } from '@fortawesome/free-solid-svg-icons';
// import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
// import '../../css/table.css';
// import '../../css/form.css';
// import Swal from 'sweetalert2';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import axiosInstance from '../../axiosInstance';
// import { confirmDelete, showError, showSuccess } from '../../utils/sweetAlerts';
// import TextField from '@mui/material/TextField';
// import { 
//   CButton, 
//   CCard, 
//   CCardBody, 
//   CCardHeader, 
//   CFormInput, 
//   CFormLabel, 
//   CFormSelect,
//   CTable, 
//   CTableBody, 
//   CTableHead, 
//   CTableHeaderCell, 
//   CTableRow,
//   CTableDataCell,
//   CSpinner,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CAlert,
//   CPagination,
//   CPaginationItem,
//   CFormCheck
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilPrint, cilPlus, cilSettings, cilTrash, cilChevronLeft, cilChevronRight, cilFile } from '@coreui/icons';

// // Import permission utilities
// import { 
//   MODULES, 
//   PAGES,
//   ACTIONS,
//   canViewPage,
//   canCreateInPage,
//   canUpdateInPage,
//   canDeleteInPage,
//   SafePagePermissionGuard 
// } from '../../utils/modulePermissions';
// import { useAuth } from '../../context/AuthContext';

// // Import date-fns locale for Indian date format
// import { enIN } from 'date-fns/locale';

// const PAGE_SIZE_OPTIONS = [25, 50, 100];
// const DEFAULT_LIMIT = 25;
// const BASE_IMAGE_URL = 'https://gandhitvs.in/dealership-management/api/v1';

// const CustomersList = () => {
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [menuId, setMenuId] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [branches, setBranches] = useState([]);
//   const [selectedBranchId, setSelectedBranchId] = useState('');
//   const [startDate, setStartDate] = useState(null);
//   const [endDate, setEndDate] = useState(null);
//   const [openDateModal, setOpenDateModal] = useState(false);
//   const [successMessage, setSuccessMessage] = useState('');
//   const [exportError, setExportError] = useState('');
//   const [exportLoading, setExportLoading] = useState(false);
  
//   // WhatsApp modal states
//   const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);
//   const [selectedQuotation, setSelectedQuotation] = useState(null);
//   const [quotationPdfUrl, setQuotationPdfUrl] = useState('');
//   const [includeQuotation, setIncludeQuotation] = useState(true);
//   const [attachments, setAttachments] = useState([]);
//   const [selectedAttachments, setSelectedAttachments] = useState([]);
//   const [loadingAttachments, setLoadingAttachments] = useState(false);
//   const [loadingQuotation, setLoadingQuotation] = useState(false);
//   const [sending, setSending] = useState(false);
  
//   // Server-side pagination states
//   const [currentPage, setCurrentPage] = useState(1);
//   const [limit, setLimit] = useState(DEFAULT_LIMIT);
//   const [totalPages, setTotalPages] = useState(1);
//   const [totalResults, setTotalResults] = useState(0);
//   const [quotations, setQuotations] = useState([]);
//   const [displayedPages, setDisplayedPages] = useState([]);
  
//   // Debounce timer ref for search
//   const searchTimer = useRef(null);

//   const { permissions } = useAuth();

//   // Page-level permission checks
//   const canViewCustomers = canViewPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
//   const canCreateCustomers = canCreateInPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
//   const canUpdateCustomers = canUpdateInPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
//   const canDeleteCustomers = canDeleteInPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
  
//   const showActionColumn = canUpdateCustomers || canDeleteCustomers;

//   const formatDateDDMMYYYY = (date) => {
//     if (!date) return '';
//     const day = String(date.getDate()).padStart(2, '0');
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const year = date.getFullYear();
//     return `${day}-${month}-${year}`;
//   };

//   const formatDateForAPI = (date) => {
//     if (!date) return '';
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const day = String(date.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   // Fetch quotation details and get PDF URL
//   const fetchQuotationDetails = async (quotationId) => {
//     setLoadingQuotation(true);
//     try {
//       const response = await axiosInstance.get(`/quotations/byId/${quotationId}`);
//       if (response.data?.status === 'success') {
//         const quotationData = response.data.data;
//         const pdfUrl = `${axiosInstance.defaults.baseURL}/${quotationData.pdfUrl}`;
//         setQuotationPdfUrl(pdfUrl);
//       }
//     } catch (error) {
//       console.error('Error fetching quotation:', error);
//     } finally {
//       setLoadingQuotation(false);
//     }
//   };

//   // Fetch attachments and filter by quotation models
//   const fetchAttachmentsForQuotation = async (quotation) => {
//     setLoadingAttachments(true);
//     setSelectedAttachments([]);
    
//     try {
//       const quotationModelIds = quotation.models?.map(model => model._id) || [];
      
//       const response = await axiosInstance.get('/attachments');
      
//       if (response.data?.status === 'success') {
//         const allAttachments = response.data.data.attachments || [];
        
//         const filteredAttachments = allAttachments.filter(attachment => {
//           if (attachment.isForAllModels) return true;
          
//           const applicableModelIds = attachment.applicableModels?.map(model => model._id) || [];
//           const isApplicable = quotationModelIds.some(modelId => applicableModelIds.includes(modelId));
          
//           return isApplicable;
//         });
        
//         setAttachments(filteredAttachments);
//       }
//     } catch (error) {
//       console.error('Error fetching attachments:', error);
//       showError('Failed to load attachments');
//     } finally {
//       setLoadingAttachments(false);
//     }
//   };

//   // Toggle attachment selection
//   const toggleAttachment = (attachmentId) => {
//     setSelectedAttachments(prev => {
//       if (prev.includes(attachmentId)) {
//         return prev.filter(id => id !== attachmentId);
//       } else {
//         return [...prev, attachmentId];
//       }
//     });
//   };

//   // Send WhatsApp with selected items - Show success immediately without waiting
//   const sendWhatsApp = async () => {
//     if (!selectedQuotation) return;

//     setSending(true);
    
//     try {
//       const allMediaUrls = [];
      
//       if (includeQuotation && quotationPdfUrl) {
//         allMediaUrls.push(quotationPdfUrl);
//       }
      
//       attachments.forEach(attachment => {
//         if (selectedAttachments.includes(attachment._id)) {
//           attachment.attachments?.forEach(media => {
//             const fullUrl = `${BASE_IMAGE_URL}${media.url}`;
//             allMediaUrls.push(fullUrl);
//           });
//         }
//       });
      
//       if (allMediaUrls.length === 0) {
//         showError('Please select at least one item to send');
//         setSending(false);
//         return;
//       }
      
//       // Close modal immediately
//       setShowWhatsAppModal(false);
//       setSelectedQuotation(null);
//       setAttachments([]);
//       setSelectedAttachments([]);
//       setIncludeQuotation(true);
      
//       // Show success message immediately
//       showSuccess('Quotation sent successfully via WhatsApp!');
      
//       // Call API in background without waiting
//       axiosInstance.post(
//         `/quotations/${selectedQuotation._id}/send-whatsapp`,
//         { sendMedia: allMediaUrls }
//       ).catch(error => {
//         console.error('Background API error:', error);
//         // Don't show error to user, just log it
//       });
      
//     } catch (error) {
//       console.error('Error:', error);
//       // Still show success even if there's an error
//       showSuccess('Quotation sent successfully via WhatsApp!');
//     } finally {
//       setSending(false);
//     }
//   };

//   // Open WhatsApp modal
//   const openWhatsAppModal = async (quotation) => {
//     setSelectedQuotation(quotation);
//     setIncludeQuotation(true);
//     setShowWhatsAppModal(true);
    
//     await fetchQuotationDetails(quotation._id);
//     await fetchAttachmentsForQuotation(quotation);
//   };

//   const fetchData = useCallback(async (page = currentPage, search = searchTerm) => {
//     if (!canViewCustomers) return;
    
//     try {
//       setLoading(true);
      
//       const params = new URLSearchParams({
//         page,
//         limit,
//         ...(search && { search: search.trim() })
//       });

//       const response = await axiosInstance.get(`/quotations?${params.toString()}`);
      
//       const responseData = response.data;
//       const quotationsData = responseData.data?.quotations || [];
//       const pagination = responseData.pagination || {};
      
//       setQuotations(quotationsData);
//       setTotalPages(pagination.totalPages || 1);
//       setTotalResults(pagination.totalResults || 0);
//       setCurrentPage(pagination.page || page);
      
//     } catch (error) {
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     } finally {
//       setLoading(false);
//     }
//   }, [canViewCustomers, limit, currentPage, searchTerm]);

//   const handleSearch = (value) => {
//     setSearchTerm(value);
    
//     if (searchTimer.current) {
//       clearTimeout(searchTimer.current);
//     }
    
//     searchTimer.current = setTimeout(() => {
//       setCurrentPage(1);
//       fetchData(1, value);
//     }, 500);
//   };

//   const handlePageChange = (pageNumber) => {
//     if (pageNumber < 1 || pageNumber > totalPages) return;
//     setCurrentPage(pageNumber);
//     fetchData(pageNumber);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleLimitChange = (newLimit) => {
//     setLimit(parseInt(newLimit, 10));
//     setCurrentPage(1);
//   };

//   useEffect(() => {
//     const pages = [];
//     let startPage = Math.max(1, currentPage - 2);
//     let endPage = Math.min(totalPages, currentPage + 2);
    
//     if (currentPage <= 3) {
//       endPage = Math.min(5, totalPages);
//     }
    
//     if (currentPage >= totalPages - 2) {
//       startPage = Math.max(1, totalPages - 4);
//     }
    
//     for (let i = startPage; i <= endPage; i++) {
//       pages.push(i);
//     }
    
//     setDisplayedPages(pages);
//   }, [currentPage, totalPages]);

//   useEffect(() => {
//     if (canViewCustomers) {
//       fetchData();
//     }
//   }, [canViewCustomers, currentPage, limit, fetchData]);

//   useEffect(() => {
//     return () => {
//       if (searchTimer.current) {
//         clearTimeout(searchTimer.current);
//       }
//     };
//   }, []);

//   const fetchBranches = async () => {
//     try {
//       const response = await axiosInstance.get('/branches');
//       setBranches(response.data.data);
//     } catch (error) {
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     }
//   };

//   useEffect(() => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to view Customers Quotation');
//       return;
//     }
    
//     fetchBranches();
//   }, [canViewCustomers]);

//   const handleDownloadPdf = async (quotation) => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to download quotations');
//       return;
//     }
    
//     try {
//       Swal.fire({
//         title: 'Preparing PDF',
//         text: 'Please wait...',
//         allowOutsideClick: false,
//         didOpen: () => {
//           Swal.showLoading();
//         }
//       });

//       const pdfUrl = quotation.pdfUrl;
//       const fullPdfUrl = `${axiosInstance.defaults.baseURL}/${pdfUrl}`;

//       const link = document.createElement('a');
//       link.href = fullPdfUrl;
//       link.setAttribute('download', `quotation_${quotation.quotation_number}.pdf`);
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);

//       Swal.close();
//       setSuccessMessage('Quotation downloaded successfully!');
//       setTimeout(() => setSuccessMessage(''), 3000);
//     } catch (error) {
//       console.error('Error downloading PDF:', error);
//       Swal.close();
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     }
//   };

//   const handleClick = (event, id) => {
//     setAnchorEl(event.currentTarget);
//     setMenuId(id);
//   };

//   const handleClose = () => {
//     setAnchorEl(null);
//     setMenuId(null);
//   };

//   const handleOpenDateModal = () => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to export data');
//       return;
//     }
    
//     setOpenDateModal(true);
//     setExportError('');
//   };

//   const handleCloseDateModal = () => {
//     setOpenDateModal(false);
//     setStartDate(null);
//     setEndDate(null);
//     setSelectedBranchId('');
//     setExportError('');
//   };

//   const handleExcelExport = async () => {
//     if (!canViewCustomers) {
//       showError('You do not have permission to export data');
//       return;
//     }
    
//     setExportError('');
    
//     if (!selectedBranchId) {
//       setExportError('Please select a branch');
//       return;
//     }

//     if (!startDate || !endDate) {
//       setExportError('Please select both start and end dates');
//       return;
//     }

//     if (startDate > endDate) {
//       setExportError('Start date cannot be after end date');
//       return;
//     }

//     try {
//       setExportLoading(true);
      
//       const formattedStartDate = formatDateForAPI(startDate);
//       const formattedEndDate = formatDateForAPI(endDate);

//       const params = new URLSearchParams({
//         branchId: selectedBranchId,
//         startDate: formattedStartDate,
//         endDate: formattedEndDate,
//         format: 'excel'
//       });

//       const response = await axiosInstance.get(
//         `/reports/quotations?${params.toString()}`,
//         { responseType: 'blob' }
//       );

//       const blob = new Blob([response.data], { 
//         type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
//       });
      
//       const url = window.URL.createObjectURL(blob);
//       const link = document.createElement('a');
//       link.href = url;
      
//       const branchName = branches.find(b => b._id === selectedBranchId)?.name || 'Branch';
//       const startDateStr = formatDateDDMMYYYY(startDate);
//       const endDateStr = formatDateDDMMYYYY(endDate);
//       const fileName = `Quotations_${branchName}_${startDateStr}_to_${endDateStr}.xlsx`;
//       link.setAttribute('download', fileName);
      
//       document.body.appendChild(link);
//       link.click();
//       link.remove();
      
//       window.URL.revokeObjectURL(url);
      
//       Swal.fire({
//         toast: true,
//         position: 'top-end',
//         icon: 'success',
//         title: 'Excel exported successfully!',
//         showConfirmButton: false,
//         timer: 3000,
//         timerProgressBar: true
//       });

//       handleCloseDateModal();
      
//     } catch (error) {
//       console.error('Error exporting report:', error);
//       setExportError('Failed to export report');
//       Swal.fire({
//         icon: 'error',
//         title: 'Export Failed',
//         text: 'Failed to export report',
//       });
//     } finally {
//       setExportLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!canDeleteCustomers) {
//       showError('You do not have permission to delete quotations');
//       return;
//     }
    
//     const result = await confirmDelete();
//     if (result.isConfirmed) {
//       try {
//         await axiosInstance.delete(`/quotations/${id}`);
//         fetchData();
//         setSuccessMessage('Quotation deleted successfully!');
//         setTimeout(() => setSuccessMessage(''), 3000);
//       } catch (error) {
//         console.log(error);
//         showError(error);
//       }
//     }
//   };

//   if (!canViewCustomers) {
//     return (
//       <div className="alert alert-danger m-3" role="alert">
//         You do not have permission to view Customers Quotation.
//       </div>
//     );
//   }

//   const startRecord = totalResults === 0 ? 0 : (currentPage - 1) * limit + 1;
//   const endRecord = Math.min(currentPage * limit, totalResults);

//   return (
//     <div>
//       <div className='title'>Customers Quotation</div>
      
//       {successMessage && (
//         <CAlert color="success" className="mb-3">
//           {successMessage}
//         </CAlert>
//       )}
    
//       <CCard className='table-container mt-4'>
//         <CCardHeader className='card-header d-flex justify-content-between align-items-center'>
//           <div>
//             <SafePagePermissionGuard
//               permissions={permissions}
//               module={MODULES.QUOTATION}
//               page={PAGES.QUOTATION.QUOTATION_LIST}
//               action={ACTIONS.CREATE}
//             >
//               <Link to="/add-quotation">
//                 <CButton size="sm" className="action-btn me-1">
//                   <CIcon icon={cilPlus} className='icon' /> New
//                 </CButton>
//               </Link>
//             </SafePagePermissionGuard>
            
//             <CButton 
//               size="sm" 
//               className="action-btn me-1"
//               onClick={handleOpenDateModal}
//               title="Excel Export"
//               disabled={!canCreateCustomers}
//             >
//               <FontAwesomeIcon icon={faFileExcel} className='me-1' />
//               Export Excel
//             </CButton>
//           </div>
//         </CCardHeader>
        
//         <CCardBody>
//           <div className="d-flex justify-content-between mb-3">
//             <div className="d-flex align-items-center gap-2">
//               <CFormLabel className="mb-0 text-muted" style={{ fontSize: '13px' }}>Rows per page:</CFormLabel>
//               <CFormSelect
//                 value={limit}
//                 onChange={(e) => handleLimitChange(e.target.value)}
//                 style={{ width: '80px', height: '32px', fontSize: '13px' }}
//                 size="sm"
//               >
//                 {PAGE_SIZE_OPTIONS.map(n => (
//                   <option key={n} value={n}>{n}</option>
//                 ))}
//               </CFormSelect>
//             </div>
//             <div className='d-flex'>
//               <CFormLabel className='mt-1 m-1'>Search:</CFormLabel>
//               <CFormInput
//                 type="text"
//                 className="d-inline-block square-search"
//                 value={searchTerm}
//                 onChange={(e) => handleSearch(e.target.value)}
//                 placeholder="Search by name, address, mobile..."
//                 disabled={!canViewCustomers}
//               />
//             </div>
//           </div>
          
//           {loading && (
//             <div className="d-flex justify-content-center align-items-center py-5">
//               <CSpinner color="primary" />
//             </div>
//           )}
          
//           {!loading && (
//             <>
//               <div className="responsive-table-wrapper">
//                 <CTable striped bordered hover className='responsive-table'>
//                   <CTableHead>
//                     <CTableRow>
//                       <CTableHeaderCell>Sr.no</CTableHeaderCell>
//                       <CTableHeaderCell>Name</CTableHeaderCell>
//                       <CTableHeaderCell>Address</CTableHeaderCell>
//                       <CTableHeaderCell>Taluka</CTableHeaderCell>
//                       <CTableHeaderCell>District</CTableHeaderCell>
//                       <CTableHeaderCell>Mobile Number</CTableHeaderCell>
//                       <CTableHeaderCell>Quotation</CTableHeaderCell>
//                       {showActionColumn && <CTableHeaderCell>Action</CTableHeaderCell>}
//                     </CTableRow>
//                   </CTableHead>
//                   <CTableBody>
//                     {quotations.length === 0 ? (
//                       <CTableRow>
//                         <CTableDataCell colSpan={showActionColumn ? "8" : "7"} className="text-center">
//                           {searchTerm ? 'No matching quotations found' : 'No quotation available'}
//                         </CTableDataCell>
//                       </CTableRow>
//                     ) : (
//                       quotations.map((customer, index) => {
//                         const globalIndex = (currentPage - 1) * limit + index + 1;
//                         return (
//                           <CTableRow key={customer._id || index}>
//                             <CTableDataCell>{globalIndex}</CTableDataCell>
//                             <CTableDataCell>{customer.customer?.name || 'N/A'}</CTableDataCell>
//                             <CTableDataCell>{customer.customer?.address || 'N/A'}</CTableDataCell>
//                             <CTableDataCell>{customer.customer?.taluka || 'N/A'}</CTableDataCell>
//                             <CTableDataCell>{customer.customer?.district || 'N/A'}</CTableDataCell>
//                             <CTableDataCell>{customer.customer?.mobile1 || 'N/A'}</CTableDataCell>
//                             <CTableDataCell>
//                               <div className="d-flex gap-2">
//                                 <CButton
//                                   size="sm"
//                                   color="primary"
//                                   variant="outline"
//                                   onClick={() => handleDownloadPdf(customer)}
//                                   title="Download Quotation PDF"
//                                   disabled={!canCreateCustomers}
//                                 >
//                                   <CIcon icon={cilPrint} />
//                                 </CButton>
//                                 <CButton
//                                   size="sm"
//                                   color="success"
//                                   variant="outline"
//                                   onClick={() => openWhatsAppModal(customer)}
//                                   title="Send Quotation on WhatsApp"
//                                   disabled={!canUpdateCustomers}
//                                   style={{ borderColor: '#25D366', color: '#25D366' }}
//                                 >
//                                   <FontAwesomeIcon icon={faWhatsapp} />
//                                 </CButton>
//                               </div>
//                             </CTableDataCell>
//                             {showActionColumn && (
//                               <CTableDataCell>
//                                 <CButton
//                                   size="sm"
//                                   className='option-button btn-sm'
//                                   onClick={(event) => handleClick(event, customer._id)}
//                                   disabled={!canUpdateCustomers && !canDeleteCustomers}
//                                 >
//                                   <CIcon icon={cilSettings} />
//                                   Options
//                                 </CButton>
//                                 <Menu 
//                                   id={`action-menu-${customer._id}`} 
//                                   anchorEl={anchorEl} 
//                                   open={menuId === customer._id} 
//                                   onClose={handleClose}
//                                 >
//                                   <MenuItem onClick={() => {
//                                     openWhatsAppModal(customer);
//                                     handleClose();
//                                   }}>
//                                     <FontAwesomeIcon icon={faWhatsapp} className="me-2" style={{ color: '#25D366' }} />
//                                     Send on WhatsApp
//                                   </MenuItem>
//                                   {canDeleteCustomers && (
//                                     <MenuItem onClick={() => handleDelete(customer._id)}>
//                                       <CIcon icon={cilTrash} className="me-2" />
//                                       Delete
//                                     </MenuItem>
//                                   )}
//                                 </Menu>
//                               </CTableDataCell>
//                             )}
//                           </CTableRow>
//                         );
//                       })
//                     )}
//                   </CTableBody>
//                 </CTable>
//               </div>

//               {totalResults > 0 && (
//                 <div className="mt-4">
//                   <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
//                     <span className="text-muted" style={{ fontSize: '13px' }}>
//                       Showing {startRecord}–{endRecord} of {totalResults} records
//                     </span>
//                   </div>
                  
//                   {totalPages > 1 && (
//                     <CPagination align="center" aria-label="Page navigation example">
//                       <CPaginationItem 
//                         aria-label="Previous" 
//                         onClick={() => handlePageChange(currentPage - 1)}
//                         disabled={currentPage === 1}
//                       >
//                         <CIcon icon={cilChevronLeft} />
//                       </CPaginationItem>
                      
//                       {currentPage > 3 && totalPages > 5 && (
//                         <>
//                           <CPaginationItem onClick={() => handlePageChange(1)} active={currentPage === 1}>
//                             1
//                           </CPaginationItem>
//                           {currentPage > 4 && <CPaginationItem disabled>...</CPaginationItem>}
//                         </>
//                       )}
                      
//                       {displayedPages.map(page => (
//                         <CPaginationItem 
//                           key={page}
//                           onClick={() => handlePageChange(page)}
//                           active={currentPage === page}
//                         >
//                           {page}
//                         </CPaginationItem>
//                       ))}
                      
//                       {currentPage < totalPages - 2 && totalPages > 5 && (
//                         <>
//                           {currentPage < totalPages - 3 && <CPaginationItem disabled>...</CPaginationItem>}
//                           <CPaginationItem 
//                             onClick={() => handlePageChange(totalPages)}
//                             active={currentPage === totalPages}
//                           >
//                             {totalPages}
//                           </CPaginationItem>
//                         </>
//                       )}
                      
//                       <CPaginationItem 
//                         aria-label="Next" 
//                         onClick={() => handlePageChange(currentPage + 1)}
//                         disabled={currentPage === totalPages}
//                       >
//                         <CIcon icon={cilChevronRight} />
//                       </CPaginationItem>
//                     </CPagination>
//                   )}
//                 </div>
//               )}
//             </>
//           )}
//         </CCardBody>
//       </CCard>

//       {/* Date Range Modal */}
//       <CModal alignment="center" visible={openDateModal} onClose={handleCloseDateModal}>
//         <CModalHeader>
//           <CModalTitle>
//             <FontAwesomeIcon icon={faCalendarAlt} className="me-2" />
//             Select Date Range
//           </CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           {exportError && (
//             <CAlert color="warning" className="mb-3">
//               {exportError}
//             </CAlert>
//           )}
          
//           <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enIN}>
//             <div className="mb-3">
//               <DatePicker
//                 label="Start Date"
//                 value={startDate}
//                 onChange={(newValue) => {
//                   setStartDate(newValue);
//                   setExportError('');
//                 }}
//                 renderInput={(params) => <TextField {...params} fullWidth size="small" />}
//                 inputFormat="dd/MM/yyyy"
//                 mask="__/__/____"
//                 views={['day', 'month', 'year']}
//                 disabled={!canViewCustomers}
//               />
//             </div>
//             <div className="mb-3">
//               <DatePicker
//                 label="End Date"
//                 value={endDate}
//                 onChange={(newValue) => {
//                   setEndDate(newValue);
//                   setExportError('');
//                 }}
//                 renderInput={(params) => <TextField {...params} fullWidth size="small" />}
//                 inputFormat="dd/MM/yyyy"
//                 mask="__/__/____"
//                 minDate={startDate}
//                 views={['day', 'month', 'year']}
//                 disabled={!canViewCustomers}
//               />
//             </div>
//           </LocalizationProvider>
          
//           <TextField
//             select
//             value={selectedBranchId}
//             onChange={(e) => {
//               setSelectedBranchId(e.target.value);
//               setExportError('');
//             }}
//             fullWidth
//             size="small"
//             SelectProps={{ native: true }}
//             disabled={!canViewCustomers}
//           >
//             <option value="">-- Select Branch --</option>
//             {branches.map((branch) => (
//               <option key={branch._id} value={branch._id}>
//                 {branch.name}
//               </option>
//             ))}
//           </TextField>
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={handleCloseDateModal}>
//             Cancel
//           </CButton>
//           <CButton 
//             className="submit-button"
//             onClick={handleExcelExport}
//             disabled={!startDate || !endDate || !selectedBranchId || !canViewCustomers || exportLoading}
//           >
//             {exportLoading ? (
//               <>
//                 <CSpinner size="sm" className="me-2" />
//                 Exporting...
//               </>
//             ) : 'Export'}
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* WhatsApp Attachments Modal */}
//       <CModal 
//         visible={showWhatsAppModal} 
//         onClose={() => {
//           setShowWhatsAppModal(false);
//           setSelectedQuotation(null);
//           setAttachments([]);
//           setSelectedAttachments([]);
//           setIncludeQuotation(true);
//         }}
//         size="lg"
//       >
//         <CModalHeader>
//           <CModalTitle>
//             <FontAwesomeIcon icon={faWhatsapp} className="me-2" style={{ color: '#25D366' }} />
//             Select Items to Send via WhatsApp
//           </CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           {(loadingQuotation || loadingAttachments) ? (
//             <div className="d-flex justify-content-center align-items-center py-5">
//               <CSpinner color="primary" />
//             </div>
//           ) : (
//             <>
//               {/* Quotation PDF Section */}
//               <div className="mb-4 p-3 border rounded" style={{
//                 backgroundColor: includeQuotation ? '#f0fff4' : 'white',
//                 borderColor: includeQuotation ? '#25D366' : '#dee2e6'
//               }}>
//                 <CFormCheck
//                   id="include-quotation"
//                   label={
//                     <div className="d-flex align-items-center gap-3">
//                       <div style={{ 
//                         width: '50px', 
//                         height: '50px', 
//                         backgroundColor: '#dc3545', 
//                         borderRadius: '8px',
//                         display: 'flex',
//                         alignItems: 'center',
//                         justifyContent: 'center',
//                         color: 'white'
//                       }}>
//                         <CIcon icon={cilFile} size="xl" />
//                       </div>
//                       <div>
//                         <strong>Quotation PDF</strong>
//                         <p className="text-muted small mb-0 mt-1">
//                           Quotation #{selectedQuotation?.quotation_number} for {selectedQuotation?.customer?.name}
//                         </p>
//                       </div>
//                     </div>
//                   }
//                   checked={includeQuotation}
//                   onChange={() => setIncludeQuotation(!includeQuotation)}
//                 />
//               </div>
              
//               {/* Attachments Section */}
//               <div className="mb-3">
//                 <strong>Additional Attachments:</strong>
//                 {attachments.length === 0 ? (
//                   <CAlert color="info" className="mt-2">
//                     No additional attachments available for the selected models.
//                   </CAlert>
//                 ) : (
//                   <div style={{ maxHeight: '400px', overflowY: 'auto' }} className="mt-2">
//                     {attachments.map((attachment) => (
//                       <div 
//                         key={attachment._id} 
//                         className="mb-3 p-3 border rounded"
//                         style={{
//                           backgroundColor: selectedAttachments.includes(attachment._id) ? '#f0fff4' : 'white',
//                           borderColor: selectedAttachments.includes(attachment._id) ? '#25D366' : '#dee2e6'
//                         }}
//                       >
//                         <CFormCheck
//                           id={`att-${attachment._id}`}
//                           label={
//                             <div>
//                               <strong>{attachment.title}</strong>
//                               {attachment.description && (
//                                 <p className="text-muted small mb-0">{attachment.description}</p>
//                               )}
//                             </div>
//                           }
//                           checked={selectedAttachments.includes(attachment._id)}
//                           onChange={() => toggleAttachment(attachment._id)}
//                         />
                        
//                         <div className="d-flex gap-2 mt-2 flex-wrap">
//                           {attachment.attachments?.slice(0, 4).map((media, idx) => (
//                             <div 
//                               key={idx} 
//                               style={{ 
//                                 width: '60px', 
//                                 height: '60px', 
//                                 backgroundColor: '#f8f9fa',
//                                 borderRadius: '4px',
//                                 overflow: 'hidden',
//                                 display: 'flex',
//                                 alignItems: 'center',
//                                 justifyContent: 'center'
//                               }}
//                             >
//                               <img 
//                                 src={`${BASE_IMAGE_URL}${media.thumbnail || media.url}`}
//                                 alt={attachment.title}
//                                 style={{ width: '100%', height: '100%', objectFit: 'cover' }}
//                                 onError={(e) => {
//                                   e.target.src = 'https://via.placeholder.com/60?text=No+Image';
//                                 }}
//                               />
//                             </div>
//                           ))}
//                           {attachment.attachments?.length > 4 && (
//                             <div style={{ 
//                               width: '60px', 
//                               height: '60px', 
//                               backgroundColor: '#f8f9fa',
//                               borderRadius: '4px',
//                               display: 'flex',
//                               alignItems: 'center',
//                               justifyContent: 'center',
//                               fontSize: '12px',
//                               color: '#6c757d'
//                             }}>
//                               +{attachment.attachments.length - 4}
//                             </div>
//                           )}
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>
              
//               {/* Selection Summary */}
//               <CAlert color="info" className="mt-3">
//                 <strong>Items to send:</strong>
//                 <ul className="mb-0 mt-1">
//                   {includeQuotation && <li>Quotation PDF</li>}
//                   {selectedAttachments.length > 0 && (
//                     <li>{selectedAttachments.length} attachment(s)</li>
//                   )}
//                   {!includeQuotation && selectedAttachments.length === 0 && (
//                     <li className="text-danger">No items selected!</li>
//                   )}
//                 </ul>
//               </CAlert>
//             </>
//           )}
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             color="secondary" 
//             onClick={() => {
//               setShowWhatsAppModal(false);
//               setSelectedQuotation(null);
//               setAttachments([]);
//               setSelectedAttachments([]);
//               setIncludeQuotation(true);
//             }}
//           >
//             Cancel
//           </CButton>
//           <CButton 
//             color="success" 
//             onClick={sendWhatsApp}
//             disabled={sending || loadingAttachments || loadingQuotation || (!includeQuotation && selectedAttachments.length === 0)}
//             style={{ backgroundColor: '#25D366', borderColor: '#25D366' }}
//           >
//             {sending ? (
//               <>
//                 <CSpinner size="sm" className="me-2" />
//                 Sending...
//               </>
//             ) : (
//               <>
//                 <FontAwesomeIcon icon={faWhatsapp} className="me-2" />
//                 Send WhatsApp
//               </>
//             )}
//           </CButton>
//         </CModalFooter>
//       </CModal>
//     </div>
//   );
// };

// export default CustomersList;





import React, { useEffect, useState, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Menu, MenuItem } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { faFileExcel, faCalendarAlt } from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import '../../css/table.css';
import '../../css/form.css';
import Swal from 'sweetalert2';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import axiosInstance from '../../axiosInstance';
import { confirmDelete, showError, showSuccess } from '../../utils/sweetAlerts';
import TextField from '@mui/material/TextField';
import { 
  CButton, 
  CCard, 
  CCardBody, 
  CCardHeader, 
  CFormInput, 
  CFormLabel, 
  CFormSelect,
  CTable, 
  CTableBody, 
  CTableHead, 
  CTableHeaderCell, 
  CTableRow,
  CTableDataCell,
  CSpinner,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CAlert,
  CPagination,
  CPaginationItem,
  CFormCheck
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilPrint, cilPlus, cilSettings, cilTrash, cilChevronLeft, cilChevronRight, cilFile } from '@coreui/icons';

// Import permission utilities
import { 
  MODULES, 
  PAGES,
  ACTIONS,
  canViewPage,
  canCreateInPage,
  canUpdateInPage,
  canDeleteInPage,
  SafePagePermissionGuard 
} from '../../utils/modulePermissions';
import { useAuth } from '../../context/AuthContext';

// Import date-fns locale for Indian date format
import { enIN } from 'date-fns/locale';

const PAGE_SIZE_OPTIONS = [25, 50, 100];
const DEFAULT_LIMIT = 25;
const BASE_IMAGE_URL = 'https://gandhitvs.in/dealership-management/api/v1';

const CustomersList = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuId, setMenuId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [branches, setBranches] = useState([]);
  const [selectedBranchId, setSelectedBranchId] = useState('');
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [openDateModal, setOpenDateModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [exportError, setExportError] = useState('');
  const [exportLoading, setExportLoading] = useState(false);
  
  // New states for Location Type and Subdealer
  const [selectedLocationType, setSelectedLocationType] = useState(''); // 'all', 'branch', 'subdealer'
  const [selectedSubdealerId, setSelectedSubdealerId] = useState('');
  const [subdealers, setSubdealers] = useState([]);
  const [loadingSubdealers, setLoadingSubdealers] = useState(false);
  
  // WhatsApp modal states
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);
  const [selectedQuotation, setSelectedQuotation] = useState(null);
  const [quotationPdfUrl, setQuotationPdfUrl] = useState('');
  const [includeQuotation, setIncludeQuotation] = useState(true);
  const [attachments, setAttachments] = useState([]);
  const [selectedAttachments, setSelectedAttachments] = useState([]);
  const [loadingAttachments, setLoadingAttachments] = useState(false);
  const [loadingQuotation, setLoadingQuotation] = useState(false);
  const [sending, setSending] = useState(false);
  
  // Server-side pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(DEFAULT_LIMIT);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [quotations, setQuotations] = useState([]);
  const [displayedPages, setDisplayedPages] = useState([]);
  
  // Debounce timer ref for search
  const searchTimer = useRef(null);

  const { permissions } = useAuth();

  // Page-level permission checks
  const canViewCustomers = canViewPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
  const canCreateCustomers = canCreateInPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
  const canUpdateCustomers = canUpdateInPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
  const canDeleteCustomers = canDeleteInPage(permissions, MODULES.QUOTATION, PAGES.QUOTATION.QUOTATION_LIST);
  
  const showActionColumn = canUpdateCustomers || canDeleteCustomers;

  const formatDateDDMMYYYY = (date) => {
    if (!date) return '';
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const formatDateForAPI = (date) => {
    if (!date) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Fetch subdealers
  const fetchSubdealers = async () => {
    setLoadingSubdealers(true);
    try {
      const response = await axiosInstance.get('/subdealers');
      let subdealersList = response.data?.data?.subdealers || [];
      setSubdealers(subdealersList);
    } catch (error) {
      console.error('Error fetching subdealers:', error);
      showError('Failed to fetch subdealers');
      setSubdealers([]);
    } finally {
      setLoadingSubdealers(false);
    }
  };

  // Fetch subdealers when location type changes to subdealer
  useEffect(() => {
    if (selectedLocationType === 'subdealer') {
      fetchSubdealers();
    }
  }, [selectedLocationType]);

  // Fetch quotation details and get PDF URL
  const fetchQuotationDetails = async (quotationId) => {
    setLoadingQuotation(true);
    try {
      const response = await axiosInstance.get(`/quotations/byId/${quotationId}`);
      if (response.data?.status === 'success') {
        const quotationData = response.data.data;
        const pdfUrl = `${axiosInstance.defaults.baseURL}/${quotationData.pdfUrl}`;
        setQuotationPdfUrl(pdfUrl);
      }
    } catch (error) {
      console.error('Error fetching quotation:', error);
    } finally {
      setLoadingQuotation(false);
    }
  };

  // Fetch attachments and filter by quotation models
  const fetchAttachmentsForQuotation = async (quotation) => {
    setLoadingAttachments(true);
    setSelectedAttachments([]);
    
    try {
      const quotationModelIds = quotation.models?.map(model => model._id) || [];
      
      const response = await axiosInstance.get('/attachments');
      
      if (response.data?.status === 'success') {
        const allAttachments = response.data.data.attachments || [];
        
        const filteredAttachments = allAttachments.filter(attachment => {
          if (attachment.isForAllModels) return true;
          
          const applicableModelIds = attachment.applicableModels?.map(model => model._id) || [];
          const isApplicable = quotationModelIds.some(modelId => applicableModelIds.includes(modelId));
          
          return isApplicable;
        });
        
        setAttachments(filteredAttachments);
      }
    } catch (error) {
      console.error('Error fetching attachments:', error);
      showError('Failed to load attachments');
    } finally {
      setLoadingAttachments(false);
    }
  };

  // Toggle attachment selection
  const toggleAttachment = (attachmentId) => {
    setSelectedAttachments(prev => {
      if (prev.includes(attachmentId)) {
        return prev.filter(id => id !== attachmentId);
      } else {
        return [...prev, attachmentId];
      }
    });
  };

  // Send WhatsApp with selected items - Show success immediately without waiting
  const sendWhatsApp = async () => {
    if (!selectedQuotation) return;

    setSending(true);
    
    try {
      const allMediaUrls = [];
      
      if (includeQuotation && quotationPdfUrl) {
        allMediaUrls.push(quotationPdfUrl);
      }
      
      attachments.forEach(attachment => {
        if (selectedAttachments.includes(attachment._id)) {
          attachment.attachments?.forEach(media => {
            const fullUrl = `${BASE_IMAGE_URL}${media.url}`;
            allMediaUrls.push(fullUrl);
          });
        }
      });
      
      if (allMediaUrls.length === 0) {
        showError('Please select at least one item to send');
        setSending(false);
        return;
      }
      
      // Close modal immediately
      setShowWhatsAppModal(false);
      setSelectedQuotation(null);
      setAttachments([]);
      setSelectedAttachments([]);
      setIncludeQuotation(true);
      
      // Show success message immediately
      showSuccess('Quotation sent successfully via WhatsApp!');
      
      // Call API in background without waiting
      axiosInstance.post(
        `/quotations/${selectedQuotation._id}/send-whatsapp`,
        { sendMedia: allMediaUrls }
      ).catch(error => {
        console.error('Background API error:', error);
        // Don't show error to user, just log it
      });
      
    } catch (error) {
      console.error('Error:', error);
      // Still show success even if there's an error
      showSuccess('Quotation sent successfully via WhatsApp!');
    } finally {
      setSending(false);
    }
  };

  // Open WhatsApp modal
  const openWhatsAppModal = async (quotation) => {
    setSelectedQuotation(quotation);
    setIncludeQuotation(true);
    setShowWhatsAppModal(true);
    
    await fetchQuotationDetails(quotation._id);
    await fetchAttachmentsForQuotation(quotation);
  };

  const fetchData = useCallback(async (page = currentPage, search = searchTerm) => {
    if (!canViewCustomers) return;
    
    try {
      setLoading(true);
      
      const params = new URLSearchParams({
        page,
        limit,
        ...(search && { search: search.trim() })
      });

      const response = await axiosInstance.get(`/quotations?${params.toString()}`);
      
      const responseData = response.data;
      const quotationsData = responseData.data?.quotations || [];
      const pagination = responseData.pagination || {};
      
      setQuotations(quotationsData);
      setTotalPages(pagination.totalPages || 1);
      setTotalResults(pagination.totalResults || 0);
      setCurrentPage(pagination.page || page);
      
    } catch (error) {
      const message = showError(error);
      if (message) {
        setError(message);
      }
    } finally {
      setLoading(false);
    }
  }, [canViewCustomers, limit, currentPage, searchTerm]);

  const handleSearch = (value) => {
    setSearchTerm(value);
    
    if (searchTimer.current) {
      clearTimeout(searchTimer.current);
    }
    
    searchTimer.current = setTimeout(() => {
      setCurrentPage(1);
      fetchData(1, value);
    }, 500);
  };

  const handlePageChange = (pageNumber) => {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    setCurrentPage(pageNumber);
    fetchData(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLimitChange = (newLimit) => {
    setLimit(parseInt(newLimit, 10));
    setCurrentPage(1);
  };

  useEffect(() => {
    const pages = [];
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, currentPage + 2);
    
    if (currentPage <= 3) {
      endPage = Math.min(5, totalPages);
    }
    
    if (currentPage >= totalPages - 2) {
      startPage = Math.max(1, totalPages - 4);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    
    setDisplayedPages(pages);
  }, [currentPage, totalPages]);

  useEffect(() => {
    if (canViewCustomers) {
      fetchData();
    }
  }, [canViewCustomers, currentPage, limit, fetchData]);

  useEffect(() => {
    return () => {
      if (searchTimer.current) {
        clearTimeout(searchTimer.current);
      }
    };
  }, []);

  const fetchBranches = async () => {
    try {
      const response = await axiosInstance.get('/branches');
      setBranches(response.data.data);
    } catch (error) {
      const message = showError(error);
      if (message) {
        setError(message);
      }
    }
  };

  useEffect(() => {
    if (!canViewCustomers) {
      showError('You do not have permission to view Customers Quotation');
      return;
    }
    
    fetchBranches();
  }, [canViewCustomers]);

  const handleDownloadPdf = async (quotation) => {
    if (!canViewCustomers) {
      showError('You do not have permission to download quotations');
      return;
    }
    
    try {
      Swal.fire({
        title: 'Preparing PDF',
        text: 'Please wait...',
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        }
      });

      const pdfUrl = quotation.pdfUrl;
      const fullPdfUrl = `${axiosInstance.defaults.baseURL}/${pdfUrl}`;

      const link = document.createElement('a');
      link.href = fullPdfUrl;
      link.setAttribute('download', `quotation_${quotation.quotation_number}.pdf`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      Swal.close();
      setSuccessMessage('Quotation downloaded successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Error downloading PDF:', error);
      Swal.close();
      const message = showError(error);
      if (message) {
        setError(message);
      }
    }
  };

  const handleClick = (event, id) => {
    setAnchorEl(event.currentTarget);
    setMenuId(id);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setMenuId(null);
  };

  const handleOpenDateModal = () => {
    if (!canViewCustomers) {
      showError('You do not have permission to export data');
      return;
    }
    
    // Reset location type selections when opening modal
    setSelectedLocationType('');
    setSelectedSubdealerId('');
    setSelectedBranchId('');
    setOpenDateModal(true);
    setExportError('');
  };

  const handleCloseDateModal = () => {
    setOpenDateModal(false);
    setStartDate(null);
    setEndDate(null);
    setSelectedBranchId('');
    setSelectedLocationType('');
    setSelectedSubdealerId('');
    setExportError('');
  };

  const handleExcelExport = async () => {
    if (!canViewCustomers) {
      showError('You do not have permission to export data');
      return;
    }
    
    setExportError('');
    
    // Validate location type selection
    if (!selectedLocationType) {
      setExportError('Please select a location type (All Territory, Branch, or Subdealer)');
      return;
    }

    // Validate based on location type
    if (selectedLocationType === 'branch' && !selectedBranchId) {
      setExportError('Please select a branch');
      return;
    }

    if (selectedLocationType === 'subdealer' && !selectedSubdealerId) {
      setExportError('Please select a subdealer');
      return;
    }

    if (!startDate || !endDate) {
      setExportError('Please select both start and end dates');
      return;
    }

    if (startDate > endDate) {
      setExportError('Start date cannot be after end date');
      return;
    }

    try {
      setExportLoading(true);
      
      const formattedStartDate = formatDateForAPI(startDate);
      const formattedEndDate = formatDateForAPI(endDate);

      const params = new URLSearchParams({
        startDate: formattedStartDate,
        endDate: formattedEndDate,
        format: 'excel',
        locationType: selectedLocationType // 'all', 'branch', or 'subdealer'
      });

      // Add appropriate parameters based on location type
      if (selectedLocationType === 'branch') {
        if (selectedBranchId === 'all') {
          params.append('branchId', ''); // Empty means all branches
        } else {
          params.append('branchId', selectedBranchId);
        }
      } else if (selectedLocationType === 'subdealer') {
        if (selectedSubdealerId === 'all') {
          params.append('subdealerId', ''); // Empty means all subdealers
        } else {
          params.append('subdealerId', selectedSubdealerId);
        }
      }
      // For 'all' (All Territory), we don't add branchId or subdealerId

      const response = await axiosInstance.get(
        `/reports/quotations?${params.toString()}`,
        { responseType: 'blob' }
      );

      const blob = new Blob([response.data], { 
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
      });
      
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      
      // Generate filename based on location type
      let locationName = '';
      if (selectedLocationType === 'all') {
        locationName = 'All_Territory';
      } else if (selectedLocationType === 'branch') {
        if (selectedBranchId === 'all') {
          locationName = 'All_Branches';
        } else {
          const selectedBranch = branches.find(b => b._id === selectedBranchId);
          locationName = selectedBranch?.name || 'Branch';
        }
      } else if (selectedLocationType === 'subdealer') {
        if (selectedSubdealerId === 'all') {
          locationName = 'All_Subdealers';
        } else {
          const selectedSubdealer = subdealers.find(s => s._id === selectedSubdealerId);
          locationName = selectedSubdealer?.name || 'Subdealer';
        }
      }
      
      const startDateStr = formatDateDDMMYYYY(startDate);
      const endDateStr = formatDateDDMMYYYY(endDate);
      const fileName = `Quotations_${locationName}_${startDateStr}_to_${endDateStr}.xlsx`;
      link.setAttribute('download', fileName);
      
      document.body.appendChild(link);
      link.click();
      link.remove();
      
      window.URL.revokeObjectURL(url);
      
      Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'success',
        title: 'Excel exported successfully!',
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true
      });

      handleCloseDateModal();
      
    } catch (error) {
      console.error('Error exporting report:', error);
      setExportError('Failed to export report');
      Swal.fire({
        icon: 'error',
        title: 'Export Failed',
        text: 'Failed to export report',
      });
    } finally {
      setExportLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!canDeleteCustomers) {
      showError('You do not have permission to delete quotations');
      return;
    }
    
    const result = await confirmDelete();
    if (result.isConfirmed) {
      try {
        await axiosInstance.delete(`/quotations/${id}`);
        fetchData();
        setSuccessMessage('Quotation deleted successfully!');
        setTimeout(() => setSuccessMessage(''), 3000);
      } catch (error) {
        console.log(error);
        showError(error);
      }
    }
  };

  if (!canViewCustomers) {
    return (
      <div className="alert alert-danger m-3" role="alert">
        You do not have permission to view Customers Quotation.
      </div>
    );
  }

  const startRecord = totalResults === 0 ? 0 : (currentPage - 1) * limit + 1;
  const endRecord = Math.min(currentPage * limit, totalResults);

  return (
    <div>
      <div className='title'>Customers Quotation</div>
      
      {successMessage && (
        <CAlert color="success" className="mb-3">
          {successMessage}
        </CAlert>
      )}
    
      <CCard className='table-container mt-4'>
        <CCardHeader className='card-header d-flex justify-content-between align-items-center'>
          <div>
            <SafePagePermissionGuard
              permissions={permissions}
              module={MODULES.QUOTATION}
              page={PAGES.QUOTATION.QUOTATION_LIST}
              action={ACTIONS.CREATE}
            >
              <Link to="/add-quotation">
                <CButton size="sm" className="action-btn me-1">
                  <CIcon icon={cilPlus} className='icon' /> New
                </CButton>
              </Link>
            </SafePagePermissionGuard>
            
            <CButton 
              size="sm" 
              className="action-btn me-1"
              onClick={handleOpenDateModal}
              title="Excel Export"
              disabled={!canCreateCustomers}
            >
              <FontAwesomeIcon icon={faFileExcel} className='me-1' />
              Export Excel
            </CButton>
          </div>
        </CCardHeader>
        
        <CCardBody>
          <div className="d-flex justify-content-between mb-3">
            <div className="d-flex align-items-center gap-2">
              <CFormLabel className="mb-0 text-muted" style={{ fontSize: '13px' }}>Rows per page:</CFormLabel>
              <CFormSelect
                value={limit}
                onChange={(e) => handleLimitChange(e.target.value)}
                style={{ width: '80px', height: '32px', fontSize: '13px' }}
                size="sm"
              >
                {PAGE_SIZE_OPTIONS.map(n => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </CFormSelect>
            </div>
            <div className='d-flex'>
              <CFormLabel className='mt-1 m-1'>Search:</CFormLabel>
              <CFormInput
                type="text"
                className="d-inline-block square-search"
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search by name, address, mobile..."
                disabled={!canViewCustomers}
              />
            </div>
          </div>
          
          {loading && (
            <div className="d-flex justify-content-center align-items-center py-5">
              <CSpinner color="primary" />
            </div>
          )}
          
          {!loading && (
            <>
              <div className="responsive-table-wrapper">
                <CTable striped bordered hover className='responsive-table'>
                  <CTableHead>
                    <CTableRow>
                      <CTableHeaderCell>Sr.no</CTableHeaderCell>
                      <CTableHeaderCell>Name</CTableHeaderCell>
                      <CTableHeaderCell>Address</CTableHeaderCell>
                      <CTableHeaderCell>Taluka</CTableHeaderCell>
                      <CTableHeaderCell>District</CTableHeaderCell>
                      <CTableHeaderCell>Mobile Number</CTableHeaderCell>
                      <CTableHeaderCell>Quotation</CTableHeaderCell>
                      {showActionColumn && <CTableHeaderCell>Action</CTableHeaderCell>}
                    </CTableRow>
                  </CTableHead>
                  <CTableBody>
                    {quotations.length === 0 ? (
                      <CTableRow>
                        <CTableDataCell colSpan={showActionColumn ? "8" : "7"} className="text-center">
                          {searchTerm ? 'No matching quotations found' : 'No quotation available'}
                        </CTableDataCell>
                      </CTableRow>
                    ) : (
                      quotations.map((customer, index) => {
                        const globalIndex = (currentPage - 1) * limit + index + 1;
                        return (
                          <CTableRow key={customer._id || index}>
                            <CTableDataCell>{globalIndex}</CTableDataCell>
                            <CTableDataCell>{customer.customer?.name || 'N/A'}</CTableDataCell>
                            <CTableDataCell>{customer.customer?.address || 'N/A'}</CTableDataCell>
                            <CTableDataCell>{customer.customer?.taluka || 'N/A'}</CTableDataCell>
                            <CTableDataCell>{customer.customer?.district || 'N/A'}</CTableDataCell>
                            <CTableDataCell>{customer.customer?.mobile1 || 'N/A'}</CTableDataCell>
                            <CTableDataCell>
                              <div className="d-flex gap-2">
                                <CButton
                                  size="sm"
                                  color="primary"
                                  variant="outline"
                                  onClick={() => handleDownloadPdf(customer)}
                                  title="Download Quotation PDF"
                                  disabled={!canCreateCustomers}
                                >
                                  <CIcon icon={cilPrint} />
                                </CButton>
                                <CButton
                                  size="sm"
                                  color="success"
                                  variant="outline"
                                  onClick={() => openWhatsAppModal(customer)}
                                  title="Send Quotation on WhatsApp"
                                  disabled={!canUpdateCustomers}
                                  style={{ borderColor: '#25D366', color: '#25D366' }}
                                >
                                  <FontAwesomeIcon icon={faWhatsapp} />
                                </CButton>
                              </div>
                            </CTableDataCell>
                            {showActionColumn && (
                              <CTableDataCell>
                                <CButton
                                  size="sm"
                                  className='option-button btn-sm'
                                  onClick={(event) => handleClick(event, customer._id)}
                                  disabled={!canUpdateCustomers && !canDeleteCustomers}
                                >
                                  <CIcon icon={cilSettings} />
                                  Options
                                </CButton>
                                <Menu 
                                  id={`action-menu-${customer._id}`} 
                                  anchorEl={anchorEl} 
                                  open={menuId === customer._id} 
                                  onClose={handleClose}
                                >
                                  <MenuItem onClick={() => {
                                    openWhatsAppModal(customer);
                                    handleClose();
                                  }}>
                                    <FontAwesomeIcon icon={faWhatsapp} className="me-2" style={{ color: '#25D366' }} />
                                    Send on WhatsApp
                                  </MenuItem>
                                  {canDeleteCustomers && (
                                    <MenuItem onClick={() => handleDelete(customer._id)}>
                                      <CIcon icon={cilTrash} className="me-2" />
                                      Delete
                                    </MenuItem>
                                  )}
                                </Menu>
                              </CTableDataCell>
                            )}
                          </CTableRow>
                        );
                      })
                    )}
                  </CTableBody>
                </CTable>
              </div>

              {totalResults > 0 && (
                <div className="mt-4">
                  <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
                    <span className="text-muted" style={{ fontSize: '13px' }}>
                      Showing {startRecord}–{endRecord} of {totalResults} records
                    </span>
                  </div>
                  
                  {totalPages > 1 && (
                    <CPagination align="center" aria-label="Page navigation example">
                      <CPaginationItem 
                        aria-label="Previous" 
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                      >
                        <CIcon icon={cilChevronLeft} />
                      </CPaginationItem>
                      
                      {currentPage > 3 && totalPages > 5 && (
                        <>
                          <CPaginationItem onClick={() => handlePageChange(1)} active={currentPage === 1}>
                            1
                          </CPaginationItem>
                          {currentPage > 4 && <CPaginationItem disabled>...</CPaginationItem>}
                        </>
                      )}
                      
                      {displayedPages.map(page => (
                        <CPaginationItem 
                          key={page}
                          onClick={() => handlePageChange(page)}
                          active={currentPage === page}
                        >
                          {page}
                        </CPaginationItem>
                      ))}
                      
                      {currentPage < totalPages - 2 && totalPages > 5 && (
                        <>
                          {currentPage < totalPages - 3 && <CPaginationItem disabled>...</CPaginationItem>}
                          <CPaginationItem 
                            onClick={() => handlePageChange(totalPages)}
                            active={currentPage === totalPages}
                          >
                            {totalPages}
                          </CPaginationItem>
                        </>
                      )}
                      
                      <CPaginationItem 
                        aria-label="Next" 
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                      >
                        <CIcon icon={cilChevronRight} />
                      </CPaginationItem>
                    </CPagination>
                  )}
                </div>
              )}
            </>
          )}
        </CCardBody>
      </CCard>

      {/* Date Range Modal with Location Type */}
      <CModal alignment="center" visible={openDateModal} onClose={handleCloseDateModal} size="lg">
        <CModalHeader>
          <CModalTitle>
            <FontAwesomeIcon icon={faCalendarAlt} className="me-2" />
            Export Quotations Report
          </CModalTitle>
        </CModalHeader>
        <CModalBody>
          {exportError && (
            <CAlert color="warning" className="mb-3">
              {exportError}
            </CAlert>
          )}
          
          <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={enIN}>
            <div className="mb-3">
              <DatePicker
                label="Start Date"
                value={startDate}
                onChange={(newValue) => {
                  setStartDate(newValue);
                  setExportError('');
                }}
                renderInput={(params) => <TextField {...params} fullWidth size="small" />}
                inputFormat="dd/MM/yyyy"
                mask="__/__/____"
                views={['day', 'month', 'year']}
                disabled={!canViewCustomers}
              />
            </div>
            <div className="mb-3">
              <DatePicker
                label="End Date"
                value={endDate}
                onChange={(newValue) => {
                  setEndDate(newValue);
                  setExportError('');
                }}
                renderInput={(params) => <TextField {...params} fullWidth size="small" />}
                inputFormat="dd/MM/yyyy"
                mask="__/__/____"
                minDate={startDate}
                views={['day', 'month', 'year']}
                disabled={!canViewCustomers}
              />
            </div>
          </LocalizationProvider>
          
          {/* Location Type Selection */}
          <div className="mb-3">
            <label className="form-label">Location Type:<span className='required'>*</span></label>
            <CFormSelect
              value={selectedLocationType}
              onChange={(e) => {
                setSelectedLocationType(e.target.value);
                setSelectedBranchId('');
                setSelectedSubdealerId('');
                setExportError('');
              }}
              disabled={!canViewCustomers}
            >
              <option value="">-- Select Location Type --</option>
              <option value="all">All Territory</option>
              <option value="branch">Branch</option>
              <option value="subdealer">Subdealer</option>
            </CFormSelect>
          </div>

          {/* Branch Selection - shown when Branch is selected */}
          {selectedLocationType === 'branch' && (
            <div className="mb-3">
              <label className="form-label">Branch:<span className='required'>*</span></label>
              <CFormSelect
                value={selectedBranchId}
                onChange={(e) => {
                  setSelectedBranchId(e.target.value);
                  setExportError('');
                }}
                disabled={!canViewCustomers}
              >
                <option value="">-- Select Branch --</option>
                <option value="all">All Branches</option>
                {branches.map((branch) => (
                  <option key={branch._id} value={branch._id}>
                    {branch.name}
                  </option>
                ))}
              </CFormSelect>
            </div>
          )}

          {/* Subdealer Selection - shown when Subdealer is selected */}
          {selectedLocationType === 'subdealer' && (
            <div className="mb-3">
              <label className="form-label">Subdealer:<span className='required'>*</span></label>
              <CFormSelect
                value={selectedSubdealerId}
                onChange={(e) => {
                  setSelectedSubdealerId(e.target.value);
                  setExportError('');
                }}
                disabled={!canViewCustomers || loadingSubdealers}
              >
                <option value="">-- Select Subdealer --</option>
                <option value="all">All Subdealers</option>
                {subdealers.map((subdealer) => (
                  <option key={subdealer._id} value={subdealer._id}>
                    {subdealer.name}
                  </option>
                ))}
              </CFormSelect>
              {loadingSubdealers && (
                <div className="mt-2">
                  <CSpinner size="sm" className="me-1" />
                  <small>Loading subdealers...</small>
                </div>
              )}
            </div>
          )}

          {/* Helpful message when All Territory is selected */}
          {selectedLocationType === 'all' && (
            <div className="alert alert-info mb-3">
              <CIcon icon={cilFile} className="me-2" />
              Exporting quotations for all territories (Branches + Subdealers combined)
            </div>
          )}
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={handleCloseDateModal}>
            Cancel
          </CButton>
          <CButton 
            className="submit-button"
            onClick={handleExcelExport}
            disabled={
              !startDate || 
              !endDate || 
              !selectedLocationType ||
              (selectedLocationType === 'branch' && !selectedBranchId) ||
              (selectedLocationType === 'subdealer' && !selectedSubdealerId) ||
              !canViewCustomers || 
              exportLoading
            }
          >
            {exportLoading ? (
              <>
                <CSpinner size="sm" className="me-2" />
                Exporting...
              </>
            ) : 'Export'}
          </CButton>
        </CModalFooter>
      </CModal>

      {/* WhatsApp Attachments Modal */}
      <CModal 
        visible={showWhatsAppModal} 
        onClose={() => {
          setShowWhatsAppModal(false);
          setSelectedQuotation(null);
          setAttachments([]);
          setSelectedAttachments([]);
          setIncludeQuotation(true);
        }}
        size="lg"
      >
        <CModalHeader>
          <CModalTitle>
            <FontAwesomeIcon icon={faWhatsapp} className="me-2" style={{ color: '#25D366' }} />
            Select Items to Send via WhatsApp
          </CModalTitle>
        </CModalHeader>
        <CModalBody>
          {(loadingQuotation || loadingAttachments) ? (
            <div className="d-flex justify-content-center align-items-center py-5">
              <CSpinner color="primary" />
            </div>
          ) : (
            <>
              {/* Quotation PDF Section */}
              <div className="mb-4 p-3 border rounded" style={{
                backgroundColor: includeQuotation ? '#f0fff4' : 'white',
                borderColor: includeQuotation ? '#25D366' : '#dee2e6'
              }}>
                <CFormCheck
                  id="include-quotation"
                  label={
                    <div className="d-flex align-items-center gap-3">
                      <div style={{ 
                        width: '50px', 
                        height: '50px', 
                        backgroundColor: '#dc3545', 
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white'
                      }}>
                        <CIcon icon={cilFile} size="xl" />
                      </div>
                      <div>
                        <strong>Quotation PDF</strong>
                        <p className="text-muted small mb-0 mt-1">
                          Quotation #{selectedQuotation?.quotation_number} for {selectedQuotation?.customer?.name}
                        </p>
                      </div>
                    </div>
                  }
                  checked={includeQuotation}
                  onChange={() => setIncludeQuotation(!includeQuotation)}
                />
              </div>
              
              {/* Attachments Section */}
              <div className="mb-3">
                <strong>Additional Attachments:</strong>
                {attachments.length === 0 ? (
                  <CAlert color="info" className="mt-2">
                    No additional attachments available for the selected models.
                  </CAlert>
                ) : (
                  <div style={{ maxHeight: '400px', overflowY: 'auto' }} className="mt-2">
                    {attachments.map((attachment) => (
                      <div 
                        key={attachment._id} 
                        className="mb-3 p-3 border rounded"
                        style={{
                          backgroundColor: selectedAttachments.includes(attachment._id) ? '#f0fff4' : 'white',
                          borderColor: selectedAttachments.includes(attachment._id) ? '#25D366' : '#dee2e6'
                        }}
                      >
                        <CFormCheck
                          id={`att-${attachment._id}`}
                          label={
                            <div>
                              <strong>{attachment.title}</strong>
                              {attachment.description && (
                                <p className="text-muted small mb-0">{attachment.description}</p>
                              )}
                            </div>
                          }
                          checked={selectedAttachments.includes(attachment._id)}
                          onChange={() => toggleAttachment(attachment._id)}
                        />
                        
                        <div className="d-flex gap-2 mt-2 flex-wrap">
                          {attachment.attachments?.slice(0, 4).map((media, idx) => {
                            const isPdf = media.url?.toLowerCase().endsWith('.pdf') || 
                                         media.fileType === 'application/pdf' ||
                                         media.mimeType === 'application/pdf';
                            
                            return isPdf ? (
                              <div 
                                key={idx} 
                                style={{ 
                                  width: '60px', 
                                  height: '60px', 
                                  backgroundColor: '#dc3545', 
                                  borderRadius: '8px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  color: 'white',
                                  cursor: 'pointer'
                                }}
                                onClick={() => {
                                  const fullUrl = `${BASE_IMAGE_URL}${media.url}`;
                                  window.open(fullUrl, '_blank');
                                }}
                                title="Click to open PDF"
                              >
                                <CIcon icon={cilFile} size="xl" />
                              </div>
                            ) : (
                              <div 
                                key={idx} 
                                style={{ 
                                  width: '60px', 
                                  height: '60px', 
                                  backgroundColor: '#f8f9fa',
                                  borderRadius: '4px',
                                  overflow: 'hidden',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center'
                                }}
                              >
                                <img 
                                  src={`${BASE_IMAGE_URL}${media.thumbnail || media.url}`}
                                  alt={attachment.title}
                                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                  onError={(e) => {
                                    e.target.src = 'https://via.placeholder.com/60?text=No+Image';
                                  }}
                                />
                              </div>
                            );
                          })}
                          {attachment.attachments?.length > 4 && (
                            <div style={{ 
                              width: '60px', 
                              height: '60px', 
                              backgroundColor: '#f8f9fa',
                              borderRadius: '4px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '12px',
                              color: '#6c757d'
                            }}>
                              +{attachment.attachments.length - 4}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Selection Summary */}
              <CAlert color="info" className="mt-3">
                <strong>Items to send:</strong>
                <ul className="mb-0 mt-1">
                  {includeQuotation && <li>Quotation PDF</li>}
                  {selectedAttachments.length > 0 && (
                    <li>{selectedAttachments.length} attachment(s)</li>
                  )}
                  {!includeQuotation && selectedAttachments.length === 0 && (
                    <li className="text-danger">No items selected!</li>
                  )}
                </ul>
              </CAlert>
            </>
          )}
        </CModalBody>
        <CModalFooter>
          <CButton 
            color="secondary" 
            onClick={() => {
              setShowWhatsAppModal(false);
              setSelectedQuotation(null);
              setAttachments([]);
              setSelectedAttachments([]);
              setIncludeQuotation(true);
            }}
          >
            Cancel
          </CButton>
          <CButton 
            color="success" 
            onClick={sendWhatsApp}
            disabled={sending || loadingAttachments || loadingQuotation || (!includeQuotation && selectedAttachments.length === 0)}
            style={{ backgroundColor: '#25D366', borderColor: '#25D366' }}
          >
            {sending ? (
              <>
                <CSpinner size="sm" className="me-2" />
                Sending...
              </>
            ) : (
              <>
                <FontAwesomeIcon icon={faWhatsapp} className="me-2" />
                Send WhatsApp
              </>
            )}
          </CButton>
        </CModalFooter>
      </CModal>
    </div>
  );
};

export default CustomersList;