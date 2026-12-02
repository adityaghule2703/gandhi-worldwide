// import '../../css/table.css';
// import {
//   React,
//   useState,
//   useEffect,
//   Link,
//   Menu,
//   MenuItem,
//   getDefaultSearchFields,
//   useTableFilter,
//   confirmDelete,
//   showError,
//   showSuccess,
//   axiosInstance
// } from '../../utils/tableImports';
// import '../../css/importCsv.css';
// import '../../css/form.css';
// import ImportInwardCSV from '../../views/csv/ImportInwardCSV';
// import { 
//   hasSafePagePermission,
//   MODULES, 
//   PAGES,
//   ACTIONS,
//   canViewPage,
//   canCreateInPage,
//   canUpdateInPage,
//   canDeleteInPage 
// } from '../../utils/modulePermissions';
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
//   CBadge,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CFormSelect,
//   CFormTextarea,
//   CFormCheck,
//   CAlert,
//   CAccordion,
//   CAccordionItem,
//   CAccordionHeader,
//   CAccordionBody,
//   CPagination,
//   CPaginationItem
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilPlus, cilSearch, cilSettings, cilPencil, cilTrash, cilCloudDownload, cilZoomOut, cilLockUnlocked, cilShare, cilPrint, cilCheck, cilX, cilInfo, cilWarning, cilCheckCircle, cilFile, cilChevronLeft, cilChevronRight } from '@coreui/icons';
// import { useNavigate } from 'react-router-dom';
// import config from '../../config';
// import { useAuth } from '../../context/AuthContext';
// import AllocateVehicleModal from './AllocateVehicleModal';
// import tvsLogo from '../../assets/images/logo1.png';

// // Import date picker components
// import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// import TextField from '@mui/material/TextField';
// import { enIN } from 'date-fns/locale';

// const StockList = () => {
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [menuId, setMenuId] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [searchTerm, setSearchTerm] = useState('');
//   const { data, setData, filteredData, setFilteredData, handleFilter } = useTableFilter([]);
//   const [csvDialogOpen, setCsvDialogOpen] = useState(false);

//   const [branches, setBranches] = useState([]);
//   const [selectedBranchId, setSelectedBranchId] = useState('');
//   const [filterModalOpen, setFilterModalOpen] = useState(false);
//   const [filterType, setFilterType] = useState('');
//   const [filterBranchId, setFilterBranchId] = useState('');
//   const [isFilterApplied, setIsFilterApplied] = useState(false);
//   const [exportLoading, setExportLoading] = useState(false);

//   // Pagination states
//   const [currentPage, setCurrentPage] = useState(1);
//   const [recordsPerPage] = useState(100);
//   const [totalPages, setTotalPages] = useState(1);
//   const [displayedPages, setDisplayedPages] = useState([]);

//   const [unblockModalOpen, setUnblockModalOpen] = useState(false);
//   const [selectedVehicleId, setSelectedVehicleId] = useState(null);
//   const [unblockReason, setUnblockReason] = useState('');
//   const [unblockLoading, setUnblockLoading] = useState(false);
//   const [allocateModalOpen, setAllocateModalOpen] = useState(false);
//   const [selectedVehicleForAllocation, setSelectedVehicleForAllocation] = useState(null);
//   const [vehicleAllocationDetails, setVehicleAllocationDetails] = useState(null);

//   // New states for Print QR functionality
//   const [printQrModalOpen, setPrintQrModalOpen] = useState(false);
//   const [qrChassisModalOpen, setQrChassisModalOpen] = useState(false);
//   const [selectedChassisNumbers, setSelectedChassisNumbers] = useState([]);
//   const [availableChassisNumbers, setAvailableChassisNumbers] = useState([]);
//   const [qrPreviewData, setQrPreviewData] = useState([]);
//   const [qrLoading, setQrLoading] = useState(false);

//   // New state for import response modal
//   const [importResponseModalOpen, setImportResponseModalOpen] = useState(false);
//   const [importResponse, setImportResponse] = useState(null);
//   const [importLoading, setImportLoading] = useState(false);

//   // States for Export Report functionality
//   const [exportReportModalOpen, setExportReportModalOpen] = useState(false);
//   const [startDate, setStartDate] = useState(null);
//   const [endDate, setEndDate] = useState(null);
//   const [selectedReportBranchId, setSelectedReportBranchId] = useState('');
//   const [selectedType, setSelectedType] = useState('');
//   const [exportReportError, setExportReportError] = useState('');
//   const [exportReportLoading, setExportReportLoading] = useState(false);

//   const { permissions = [], user } = useAuth();
//   const hasAllBranchAccess = user?.branchAccess === "ALL";
//   const navigate = useNavigate();

//   const formatDate = (dateString) => {
//     if (!dateString) return '';
    
//     try {
//       const date = new Date(dateString);
//       if (isNaN(date.getTime())) return '';
      
//       const day = String(date.getDate()).padStart(2, '0');
//       const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
//       const year = date.getFullYear();
      
//       return `${day}-${month}-${year}`;
//     } catch (error) {
//       console.error('Error formatting date:', error);
//       return '';
//     }
//   };

//   // Format date to YYYY-MM-DD for API
//   const formatDateForAPI = (date) => {
//     if (!date) return '';
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const day = String(date.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   // Calculate pagination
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

//   // Get current records for the page
//   const getCurrentRecords = () => {
//     const indexOfLastRecord = currentPage * recordsPerPage;
//     const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
//     return filteredData.slice(indexOfFirstRecord, indexOfLastRecord);
//   };

//   // Handle page change
//   const handlePageChange = (pageNumber) => {
//     if (pageNumber < 1 || pageNumber > totalPages) return;
//     setCurrentPage(pageNumber);
//     // Scroll to top when page changes
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   // Page-level permission checks for Inward Stock page under Purchase module
//   const hasInwardStockView = hasSafePagePermission(
//     permissions, 
//     MODULES.PURCHASE, 
//     PAGES.PURCHASE.INWARD_STOCK, 
//     ACTIONS.VIEW
//   );
  
//   const hasInwardStockCreate = hasSafePagePermission(
//     permissions, 
//     MODULES.PURCHASE, 
//     PAGES.PURCHASE.INWARD_STOCK, 
//     ACTIONS.CREATE
//   );
  
//   const hasInwardStockUpdate = hasSafePagePermission(
//     permissions, 
//     MODULES.PURCHASE, 
//     PAGES.PURCHASE.INWARD_STOCK, 
//     ACTIONS.UPDATE
//   );
  
//   const hasInwardStockDelete = hasSafePagePermission(
//     permissions, 
//     MODULES.PURCHASE, 
//     PAGES.PURCHASE.INWARD_STOCK, 
//     ACTIONS.DELETE
//   );

//   // Using convenience functions for cleaner code
//   const canViewInwardStock = canViewPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
//   const canCreateInwardStock = canCreateInPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
//   const canUpdateInwardStock = canUpdateInPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
//   const canDeleteInwardStock = canDeleteInPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
  
//   // For export, you might need a specific permission or use CREATE permission
//   const canExportInwardStock = hasInwardStockCreate || canCreateInwardStock;
//   const canExportReport = canCreateInwardStock; // Using CREATE permission for report export

//   const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
//   const branchId = storedUser.branch?._id;
//   const userRole = localStorage.getItem('userRole') || 
//                    (storedUser.roles?.[0]?.name || '').toUpperCase();

//   // Check if user is SUPERADMIN
//   const isSuperAdmin = userRole === 'SUPERADMIN' || 
//                        (storedUser.roles?.[0]?.isSuperAdmin === true);

//   useEffect(() => {
//     if (!canViewInwardStock) {
//       showError('You do not have permission to view Inward Stock');
//       navigate('/dashboard');
//       return;
//     }
    
//     fetchData();
//     fetchBranches();
//   }, []);

//   useEffect(() => {
//     // Recalculate pagination when filteredData changes
//     calculatePagination(filteredData);
//   }, [filteredData, currentPage]);

//   const fetchData = async (type = '', filterBranchId = '') => {
//     try {
//       setLoading(true);
//       let url = '/vehicles';
//       const params = new URLSearchParams();
      
//       // Apply type filter if provided
//       if (type) {
//         params.append('type', type);
//       }
      
//       // Apply branch filter if explicitly provided in the modal
//       if (filterBranchId) {
//         // Only apply branch filter if explicitly selected in filter modal
//         params.append('location', filterBranchId);
//       }
      
//       // Add params to URL if any exist
//       if (params.toString()) {
//         url += `?${params.toString()}`;
//       }

//       const response = await axiosInstance.get(url);
//       const nonSoldVehicles = response.data.data.vehicles.filter(
//         (vehicle) => vehicle.status !== 'sold' && vehicle.status !== 'Sold' && vehicle.status !== 'SOLD'
//       );

//       setData(nonSoldVehicles);
//       setFilteredData(nonSoldVehicles);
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

//   const fetchBranches = async () => {
//     try {
//       const response = await axiosInstance.get('/branches');
//       setBranches(response.data.data || []);
//     } catch (error) {
//       console.log('Error fetching branches', error);
//     }
//   };

//   // Modified handleImportSuccess function to show response modal
//   const handleImportSuccess = (response) => {
//     if (!canCreateInwardStock) {
//       showError('You do not have permission to import vehicles');
//       return;
//     }
    
//     // Set import response and show modal
//     setImportResponse(response);
//     setImportResponseModalOpen(true);
    
//     // Refresh data if any vehicles were imported or updated
//     if (response?.data?.imported > 0 || response?.data?.updated > 0) {
//       fetchData();
//     }
//   };

//   // Reset functions
//   const resetExportModal = () => {
//     setSelectedType('');
//     setSelectedBranchId('');
//     setCsvDialogOpen(false);
//   };

//   const resetFilterModal = () => {
//     setFilterType('');
//     setFilterBranchId('');
//     setFilterModalOpen(false);
//   };

//   const resetUnblockModal = () => {
//     setUnblockReason('');
//     setSelectedVehicleId(null);
//     setUnblockModalOpen(false);
//   };

//   // Reset Print QR modal
//   const resetPrintQRModal = () => {
//     setPrintQrModalOpen(false);
//     setAvailableChassisNumbers([]);
//     setSelectedChassisNumbers([]);
//   };

//   // Reset QR Preview modal
//   const resetQRPreviewModal = () => {
//     setQrChassisModalOpen(false);
//     setQrPreviewData([]);
//   };

//   // Reset Import Response modal
//   const resetImportResponseModal = () => {
//     setImportResponse(null);
//     setImportResponseModalOpen(false);
//   };

//   // Reset Export Report modal
//   const resetExportReportModal = () => {
//     // setStartDate(null);
//     // setEndDate(null);
//     setSelectedReportBranchId('');
//     setExportReportError('');
//     setExportReportModalOpen(false);
//   };

//   // Handle Export Report
//   const handleExportReport = async () => {
//     if (!canExportReport) {
//       showError('You do not have permission to export reports');
//       return;
//     }
    
//     // Clear previous errors
//     setExportReportError('');
    
//     if (!selectedReportBranchId) {
//       setExportReportError('Please select a branch');
//       return;
//     }

//     // if (!startDate || !endDate) {
//     //   setExportReportError('Please select both start and end dates');
//     //   return;
//     // }

//     if (startDate > endDate) {
//       setExportReportError('Start date cannot be after end date');
//       return;
//     }

//     try {
//       setExportReportLoading(true);
      
//       const formattedStartDate = formatDateForAPI(startDate);
//       const formattedEndDate = formatDateForAPI(endDate);

//       // Build query parameters for the stock report API
//       const params = new URLSearchParams({
//         branchId: selectedReportBranchId,
//         modelType:selectedType,
//         // startDate: formattedStartDate,
//         // endDate: formattedEndDate,
//         format: 'excel'
//       });
//       const response = await axiosInstance.get(
//         `/reports/stock/current?${params.toString()}`,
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
//           setExportReportError(errorData.message);
//           showError(errorData.message);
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
//       const branchName = branches.find(b => b._id === selectedReportBranchId)?.name || 'Branch';
//       const startDateStr = formatDate(startDate);
//       const endDateStr = formatDate(endDate);
//       const fileName = `Stock_Report_${branchName}_${startDateStr}_to_${endDateStr}.xlsx`;
//       link.setAttribute('download', fileName);
      
//       document.body.appendChild(link);
//       link.click();
//       link.remove();
      
//       window.URL.revokeObjectURL(url);

//       resetExportReportModal();
      
//     } catch (error) {
//       console.error('Error exporting stock report:', error);
      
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
//             setExportReportError(errorData.message);
//             showError(errorData.message);
//           }
//         } catch (parseError) {
//           console.error('Error parsing error response:', parseError);
//           setExportReportError('Failed to export stock report');
//           showError('Failed to export stock report');
//         }
//       } else if (error.response?.data?.message) {
//         // Regular error with message in response
//         setExportReportError(error.response.data.message);
//         showError(error.response.data.message);
//       } else if (error.message) {
//         // Network or other errors
//         setExportReportError(error.message);
//         showError(error.message);
//       } else {
//         setExportReportError('Failed to export stock report');
//         showError('Failed to export stock report');
//       }
      
//     } finally {
//       setExportReportLoading(false);
//     }
//   };

//   // Custom Import CSV component with response handling
//   const CustomImportCSV = () => {
//     const [selectedFile, setSelectedFile] = useState(null);
//     const [importType, setImportType] = useState('ICE');
//     const [importBranchId, setImportBranchId] = useState('');

//     const handleFileChange = (e) => {
//       setSelectedFile(e.target.files[0]);
//     };

//     const handleImport = async () => {
//       if (!selectedFile) {
//         showError('Please select a file');
//         return;
//       }

//       if (!importBranchId) {
//         showError('Please select a branch');
//         return;
//       }

//       const formData = new FormData();
//       formData.append('file', selectedFile);

//       setImportLoading(true);
//       try {
//         const response = await axiosInstance.post(
//           `/vehicles/import-excel?type=${importType}&branch_id=${importBranchId}`,
//           formData,
//           {
//             headers: {
//               'Content-Type': 'multipart/form-data',
//             },
//           }
//         );
        
//         // Call the success handler with the response
//         handleImportSuccess(response.data);
        
//         // Reset file input
//         setSelectedFile(null);
//         document.getElementById('import-file-input').value = '';
        
//         // Reset import form
//         setImportType('ICE');
//         setImportBranchId('');
//       } catch (error) {
//         console.error('Import failed:', error);
//         showError(error.response?.data?.message || 'Failed to import Excel file');
//       } finally {
//         setImportLoading(false);
//       }
//     };

//     return (
//       <>
//         <CButton 
//           size="sm" 
//           className="action-btn me-1"
//           onClick={() => setCsvDialogOpen(true)}
//         >
//           <CIcon icon={cilCloudDownload} className='icon' /> Export Excel
//         </CButton>

//         <CButton 
//           size="sm" 
//           className="action-btn me-1"
//           onClick={() => {
//             // Clear any previous import response before opening modal
//             setImportResponse(null);
//             setImportResponseModalOpen(true);
//           }}
//         >
//           <CIcon icon={cilCloudDownload} className='icon' /> Import Excel
//         </CButton>

//         {/* Import Modal */}
//         <CModal visible={importResponseModalOpen} onClose={resetImportResponseModal}>
//           <CModalHeader>
//             <CModalTitle>Import Excel File</CModalTitle>
//           </CModalHeader>
//           <CModalBody>
//             <div className="mb-3">
//               <label className="form-label">Model Type:</label>
//               <CFormSelect
//                 value={importType}
//                 onChange={(e) => setImportType(e.target.value)}
//               >
//                 <option value="EV">EV</option>
//                 <option value="ICE">ICE</option>
//               </CFormSelect>
//             </div>

//             <div className="mb-3">
//               <label className="form-label">Branch:</label>
//               <CFormSelect
//                 value={importBranchId}
//                 onChange={(e) => setImportBranchId(e.target.value)}
//               >
//                 <option value="">-- Select Branch --</option>
//                 {branches.map((branch) => (
//                   <option key={branch._id} value={branch._id}>
//                     {branch.name}
//                   </option>
//                 ))}
//               </CFormSelect>
//             </div>

//             <div className="mb-3">
//               <label className="form-label">Select Excel File:</label>
//               <CFormInput
//                 type="file"
//                 id="import-file-input"
//                 accept=".xlsx,.xls"
//                 onChange={handleFileChange}
//               />
//               <small className="text-muted">
//                 Supported formats: .xlsx, .xls
//               </small>
//             </div>

//             {selectedFile && (
//               <CAlert color="info">
//                 Selected file: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(2)} KB)
//               </CAlert>
//             )}
//           </CModalBody>
//           <CModalFooter>
//             <CButton 
//               color="secondary" 
//               onClick={resetImportResponseModal}
//               disabled={importLoading}
//             >
//               Cancel
//             </CButton>
//             <CButton 
//               className='submit-button' 
//               onClick={handleImport}
//               disabled={!selectedFile || !importBranchId || importLoading}
//             >
//               {importLoading ? (
//                 <>
//                   <CSpinner size="sm" className="me-2" />
//                   Importing...
//                 </>
//               ) : (
//                 'Import'
//               )}
//             </CButton>
//           </CModalFooter>
//         </CModal>
//       </>
//     );
//   };

//   // Import Response Modal
//   const ImportResponseModal = () => {
//     if (!importResponse) return null;

//     const { status, message, data } = importResponse;
//     const isSuccess = status === 'success';
    
//     const stats = [
//       { label: 'Total Processed', value: data.totalProcessed, icon: cilInfo, color: 'info' },
//       { label: 'Successfully Imported', value: data.imported, icon: cilCheckCircle, color: 'success' },
//       { label: 'Updated', value: data.updated, icon: cilPencil, color: 'warning' },
//       { label: 'Skipped', value: data.skipped, icon: cilWarning, color: 'danger' },
//       { label: 'Model Color Validations', value: data.modelColorValidations, icon: cilCheck, color: 'primary' },
//       { label: 'Cache Size', value: data.cacheSize, icon: cilCloudDownload, color: 'secondary' }
//     ];

//     return (
//       <CModal visible={importResponseModalOpen} onClose={resetImportResponseModal} size="lg">
//         <CModalHeader>
//           <CModalTitle>
//             <CIcon icon={isSuccess ? cilCheckCircle : cilWarning} className={`me-2 text-${isSuccess ? 'success' : 'warning'}`} />
//             Import Results
//           </CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <CAlert color={isSuccess ? 'success' : 'warning'} className="mb-4">
//             <h5 className="alert-heading">{message}</h5>
//             <p className="mb-0">Import process completed. Below are the details:</p>
//           </CAlert>

//           {/* Statistics Grid */}
//           <div className="row mb-4">
//             {stats.map((stat, index) => (
//               <div key={index} className="col-md-4 mb-3">
//                 <div className="card border-0 shadow-sm">
//                   <div className="card-body text-center">
//                     <CIcon icon={stat.icon} size="xl" className={`text-${stat.color} mb-2`} />
//                     <h3 className="card-title">{stat.value}</h3>
//                     <p className="card-text text-muted mb-0">{stat.label}</p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Errors Section */}
//           {data.errors && data.errors.length > 0 && (
//             <CAccordion className="mb-3">
//               <CAccordionItem itemKey="errors">
//                 <CAccordionHeader>
//                   <CIcon icon={cilWarning} className="me-2 text-danger" />
//                   Errors ({data.errors.length})
//                 </CAccordionHeader>
//                 <CAccordionBody>
//                   <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
//                     <ul className="list-group list-group-flush">
//                       {data.errors.map((error, index) => (
//                         <li key={index} className="list-group-item">
//                           <div className="d-flex">
//                             <span className="badge bg-danger me-2">{index + 1}</span>
//                             <span className="text-danger">{error}</span>
//                           </div>
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 </CAccordionBody>
//               </CAccordionItem>
//             </CAccordion>
//           )}

//           {/* Summary */}
//           <div className="alert alert-info">
//             <h6 className="alert-heading">Summary:</h6>
//             <ul className="mb-0">
//               <li>Total rows processed: <strong>{data.totalProcessed}</strong></li>
//               <li>New vehicles imported: <strong>{data.imported}</strong></li>
//               <li>Existing vehicles updated: <strong>{data.updated}</strong></li>
//               <li>Rows skipped due to errors: <strong>{data.skipped}</strong></li>
//               {data.errors && data.errors.length > 0 && (
//                 <li>Please review the errors above and fix them in your Excel file before re-importing.</li>
//               )}
//             </ul>
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             color="secondary" 
//             onClick={resetImportResponseModal}
//           >
//             Close
//           </CButton>
//         </CModalFooter>
//       </CModal>
//     );
//   };

//   // Function to open chassis selection modal for Print QR
//   const handleOpenPrintQR = () => {
//     if (!canViewInwardStock) {
//       showError('You do not have permission to print QR codes');
//       return;
//     }
    
//     // Get all available chassis numbers from filteredData
//     const chassisList = filteredData.map(vehicle => ({
//       chassisNumber: vehicle.chassisNumber,
//       id: vehicle._id || vehicle.id,
//       modelName: vehicle.modelName || '',
//       selected: false
//     }));
    
//     setAvailableChassisNumbers(chassisList);
//     setSelectedChassisNumbers([]);
//     setPrintQrModalOpen(true);
//   };

//   // Function to toggle chassis selection
//   const toggleChassisSelection = (chassisNumber) => {
//     setAvailableChassisNumbers(prev => 
//       prev.map(item => 
//         item.chassisNumber === chassisNumber 
//           ? { ...item, selected: !item.selected }
//           : item
//       )
//     );

//     setSelectedChassisNumbers(prev => {
//       if (prev.includes(chassisNumber)) {
//         return prev.filter(num => num !== chassisNumber);
//       } else {
//         if (prev.length < 9) {
//           return [...prev, chassisNumber];
//         } else {
//           showError('Maximum 9 chassis numbers can be selected');
//           return prev;
//         }
//       }
//     });
//   };

//   // Function to select all chassis (max 9)
//   const selectAllChassis = () => {
//     const maxSelect = Math.min(availableChassisNumbers.length, 9);
//     const selected = availableChassisNumbers.slice(0, maxSelect).map(item => item.chassisNumber);
    
//     setAvailableChassisNumbers(prev => 
//       prev.map((item, index) => ({
//         ...item,
//         selected: index < maxSelect
//       }))
//     );
    
//     setSelectedChassisNumbers(selected);
//   };

//   // Function to clear all selections
//   const clearAllSelections = () => {
//     setAvailableChassisNumbers(prev => 
//       prev.map(item => ({ ...item, selected: false }))
//     );
//     setSelectedChassisNumbers([]);
//   };

//   // Function to proceed to QR preview
//   const handleProceedToQRPreview = () => {
//     if (selectedChassisNumbers.length === 0) {
//       showError('Please select at least one chassis number');
//       return;
//     }
    
//     // Find the vehicle data for selected chassis numbers
//     const selectedVehicles = filteredData.filter(vehicle => 
//       selectedChassisNumbers.includes(vehicle.chassisNumber)
//     );
    
//     setQrPreviewData(selectedVehicles);
//     setPrintQrModalOpen(false);
//     setQrChassisModalOpen(true);
//   };

//   // Function to generate QR print HTML
//   const generateQRPrintHTML = (vehicles) => {
//     return `
//       <!DOCTYPE html>
//       <html>
//       <head>
//         <title>Print QR Codes</title>
//         <style>
//           body {
//             font-family: Arial, sans-serif;
//             margin: 0;
//             padding: 20px;
//             background-color: #fff;
//           }
//           .page {
//             width: 210mm;
//             margin: 0 auto;
//           }
//           .header {
//             text-align: center;
//             margin-bottom: 20px;
//             padding-bottom: 10px;
//             border-bottom: 2px solid #000;
//           }
//           .header img {
//             height: 60px;
//           }
//           .header h1 {
//             margin: 10px 0;
//             color: #333;
//             font-size: 24px;
//           }
//           .qr-grid {
//             display: grid;
//             grid-template-columns: repeat(3, 1fr);
//             gap: 20px;
//             margin-bottom: 20px;
//           }
//           .qr-item {
//             text-align: center;
//             padding: 10px;
//             border: 1px solid #ddd;
//             border-radius: 5px;
//             page-break-inside: avoid;
//           }
//           .qr-image {
//             width: 120px;
//             height: 120px;
//             object-fit: contain;
//             margin-bottom: 10px;
//           }
//           .chassis-number {
//             font-weight: bold;
//             color: #333;
//             margin-top: 5px;
//             font-size: 12px;
//             word-break: break-all;
//           }
//           .model-name {
//             color: #666;
//             font-size: 11px;
//             margin-bottom: 5px;
//           }
//           .footer {
//             text-align: center;
//             margin-top: 30px;
//             padding-top: 10px;
//             border-top: 1px solid #ddd;
//             color: #666;
//             font-size: 12px;
//           }
//           @media print {
//             body {
//               padding: 0;
//             }
//             .page {
//               width: 100%;
//             }
//             .qr-grid {
//               page-break-inside: avoid;
//             }
//             .qr-item {
//               border: 1px solid #000;
//             }
//           }
//         </style>
//       </head>
//       <body>
//         <div class="page">
//           <div class="header">
//             <img src="${tvsLogo}" alt="TVS Logo" />
//             <h1>QR Codes - Inward Stock</h1>
//             <p>Total QR Codes: ${vehicles.length} | Printed on: ${new Date().toLocaleDateString()}</p>
//           </div>
          
//           <div class="qr-grid">
//             ${vehicles.map((vehicle, index) => {
//               const qrUrl = vehicle.qrCode ? `${config.baseURL || ''}${vehicle.qrCode}` : '';
//               return `
//                 <div class="qr-item">
//                   ${qrUrl ? `<img src="${qrUrl}" class="qr-image" alt="QR Code" />` : '<div class="qr-image">No QR</div>'}
//                   <div class="model-name">${vehicle.modelName || ''}</div>
//                   <div class="chassis-number">${vehicle.chassisNumber || '-'}</div>
//                 </div>
//               `;
//             }).join('')}
//           </div>
          
//           <div class="footer">
//             <p>Generated by TVS Inventory Management System</p>
//           </div>
//         </div>
        
//         <script>
//           window.onload = function() {
//             window.print();
//             setTimeout(function() {
//               window.close();
//             }, 100);
//           };
//         </script>
//       </body>
//       </html>
//     `;
//   };

//   // Function to handle QR printing
//   const handlePrintQRs = () => {
//     if (qrPreviewData.length === 0) {
//       showError('No QR codes to print');
//       return;
//     }

//     const printWindow = window.open('', '_blank', 'width=800,height=600');
//     printWindow.document.write(generateQRPrintHTML(qrPreviewData));
//     printWindow.document.close();
//   };

//   const handlePrintQR = (vehicle) => {
//     if (!canViewInwardStock) {
//       showError('You do not have permission to print QR codes');
//       return;
//     }
    
//     const qrUrl = vehicle.qrCode
//       ? `${config.baseURL || ''}${vehicle.qrCode}`
//       : '';
  
//     const printWindow = window.open('', '_blank', 'width=400,height=500');
  
//     printWindow.document.write(`
//       <html>
//         <head>
//           <title>Print QR</title>
//           <style>
//             body {
//               font-family: Arial, sans-serif;
//               text-align: center,
//               padding: 20px,
//             }
//             .qr-container {
//               border: 1px solid #000,
//               padding: 15px,
//               width: 400px,
//               margin: auto,
//             }
//             img {
//               width: 250px,
//               height: 250px,
//               margin-bottom: 10px,
//             }
//             .label {
//               font-weight: bold,
//               margin-top: 8px,
//             }
//             .value {
//               margin-bottom: 6px,
//             }
//           </style>
//         </head>
//         <body>
//           <div class="qr-container">
//             ${qrUrl ? `<img src="${qrUrl}" />` : '<p>No QR Available</p>'}

//             <div class="label">Chassis Number</div>
//             <div class="value">${vehicle.chassisNumber || '-'}</div>

//             <div class="label">Model Name</div>
//             <div class="value">${vehicle.modelName || '-'}</div>

//             <div class="label">Key Number</div>
//             <div class="value">${vehicle.keyNumber || '-'}</div>
//           </div>

//           <script>
//             window.onload = function () {
//               window.print();
//               window.onafterprint = window.close;
//             }
//           </script>
//         </body>
//       </html>
//     `);
  
//     printWindow.document.close();
//   };

//   const handleClick = (event, id) => {
//     if (!canViewInwardStock && !canUpdateInwardStock && !canDeleteInwardStock) {
//       showError('You do not have permission to access this menu');
//       return;
//     }
    
//     setAnchorEl(event.currentTarget);
//     setMenuId(id);
//   };

//   const handleClose = () => {
//     setAnchorEl(null);
//     setMenuId(null);
//   };

//   const handleUnblockClick = (vehicleId) => {
//     if (!canUpdateInwardStock) {
//       showError('You do not have permission to unblock vehicles');
//       return;
//     }
//     setSelectedVehicleId(vehicleId);
//     setUnblockModalOpen(true);
//     handleClose();
//   };

//   const handleUnblockSubmit = async () => {
//     if (!canUpdateInwardStock) {
//       showError('You do not have permission to unblock vehicles');
//       return;
//     }

//     if (!unblockReason.trim()) {
//       showError('Please enter a reason for unblocking');
//       return;
//     }

//     setUnblockLoading(true);
//     try {
//       await axiosInstance.put(
//         `/vehicles/unblock-and-assign/${selectedVehicleId}`,
//         {
//           reason: unblockReason
//         }
//       );
      
//       showSuccess('Vehicle unblocked successfully!');

//       setUnblockReason('');
//       setUnblockModalOpen(false);
//       setSelectedVehicleId(null);
//       fetchData();
//     } catch (error) {
//       console.error('Error unblocking vehicle:', error);
//       showError(error.response?.data?.message || 'Failed to unblock vehicle');
//     } finally {
//       setUnblockLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!canDeleteInwardStock) {
//       showError('You do not have permission to delete vehicles');
//       return;
//     }

//     const result = await confirmDelete();
//     if (result.isConfirmed) {
//       try {
//         await axiosInstance.delete(`/vehicles/${id}`);
//         setData(data.filter((vehicle) => (vehicle._id || vehicle.id) !== id));
//         fetchData();
//         showSuccess();
//       } catch (error) {
//         console.log(error);
//         showError(error);
//       }
//     }
//   };

//   const applyFilter = () => {
//     if (filterType && filterBranchId) {
//       fetchData(filterType, filterBranchId);
//       setIsFilterApplied(true);
//       setFilterModalOpen(false);
//     } else {
//       showError('Please select both type and branch to apply filter');
//     }
//   };

//   const clearFilter = () => {
//     setFilterType('');
//     setFilterBranchId('');
//     setIsFilterApplied(false);
//     fetchData();
//   };

//   const handleSearch = (value) => {
//     setSearchTerm(value);
//     handleFilter(value, getDefaultSearchFields('inward'));
//     setCurrentPage(1); // Reset to first page when searching
//   };

//   const addNewStock = () => {
//     if (!canCreateInwardStock) {
//       showError('You do not have permission to add new stock');
//       return;
//     }
//     navigate('/inward-stock');
//   };

//   const handleExportExcel = async () => {
//     if (!canExportInwardStock) {
//       showError('You do not have permission to export data');
//       return;
//     }

//     if (!selectedType) {
//       showError('Please select a type.');
//       return;
//     }
//     if (!selectedBranchId) {
//       showError('Please select a branch.');
//       return;
//     }

//     setExportLoading(true);
//     try {
//       const response = await axiosInstance.get(
//         `/vehicles/export-excel?&type=${selectedType}&branch_id=${selectedBranchId}`,
//         {
//           responseType: 'blob'
//         }
//       );
//       const url = window.URL.createObjectURL(new Blob([response.data]));
//       const link = document.createElement('a');
//       link.href = url;
//       link.setAttribute('download', `exported_data_${selectedType}.xlsx`);
//       document.body.appendChild(link);
//       link.click();
//       link.remove();
//       setCsvDialogOpen(false);
//       setSelectedType('');
//       setSelectedBranchId('');
//       showSuccess('Excel exported successfully!');
//     } catch (error) {
//       console.error('Excel export failed:', error);
//       showError('Failed to export Excel.');
//     } finally {
//       setExportLoading(false);
//     }
//   };

//   // Function to open Export Report modal
//   const handleOpenExportReport = () => {
//     if (!canExportReport) {
//       showError('You do not have permission to export reports');
//       return;
//     }
    
//     setExportReportModalOpen(true);
//     setExportReportError('');
//   };

//   const isVehicleBlocked = (status) => {
//     return status?.toLowerCase() === 'blocked';
//   };
  
//   const isVehicleBooked = (status) => {
//     return status?.toLowerCase() === 'booked';
//   };
  
//   const isVehicleBlockedOrBooked = (status) => {
//     return isVehicleBlocked(status) || isVehicleBooked(status);
//   };
  
//   const isVehicleFriz = (status) => {
//     return status?.toUpperCase() === 'FROZEN';
//   };

//   const handleAllocateClick = (vehicle) => {
//     if (!canUpdateInwardStock) {
//       showError('You do not have permission to allocate vehicles');
//       return;
//     }

//     const extractId = (item) => {
//       if (!item) return '';
//       if (typeof item === 'object') {
//         return item._id || item.id || '';
//       }
//       return item;
//     };

//     const vehicleDetails = {
//       vehicleId: vehicle._id || vehicle.id,
//       modelName: vehicle.modelName || '',
//       colorName: vehicle.color?.name || vehicle.color?.id || vehicle.color || '',
//       chassisNumber: vehicle.chassisNumber || '',
//       locationName: vehicle.unloadLocation?.name || vehicle.subdealerLocation?.name || '',
//       modelId: extractId(vehicle.model),
//       colorId: extractId(vehicle.color),
//       locationId: extractId(vehicle.unloadLocation || vehicle.subdealerLocation)
//     };
    
//     console.log('Vehicle details for allocation:', vehicleDetails);
    
//     setVehicleAllocationDetails(vehicleDetails);
//     setSelectedVehicleForAllocation(vehicle._id || vehicle.id);
//     setAllocateModalOpen(true);
//     handleClose();
//   };

//   if (loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <CSpinner color="primary" />
//       </div>
//     );
//   }

//   if (!canViewInwardStock) {
//     return (
//       <div className="alert alert-danger m-3" role="alert">
//         You do not have permission to view Inward Stock.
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
//       <div className='title'>Inwarded Stock</div>
    
//       <CCard className='table-container mt-4'>
//         <CCardHeader className='card-header d-flex justify-content-between align-items-center'>
//           <div>
//             {canCreateInwardStock && (
//               <CButton 
//                 size="sm" 
//                 className="action-btn me-1"
//                 onClick={addNewStock}
//               >
//                 <CIcon icon={cilPlus} className='icon' /> New Stock
//               </CButton>
//             )}
            
//             <CButton 
//               size="sm" 
//               className="action-btn me-1"
//               onClick={() => setFilterModalOpen(true)}
//             >
//               <CIcon icon={cilSearch} className='icon' /> Search
//             </CButton>
            
//             {isFilterApplied && (
//               <CButton 
//                 size="sm" 
//                 className="action-btn me-1"
//                 onClick={clearFilter}
//               >
//                 <CIcon icon={cilZoomOut} className='icon' /> Reset Search
//               </CButton>
//             )}
           
//             {canCreateInwardStock && (
//               <CustomImportCSV />
//             )}

//             {/* Print QR Button */}
//             {canCreateInwardStock && (
//               <CButton 
//                 size="sm" 
//                 className="action-btn me-1"
//                 onClick={handleOpenPrintQR}
//               >
//                 <CIcon icon={cilPrint} className='icon' /> Print QR
//               </CButton>
//             )}

//             {/* Export Report Button */}
//             {canExportReport && (
//               <CButton 
//                 size="sm" 
//                 className="action-btn me-1"
//                 onClick={handleOpenExportReport}
//                 title="Export Stock Report"
//               >
//                 <CIcon icon={cilFile} className='icon' /> Export Report
//               </CButton>
//             )}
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
//               />
//             </div>
//           </div>

//           <div className="responsive-table-wrapper">
//             <CTable striped bordered hover className='responsive-table'>
//               <CTableHead>
//                 <CTableRow>
//                   <CTableHeaderCell>Sr.no</CTableHeaderCell>
//                   <CTableHeaderCell>Unload Location</CTableHeaderCell>
//                   <CTableHeaderCell>Inward Date</CTableHeaderCell>
//                   <CTableHeaderCell>Type</CTableHeaderCell>
//                   <CTableHeaderCell>Vehicle Model</CTableHeaderCell>
//                   <CTableHeaderCell>Color</CTableHeaderCell>
//                   <CTableHeaderCell>Chassis No</CTableHeaderCell>
//                   <CTableHeaderCell>QR Code</CTableHeaderCell>
//                   <CTableHeaderCell>Current Status</CTableHeaderCell>
//                   {(canUpdateInwardStock || canDeleteInwardStock || canViewInwardStock) && (
//                     <CTableHeaderCell>Action</CTableHeaderCell>
//                   )}
//                 </CTableRow>
//               </CTableHead>
//               <CTableBody>
//                 {getCurrentRecords().length === 0 ? (
//                   <CTableRow>
//                     <CTableDataCell 
//                       colSpan={(canUpdateInwardStock || canDeleteInwardStock || canViewInwardStock) ? "11" : "10"} 
//                       className="text-center"
//                     >
//                       No inward details available
//                     </CTableDataCell>
//                   </CTableRow>
//                 ) : (
//                   getCurrentRecords().map((vehicle, index) => {
//                     const vehicleId = vehicle._id || vehicle.id;
//                     const globalIndex = (currentPage - 1) * recordsPerPage + index + 1;
//                     return (
//                       <CTableRow key={index}>
//                         <CTableDataCell>{globalIndex}</CTableDataCell>
//                         <CTableDataCell>{vehicle.unloadLocation?.name || vehicle.subdealerLocation?.name}</CTableDataCell>
//                         <CTableDataCell>{formatDate(vehicle.createdAt)}</CTableDataCell>
//                         <CTableDataCell>{vehicle.type}</CTableDataCell>
//                         <CTableDataCell>{vehicle.modelName || ''}</CTableDataCell>
//                         <CTableDataCell>{vehicle.color?.name || vehicle.color?.id}</CTableDataCell>
//                         <CTableDataCell>{vehicle.chassisNumber}</CTableDataCell>
//                         <CTableDataCell>
//                           {vehicle.qrCode && (
//                             <a
//                               href={`${config.baseURL || ''}${vehicle.qrCode}`}
//                               target="_blank"
//                               rel="noopener noreferrer"
//                               style={{ display: 'inline-block' }}
//                             >
//                               <img
//                                 src={`${config.baseURL || ''}${vehicle.qrCode}`}
//                                 alt="QR Code"
//                                 style={{
//                                   maxWidth: '100px',
//                                   maxHeight: '50px',
//                                   objectFit: 'contain',
//                                   cursor: 'pointer'
//                                 }}
//                               />
//                             </a>
//                           )}
//                         </CTableDataCell>
//                         <CTableDataCell>
//                           <CBadge color={
//                             vehicle.status?.toLowerCase() === 'available' ? 'success' :
//                             vehicle.status?.toLowerCase() === 'blocked' ? 'danger' :
//                             vehicle.status?.toLowerCase() === 'booked' ? 'warning' :
//                             'warning'
//                           }>
//                             {vehicle.status}
//                           </CBadge>
//                         </CTableDataCell>
                        
//                         {(canUpdateInwardStock || canDeleteInwardStock || canViewInwardStock) && (
//                           <CTableDataCell>
//                             <CButton
//                               size="sm"
//                               className='option-button btn-sm'
//                               onClick={(event) => handleClick(event, vehicleId)}
//                               disabled={!canViewInwardStock && !canUpdateInwardStock && !canDeleteInwardStock}
//                             >
//                               <CIcon icon={cilSettings} />
//                               Options
//                             </CButton>
//                             <Menu 
//                               id={`action-menu-${vehicleId}`} 
//                               anchorEl={anchorEl} 
//                               open={menuId === vehicleId} 
//                               onClose={handleClose}
//                             >
//                               {/* Updated: Show Unblock for both Blocked and Booked status */}
//                               {canUpdateInwardStock && isVehicleBlockedOrBooked(vehicle.status) && (
//                                 <MenuItem onClick={() => handleUnblockClick(vehicleId)}>
//                                   <CIcon icon={cilLockUnlocked} className="me-2" />Unblock
//                                 </MenuItem>
//                               )}
                              
//                               {canUpdateInwardStock && isVehicleFriz(vehicle.status) && (
//                                 <MenuItem onClick={() => handleAllocateClick(vehicle)}>
//                                   <CIcon icon={cilShare} className="me-2" />Allocate
//                                 </MenuItem>
//                               )}
                              
//                               {canDeleteInwardStock && (
//                                 <MenuItem onClick={() => handleDelete(vehicleId)}>
//                                   <CIcon icon={cilTrash} className="me-2" />Delete
//                                 </MenuItem>
//                               )}
                              
//                               {canCreateInwardStock && (
//                                 <MenuItem onClick={() => handlePrintQR(vehicle)}>
//                                   <CIcon icon={cilPrint} className="me-2" />
//                                   Print QR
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

//           {/* Pagination Component */}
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

//       {/* Unblock Modal */}
//       <CModal visible={unblockModalOpen} onClose={resetUnblockModal}>
//         <CModalHeader>
//           <CModalTitle>Unblock Vehicle</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="mb-3">
//             <label className="form-label">Reason for Unblocking<span className='required'>*</span></label>
//             <CFormTextarea
//               value={unblockReason}
//               onChange={(e) => setUnblockReason(e.target.value)}
//               rows={3}
//               required
//             />
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             color="secondary" 
//             onClick={resetUnblockModal}
//             disabled={unblockLoading}
//           >
//             Cancel
//           </CButton>
//           <CButton 
//             className='submit-button'
//             onClick={handleUnblockSubmit}
//             disabled={unblockLoading}
//           >
//             {unblockLoading ? (
//               <>
//                 <CSpinner size="sm" className="me-2" />
//                 Unblocking...
//               </>
//             ) : (
//               'Unblock Vehicle'
//             )}
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Filter Modal */}
//       <CModal visible={filterModalOpen} onClose={resetFilterModal}>
//         <CModalHeader>
//           <CModalTitle>Filter Vehicles</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="mb-3">
//             <label className="form-label">Type:</label>
//             <CFormSelect
//               value={filterType}
//               onChange={(e) => setFilterType(e.target.value)}
//             >
//               <option value="">-- Select Type --</option>
//               <option value="EV">EV</option>
//               <option value="ICE">ICE</option>
//             </CFormSelect>
//           </div>

//           <div className="mb-3">
//             <label className="form-label">Branch:</label>
//             <CFormSelect
//               value={filterBranchId}
//               onChange={(e) => setFilterBranchId(e.target.value)}
//             >
//               <option value="">-- Select Branch --</option>
//               {branches.map((branch) => (
//                 <option key={branch._id} value={branch._id}>
//                   {branch.name}
//                 </option>
//               ))}
//             </CFormSelect>
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton className='submit-button' onClick={applyFilter}>
//             Search
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Export Excel Modal */}
//       <CModal visible={csvDialogOpen} onClose={resetExportModal}>
//         <CModalHeader>
//           <CModalTitle>Export Excel</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="mb-3">
//             <label className="form-label">Model Type:</label>
//             <CFormSelect
//               value={selectedType}
//               onChange={(e) => setSelectedType(e.target.value)}
//             >
//               <option value="">-- Select Model Type --</option>
//               <option value="EV">EV</option>
//               <option value="ICE">ICE</option>
//             </CFormSelect>
//           </div>

//           <div className="mb-3">
//             <label className="form-label">Branch:</label>
//             <CFormSelect
//               value={selectedBranchId}
//               onChange={(e) => setSelectedBranchId(e.target.value)}
//             >
//               <option value="">-- Select Branch --</option>
//               {branches.map((branch) => (
//                 <option key={branch._id} value={branch._id}>
//                   {branch.name}
//                 </option>
//               ))}
//             </CFormSelect>
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             className='submit-button' 
//             onClick={handleExportExcel}
//             disabled={exportLoading}
//           >
//             {exportLoading ? 'Exporting...' : 'Export'}
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Export Report Modal */}
//       <CModal alignment="center" visible={exportReportModalOpen} onClose={resetExportReportModal}>
//         <CModalHeader>
//           <CModalTitle>
//             <CIcon icon={cilFile} className="me-2" />
//             Export Stock Report
//           </CModalTitle>
//         </CModalHeader>
//         <CModalBody>

//           {exportReportError && (
//             <CAlert color="warning" className="mb-3">
//               {exportReportError}
//             </CAlert>
//           )}
          
//           <LocalizationProvider 
//             dateAdapter={AdapterDateFns} 
//             adapterLocale={enIN} 
//           >
    
//           </LocalizationProvider>
//           <div className="mb-3">
//       <label className="form-label">Model Type:</label>
//       <CFormSelect
//         value={selectedType}
//         onChange={(e) => {
//           setSelectedType(e.target.value);
//           setExportReportError('');
//         }}
//         disabled={!canExportReport}
//       >
//         <option value="">-- Select Model Type --</option>
//         <option value="EV">EV</option>
//         <option value="ICE">ICE</option>
//       </CFormSelect>
//     </div>
          


//            <div className="mb-3">
//       <label className="form-label">Branch:</label>
//       <CFormSelect
//         value={selectedReportBranchId}
//         onChange={(e) => {
//           setSelectedReportBranchId(e.target.value);
//           setExportReportError('');
//         }}
//         disabled={!canExportReport}
//       >
//         <option value="">-- Select Branch --</option>
//         {hasAllBranchAccess && (
//           <option value="all">All Branches</option>
//         )}
//         {branches.map((branch) => (
//           <option key={branch._id} value={branch._id}>
//             {branch.name}
//           </option>
//         ))}
//       </CFormSelect>
//     </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             color="secondary" 
//             onClick={resetExportReportModal}
//             disabled={exportReportLoading}
//           >
//             Cancel
//           </CButton>
//           <CButton 
//             className="submit-button"
//             onClick={handleExportReport}
//             disabled={!selectedReportBranchId || !canExportReport || exportReportLoading}
//           >
//             {exportReportLoading ? (
//               <>
//                 <CSpinner size="sm" className="me-2" />
//                 Exporting...
//               </>
//             ) : 'Export'}
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Import Response Modal */}
//       <ImportResponseModal />

//       {/* Print QR Selection Modal */}
//       <CModal visible={printQrModalOpen} onClose={resetPrintQRModal} size="lg">
//         <CModalHeader>
//           <CModalTitle>Select Chassis Numbers for QR Printing</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="mb-3">
//             <div className="d-flex justify-content-between align-items-center mb-3">
//               <div>
//                 <span className="badge bg-primary">Selected: {selectedChassisNumbers.length}/9</span>
//                 <small className="text-muted ms-2">(Maximum 9 chassis numbers allowed)</small>
//               </div>
//               <div>
//                 <CButton size="sm" className="me-2" onClick={selectAllChassis}>
//                   <CIcon icon={cilCheck} className="me-1" /> Select All (Max 9)
//                 </CButton>
//                 <CButton size="sm" color="secondary" onClick={clearAllSelections}>
//                   <CIcon icon={cilX} className="me-1" /> Clear All
//                 </CButton>
//               </div>
//             </div>
            
//             {availableChassisNumbers.length === 0 ? (
//               <div className="alert alert-info">
//                 No chassis numbers available for selection.
//               </div>
//             ) : (
//               <div className="chassis-selection-grid" style={{
//                 display: 'grid',
//                 gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
//                 gap: '10px',
//                 maxHeight: '400px',
//                 overflowY: 'auto',
//                 padding: '10px',
//                 border: '1px solid #dee2e6',
//                 borderRadius: '5px'
//               }}>
//                 {availableChassisNumbers.map((item, index) => (
//                   <div 
//                     key={index} 
//                     className={`chassis-item p-3 border rounded ${item.selected ? 'border-primary bg-light' : ''}`}
//                     style={{ cursor: 'pointer' }}
//                     onClick={() => toggleChassisSelection(item.chassisNumber)}
//                   >
//                     <div className="d-flex align-items-center">
//                       <CFormCheck
//                         checked={item.selected}
//                         onChange={() => toggleChassisSelection(item.chassisNumber)}
//                         className="me-2"
//                       />
//                       <div>
//                         <div className="fw-bold">{item.chassisNumber}</div>
//                         <small className="text-muted">{item.modelName}</small>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={resetPrintQRModal}>
//             Cancel
//           </CButton>
//           <CButton 
//             className='submit-button' 
//             onClick={handleProceedToQRPreview}
//             disabled={selectedChassisNumbers.length === 0}
//           >
//             Next <CIcon icon={cilPrint} className="ms-1" />
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* QR Preview and Print Modal */}
//       <CModal visible={qrChassisModalOpen} onClose={resetQRPreviewModal} fullscreen>
//         <CModalHeader>
//           <CModalTitle>QR Codes Preview ({qrPreviewData.length} items)</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           {qrLoading ? (
//             <div className="text-center py-5">
//               <CSpinner color="primary" />
//               <p className="mt-3">Loading QR codes...</p>
//             </div>
//           ) : (
//             <div className="qr-preview-container">
//               <div className="qr-grid" style={{
//                 display: 'grid',
//                 gridTemplateColumns: 'repeat(3, 1fr)',
//                 gap: '20px',
//                 marginBottom: '20px'
//               }}>
//                 {qrPreviewData.map((vehicle, index) => {
//                   const qrUrl = vehicle.qrCode ? `${config.baseURL || ''}${vehicle.qrCode}` : '';
//                   return (
//                     <div key={index} className="qr-preview-item text-center p-3 border rounded">
//                       {qrUrl ? (
//                         <img 
//                           src={qrUrl} 
//                           alt="QR Code" 
//                           style={{
//                             width: '150px',
//                             height: '150px',
//                             objectFit: 'contain',
//                             marginBottom: '10px'
//                           }}
//                         />
//                       ) : (
//                         <div className="d-flex align-items-center justify-content-center" style={{
//                           width: '150px',
//                           height: '150px',
//                           backgroundColor: '#f8f9fa',
//                           margin: '0 auto 10px',
//                           border: '1px dashed #dee2e6'
//                         }}>
//                           <span className="text-muted">No QR</span>
//                         </div>
//                       )}
//                       <div className="fw-bold text-truncate">{vehicle.chassisNumber}</div>
//                       <small className="text-muted">{vehicle.modelName || ''}</small>
//                     </div>
//                   );
//                 })}
//               </div>
              
//               {/* Fill remaining slots if less than 9 */}
//               {qrPreviewData.length < 9 && (
//                 <div className="alert alert-info">
//                   <CIcon icon={cilPrint} className="me-2" />
//                   Preview shows {qrPreviewData.length} QR codes. You can add up to {9 - qrPreviewData.length} more.
//                 </div>
//               )}
//             </div>
//           )}
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={resetQRPreviewModal}>
//             Cancel
//           </CButton>
//           <CButton 
//             color="secondary" 
//             onClick={() => {
//               resetQRPreviewModal();
//               setPrintQrModalOpen(true);
//             }}
//           >
//             <CIcon icon={cilSettings} className="me-1" /> Change Selection
//           </CButton>
//           <CButton 
//             className='submit-button' 
//             onClick={handlePrintQRs}
//             disabled={qrPreviewData.length === 0}
//           >
//             <CIcon icon={cilPrint} className="me-1" /> Print QR Codes
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       <AllocateVehicleModal
//         vehicleId={selectedVehicleForAllocation}
//         visible={allocateModalOpen}
//         onClose={() => {
//           setAllocateModalOpen(false);
//           setVehicleAllocationDetails(null);
//         }}
//         onSuccess={() => {
//           fetchData(); 
//           setAllocateModalOpen(false);
//         }}
//         vehicleDetails={vehicleAllocationDetails}
//       />
//     </div>
//   );
// };

// export default StockList;











// import '../../css/table.css';
// import {
//   React,
//   useState,
//   useEffect,
//   Link,
//   Menu,
//   MenuItem,
//   getDefaultSearchFields,
//   useTableFilter,
//   confirmDelete,
//   showError,
//   showSuccess,
//   axiosInstance
// } from '../../utils/tableImports';
// import '../../css/importCsv.css';
// import '../../css/form.css';
// import ImportInwardCSV from '../../views/csv/ImportInwardCSV';
// import { 
//   hasSafePagePermission,
//   MODULES, 
//   PAGES,
//   ACTIONS,
//   canViewPage,
//   canCreateInPage,
//   canUpdateInPage,
//   canDeleteInPage 
// } from '../../utils/modulePermissions';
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
//   CBadge,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CFormSelect,
//   CFormTextarea,
//   CFormCheck,
//   CAlert,
//   CAccordion,
//   CAccordionItem,
//   CAccordionHeader,
//   CAccordionBody,
//   CPagination,
//   CPaginationItem
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilPlus, cilSearch, cilSettings, cilPencil, cilTrash, cilCloudDownload, cilZoomOut, cilLockUnlocked, cilShare, cilPrint, cilCheck, cilX, cilInfo, cilWarning, cilCheckCircle, cilFile, cilChevronLeft, cilChevronRight } from '@coreui/icons';
// import { useNavigate } from 'react-router-dom';
// import config from '../../config';
// import { useAuth } from '../../context/AuthContext';
// import AllocateVehicleModal from './AllocateVehicleModal';
// import tvsLogo from '../../assets/images/logo1.png';

// // Import date picker components
// import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// import TextField from '@mui/material/TextField';
// import { enIN } from 'date-fns/locale';
// import { useRef } from 'react';

// const PAGE_SIZE_OPTIONS = [25, 50, 100];
// const DEFAULT_LIMIT = 100;

// const StockList = () => {
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [menuId, setMenuId] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
  
//   // Server-side state
//   const [vehicles, setVehicles] = useState([]);
//   const [pagination, setPagination] = useState({
//     page: 1,
//     limit: DEFAULT_LIMIT,
//     totalCount: 0,
//     totalPages: 1,
//     hasNextPage: false,
//     hasPrevPage: false
//   });
  
//   // Search state - separate from UI to prevent unnecessary re-renders
//   const [searchTerm, setSearchTerm] = useState('');
//   // Debounce timer ref
//   const searchTimer = useRef(null);
  
//   const [branches, setBranches] = useState([]);
//   const [filterModalOpen, setFilterModalOpen] = useState(false);
//   const [filterType, setFilterType] = useState('');
//   const [filterBranchId, setFilterBranchId] = useState('');
//   const [isFilterApplied, setIsFilterApplied] = useState(false);
//   const [exportLoading, setExportLoading] = useState(false);

//   const [unblockModalOpen, setUnblockModalOpen] = useState(false);
//   const [selectedVehicleId, setSelectedVehicleId] = useState(null);
//   const [unblockReason, setUnblockReason] = useState('');
//   const [unblockLoading, setUnblockLoading] = useState(false);
//   const [allocateModalOpen, setAllocateModalOpen] = useState(false);
//   const [selectedVehicleForAllocation, setSelectedVehicleForAllocation] = useState(null);
//   const [vehicleAllocationDetails, setVehicleAllocationDetails] = useState(null);

//   // New states for Print QR functionality
//   const [printQrModalOpen, setPrintQrModalOpen] = useState(false);
//   const [qrChassisModalOpen, setQrChassisModalOpen] = useState(false);
//   const [selectedChassisNumbers, setSelectedChassisNumbers] = useState([]);
//   const [availableChassisNumbers, setAvailableChassisNumbers] = useState([]);
//   const [qrPreviewData, setQrPreviewData] = useState([]);
//   const [qrLoading, setQrLoading] = useState(false);
//   const [csvDialogOpen, setCsvDialogOpen] = useState(false);
//   const [selectedBranchId, setSelectedBranchId] = useState('');

//   // New state for import response modal
//   const [importResponseModalOpen, setImportResponseModalOpen] = useState(false);
//   const [importResponse, setImportResponse] = useState(null);
//   const [importLoading, setImportLoading] = useState(false);

//   // States for Export Report functionality
//   const [exportReportModalOpen, setExportReportModalOpen] = useState(false);
//   const [startDate, setStartDate] = useState(null);
//   const [endDate, setEndDate] = useState(null);
//   const [selectedReportBranchId, setSelectedReportBranchId] = useState('');
//   const [selectedType, setSelectedType] = useState('');
//   const [exportReportError, setExportReportError] = useState('');
//   const [exportReportLoading, setExportReportLoading] = useState(false);

//   const { permissions = [], user } = useAuth();
//   const hasAllBranchAccess = user?.branchAccess === "ALL";
//   const navigate = useNavigate();

//   const formatDate = (dateString) => {
//     if (!dateString) return '';
    
//     try {
//       const date = new Date(dateString);
//       if (isNaN(date.getTime())) return '';
      
//       const day = String(date.getDate()).padStart(2, '0');
//       const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
//       const year = date.getFullYear();
      
//       return `${day}-${month}-${year}`;
//     } catch (error) {
//       console.error('Error formatting date:', error);
//       return '';
//     }
//   };

//   // Format date to YYYY-MM-DD for API
//   const formatDateForAPI = (date) => {
//     if (!date) return '';
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const day = String(date.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   // Page-level permission checks for Inward Stock page under Purchase module
//   const hasInwardStockView = hasSafePagePermission(
//     permissions, 
//     MODULES.PURCHASE, 
//     PAGES.PURCHASE.INWARD_STOCK, 
//     ACTIONS.VIEW
//   );
  
//   const hasInwardStockCreate = hasSafePagePermission(
//     permissions, 
//     MODULES.PURCHASE, 
//     PAGES.PURCHASE.INWARD_STOCK, 
//     ACTIONS.CREATE
//   );
  
//   const hasInwardStockUpdate = hasSafePagePermission(
//     permissions, 
//     MODULES.PURCHASE, 
//     PAGES.PURCHASE.INWARD_STOCK, 
//     ACTIONS.UPDATE
//   );
  
//   const hasInwardStockDelete = hasSafePagePermission(
//     permissions, 
//     MODULES.PURCHASE, 
//     PAGES.PURCHASE.INWARD_STOCK, 
//     ACTIONS.DELETE
//   );

//   // Using convenience functions for cleaner code
//   const canViewInwardStock = canViewPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
//   const canCreateInwardStock = canCreateInPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
//   const canUpdateInwardStock = canUpdateInPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
//   const canDeleteInwardStock = canDeleteInPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
  
//   // For export, you might need a specific permission or use CREATE permission
//   const canExportInwardStock = hasInwardStockCreate || canCreateInwardStock;
//   const canExportReport = canCreateInwardStock; // Using CREATE permission for report export

//   const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
//   const branchId = storedUser.branch?._id;
//   const userRole = localStorage.getItem('userRole') || 
//                    (storedUser.roles?.[0]?.name || '').toUpperCase();

//   // Check if user is SUPERADMIN
//   const isSuperAdmin = userRole === 'SUPERADMIN' || 
//                        (storedUser.roles?.[0]?.isSuperAdmin === true);

//   useEffect(() => {
//     if (!canViewInwardStock) {
//       showError('You do not have permission to view Inward Stock');
//       navigate('/dashboard');
//       return;
//     }
    
//     fetchBranches();
//   }, []);

//   // Initial data fetch
//   useEffect(() => {
//     if (canViewInwardStock) {
//       fetchData();
//     }
//   }, [pagination.page, pagination.limit, filterType, filterBranchId]);

//   // Debounced search
//   useEffect(() => {
//     if (!canViewInwardStock) return;
    
//     // Clear previous timer
//     if (searchTimer.current) {
//       clearTimeout(searchTimer.current);
//     }
    
//     // Set new timer
//     searchTimer.current = setTimeout(() => {
//       // Reset to page 1 when searching
//       setPagination(prev => ({ ...prev, page: 1 }));
//       fetchData(1, pagination.limit, searchTerm);
//     }, 500);
    
//     // Cleanup
//     return () => {
//       if (searchTimer.current) {
//         clearTimeout(searchTimer.current);
//       }
//     };
//   }, [searchTerm]);

//   const fetchData = async (page = pagination.page, limit = pagination.limit, search = searchTerm) => {
//     try {
//       setLoading(true);
      
//       // Build URL with query parameters
//       const params = new URLSearchParams();
//       params.append('page', page);
//       params.append('limit', limit);
      
//       // Apply search if provided
//       if (search && search.trim()) {
//         params.append('search', search.trim());
//       }
      
//       // Apply type filter if provided
//       if (filterType) {
//         params.append('type', filterType);
//       }
      
//       // Apply branch filter if provided
//       if (filterBranchId) {
//         params.append('location', filterBranchId);
//       }
      
//       const url = `/vehicles?${params.toString()}`;
      
//       const response = await axiosInstance.get(url);
      
//       // Filter out sold vehicles from the response
//       const nonSoldVehicles = response.data.data.vehicles.filter(
//         (vehicle) => vehicle.status !== 'sold' && vehicle.status !== 'Sold' && vehicle.status !== 'SOLD'
//       );
      
//       setVehicles(nonSoldVehicles);
//       setPagination({
//         page: response.data.data.pagination.page,
//         limit: response.data.data.pagination.limit,
//         totalCount: response.data.data.pagination.totalCount,
//         totalPages: response.data.data.pagination.totalPages,
//         hasNextPage: response.data.data.pagination.hasNextPage,
//         hasPrevPage: response.data.data.pagination.hasPrevPage
//       });
      
//       setError(null);
//     } catch (error) {
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchBranches = async () => {
//     try {
//       const response = await axiosInstance.get('/branches');
//       setBranches(response.data.data || []);
//     } catch (error) {
//       console.log('Error fetching branches', error);
//     }
//   };

//   // Handle page change
//   const handlePageChange = (newPage) => {
//     if (newPage < 1 || newPage > pagination.totalPages) return;
    
//     setPagination(prev => ({ ...prev, page: newPage }));
//     // Scroll to top when page changes
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   // Handle rows per page change
//   const handleLimitChange = (newLimit) => {
//     setPagination(prev => ({ 
//       ...prev, 
//       limit: parseInt(newLimit, 10),
//       page: 1 // Reset to first page when changing limit
//     }));
//   };

//   // Handle search input
//   const handleSearch = (value) => {
//     setSearchTerm(value);
//   };

//   // Modified handleImportSuccess function to show response modal
//   const handleImportSuccess = (response) => {
//     if (!canCreateInwardStock) {
//       showError('You do not have permission to import vehicles');
//       return;
//     }
    
//     // Set import response and show modal
//     setImportResponse(response);
//     setImportResponseModalOpen(true);
    
//     // Refresh data if any vehicles were imported or updated
//     if (response?.data?.imported > 0 || response?.data?.updated > 0) {
//       fetchData();
//     }
//   };

//   // Reset functions
//   const resetExportModal = () => {
//     setSelectedType('');
//     setSelectedBranchId('');
//     setCsvDialogOpen(false);
//   };

//   const resetFilterModal = () => {
//     setFilterType('');
//     setFilterBranchId('');
//     setFilterModalOpen(false);
//   };

//   const resetUnblockModal = () => {
//     setUnblockReason('');
//     setSelectedVehicleId(null);
//     setUnblockModalOpen(false);
//   };

//   // Reset Print QR modal
//   const resetPrintQRModal = () => {
//     setPrintQrModalOpen(false);
//     setAvailableChassisNumbers([]);
//     setSelectedChassisNumbers([]);
//   };

//   // Reset QR Preview modal
//   const resetQRPreviewModal = () => {
//     setQrChassisModalOpen(false);
//     setQrPreviewData([]);
//   };

//   // Reset Import Response modal
//   const resetImportResponseModal = () => {
//     setImportResponse(null);
//     setImportResponseModalOpen(false);
//   };

//   // Reset Export Report modal
//   const resetExportReportModal = () => {
//     setSelectedReportBranchId('');
//     setExportReportError('');
//     setExportReportModalOpen(false);
//   };

//   // Handle Export Report
//   const handleExportReport = async () => {
//     if (!canExportReport) {
//       showError('You do not have permission to export reports');
//       return;
//     }
    
//     // Clear previous errors
//     setExportReportError('');
    
//     if (!selectedReportBranchId) {
//       setExportReportError('Please select a branch');
//       return;
//     }

//     try {
//       setExportReportLoading(true);
      
//       const formattedStartDate = formatDateForAPI(startDate);
//       const formattedEndDate = formatDateForAPI(endDate);

//       // Build query parameters for the stock report API
//       const params = new URLSearchParams({
//         branchId: selectedReportBranchId,
//         modelType: selectedType,
//         format: 'excel'
//       });
      
//       const response = await axiosInstance.get(
//         `/reports/stock/current?${params.toString()}`,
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
//           setExportReportError(errorData.message);
//           showError(errorData.message);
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
//       const branchName = branches.find(b => b._id === selectedReportBranchId)?.name || 'Branch';
//       const startDateStr = formatDate(startDate);
//       const endDateStr = formatDate(endDate);
//       const fileName = `Stock_Report_${branchName}_${startDateStr}_to_${endDateStr}.xlsx`;
//       link.setAttribute('download', fileName);
      
//       document.body.appendChild(link);
//       link.click();
//       link.remove();
      
//       window.URL.revokeObjectURL(url);

//       resetExportReportModal();
      
//     } catch (error) {
//       console.error('Error exporting stock report:', error);
      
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
//             setExportReportError(errorData.message);
//             showError(errorData.message);
//           }
//         } catch (parseError) {
//           console.error('Error parsing error response:', parseError);
//           setExportReportError('Failed to export stock report');
//           showError('Failed to export stock report');
//         }
//       } else if (error.response?.data?.message) {
//         // Regular error with message in response
//         setExportReportError(error.response.data.message);
//         showError(error.response.data.message);
//       } else if (error.message) {
//         // Network or other errors
//         setExportReportError(error.message);
//         showError(error.message);
//       } else {
//         setExportReportError('Failed to export stock report');
//         showError('Failed to export stock report');
//       }
      
//     } finally {
//       setExportReportLoading(false);
//     }
//   };

//   // Custom Import CSV component with response handling
//   const CustomImportCSV = () => {
//     const [selectedFile, setSelectedFile] = useState(null);
//     const [importType, setImportType] = useState('ICE');
//     const [importBranchId, setImportBranchId] = useState('');

//     const handleFileChange = (e) => {
//       setSelectedFile(e.target.files[0]);
//     };

//     const handleImport = async () => {
//       if (!selectedFile) {
//         showError('Please select a file');
//         return;
//       }

//       if (!importBranchId) {
//         showError('Please select a branch');
//         return;
//       }

//       const formData = new FormData();
//       formData.append('file', selectedFile);

//       setImportLoading(true);
//       try {
//         const response = await axiosInstance.post(
//           `/vehicles/import-excel?type=${importType}&branch_id=${importBranchId}`,
//           formData,
//           {
//             headers: {
//               'Content-Type': 'multipart/form-data',
//             },
//           }
//         );
        
//         // Call the success handler with the response
//         handleImportSuccess(response.data);
        
//         // Reset file input
//         setSelectedFile(null);
//         document.getElementById('import-file-input').value = '';
        
//         // Reset import form
//         setImportType('ICE');
//         setImportBranchId('');
//       } catch (error) {
//         console.error('Import failed:', error);
//         showError(error.response?.data?.message || 'Failed to import Excel file');
//       } finally {
//         setImportLoading(false);
//       }
//     };

//     return (
//       <>
//         <CButton 
//           size="sm" 
//           className="action-btn me-1"
//           onClick={() => setCsvDialogOpen(true)}
//         >
//           <CIcon icon={cilCloudDownload} className='icon' /> Export Excel
//         </CButton>

//         <CButton 
//           size="sm" 
//           className="action-btn me-1"
//           onClick={() => {
//             // Clear any previous import response before opening modal
//             setImportResponse(null);
//             setImportResponseModalOpen(true);
//           }}
//         >
//           <CIcon icon={cilCloudDownload} className='icon' /> Import Excel
//         </CButton>

//         {/* Import Modal */}
//         <CModal visible={importResponseModalOpen} onClose={resetImportResponseModal}>
//           <CModalHeader>
//             <CModalTitle>Import Excel File</CModalTitle>
//           </CModalHeader>
//           <CModalBody>
//             <div className="mb-3">
//               <label className="form-label">Model Type:</label>
//               <CFormSelect
//                 value={importType}
//                 onChange={(e) => setImportType(e.target.value)}
//               >
//                 <option value="EV">EV</option>
//                 <option value="ICE">ICE</option>
//               </CFormSelect>
//             </div>

//             <div className="mb-3">
//               <label className="form-label">Branch:</label>
//               <CFormSelect
//                 value={importBranchId}
//                 onChange={(e) => setImportBranchId(e.target.value)}
//               >
//                 <option value="">-- Select Branch --</option>
//                 {branches.map((branch) => (
//                   <option key={branch._id} value={branch._id}>
//                     {branch.name}
//                   </option>
//                 ))}
//               </CFormSelect>
//             </div>

//             <div className="mb-3">
//               <label className="form-label">Select Excel File:</label>
//               <CFormInput
//                 type="file"
//                 id="import-file-input"
//                 accept=".xlsx,.xls"
//                 onChange={handleFileChange}
//               />
//               <small className="text-muted">
//                 Supported formats: .xlsx, .xls
//               </small>
//             </div>

//             {selectedFile && (
//               <CAlert color="info">
//                 Selected file: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(2)} KB)
//               </CAlert>
//             )}
//           </CModalBody>
//           <CModalFooter>
//             <CButton 
//               color="secondary" 
//               onClick={resetImportResponseModal}
//               disabled={importLoading}
//             >
//               Cancel
//             </CButton>
//             <CButton 
//               className='submit-button' 
//               onClick={handleImport}
//               disabled={!selectedFile || !importBranchId || importLoading}
//             >
//               {importLoading ? (
//                 <>
//                   <CSpinner size="sm" className="me-2" />
//                   Importing...
//                 </>
//               ) : (
//                 'Import'
//               )}
//             </CButton>
//           </CModalFooter>
//         </CModal>
//       </>
//     );
//   };

//   // Import Response Modal
//   const ImportResponseModal = () => {
//     if (!importResponse) return null;

//     const { status, message, data } = importResponse;
//     const isSuccess = status === 'success';
    
//     const stats = [
//       { label: 'Total Processed', value: data.totalProcessed, icon: cilInfo, color: 'info' },
//       { label: 'Successfully Imported', value: data.imported, icon: cilCheckCircle, color: 'success' },
//       { label: 'Updated', value: data.updated, icon: cilPencil, color: 'warning' },
//       { label: 'Skipped', value: data.skipped, icon: cilWarning, color: 'danger' },
//       { label: 'Model Color Validations', value: data.modelColorValidations, icon: cilCheck, color: 'primary' },
//       { label: 'Cache Size', value: data.cacheSize, icon: cilCloudDownload, color: 'secondary' }
//     ];

//     return (
//       <CModal visible={importResponseModalOpen} onClose={resetImportResponseModal} size="lg">
//         <CModalHeader>
//           <CModalTitle>
//             <CIcon icon={isSuccess ? cilCheckCircle : cilWarning} className={`me-2 text-${isSuccess ? 'success' : 'warning'}`} />
//             Import Results
//           </CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <CAlert color={isSuccess ? 'success' : 'warning'} className="mb-4">
//             <h5 className="alert-heading">{message}</h5>
//             <p className="mb-0">Import process completed. Below are the details:</p>
//           </CAlert>

//           {/* Statistics Grid */}
//           <div className="row mb-4">
//             {stats.map((stat, index) => (
//               <div key={index} className="col-md-4 mb-3">
//                 <div className="card border-0 shadow-sm">
//                   <div className="card-body text-center">
//                     <CIcon icon={stat.icon} size="xl" className={`text-${stat.color} mb-2`} />
//                     <h3 className="card-title">{stat.value}</h3>
//                     <p className="card-text text-muted mb-0">{stat.label}</p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Errors Section */}
//           {data.errors && data.errors.length > 0 && (
//             <CAccordion className="mb-3">
//               <CAccordionItem itemKey="errors">
//                 <CAccordionHeader>
//                   <CIcon icon={cilWarning} className="me-2 text-danger" />
//                   Errors ({data.errors.length})
//                 </CAccordionHeader>
//                 <CAccordionBody>
//                   <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
//                     <ul className="list-group list-group-flush">
//                       {data.errors.map((error, index) => (
//                         <li key={index} className="list-group-item">
//                           <div className="d-flex">
//                             <span className="badge bg-danger me-2">{index + 1}</span>
//                             <span className="text-danger">{error}</span>
//                           </div>
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 </CAccordionBody>
//               </CAccordionItem>
//             </CAccordion>
//           )}

//           {/* Summary */}
//           <div className="alert alert-info">
//             <h6 className="alert-heading">Summary:</h6>
//             <ul className="mb-0">
//               <li>Total rows processed: <strong>{data.totalProcessed}</strong></li>
//               <li>New vehicles imported: <strong>{data.imported}</strong></li>
//               <li>Existing vehicles updated: <strong>{data.updated}</strong></li>
//               <li>Rows skipped due to errors: <strong>{data.skipped}</strong></li>
//               {data.errors && data.errors.length > 0 && (
//                 <li>Please review the errors above and fix them in your Excel file before re-importing.</li>
//               )}
//             </ul>
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             color="secondary" 
//             onClick={resetImportResponseModal}
//           >
//             Close
//           </CButton>
//         </CModalFooter>
//       </CModal>
//     );
//   };

//   // Function to open chassis selection modal for Print QR
//   const handleOpenPrintQR = () => {
//     if (!canViewInwardStock) {
//       showError('You do not have permission to print QR codes');
//       return;
//     }
    
//     // Get all available chassis numbers from current page data
//     const chassisList = vehicles.map(vehicle => ({
//       chassisNumber: vehicle.chassisNumber,
//       id: vehicle._id || vehicle.id,
//       modelName: vehicle.modelName || '',
//       selected: false
//     }));
    
//     setAvailableChassisNumbers(chassisList);
//     setSelectedChassisNumbers([]);
//     setPrintQrModalOpen(true);
//   };

//   // Function to toggle chassis selection
//   const toggleChassisSelection = (chassisNumber) => {
//     setAvailableChassisNumbers(prev => 
//       prev.map(item => 
//         item.chassisNumber === chassisNumber 
//           ? { ...item, selected: !item.selected }
//           : item
//       )
//     );

//     setSelectedChassisNumbers(prev => {
//       if (prev.includes(chassisNumber)) {
//         return prev.filter(num => num !== chassisNumber);
//       } else {
//         if (prev.length < 9) {
//           return [...prev, chassisNumber];
//         } else {
//           showError('Maximum 9 chassis numbers can be selected');
//           return prev;
//         }
//       }
//     });
//   };

//   // Function to select all chassis (max 9)
//   const selectAllChassis = () => {
//     const maxSelect = Math.min(availableChassisNumbers.length, 9);
//     const selected = availableChassisNumbers.slice(0, maxSelect).map(item => item.chassisNumber);
    
//     setAvailableChassisNumbers(prev => 
//       prev.map((item, index) => ({
//         ...item,
//         selected: index < maxSelect
//       }))
//     );
    
//     setSelectedChassisNumbers(selected);
//   };

//   // Function to clear all selections
//   const clearAllSelections = () => {
//     setAvailableChassisNumbers(prev => 
//       prev.map(item => ({ ...item, selected: false }))
//     );
//     setSelectedChassisNumbers([]);
//   };

//   // Function to proceed to QR preview
//   const handleProceedToQRPreview = () => {
//     if (selectedChassisNumbers.length === 0) {
//       showError('Please select at least one chassis number');
//       return;
//     }
    
//     // Find the vehicle data for selected chassis numbers from current page
//     const selectedVehicles = vehicles.filter(vehicle => 
//       selectedChassisNumbers.includes(vehicle.chassisNumber)
//     );
    
//     setQrPreviewData(selectedVehicles);
//     setPrintQrModalOpen(false);
//     setQrChassisModalOpen(true);
//   };

//   // Function to generate QR print HTML
//   const generateQRPrintHTML = (vehicles) => {
//     return `
//       <!DOCTYPE html>
//       <html>
//       <head>
//         <title>Print QR Codes</title>
//         <style>
//           body {
//             font-family: Arial, sans-serif;
//             margin: 0;
//             padding: 20px;
//             background-color: #fff;
//           }
//           .page {
//             width: 210mm;
//             margin: 0 auto;
//           }
//           .header {
//             text-align: center;
//             margin-bottom: 20px;
//             padding-bottom: 10px;
//             border-bottom: 2px solid #000;
//           }
//           .header img {
//             height: 60px;
//           }
//           .header h1 {
//             margin: 10px 0;
//             color: #333;
//             font-size: 24px;
//           }
//           .qr-grid {
//             display: grid;
//             grid-template-columns: repeat(3, 1fr);
//             gap: 20px;
//             margin-bottom: 20px;
//           }
//           .qr-item {
//             text-align: center;
//             padding: 10px;
//             border: 1px solid #ddd;
//             border-radius: 5px;
//             page-break-inside: avoid;
//           }
//           .qr-image {
//             width: 120px;
//             height: 120px;
//             object-fit: contain;
//             margin-bottom: 10px;
//           }
//           .chassis-number {
//             font-weight: bold;
//             color: #333;
//             margin-top: 5px;
//             font-size: 12px;
//             word-break: break-all;
//           }
//           .model-name {
//             color: #666;
//             font-size: 11px;
//             margin-bottom: 5px;
//           }
//           .footer {
//             text-align: center;
//             margin-top: 30px;
//             padding-top: 10px;
//             border-top: 1px solid #ddd;
//             color: #666;
//             font-size: 12px;
//           }
//           @media print {
//             body {
//               padding: 0;
//             }
//             .page {
//               width: 100%;
//             }
//             .qr-grid {
//               page-break-inside: avoid;
//             }
//             .qr-item {
//               border: 1px solid #000;
//             }
//           }
//         </style>
//       </head>
//       <body>
//         <div class="page">
//           <div class="header">
//             <img src="${tvsLogo}" alt="TVS Logo" />
//             <h1>QR Codes - Inward Stock</h1>
//             <p>Total QR Codes: ${vehicles.length} | Printed on: ${new Date().toLocaleDateString()}</p>
//           </div>
          
//           <div class="qr-grid">
//             ${vehicles.map((vehicle, index) => {
//               const qrUrl = vehicle.qrCode ? `${config.baseURL || ''}${vehicle.qrCode}` : '';
//               return `
//                 <div class="qr-item">
//                   ${qrUrl ? `<img src="${qrUrl}" class="qr-image" alt="QR Code" />` : '<div class="qr-image">No QR</div>'}
//                   <div class="model-name">${vehicle.modelName || ''}</div>
//                   <div class="chassis-number">${vehicle.chassisNumber || '-'}</div>
//                 </div>
//               `;
//             }).join('')}
//           </div>
          
//           <div class="footer">
//             <p>Generated by TVS Inventory Management System</p>
//           </div>
//         </div>
        
//         <script>
//           window.onload = function() {
//             window.print();
//             setTimeout(function() {
//               window.close();
//             }, 100);
//           };
//         </script>
//       </body>
//       </html>
//     `;
//   };

//   // Function to handle QR printing
//   const handlePrintQRs = () => {
//     if (qrPreviewData.length === 0) {
//       showError('No QR codes to print');
//       return;
//     }

//     const printWindow = window.open('', '_blank', 'width=800,height=600');
//     printWindow.document.write(generateQRPrintHTML(qrPreviewData));
//     printWindow.document.close();
//   };

//   const handlePrintQR = (vehicle) => {
//     if (!canViewInwardStock) {
//       showError('You do not have permission to print QR codes');
//       return;
//     }
    
//     const qrUrl = vehicle.qrCode
//       ? `${config.baseURL || ''}${vehicle.qrCode}`
//       : '';
  
//     const printWindow = window.open('', '_blank', 'width=400,height=500');
  
//     printWindow.document.write(`
//       <html>
//         <head>
//           <title>Print QR</title>
//           <style>
//             body {
//               font-family: Arial, sans-serif;
//               text-align: center,
//               padding: 20px,
//             }
//             .qr-container {
//               border: 1px solid #000,
//               padding: 15px,
//               width: 400px,
//               margin: auto,
//             }
//             img {
//               width: 250px,
//               height: 250px,
//               margin-bottom: 10px,
//             }
//             .label {
//               font-weight: bold,
//               margin-top: 8px,
//             }
//             .value {
//               margin-bottom: 6px,
//             }
//           </style>
//         </head>
//         <body>
//           <div class="qr-container">
//             ${qrUrl ? `<img src="${qrUrl}" />` : '<p>No QR Available</p>'}

//             <div class="label">Chassis Number</div>
//             <div class="value">${vehicle.chassisNumber || '-'}</div>

//             <div class="label">Model Name</div>
//             <div class="value">${vehicle.modelName || '-'}</div>

//             <div class="label">Key Number</div>
//             <div class="value">${vehicle.keyNumber || '-'}</div>
//           </div>

//           <script>
//             window.onload = function () {
//               window.print();
//               window.onafterprint = window.close;
//             }
//           </script>
//         </body>
//       </html>
//     `);
  
//     printWindow.document.close();
//   };

//   const handleClick = (event, id) => {
//     if (!canViewInwardStock && !canUpdateInwardStock && !canDeleteInwardStock) {
//       showError('You do not have permission to access this menu');
//       return;
//     }
    
//     setAnchorEl(event.currentTarget);
//     setMenuId(id);
//   };

//   const handleClose = () => {
//     setAnchorEl(null);
//     setMenuId(null);
//   };

//   const handleUnblockClick = (vehicleId) => {
//     if (!canUpdateInwardStock) {
//       showError('You do not have permission to unblock vehicles');
//       return;
//     }
//     setSelectedVehicleId(vehicleId);
//     setUnblockModalOpen(true);
//     handleClose();
//   };

//   const handleUnblockSubmit = async () => {
//     if (!canUpdateInwardStock) {
//       showError('You do not have permission to unblock vehicles');
//       return;
//     }

//     if (!unblockReason.trim()) {
//       showError('Please enter a reason for unblocking');
//       return;
//     }

//     setUnblockLoading(true);
//     try {
//       await axiosInstance.put(
//         `/vehicles/unblock-and-assign/${selectedVehicleId}`,
//         {
//           reason: unblockReason
//         }
//       );
      
//       showSuccess('Vehicle unblocked successfully!');

//       setUnblockReason('');
//       setUnblockModalOpen(false);
//       setSelectedVehicleId(null);
//       fetchData();
//     } catch (error) {
//       console.error('Error unblocking vehicle:', error);
//       showError(error.response?.data?.message || 'Failed to unblock vehicle');
//     } finally {
//       setUnblockLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!canDeleteInwardStock) {
//       showError('You do not have permission to delete vehicles');
//       return;
//     }

//     const result = await confirmDelete();
//     if (result.isConfirmed) {
//       try {
//         await axiosInstance.delete(`/vehicles/${id}`);
//         fetchData(); // Refresh the current page after delete
//         showSuccess();
//       } catch (error) {
//         console.log(error);
//         showError(error);
//       }
//     }
//   };

//   const applyFilter = () => {
//     if (filterType || filterBranchId) {
//       setIsFilterApplied(true);
//       setFilterModalOpen(false);
//       // Reset to page 1 when applying filters
//       setPagination(prev => ({ ...prev, page: 1 }));
//       // fetchData will be triggered by useEffect dependency on filterType/filterBranchId
//     } else {
//       showError('Please select type or branch to apply filter');
//     }
//   };

//   const clearFilter = () => {
//     setFilterType('');
//     setFilterBranchId('');
//     setIsFilterApplied(false);
//     setPagination(prev => ({ ...prev, page: 1 }));
//   };

//   const addNewStock = () => {
//     if (!canCreateInwardStock) {
//       showError('You do not have permission to add new stock');
//       return;
//     }
//     navigate('/inward-stock');
//   };

//   const handleExportExcel = async () => {
//     if (!canExportInwardStock) {
//       showError('You do not have permission to export data');
//       return;
//     }

//     if (!selectedType) {
//       showError('Please select a type.');
//       return;
//     }
//     if (!selectedBranchId) {
//       showError('Please select a branch.');
//       return;
//     }

//     setExportLoading(true);
//     try {
//       const response = await axiosInstance.get(
//         `/vehicles/export-excel?&type=${selectedType}&branch_id=${selectedBranchId}`,
//         {
//           responseType: 'blob'
//         }
//       );
//       const url = window.URL.createObjectURL(new Blob([response.data]));
//       const link = document.createElement('a');
//       link.href = url;
//       link.setAttribute('download', `exported_data_${selectedType}.xlsx`);
//       document.body.appendChild(link);
//       link.click();
//       link.remove();
//       setCsvDialogOpen(false);
//       setSelectedType('');
//       setSelectedBranchId('');
//       showSuccess('Excel exported successfully!');
//     } catch (error) {
//       console.error('Excel export failed:', error);
//       showError('Failed to export Excel.');
//     } finally {
//       setExportLoading(false);
//     }
//   };

//   // Function to open Export Report modal
//   const handleOpenExportReport = () => {
//     if (!canExportReport) {
//       showError('You do not have permission to export reports');
//       return;
//     }
    
//     setExportReportModalOpen(true);
//     setExportReportError('');
//   };

//   const isVehicleBlocked = (status) => {
//     return status?.toLowerCase() === 'blocked';
//   };
  
//   const isVehicleBooked = (status) => {
//     return status?.toLowerCase() === 'booked';
//   };
  
//   const isVehicleBlockedOrBooked = (status) => {
//     return isVehicleBlocked(status) || isVehicleBooked(status);
//   };
  
//   const isVehicleFriz = (status) => {
//     return status?.toUpperCase() === 'FROZEN';
//   };

//   const handleAllocateClick = (vehicle) => {
//     if (!canUpdateInwardStock) {
//       showError('You do not have permission to allocate vehicles');
//       return;
//     }

//     const extractId = (item) => {
//       if (!item) return '';
//       if (typeof item === 'object') {
//         return item._id || item.id || '';
//       }
//       return item;
//     };

//     const vehicleDetails = {
//       vehicleId: vehicle._id || vehicle.id,
//       modelName: vehicle.modelName || '',
//       colorName: vehicle.color?.name || vehicle.color?.id || vehicle.color || '',
//       chassisNumber: vehicle.chassisNumber || '',
//       locationName: vehicle.unloadLocation?.name || vehicle.subdealerLocation?.name || '',
//       modelId: extractId(vehicle.model),
//       colorId: extractId(vehicle.color),
//       locationId: extractId(vehicle.unloadLocation || vehicle.subdealerLocation)
//     };
    
//     console.log('Vehicle details for allocation:', vehicleDetails);
    
//     setVehicleAllocationDetails(vehicleDetails);
//     setSelectedVehicleForAllocation(vehicle._id || vehicle.id);
//     setAllocateModalOpen(true);
//     handleClose();
//   };

//   if (loading && vehicles.length === 0) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <CSpinner color="primary" />
//       </div>
//     );
//   }

//   if (!canViewInwardStock) {
//     return (
//       <div className="alert alert-danger m-3" role="alert">
//         You do not have permission to view Inward Stock.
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

//   const startRecord = (pagination.page - 1) * pagination.limit + 1;
//   const endRecord = Math.min(pagination.page * pagination.limit, pagination.totalCount);

//   // Calculate displayed page numbers (max 5 pages shown)
//   let startPage = Math.max(1, pagination.page - 2);
//   let endPage = Math.min(pagination.totalPages, pagination.page + 2);
  
//   if (pagination.page <= 3) {
//     endPage = Math.min(5, pagination.totalPages);
//   }
  
//   if (pagination.page >= pagination.totalPages - 2) {
//     startPage = Math.max(1, pagination.totalPages - 4);
//   }
  
//   const displayedPages = [];
//   for (let i = startPage; i <= endPage; i++) {
//     displayedPages.push(i);
//   }

//   return (
//     <div>
//       <div className='title'>Inwarded Stock</div>
    
//       <CCard className='table-container mt-4'>
//         <CCardHeader className='card-header d-flex justify-content-between align-items-center'>
//           <div>
//             {canCreateInwardStock && (
//               <CButton 
//                 size="sm" 
//                 className="action-btn me-1"
//                 onClick={addNewStock}
//               >
//                 <CIcon icon={cilPlus} className='icon' /> New Stock
//               </CButton>
//             )}
            
//             <CButton 
//               size="sm" 
//               className="action-btn me-1"
//               onClick={() => setFilterModalOpen(true)}
//             >
//               <CIcon icon={cilSearch} className='icon' /> Filter
//             </CButton>
            
//             {isFilterApplied && (
//               <CButton 
//                 size="sm" 
//                 className="action-btn me-1"
//                 onClick={clearFilter}
//               >
//                 <CIcon icon={cilZoomOut} className='icon' /> Clear Filters
//               </CButton>
//             )}
           
//             {canCreateInwardStock && (
//               <CustomImportCSV />
//             )}

//             {/* Print QR Button */}
//             {canCreateInwardStock && (
//               <CButton 
//                 size="sm" 
//                 className="action-btn me-1"
//                 onClick={handleOpenPrintQR}
//               >
//                 <CIcon icon={cilPrint} className='icon' /> Print QR
//               </CButton>
//             )}

//             {/* Export Report Button */}
//             {canExportReport && (
//               <CButton 
//                 size="sm" 
//                 className="action-btn me-1"
//                 onClick={handleOpenExportReport}
//                 title="Export Stock Report"
//               >
//                 <CIcon icon={cilFile} className='icon' /> Export Report
//               </CButton>
//             )}
//           </div>
//         </CCardHeader>
        
//         <CCardBody>
//           <div className="d-flex justify-content-between mb-3 align-items-center">
//             <div className="d-flex align-items-center">
//               <CFormLabel className="mb-0 me-2">Rows per page:</CFormLabel>
//               <CFormSelect 
//                 value={pagination.limit} 
//                 onChange={(e) => handleLimitChange(e.target.value)}
//                 style={{ width: '80px' }}
//                 size="sm"
//               >
//                 {PAGE_SIZE_OPTIONS.map(option => (
//                   <option key={option} value={option}>{option}</option>
//                 ))}
//               </CFormSelect>
//             </div>
//             <div className='d-flex align-items-center'>
//               <CFormLabel className='mt-1 m-1'>Search:</CFormLabel>
//               <CFormInput
//                 type="text"
//                 className="d-inline-block square-search"
//                 value={searchTerm}
//                 onChange={(e) => handleSearch(e.target.value)}
//                 placeholder="Search by chassis, model..."
//                 style={{ width: '250px' }}
//               />
//             </div>
//           </div>

//           {loading && (
//             <div className="d-flex align-items-center py-2 text-muted" style={{ fontSize: '13px' }}>
//               <CSpinner size="sm" color="primary" className="me-2" /> Loading records…
//             </div>
//           )}

//           <div className="responsive-table-wrapper" style={{ opacity: loading ? 0.6 : 1, transition: 'opacity 0.2s' }}>
//             <CTable striped bordered hover className='responsive-table'>
//               <CTableHead>
//                 <CTableRow>
//                   <CTableHeaderCell>Sr.no</CTableHeaderCell>
//                   <CTableHeaderCell>Unload Location</CTableHeaderCell>
//                   <CTableHeaderCell>Inward Date</CTableHeaderCell>
//                   <CTableHeaderCell>Type</CTableHeaderCell>
//                   <CTableHeaderCell>Vehicle Model</CTableHeaderCell>
//                   <CTableHeaderCell>Color</CTableHeaderCell>
//                   <CTableHeaderCell>Chassis No</CTableHeaderCell>
//                   <CTableHeaderCell>QR Code</CTableHeaderCell>
//                   <CTableHeaderCell>Current Status</CTableHeaderCell>
//                   {(canUpdateInwardStock || canDeleteInwardStock || canViewInwardStock) && (
//                     <CTableHeaderCell>Action</CTableHeaderCell>
//                   )}
//                 </CTableRow>
//               </CTableHead>
//               <CTableBody>
//                 {vehicles.length === 0 && !loading ? (
//                   <CTableRow>
//                     <CTableDataCell 
//                       colSpan={(canUpdateInwardStock || canDeleteInwardStock || canViewInwardStock) ? "11" : "10"} 
//                       className="text-center"
//                     >
//                       {searchTerm ? `No results found for "${searchTerm}"` : 'No inward details available'}
//                     </CTableDataCell>
//                   </CTableRow>
//                 ) : (
//                   vehicles.map((vehicle, index) => {
//                     const vehicleId = vehicle._id || vehicle.id;
//                     const globalIndex = (pagination.page - 1) * pagination.limit + index + 1;
//                     return (
//                       <CTableRow key={vehicleId}>
//                         <CTableDataCell>{globalIndex}</CTableDataCell>
//                         <CTableDataCell>{vehicle.unloadLocation?.name || vehicle.subdealerLocation?.name}</CTableDataCell>
//                         <CTableDataCell>{formatDate(vehicle.createdAt)}</CTableDataCell>
//                         <CTableDataCell>{vehicle.type}</CTableDataCell>
//                         <CTableDataCell>{vehicle.modelName || ''}</CTableDataCell>
//                         <CTableDataCell>{vehicle.color?.name || vehicle.color?.id}</CTableDataCell>
//                         <CTableDataCell>{vehicle.chassisNumber}</CTableDataCell>
//                         <CTableDataCell>
//                           {vehicle.qrCode && (
//                             <a
//                               href={`${config.baseURL || ''}${vehicle.qrCode}`}
//                               target="_blank"
//                               rel="noopener noreferrer"
//                               style={{ display: 'inline-block' }}
//                             >
//                               <img
//                                 src={`${config.baseURL || ''}${vehicle.qrCode}`}
//                                 alt="QR Code"
//                                 style={{
//                                   maxWidth: '100px',
//                                   maxHeight: '50px',
//                                   objectFit: 'contain',
//                                   cursor: 'pointer'
//                                 }}
//                               />
//                             </a>
//                           )}
//                         </CTableDataCell>
//                         <CTableDataCell>
//                           <CBadge color={
//                             vehicle.status?.toLowerCase() === 'available' ? 'success' :
//                             vehicle.status?.toLowerCase() === 'blocked' ? 'danger' :
//                             vehicle.status?.toLowerCase() === 'booked' ? 'warning' :
//                             vehicle.status?.toLowerCase() === 'sold' ? 'secondary' :
//                             'warning'
//                           }>
//                             {vehicle.status}
//                           </CBadge>
//                         </CTableDataCell>
                        
//                         {(canUpdateInwardStock || canDeleteInwardStock || canViewInwardStock) && (
//                           <CTableDataCell>
//                             <CButton
//                               size="sm"
//                               className='option-button btn-sm'
//                               onClick={(event) => handleClick(event, vehicleId)}
//                               disabled={!canViewInwardStock && !canUpdateInwardStock && !canDeleteInwardStock}
//                             >
//                               <CIcon icon={cilSettings} />
//                               Options
//                             </CButton>
//                             <Menu 
//                               id={`action-menu-${vehicleId}`} 
//                               anchorEl={anchorEl} 
//                               open={menuId === vehicleId} 
//                               onClose={handleClose}
//                             >
//                               {/* Updated: Show Unblock for both Blocked and Booked status */}
//                               {canUpdateInwardStock && isVehicleBlockedOrBooked(vehicle.status) && (
//                                 <MenuItem onClick={() => handleUnblockClick(vehicleId)}>
//                                   <CIcon icon={cilLockUnlocked} className="me-2" />Unblock
//                                 </MenuItem>
//                               )}
                              
//                               {canUpdateInwardStock && isVehicleFriz(vehicle.status) && (
//                                 <MenuItem onClick={() => handleAllocateClick(vehicle)}>
//                                   <CIcon icon={cilShare} className="me-2" />Allocate
//                                 </MenuItem>
//                               )}
                              
//                               {canDeleteInwardStock && (
//                                 <MenuItem onClick={() => handleDelete(vehicleId)}>
//                                   <CIcon icon={cilTrash} className="me-2" />Delete
//                                 </MenuItem>
//                               )}
                              
//                               {canCreateInwardStock && (
//                                 <MenuItem onClick={() => handlePrintQR(vehicle)}>
//                                   <CIcon icon={cilPrint} className="me-2" />
//                                   Print QR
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

//           {/* Pagination Component */}
//           {pagination.totalCount > 0 && (
//             <div className="mt-4">
//               <div className="d-flex justify-content-between align-items-center mb-2">
//                 <span className="text-muted" style={{ fontSize: '13px' }}>
//                   {loading ? 'Loading…' : `Showing ${startRecord}–${endRecord} of ${pagination.totalCount} records`}
//                 </span>
//               </div>
              
//               {pagination.totalPages > 1 && (
//                 <CPagination align="center" aria-label="Page navigation example">
//                   {/* Previous Button */}
//                   <CPaginationItem 
//                     aria-label="Previous" 
//                     onClick={() => handlePageChange(pagination.page - 1)}
//                     disabled={pagination.page === 1 || loading}
//                     className={pagination.page === 1 ? 'disabled' : ''}
//                   >
//                     <CIcon icon={cilChevronLeft} />
//                   </CPaginationItem>
                  
//                   {/* First Page */}
//                   {pagination.page > 3 && pagination.totalPages > 5 && (
//                     <>
//                       <CPaginationItem 
//                         onClick={() => handlePageChange(1)}
//                         active={pagination.page === 1}
//                         disabled={loading}
//                       >
//                         1
//                       </CPaginationItem>
//                       {pagination.page > 4 && <CPaginationItem disabled>...</CPaginationItem>}
//                     </>
//                   )}
                  
//                   {/* Page Numbers */}
//                   {displayedPages.map(page => (
//                     <CPaginationItem 
//                       key={page}
//                       onClick={() => handlePageChange(page)}
//                       active={pagination.page === page}
//                       disabled={loading}
//                     >
//                       {page}
//                     </CPaginationItem>
//                   ))}
                  
//                   {/* Last Page */}
//                   {pagination.page < pagination.totalPages - 2 && pagination.totalPages > 5 && (
//                     <>
//                       {pagination.page < pagination.totalPages - 3 && <CPaginationItem disabled>...</CPaginationItem>}
//                       <CPaginationItem 
//                         onClick={() => handlePageChange(pagination.totalPages)}
//                         active={pagination.page === pagination.totalPages}
//                         disabled={loading}
//                       >
//                         {pagination.totalPages}
//                       </CPaginationItem>
//                     </>
//                   )}
                  
//                   {/* Next Button */}
//                   <CPaginationItem 
//                     aria-label="Next" 
//                     onClick={() => handlePageChange(pagination.page + 1)}
//                     disabled={pagination.page === pagination.totalPages || loading}
//                     className={pagination.page === pagination.totalPages ? 'disabled' : ''}
//                   >
//                     <CIcon icon={cilChevronRight} />
//                   </CPaginationItem>
//                 </CPagination>
//               )}
//             </div>
//           )}
//         </CCardBody>
//       </CCard>

//       {/* Unblock Modal */}
//       <CModal visible={unblockModalOpen} onClose={resetUnblockModal}>
//         <CModalHeader>
//           <CModalTitle>Unblock Vehicle</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="mb-3">
//             <label className="form-label">Reason for Unblocking<span className='required'>*</span></label>
//             <CFormTextarea
//               value={unblockReason}
//               onChange={(e) => setUnblockReason(e.target.value)}
//               rows={3}
//               required
//             />
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             color="secondary" 
//             onClick={resetUnblockModal}
//             disabled={unblockLoading}
//           >
//             Cancel
//           </CButton>
//           <CButton 
//             className='submit-button'
//             onClick={handleUnblockSubmit}
//             disabled={unblockLoading}
//           >
//             {unblockLoading ? (
//               <>
//                 <CSpinner size="sm" className="me-2" />
//                 Unblocking...
//               </>
//             ) : (
//               'Unblock Vehicle'
//             )}
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Filter Modal */}
//       <CModal visible={filterModalOpen} onClose={resetFilterModal}>
//         <CModalHeader>
//           <CModalTitle>Filter Vehicles</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="mb-3">
//             <label className="form-label">Type:</label>
//             <CFormSelect
//               value={filterType}
//               onChange={(e) => setFilterType(e.target.value)}
//             >
//               <option value="">-- All Types --</option>
//               <option value="EV">EV</option>
//               <option value="ICE">ICE</option>
//             </CFormSelect>
//           </div>

//           <div className="mb-3">
//             <label className="form-label">Branch:</label>
//             <CFormSelect
//               value={filterBranchId}
//               onChange={(e) => setFilterBranchId(e.target.value)}
//             >
//               <option value="">-- All Branches --</option>
//               {branches.map((branch) => (
//                 <option key={branch._id} value={branch._id}>
//                   {branch.name}
//                 </option>
//               ))}
//             </CFormSelect>
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={resetFilterModal}>Cancel</CButton>
//           <CButton className='submit-button' onClick={applyFilter}>
//             Apply Filters
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Export Excel Modal */}
//       <CModal visible={csvDialogOpen} onClose={resetExportModal}>
//         <CModalHeader>
//           <CModalTitle>Export Excel</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="mb-3">
//             <label className="form-label">Model Type:</label>
//             <CFormSelect
//               value={selectedType}
//               onChange={(e) => setSelectedType(e.target.value)}
//             >
//               <option value="">-- Select Model Type --</option>
//               <option value="EV">EV</option>
//               <option value="ICE">ICE</option>
//             </CFormSelect>
//           </div>

//           <div className="mb-3">
//             <label className="form-label">Branch:</label>
//             <CFormSelect
//               value={selectedBranchId}
//               onChange={(e) => setSelectedBranchId(e.target.value)}
//             >
//               <option value="">-- Select Branch --</option>
//               {branches.map((branch) => (
//                 <option key={branch._id} value={branch._id}>
//                   {branch.name}
//                 </option>
//               ))}
//             </CFormSelect>
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             className='submit-button' 
//             onClick={handleExportExcel}
//             disabled={exportLoading}
//           >
//             {exportLoading ? 'Exporting...' : 'Export'}
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Export Report Modal */}
//       <CModal alignment="center" visible={exportReportModalOpen} onClose={resetExportReportModal}>
//         <CModalHeader>
//           <CModalTitle>
//             <CIcon icon={cilFile} className="me-2" />
//             Export Stock Report
//           </CModalTitle>
//         </CModalHeader>
//         <CModalBody>

//           {exportReportError && (
//             <CAlert color="warning" className="mb-3">
//               {exportReportError}
//             </CAlert>
//           )}
          
//           <LocalizationProvider 
//             dateAdapter={AdapterDateFns} 
//             adapterLocale={enIN} 
//           >
    
//           </LocalizationProvider>
//           <div className="mb-3">
//             <label className="form-label">Model Type:</label>
//             <CFormSelect
//               value={selectedType}
//               onChange={(e) => {
//                 setSelectedType(e.target.value);
//                 setExportReportError('');
//               }}
//               disabled={!canExportReport}
//             >
//               <option value="">-- Select Model Type --</option>
//               <option value="EV">EV</option>
//               <option value="ICE">ICE</option>
//             </CFormSelect>
//           </div>

//           <div className="mb-3">
//             <label className="form-label">Branch:</label>
//             <CFormSelect
//               value={selectedReportBranchId}
//               onChange={(e) => {
//                 setSelectedReportBranchId(e.target.value);
//                 setExportReportError('');
//               }}
//               disabled={!canExportReport}
//             >
//               <option value="">-- Select Branch --</option>
//               {hasAllBranchAccess && (
//                 <option value="all">All Branches</option>
//               )}
//               {branches.map((branch) => (
//                 <option key={branch._id} value={branch._id}>
//                   {branch.name}
//                 </option>
//               ))}
//             </CFormSelect>
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             color="secondary" 
//             onClick={resetExportReportModal}
//             disabled={exportReportLoading}
//           >
//             Cancel
//           </CButton>
//           <CButton 
//             className="submit-button"
//             onClick={handleExportReport}
//             disabled={!selectedReportBranchId || !canExportReport || exportReportLoading}
//           >
//             {exportReportLoading ? (
//               <>
//                 <CSpinner size="sm" className="me-2" />
//                 Exporting...
//               </>
//             ) : 'Export'}
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Import Response Modal */}
//       <ImportResponseModal />

//       {/* Print QR Selection Modal */}
//       <CModal visible={printQrModalOpen} onClose={resetPrintQRModal} size="lg">
//         <CModalHeader>
//           <CModalTitle>Select Chassis Numbers for QR Printing</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="mb-3">
//             <div className="d-flex justify-content-between align-items-center mb-3">
//               <div>
//                 <span className="badge bg-primary">Selected: {selectedChassisNumbers.length}/9</span>
//                 <small className="text-muted ms-2">(Maximum 9 chassis numbers allowed)</small>
//               </div>
//               <div>
//                 <CButton size="sm" className="me-2" onClick={selectAllChassis}>
//                   <CIcon icon={cilCheck} className="me-1" /> Select All (Max 9)
//                 </CButton>
//                 <CButton size="sm" color="secondary" onClick={clearAllSelections}>
//                   <CIcon icon={cilX} className="me-1" /> Clear All
//                 </CButton>
//               </div>
//             </div>
            
//             {availableChassisNumbers.length === 0 ? (
//               <div className="alert alert-info">
//                 No chassis numbers available for selection.
//               </div>
//             ) : (
//               <div className="chassis-selection-grid" style={{
//                 display: 'grid',
//                 gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
//                 gap: '10px',
//                 maxHeight: '400px',
//                 overflowY: 'auto',
//                 padding: '10px',
//                 border: '1px solid #dee2e6',
//                 borderRadius: '5px'
//               }}>
//                 {availableChassisNumbers.map((item, index) => (
//                   <div 
//                     key={index} 
//                     className={`chassis-item p-3 border rounded ${item.selected ? 'border-primary bg-light' : ''}`}
//                     style={{ cursor: 'pointer' }}
//                     onClick={() => toggleChassisSelection(item.chassisNumber)}
//                   >
//                     <div className="d-flex align-items-center">
//                       <CFormCheck
//                         checked={item.selected}
//                         onChange={() => toggleChassisSelection(item.chassisNumber)}
//                         className="me-2"
//                       />
//                       <div>
//                         <div className="fw-bold">{item.chassisNumber}</div>
//                         <small className="text-muted">{item.modelName}</small>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={resetPrintQRModal}>
//             Cancel
//           </CButton>
//           <CButton 
//             className='submit-button' 
//             onClick={handleProceedToQRPreview}
//             disabled={selectedChassisNumbers.length === 0}
//           >
//             Next <CIcon icon={cilPrint} className="ms-1" />
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* QR Preview and Print Modal */}
//       <CModal visible={qrChassisModalOpen} onClose={resetQRPreviewModal} fullscreen>
//         <CModalHeader>
//           <CModalTitle>QR Codes Preview ({qrPreviewData.length} items)</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           {qrLoading ? (
//             <div className="text-center py-5">
//               <CSpinner color="primary" />
//               <p className="mt-3">Loading QR codes...</p>
//             </div>
//           ) : (
//             <div className="qr-preview-container">
//               <div className="qr-grid" style={{
//                 display: 'grid',
//                 gridTemplateColumns: 'repeat(3, 1fr)',
//                 gap: '20px',
//                 marginBottom: '20px'
//               }}>
//                 {qrPreviewData.map((vehicle, index) => {
//                   const qrUrl = vehicle.qrCode ? `${config.baseURL || ''}${vehicle.qrCode}` : '';
//                   return (
//                     <div key={index} className="qr-preview-item text-center p-3 border rounded">
//                       {qrUrl ? (
//                         <img 
//                           src={qrUrl} 
//                           alt="QR Code" 
//                           style={{
//                             width: '150px',
//                             height: '150px',
//                             objectFit: 'contain',
//                             marginBottom: '10px'
//                           }}
//                         />
//                       ) : (
//                         <div className="d-flex align-items-center justify-content-center" style={{
//                           width: '150px',
//                           height: '150px',
//                           backgroundColor: '#f8f9fa',
//                           margin: '0 auto 10px',
//                           border: '1px dashed #dee2e6'
//                         }}>
//                           <span className="text-muted">No QR</span>
//                         </div>
//                       )}
//                       <div className="fw-bold text-truncate">{vehicle.chassisNumber}</div>
//                       <small className="text-muted">{vehicle.modelName || ''}</small>
//                     </div>
//                   );
//                 })}
//               </div>
              
//               {/* Fill remaining slots if less than 9 */}
//               {qrPreviewData.length < 9 && (
//                 <div className="alert alert-info">
//                   <CIcon icon={cilPrint} className="me-2" />
//                   Preview shows {qrPreviewData.length} QR codes. You can add up to {9 - qrPreviewData.length} more.
//                 </div>
//               )}
//             </div>
//           )}
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={resetQRPreviewModal}>
//             Cancel
//           </CButton>
//           <CButton 
//             color="secondary" 
//             onClick={() => {
//               resetQRPreviewModal();
//               setPrintQrModalOpen(true);
//             }}
//           >
//             <CIcon icon={cilSettings} className="me-1" /> Change Selection
//           </CButton>
//           <CButton 
//             className='submit-button' 
//             onClick={handlePrintQRs}
//             disabled={qrPreviewData.length === 0}
//           >
//             <CIcon icon={cilPrint} className="me-1" /> Print QR Codes
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       <AllocateVehicleModal
//         vehicleId={selectedVehicleForAllocation}
//         visible={allocateModalOpen}
//         onClose={() => {
//           setAllocateModalOpen(false);
//           setVehicleAllocationDetails(null);
//         }}
//         onSuccess={() => {
//           fetchData(); 
//           setAllocateModalOpen(false);
//         }}
//         vehicleDetails={vehicleAllocationDetails}
//       />
//     </div>
//   );
// };

// export default StockList;






// import '../../css/table.css';
// import {
//   React,
//   useState,
//   useEffect,
//   Link,
//   Menu,
//   MenuItem,
//   getDefaultSearchFields,
//   useTableFilter,
//   confirmDelete,
//   showError,
//   showSuccess,
//   axiosInstance
// } from '../../utils/tableImports';
// import '../../css/importCsv.css';
// import '../../css/form.css';
// import ImportInwardCSV from '../../views/csv/ImportInwardCSV';
// import { 
//   hasSafePagePermission,
//   MODULES, 
//   PAGES,
//   ACTIONS,
//   canViewPage,
//   canCreateInPage,
//   canUpdateInPage,
//   canDeleteInPage 
// } from '../../utils/modulePermissions';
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
//   CBadge,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CFormSelect,
//   CFormTextarea,
//   CFormCheck,
//   CAlert,
//   CAccordion,
//   CAccordionItem,
//   CAccordionHeader,
//   CAccordionBody,
//   CPagination,
//   CPaginationItem
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilPlus, cilSearch, cilSettings, cilPencil, cilTrash, cilCloudDownload, cilZoomOut, cilLockUnlocked, cilShare, cilPrint, cilCheck, cilX, cilInfo, cilWarning, cilCheckCircle, cilFile, cilChevronLeft, cilChevronRight } from '@coreui/icons';
// import { useNavigate } from 'react-router-dom';
// import config from '../../config';
// import { useAuth } from '../../context/AuthContext';
// import AllocateVehicleModal from './AllocateVehicleModal';
// import tvsLogo from '../../assets/images/logo1.png';

// // Import date picker components
// import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// import TextField from '@mui/material/TextField';
// import { enIN } from 'date-fns/locale';
// import { useRef } from 'react';

// const PAGE_SIZE_OPTIONS = [25, 50, 100];
// const DEFAULT_LIMIT = 100;

// const StockList = () => {
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [menuId, setMenuId] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
  
//   // Server-side state
//   const [vehicles, setVehicles] = useState([]);
//   const [pagination, setPagination] = useState({
//     page: 1,
//     limit: DEFAULT_LIMIT,
//     totalCount: 0,
//     totalPages: 1,
//     hasNextPage: false,
//     hasPrevPage: false
//   });
  
//   // Search state - separate from UI to prevent unnecessary re-renders
//   const [searchTerm, setSearchTerm] = useState('');
//   // Debounce timer ref
//   const searchTimer = useRef(null);
  
//   const [branches, setBranches] = useState([]);
//   const [filterModalOpen, setFilterModalOpen] = useState(false);
//   const [filterType, setFilterType] = useState('');
//   const [filterBranchId, setFilterBranchId] = useState('');
//   const [isFilterApplied, setIsFilterApplied] = useState(false);
//   const [exportLoading, setExportLoading] = useState(false);

//   const [unblockModalOpen, setUnblockModalOpen] = useState(false);
//   const [selectedVehicleId, setSelectedVehicleId] = useState(null);
//   const [unblockReason, setUnblockReason] = useState('');
//   const [unblockLoading, setUnblockLoading] = useState(false);
//   const [allocateModalOpen, setAllocateModalOpen] = useState(false);
//   const [selectedVehicleForAllocation, setSelectedVehicleForAllocation] = useState(null);
//   const [vehicleAllocationDetails, setVehicleAllocationDetails] = useState(null);

//   // New states for Print QR functionality
//   const [printQrModalOpen, setPrintQrModalOpen] = useState(false);
//   const [qrChassisModalOpen, setQrChassisModalOpen] = useState(false);
//   const [selectedChassisNumbers, setSelectedChassisNumbers] = useState([]);
//   const [availableChassisNumbers, setAvailableChassisNumbers] = useState([]);
//   const [qrPreviewData, setQrPreviewData] = useState([]);
//   const [qrLoading, setQrLoading] = useState(false);
//   const [csvDialogOpen, setCsvDialogOpen] = useState(false);
//   const [selectedBranchId, setSelectedBranchId] = useState('');

//   // New state for import response modal
//   const [importResponseModalOpen, setImportResponseModalOpen] = useState(false);
//   const [importResponse, setImportResponse] = useState(null);
//   const [importLoading, setImportLoading] = useState(false);

//   // States for Export Report functionality
//   const [exportReportModalOpen, setExportReportModalOpen] = useState(false);
//   const [startDate, setStartDate] = useState(null);
//   const [endDate, setEndDate] = useState(null);
//   const [selectedReportBranchId, setSelectedReportBranchId] = useState('');
//   const [selectedType, setSelectedType] = useState('');
//   const [exportReportError, setExportReportError] = useState('');
//   const [exportReportLoading, setExportReportLoading] = useState(false);
  
//   // New states for Subdealer functionality in Export Report
//   const [selectedLocationType, setSelectedLocationType] = useState(''); // 'branch' or 'subdealer'
//   const [selectedSubdealerId, setSelectedSubdealerId] = useState('');
//   const [subdealers, setSubdealers] = useState([]);
//   const [loadingSubdealers, setLoadingSubdealers] = useState(false);

//   const { permissions = [], user } = useAuth();
//   const hasAllBranchAccess = user?.branchAccess === "ALL";
//   const navigate = useNavigate();

//   const formatDate = (dateString) => {
//     if (!dateString) return '';
    
//     try {
//       const date = new Date(dateString);
//       if (isNaN(date.getTime())) return '';
      
//       const day = String(date.getDate()).padStart(2, '0');
//       const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
//       const year = date.getFullYear();
      
//       return `${day}-${month}-${year}`;
//     } catch (error) {
//       console.error('Error formatting date:', error);
//       return '';
//     }
//   };

//   // Format date to YYYY-MM-DD for API
//   const formatDateForAPI = (date) => {
//     if (!date) return '';
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const day = String(date.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   // Page-level permission checks for Inward Stock page under Purchase module
//   const hasInwardStockView = hasSafePagePermission(
//     permissions, 
//     MODULES.PURCHASE, 
//     PAGES.PURCHASE.INWARD_STOCK, 
//     ACTIONS.VIEW
//   );
  
//   const hasInwardStockCreate = hasSafePagePermission(
//     permissions, 
//     MODULES.PURCHASE, 
//     PAGES.PURCHASE.INWARD_STOCK, 
//     ACTIONS.CREATE
//   );
  
//   const hasInwardStockUpdate = hasSafePagePermission(
//     permissions, 
//     MODULES.PURCHASE, 
//     PAGES.PURCHASE.INWARD_STOCK, 
//     ACTIONS.UPDATE
//   );
  
//   const hasInwardStockDelete = hasSafePagePermission(
//     permissions, 
//     MODULES.PURCHASE, 
//     PAGES.PURCHASE.INWARD_STOCK, 
//     ACTIONS.DELETE
//   );

//   // Using convenience functions for cleaner code
//   const canViewInwardStock = canViewPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
//   const canCreateInwardStock = canCreateInPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
//   const canUpdateInwardStock = canUpdateInPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
//   const canDeleteInwardStock = canDeleteInPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
  
//   // For export, you might need a specific permission or use CREATE permission
//   const canExportInwardStock = hasInwardStockCreate || canCreateInwardStock;
//   const canExportReport = canCreateInwardStock; // Using CREATE permission for report export

//   const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
//   const branchId = storedUser.branch?._id;
//   const userRole = localStorage.getItem('userRole') || 
//                    (storedUser.roles?.[0]?.name || '').toUpperCase();

//   // Check if user is SUPERADMIN
//   const isSuperAdmin = userRole === 'SUPERADMIN' || 
//                        (storedUser.roles?.[0]?.isSuperAdmin === true);

//   useEffect(() => {
//     if (!canViewInwardStock) {
//       showError('You do not have permission to view Inward Stock');
//       navigate('/dashboard');
//       return;
//     }
    
//     fetchBranches();
//   }, []);

//   // Initial data fetch
//   useEffect(() => {
//     if (canViewInwardStock) {
//       fetchData();
//     }
//   }, [pagination.page, pagination.limit, filterType, filterBranchId]);

//   // Debounced search
//   useEffect(() => {
//     if (!canViewInwardStock) return;
    
//     // Clear previous timer
//     if (searchTimer.current) {
//       clearTimeout(searchTimer.current);
//     }
    
//     // Set new timer
//     searchTimer.current = setTimeout(() => {
//       // Reset to page 1 when searching
//       setPagination(prev => ({ ...prev, page: 1 }));
//       fetchData(1, pagination.limit, searchTerm);
//     }, 500);
    
//     // Cleanup
//     return () => {
//       if (searchTimer.current) {
//         clearTimeout(searchTimer.current);
//       }
//     };
//   }, [searchTerm]);

//   // Fetch subdealers when location type changes to subdealer
//   useEffect(() => {
//     if (selectedLocationType === 'subdealer') {
//       fetchSubdealers();
//     }
//   }, [selectedLocationType]);

//   const fetchData = async (page = pagination.page, limit = pagination.limit, search = searchTerm) => {
//     try {
//       setLoading(true);
      
//       // Build URL with query parameters
//       const params = new URLSearchParams();
//       params.append('page', page);
//       params.append('limit', limit);
      
//       // Apply search if provided
//       if (search && search.trim()) {
//         params.append('search', search.trim());
//       }
      
//       // Apply type filter if provided
//       if (filterType) {
//         params.append('type', filterType);
//       }
      
//       // Apply branch filter if provided
//       if (filterBranchId) {
//         params.append('location', filterBranchId);
//       }
      
//       const url = `/vehicles?${params.toString()}`;
      
//       const response = await axiosInstance.get(url);
      
//       // Filter out sold vehicles from the response
//       const nonSoldVehicles = response.data.data.vehicles.filter(
//         (vehicle) => vehicle.status !== 'sold' && vehicle.status !== 'Sold' && vehicle.status !== 'SOLD'
//       );
      
//       setVehicles(nonSoldVehicles);
//       setPagination({
//         page: response.data.data.pagination.page,
//         limit: response.data.data.pagination.limit,
//         totalCount: response.data.data.pagination.totalCount,
//         totalPages: response.data.data.pagination.totalPages,
//         hasNextPage: response.data.data.pagination.hasNextPage,
//         hasPrevPage: response.data.data.pagination.hasPrevPage
//       });
      
//       setError(null);
//     } catch (error) {
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchBranches = async () => {
//     try {
//       const response = await axiosInstance.get('/branches');
//       setBranches(response.data.data || []);
//     } catch (error) {
//       console.log('Error fetching branches', error);
//     }
//   };

//   const fetchSubdealers = async () => {
//     setLoadingSubdealers(true);
//     try {
//       const response = await axiosInstance.get('/subdealers');
//       // Extract subdealers from response
//       let subdealersList = response.data?.data?.subdealers || [];
//       setSubdealers(subdealersList);
//     } catch (error) {
//       console.error('Error fetching subdealers:', error);
//       showError('Failed to fetch subdealers');
//       setSubdealers([]);
//     } finally {
//       setLoadingSubdealers(false);
//     }
//   };

//   // Handle page change
//   const handlePageChange = (newPage) => {
//     if (newPage < 1 || newPage > pagination.totalPages) return;
    
//     setPagination(prev => ({ ...prev, page: newPage }));
//     // Scroll to top when page changes
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   // Handle rows per page change
//   const handleLimitChange = (newLimit) => {
//     setPagination(prev => ({ 
//       ...prev, 
//       limit: parseInt(newLimit, 10),
//       page: 1 // Reset to first page when changing limit
//     }));
//   };

//   // Handle search input
//   const handleSearch = (value) => {
//     setSearchTerm(value);
//   };

//   // Modified handleImportSuccess function to show response modal
//   const handleImportSuccess = (response) => {
//     if (!canCreateInwardStock) {
//       showError('You do not have permission to import vehicles');
//       return;
//     }
    
//     // Set import response and show modal
//     setImportResponse(response);
//     setImportResponseModalOpen(true);
    
//     // Refresh data if any vehicles were imported or updated
//     if (response?.data?.imported > 0 || response?.data?.updated > 0) {
//       fetchData();
//     }
//   };

//   // Reset functions
//   const resetExportModal = () => {
//     setSelectedType('');
//     setSelectedBranchId('');
//     setCsvDialogOpen(false);
//   };

//   const resetFilterModal = () => {
//     setFilterType('');
//     setFilterBranchId('');
//     setFilterModalOpen(false);
//   };

//   const resetUnblockModal = () => {
//     setUnblockReason('');
//     setSelectedVehicleId(null);
//     setUnblockModalOpen(false);
//   };

//   // Reset Print QR modal
//   const resetPrintQRModal = () => {
//     setPrintQrModalOpen(false);
//     setAvailableChassisNumbers([]);
//     setSelectedChassisNumbers([]);
//   };

//   // Reset QR Preview modal
//   const resetQRPreviewModal = () => {
//     setQrChassisModalOpen(false);
//     setQrPreviewData([]);
//   };

//   // Reset Import Response modal
//   const resetImportResponseModal = () => {
//     setImportResponse(null);
//     setImportResponseModalOpen(false);
//   };

//   // Reset Export Report modal
//   // Reset Export Report modal
// const resetExportReportModal = () => {
//   setSelectedReportBranchId('');
//   setSelectedSubdealerId('');
//   setSelectedLocationType('');
//   setSelectedType('');
//   setExportReportError('');
//   setExportReportModalOpen(false);
// };

//  // Handle Export Report
// const handleExportReport = async () => {
//   if (!canExportReport) {
//     showError('You do not have permission to export reports');
//     return;
//   }
  
//   // Clear previous errors
//   setExportReportError('');
  
//   // Validate based on location type
//   if (!selectedLocationType) {
//     setExportReportError('Please select a location type (Branch or Subdealer)');
//     return;
//   }
  
//   if (selectedLocationType === 'branch' && !selectedReportBranchId) {
//     setExportReportError('Please select a branch');
//     return;
//   }
  
//   if (selectedLocationType === 'subdealer' && !selectedSubdealerId) {
//     setExportReportError('Please select a subdealer');
//     return;
//   }

//   if (!selectedType) {
//     setExportReportError('Please select a model type');
//     return;
//   }

//   try {
//     setExportReportLoading(true);
    
//     // Build query parameters for the stock report API
//     const params = new URLSearchParams({
//       modelType: selectedType,
//       format: 'excel',
//       locationType: selectedLocationType // ADD THIS LINE - Pass the location type
//     });
    
//     // Add appropriate parameters based on location type
//     if (selectedLocationType === 'branch') {
//       params.append('branchId', selectedReportBranchId);
//     } else if (selectedLocationType === 'subdealer') {
//       // Only add subdealerId if not "all" (all subdealers)
//       if (selectedSubdealerId !== 'all') {
//         params.append('subdealerId', selectedSubdealerId);
//       }
//     }
    
//     const response = await axiosInstance.get(
//       `/reports/stock/current?${params.toString()}`,
//       { responseType: 'blob' }
//     );

//     // Check content type to see if it's an error
//     const contentType = response.headers['content-type'];
    
//     if (contentType && contentType.includes('application/json')) {
//       // It's a JSON error response, parse it
//       const text = await new Promise((resolve, reject) => {
//         const reader = new FileReader();
//         reader.onload = () => resolve(reader.result);
//         reader.onerror = reject;
//         reader.readAsText(response.data);
//       });
      
//       const errorData = JSON.parse(text);
      
//       // Show the exact error message from API
//       if (!errorData.success && errorData.message) {
//         setExportReportError(errorData.message);
//         showError(errorData.message);
//         return;
//       }
//     }

//     // Handle Excel file download
//     const blob = new Blob([response.data], { 
//       type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
//     });
    
//     const url = window.URL.createObjectURL(blob);
//     const link = document.createElement('a');
//     link.href = url;
    
//     // Generate filename
//     let locationName = '';
//     if (selectedLocationType === 'branch') {
//       locationName = branches.find(b => b._id === selectedReportBranchId)?.name || 'Branch';
//     } else {
//       if (selectedSubdealerId === 'all') {
//         locationName = 'All_Subdealers';
//       } else {
//         locationName = subdealers.find(s => s._id === selectedSubdealerId)?.name || 'Subdealer';
//       }
//     }
    
//     const fileName = `Stock_Report_${locationName}_${selectedType}_${new Date().toLocaleDateString()}.xlsx`;
//     link.setAttribute('download', fileName);
    
//     document.body.appendChild(link);
//     link.click();
//     link.remove();
    
//     window.URL.revokeObjectURL(url);

//     resetExportReportModal();
//     showSuccess('Stock report exported successfully!');
    
//   } catch (error) {
//     console.error('Error exporting stock report:', error);
    
//     // For blob errors, we need to read the blob
//     if (error.response && error.response.data instanceof Blob) {
//       try {
//         const text = await new Promise((resolve, reject) => {
//           const reader = new FileReader();
//           reader.onload = () => resolve(reader.result);
//           reader.onerror = reject;
//           reader.readAsText(error.response.data);
//         });
        
//         const errorData = JSON.parse(text);
        
//         // Show the exact error message from API
//         if (errorData.message) {
//           setExportReportError(errorData.message);
//           showError(errorData.message);
//         }
//       } catch (parseError) {
//         console.error('Error parsing error response:', parseError);
//         setExportReportError('Failed to export stock report');
//         showError('Failed to export stock report');
//       }
//     } else if (error.response?.data?.message) {
//       // Regular error with message in response
//       setExportReportError(error.response.data.message);
//       showError(error.response.data.message);
//     } else if (error.message) {
//       // Network or other errors
//       setExportReportError(error.message);
//       showError(error.message);
//     } else {
//       setExportReportError('Failed to export stock report');
//       showError('Failed to export stock report');
//     }
    
//   } finally {
//     setExportReportLoading(false);
//   }
// };

//   // Custom Import CSV component with response handling
//   const CustomImportCSV = () => {
//     const [selectedFile, setSelectedFile] = useState(null);
//     const [importType, setImportType] = useState('ICE');
//     const [importBranchId, setImportBranchId] = useState('');

//     const handleFileChange = (e) => {
//       setSelectedFile(e.target.files[0]);
//     };

//     const handleImport = async () => {
//       if (!selectedFile) {
//         showError('Please select a file');
//         return;
//       }

//       if (!importBranchId) {
//         showError('Please select a branch');
//         return;
//       }

//       const formData = new FormData();
//       formData.append('file', selectedFile);

//       setImportLoading(true);
//       try {
//         const response = await axiosInstance.post(
//           `/vehicles/import-excel?type=${importType}&branch_id=${importBranchId}`,
//           formData,
//           {
//             headers: {
//               'Content-Type': 'multipart/form-data',
//             },
//           }
//         );
        
//         // Call the success handler with the response
//         handleImportSuccess(response.data);
        
//         // Reset file input
//         setSelectedFile(null);
//         document.getElementById('import-file-input').value = '';
        
//         // Reset import form
//         setImportType('ICE');
//         setImportBranchId('');
//       } catch (error) {
//         console.error('Import failed:', error);
//         showError(error.response?.data?.message || 'Failed to import Excel file');
//       } finally {
//         setImportLoading(false);
//       }
//     };

//     return (
//       <>
//         <CButton 
//           size="sm" 
//           className="action-btn me-1"
//           onClick={() => setCsvDialogOpen(true)}
//         >
//           <CIcon icon={cilCloudDownload} className='icon' /> Export Excel
//         </CButton>

//         <CButton 
//           size="sm" 
//           className="action-btn me-1"
//           onClick={() => {
//             // Clear any previous import response before opening modal
//             setImportResponse(null);
//             setImportResponseModalOpen(true);
//           }}
//         >
//           <CIcon icon={cilCloudDownload} className='icon' /> Import Excel
//         </CButton>

//         {/* Import Modal */}
//         <CModal visible={importResponseModalOpen} onClose={resetImportResponseModal}>
//           <CModalHeader>
//             <CModalTitle>Import Excel File</CModalTitle>
//           </CModalHeader>
//           <CModalBody>
//             <div className="mb-3">
//               <label className="form-label">Model Type:</label>
//               <CFormSelect
//                 value={importType}
//                 onChange={(e) => setImportType(e.target.value)}
//               >
//                 <option value="EV">EV</option>
//                 <option value="ICE">ICE</option>
//               </CFormSelect>
//             </div>

//             <div className="mb-3">
//               <label className="form-label">Branch:</label>
//               <CFormSelect
//                 value={importBranchId}
//                 onChange={(e) => setImportBranchId(e.target.value)}
//               >
//                 <option value="">-- Select Branch --</option>
//                 {branches.map((branch) => (
//                   <option key={branch._id} value={branch._id}>
//                     {branch.name}
//                   </option>
//                 ))}
//               </CFormSelect>
//             </div>

//             <div className="mb-3">
//               <label className="form-label">Select Excel File:</label>
//               <CFormInput
//                 type="file"
//                 id="import-file-input"
//                 accept=".xlsx,.xls"
//                 onChange={handleFileChange}
//               />
//               <small className="text-muted">
//                 Supported formats: .xlsx, .xls
//               </small>
//             </div>

//             {selectedFile && (
//               <CAlert color="info">
//                 Selected file: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(2)} KB)
//               </CAlert>
//             )}
//           </CModalBody>
//           <CModalFooter>
//             <CButton 
//               color="secondary" 
//               onClick={resetImportResponseModal}
//               disabled={importLoading}
//             >
//               Cancel
//             </CButton>
//             <CButton 
//               className='submit-button' 
//               onClick={handleImport}
//               disabled={!selectedFile || !importBranchId || importLoading}
//             >
//               {importLoading ? (
//                 <>
//                   <CSpinner size="sm" className="me-2" />
//                   Importing...
//                 </>
//               ) : (
//                 'Import'
//               )}
//             </CButton>
//           </CModalFooter>
//         </CModal>
//       </>
//     );
//   };

//   // Import Response Modal
//   const ImportResponseModal = () => {
//     if (!importResponse) return null;

//     const { status, message, data } = importResponse;
//     const isSuccess = status === 'success';
    
//     const stats = [
//       { label: 'Total Processed', value: data.totalProcessed, icon: cilInfo, color: 'info' },
//       { label: 'Successfully Imported', value: data.imported, icon: cilCheckCircle, color: 'success' },
//       { label: 'Updated', value: data.updated, icon: cilPencil, color: 'warning' },
//       { label: 'Skipped', value: data.skipped, icon: cilWarning, color: 'danger' },
//       { label: 'Model Color Validations', value: data.modelColorValidations, icon: cilCheck, color: 'primary' },
//       { label: 'Cache Size', value: data.cacheSize, icon: cilCloudDownload, color: 'secondary' }
//     ];

//     return (
//       <CModal visible={importResponseModalOpen} onClose={resetImportResponseModal} size="lg">
//         <CModalHeader>
//           <CModalTitle>
//             <CIcon icon={isSuccess ? cilCheckCircle : cilWarning} className={`me-2 text-${isSuccess ? 'success' : 'warning'}`} />
//             Import Results
//           </CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <CAlert color={isSuccess ? 'success' : 'warning'} className="mb-4">
//             <h5 className="alert-heading">{message}</h5>
//             <p className="mb-0">Import process completed. Below are the details:</p>
//           </CAlert>

//           {/* Statistics Grid */}
//           <div className="row mb-4">
//             {stats.map((stat, index) => (
//               <div key={index} className="col-md-4 mb-3">
//                 <div className="card border-0 shadow-sm">
//                   <div className="card-body text-center">
//                     <CIcon icon={stat.icon} size="xl" className={`text-${stat.color} mb-2`} />
//                     <h3 className="card-title">{stat.value}</h3>
//                     <p className="card-text text-muted mb-0">{stat.label}</p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Errors Section */}
//           {data.errors && data.errors.length > 0 && (
//             <CAccordion className="mb-3">
//               <CAccordionItem itemKey="errors">
//                 <CAccordionHeader>
//                   <CIcon icon={cilWarning} className="me-2 text-danger" />
//                   Errors ({data.errors.length})
//                 </CAccordionHeader>
//                 <CAccordionBody>
//                   <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
//                     <ul className="list-group list-group-flush">
//                       {data.errors.map((error, index) => (
//                         <li key={index} className="list-group-item">
//                           <div className="d-flex">
//                             <span className="badge bg-danger me-2">{index + 1}</span>
//                             <span className="text-danger">{error}</span>
//                           </div>
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 </CAccordionBody>
//               </CAccordionItem>
//             </CAccordion>
//           )}

//           {/* Summary */}
//           <div className="alert alert-info">
//             <h6 className="alert-heading">Summary:</h6>
//             <ul className="mb-0">
//               <li>Total rows processed: <strong>{data.totalProcessed}</strong></li>
//               <li>New vehicles imported: <strong>{data.imported}</strong></li>
//               <li>Existing vehicles updated: <strong>{data.updated}</strong></li>
//               <li>Rows skipped due to errors: <strong>{data.skipped}</strong></li>
//               {data.errors && data.errors.length > 0 && (
//                 <li>Please review the errors above and fix them in your Excel file before re-importing.</li>
//               )}
//             </ul>
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             color="secondary" 
//             onClick={resetImportResponseModal}
//           >
//             Close
//           </CButton>
//         </CModalFooter>
//       </CModal>
//     );
//   };

//   // Function to open chassis selection modal for Print QR
//   const handleOpenPrintQR = () => {
//     if (!canViewInwardStock) {
//       showError('You do not have permission to print QR codes');
//       return;
//     }
    
//     // Get all available chassis numbers from current page data
//     const chassisList = vehicles.map(vehicle => ({
//       chassisNumber: vehicle.chassisNumber,
//       id: vehicle._id || vehicle.id,
//       modelName: vehicle.modelName || '',
//       selected: false
//     }));
    
//     setAvailableChassisNumbers(chassisList);
//     setSelectedChassisNumbers([]);
//     setPrintQrModalOpen(true);
//   };

//   // Function to toggle chassis selection
//   const toggleChassisSelection = (chassisNumber) => {
//     setAvailableChassisNumbers(prev => 
//       prev.map(item => 
//         item.chassisNumber === chassisNumber 
//           ? { ...item, selected: !item.selected }
//           : item
//       )
//     );

//     setSelectedChassisNumbers(prev => {
//       if (prev.includes(chassisNumber)) {
//         return prev.filter(num => num !== chassisNumber);
//       } else {
//         if (prev.length < 9) {
//           return [...prev, chassisNumber];
//         } else {
//           showError('Maximum 9 chassis numbers can be selected');
//           return prev;
//         }
//       }
//     });
//   };

//   // Function to select all chassis (max 9)
//   const selectAllChassis = () => {
//     const maxSelect = Math.min(availableChassisNumbers.length, 9);
//     const selected = availableChassisNumbers.slice(0, maxSelect).map(item => item.chassisNumber);
    
//     setAvailableChassisNumbers(prev => 
//       prev.map((item, index) => ({
//         ...item,
//         selected: index < maxSelect
//       }))
//     );
    
//     setSelectedChassisNumbers(selected);
//   };

//   // Function to clear all selections
//   const clearAllSelections = () => {
//     setAvailableChassisNumbers(prev => 
//       prev.map(item => ({ ...item, selected: false }))
//     );
//     setSelectedChassisNumbers([]);
//   };

//   // Function to proceed to QR preview
//   const handleProceedToQRPreview = () => {
//     if (selectedChassisNumbers.length === 0) {
//       showError('Please select at least one chassis number');
//       return;
//     }
    
//     // Find the vehicle data for selected chassis numbers from current page
//     const selectedVehicles = vehicles.filter(vehicle => 
//       selectedChassisNumbers.includes(vehicle.chassisNumber)
//     );
    
//     setQrPreviewData(selectedVehicles);
//     setPrintQrModalOpen(false);
//     setQrChassisModalOpen(true);
//   };

//   // Function to generate QR print HTML
//   const generateQRPrintHTML = (vehicles) => {
//     return `
//       <!DOCTYPE html>
//       <html>
//       <head>
//         <title>Print QR Codes</title>
//         <style>
//           body {
//             font-family: Arial, sans-serif;
//             margin: 0;
//             padding: 20px;
//             background-color: #fff;
//           }
//           .page {
//             width: 210mm;
//             margin: 0 auto;
//           }
//           .header {
//             text-align: center;
//             margin-bottom: 20px;
//             padding-bottom: 10px;
//             border-bottom: 2px solid #000;
//           }
//           .header img {
//             height: 60px;
//           }
//           .header h1 {
//             margin: 10px 0;
//             color: #333;
//             font-size: 24px;
//           }
//           .qr-grid {
//             display: grid;
//             grid-template-columns: repeat(3, 1fr);
//             gap: 20px;
//             margin-bottom: 20px;
//           }
//           .qr-item {
//             text-align: center;
//             padding: 10px;
//             border: 1px solid #ddd;
//             border-radius: 5px;
//             page-break-inside: avoid;
//           }
//           .qr-image {
//             width: 120px;
//             height: 120px;
//             object-fit: contain;
//             margin-bottom: 10px;
//           }
//           .chassis-number {
//             font-weight: bold;
//             color: #333;
//             margin-top: 5px;
//             font-size: 12px;
//             word-break: break-all;
//           }
//           .model-name {
//             color: #666;
//             font-size: 11px;
//             margin-bottom: 5px;
//           }
//           .footer {
//             text-align: center;
//             margin-top: 30px;
//             padding-top: 10px;
//             border-top: 1px solid #ddd;
//             color: #666;
//             font-size: 12px;
//           }
//           @media print {
//             body {
//               padding: 0;
//             }
//             .page {
//               width: 100%;
//             }
//             .qr-grid {
//               page-break-inside: avoid;
//             }
//             .qr-item {
//               border: 1px solid #000;
//             }
//           }
//         </style>
//       </head>
//       <body>
//         <div class="page">
//           <div class="header">
//             <img src="${tvsLogo}" alt="TVS Logo" />
//             <h1>QR Codes - Inward Stock</h1>
//             <p>Total QR Codes: ${vehicles.length} | Printed on: ${new Date().toLocaleDateString()}</p>
//           </div>
          
//           <div class="qr-grid">
//             ${vehicles.map((vehicle, index) => {
//               const qrUrl = vehicle.qrCode ? `${config.baseURL || ''}${vehicle.qrCode}` : '';
//               return `
//                 <div class="qr-item">
//                   ${qrUrl ? `<img src="${qrUrl}" class="qr-image" alt="QR Code" />` : '<div class="qr-image">No QR</div>'}
//                   <div class="model-name">${vehicle.modelName || ''}</div>
//                   <div class="chassis-number">${vehicle.chassisNumber || '-'}</div>
//                 </div>
//               `;
//             }).join('')}
//           </div>
          
//           <div class="footer">
//             <p>Generated by TVS Inventory Management System</p>
//           </div>
//         </div>
        
//         <script>
//           window.onload = function() {
//             window.print();
//             setTimeout(function() {
//               window.close();
//             }, 100);
//           };
//         </script>
//       </body>
//       </html>
//     `;
//   };

//   // Function to handle QR printing
//   const handlePrintQRs = () => {
//     if (qrPreviewData.length === 0) {
//       showError('No QR codes to print');
//       return;
//     }

//     const printWindow = window.open('', '_blank', 'width=800,height=600');
//     printWindow.document.write(generateQRPrintHTML(qrPreviewData));
//     printWindow.document.close();
//   };

//   const handlePrintQR = (vehicle) => {
//     if (!canViewInwardStock) {
//       showError('You do not have permission to print QR codes');
//       return;
//     }
    
//     const qrUrl = vehicle.qrCode
//       ? `${config.baseURL || ''}${vehicle.qrCode}`
//       : '';
  
//     const printWindow = window.open('', '_blank', 'width=400,height=500');
  
//     printWindow.document.write(`
//       <html>
//         <head>
//           <title>Print QR</title>
//           <style>
//             body {
//               font-family: Arial, sans-serif;
//               text-align: center,
//               padding: 20px,
//             }
//             .qr-container {
//               border: 1px solid #000,
//               padding: 15px,
//               width: 400px,
//               margin: auto,
//             }
//             img {
//               width: 250px,
//               height: 250px,
//               margin-bottom: 10px,
//             }
//             .label {
//               font-weight: bold,
//               margin-top: 8px,
//             }
//             .value {
//               margin-bottom: 6px,
//             }
//           </style>
//         </head>
//         <body>
//           <div class="qr-container">
//             ${qrUrl ? `<img src="${qrUrl}" />` : '<p>No QR Available</p>'}

//             <div class="label">Chassis Number</div>
//             <div class="value">${vehicle.chassisNumber || '-'}</div>

//             <div class="label">Model Name</div>
//             <div class="value">${vehicle.modelName || '-'}</div>

//             <div class="label">Key Number</div>
//             <div class="value">${vehicle.keyNumber || '-'}</div>
//           </div>

//           <script>
//             window.onload = function () {
//               window.print();
//               window.onafterprint = window.close;
//             }
//           </script>
//         </body>
//       </html>
//     `);
  
//     printWindow.document.close();
//   };

//   const handleClick = (event, id) => {
//     if (!canViewInwardStock && !canUpdateInwardStock && !canDeleteInwardStock) {
//       showError('You do not have permission to access this menu');
//       return;
//     }
    
//     setAnchorEl(event.currentTarget);
//     setMenuId(id);
//   };

//   const handleClose = () => {
//     setAnchorEl(null);
//     setMenuId(null);
//   };

//   const handleUnblockClick = (vehicleId) => {
//     if (!canUpdateInwardStock) {
//       showError('You do not have permission to unblock vehicles');
//       return;
//     }
//     setSelectedVehicleId(vehicleId);
//     setUnblockModalOpen(true);
//     handleClose();
//   };

//   const handleUnblockSubmit = async () => {
//     if (!canUpdateInwardStock) {
//       showError('You do not have permission to unblock vehicles');
//       return;
//     }

//     if (!unblockReason.trim()) {
//       showError('Please enter a reason for unblocking');
//       return;
//     }

//     setUnblockLoading(true);
//     try {
//       await axiosInstance.put(
//         `/vehicles/unblock-and-assign/${selectedVehicleId}`,
//         {
//           reason: unblockReason
//         }
//       );
      
//       showSuccess('Vehicle unblocked successfully!');

//       setUnblockReason('');
//       setUnblockModalOpen(false);
//       setSelectedVehicleId(null);
//       fetchData();
//     } catch (error) {
//       console.error('Error unblocking vehicle:', error);
//       showError(error.response?.data?.message || 'Failed to unblock vehicle');
//     } finally {
//       setUnblockLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!canDeleteInwardStock) {
//       showError('You do not have permission to delete vehicles');
//       return;
//     }

//     const result = await confirmDelete();
//     if (result.isConfirmed) {
//       try {
//         await axiosInstance.delete(`/vehicles/${id}`);
//         fetchData(); // Refresh the current page after delete
//         showSuccess();
//       } catch (error) {
//         console.log(error);
//         showError(error);
//       }
//     }
//   };

//   const applyFilter = () => {
//     if (filterType || filterBranchId) {
//       setIsFilterApplied(true);
//       setFilterModalOpen(false);
//       // Reset to page 1 when applying filters
//       setPagination(prev => ({ ...prev, page: 1 }));
//       // fetchData will be triggered by useEffect dependency on filterType/filterBranchId
//     } else {
//       showError('Please select type or branch to apply filter');
//     }
//   };

//   const clearFilter = () => {
//     setFilterType('');
//     setFilterBranchId('');
//     setIsFilterApplied(false);
//     setPagination(prev => ({ ...prev, page: 1 }));
//   };

//   const addNewStock = () => {
//     if (!canCreateInwardStock) {
//       showError('You do not have permission to add new stock');
//       return;
//     }
//     navigate('/inward-stock');
//   };

//   const handleExportExcel = async () => {
//     if (!canExportInwardStock) {
//       showError('You do not have permission to export data');
//       return;
//     }

//     if (!selectedType) {
//       showError('Please select a type.');
//       return;
//     }
//     if (!selectedBranchId) {
//       showError('Please select a branch.');
//       return;
//     }

//     setExportLoading(true);
//     try {
//       const response = await axiosInstance.get(
//         `/vehicles/export-excel?&type=${selectedType}&branch_id=${selectedBranchId}`,
//         {
//           responseType: 'blob'
//         }
//       );
//       const url = window.URL.createObjectURL(new Blob([response.data]));
//       const link = document.createElement('a');
//       link.href = url;
//       link.setAttribute('download', `exported_data_${selectedType}.xlsx`);
//       document.body.appendChild(link);
//       link.click();
//       link.remove();
//       setCsvDialogOpen(false);
//       setSelectedType('');
//       setSelectedBranchId('');
//       showSuccess('Excel exported successfully!');
//     } catch (error) {
//       console.error('Excel export failed:', error);
//       showError('Failed to export Excel.');
//     } finally {
//       setExportLoading(false);
//     }
//   };

//   // Function to open Export Report modal
//   const handleOpenExportReport = () => {
//     if (!canExportReport) {
//       showError('You do not have permission to export reports');
//       return;
//     }
    
//     setExportReportModalOpen(true);
//     setExportReportError('');
//   };

//   const isVehicleBlocked = (status) => {
//     return status?.toLowerCase() === 'blocked';
//   };
  
//   const isVehicleBooked = (status) => {
//     return status?.toLowerCase() === 'booked';
//   };
  
//   const isVehicleBlockedOrBooked = (status) => {
//     return isVehicleBlocked(status) || isVehicleBooked(status);
//   };
  
//   const isVehicleFriz = (status) => {
//     return status?.toUpperCase() === 'FROZEN';
//   };

//   const handleAllocateClick = (vehicle) => {
//     if (!canUpdateInwardStock) {
//       showError('You do not have permission to allocate vehicles');
//       return;
//     }

//     const extractId = (item) => {
//       if (!item) return '';
//       if (typeof item === 'object') {
//         return item._id || item.id || '';
//       }
//       return item;
//     };

//     const vehicleDetails = {
//       vehicleId: vehicle._id || vehicle.id,
//       modelName: vehicle.modelName || '',
//       colorName: vehicle.color?.name || vehicle.color?.id || vehicle.color || '',
//       chassisNumber: vehicle.chassisNumber || '',
//       locationName: vehicle.unloadLocation?.name || vehicle.subdealerLocation?.name || '',
//       modelId: extractId(vehicle.model),
//       colorId: extractId(vehicle.color),
//       locationId: extractId(vehicle.unloadLocation || vehicle.subdealerLocation)
//     };
    
//     console.log('Vehicle details for allocation:', vehicleDetails);
    
//     setVehicleAllocationDetails(vehicleDetails);
//     setSelectedVehicleForAllocation(vehicle._id || vehicle.id);
//     setAllocateModalOpen(true);
//     handleClose();
//   };

//   if (loading && vehicles.length === 0) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <CSpinner color="primary" />
//       </div>
//     );
//   }

//   if (!canViewInwardStock) {
//     return (
//       <div className="alert alert-danger m-3" role="alert">
//         You do not have permission to view Inward Stock.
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

//   const startRecord = (pagination.page - 1) * pagination.limit + 1;
//   const endRecord = Math.min(pagination.page * pagination.limit, pagination.totalCount);

//   // Calculate displayed page numbers (max 5 pages shown)
//   let startPage = Math.max(1, pagination.page - 2);
//   let endPage = Math.min(pagination.totalPages, pagination.page + 2);
  
//   if (pagination.page <= 3) {
//     endPage = Math.min(5, pagination.totalPages);
//   }
  
//   if (pagination.page >= pagination.totalPages - 2) {
//     startPage = Math.max(1, pagination.totalPages - 4);
//   }
  
//   const displayedPages = [];
//   for (let i = startPage; i <= endPage; i++) {
//     displayedPages.push(i);
//   }

//   return (
//     <div>
//       <div className='title'>Inwarded Stock</div>
    
//       <CCard className='table-container mt-4'>
//         <CCardHeader className='card-header d-flex justify-content-between align-items-center'>
//           <div>
//             {canCreateInwardStock && (
//               <CButton 
//                 size="sm" 
//                 className="action-btn me-1"
//                 onClick={addNewStock}
//               >
//                 <CIcon icon={cilPlus} className='icon' /> New Stock
//               </CButton>
//             )}
            
//             <CButton 
//               size="sm" 
//               className="action-btn me-1"
//               onClick={() => setFilterModalOpen(true)}
//             >
//               <CIcon icon={cilSearch} className='icon' /> Filter
//             </CButton>
            
//             {isFilterApplied && (
//               <CButton 
//                 size="sm" 
//                 className="action-btn me-1"
//                 onClick={clearFilter}
//               >
//                 <CIcon icon={cilZoomOut} className='icon' /> Clear Filters
//               </CButton>
//             )}
           
//             {canCreateInwardStock && (
//               <CustomImportCSV />
//             )}

//             {/* Print QR Button */}
//             {canCreateInwardStock && (
//               <CButton 
//                 size="sm" 
//                 className="action-btn me-1"
//                 onClick={handleOpenPrintQR}
//               >
//                 <CIcon icon={cilPrint} className='icon' /> Print QR
//               </CButton>
//             )}

//             {/* Export Report Button */}
//             {canExportReport && (
//               <CButton 
//                 size="sm" 
//                 className="action-btn me-1"
//                 onClick={handleOpenExportReport}
//                 title="Export Stock Report"
//               >
//                 <CIcon icon={cilFile} className='icon' /> Export Report
//               </CButton>
//             )}
//           </div>
//         </CCardHeader>
        
//         <CCardBody>
//           <div className="d-flex justify-content-between mb-3 align-items-center">
//             <div className="d-flex align-items-center">
//               <CFormLabel className="mb-0 me-2">Rows per page:</CFormLabel>
//               <CFormSelect 
//                 value={pagination.limit} 
//                 onChange={(e) => handleLimitChange(e.target.value)}
//                 style={{ width: '80px' }}
//                 size="sm"
//               >
//                 {PAGE_SIZE_OPTIONS.map(option => (
//                   <option key={option} value={option}>{option}</option>
//                 ))}
//               </CFormSelect>
//             </div>
//             <div className='d-flex align-items-center'>
//               <CFormLabel className='mt-1 m-1'>Search:</CFormLabel>
//               <CFormInput
//                 type="text"
//                 className="d-inline-block square-search"
//                 value={searchTerm}
//                 onChange={(e) => handleSearch(e.target.value)}
//                 placeholder="Search by chassis, model..."
//                 style={{ width: '250px' }}
//               />
//             </div>
//           </div>

//           {loading && (
//             <div className="d-flex align-items-center py-2 text-muted" style={{ fontSize: '13px' }}>
//               <CSpinner size="sm" color="primary" className="me-2" /> Loading records…
//             </div>
//           )}

//           <div className="responsive-table-wrapper" style={{ opacity: loading ? 0.6 : 1, transition: 'opacity 0.2s' }}>
//             <CTable striped bordered hover className='responsive-table'>
//               <CTableHead>
//                 <CTableRow>
//                   <CTableHeaderCell>Sr.no</CTableHeaderCell>
//                   <CTableHeaderCell>Unload Location</CTableHeaderCell>
//                   <CTableHeaderCell>Inward Date</CTableHeaderCell>
//                   <CTableHeaderCell>Type</CTableHeaderCell>
//                   <CTableHeaderCell>Vehicle Model</CTableHeaderCell>
//                   <CTableHeaderCell>Color</CTableHeaderCell>
//                   <CTableHeaderCell>Chassis No</CTableHeaderCell>
//                   <CTableHeaderCell>QR Code</CTableHeaderCell>
//                   <CTableHeaderCell>Current Status</CTableHeaderCell>
//                   {(canUpdateInwardStock || canDeleteInwardStock || canViewInwardStock) && (
//                     <CTableHeaderCell>Action</CTableHeaderCell>
//                   )}
//                 </CTableRow>
//               </CTableHead>
//               <CTableBody>
//                 {vehicles.length === 0 && !loading ? (
//                   <CTableRow>
//                     <CTableDataCell 
//                       colSpan={(canUpdateInwardStock || canDeleteInwardStock || canViewInwardStock) ? "11" : "10"} 
//                       className="text-center"
//                     >
//                       {searchTerm ? `No results found for "${searchTerm}"` : 'No inward details available'}
//                     </CTableDataCell>
//                   </CTableRow>
//                 ) : (
//                   vehicles.map((vehicle, index) => {
//                     const vehicleId = vehicle._id || vehicle.id;
//                     const globalIndex = (pagination.page - 1) * pagination.limit + index + 1;
//                     return (
//                       <CTableRow key={vehicleId}>
//                         <CTableDataCell>{globalIndex}</CTableDataCell>
//                         <CTableDataCell>{vehicle.unloadLocation?.name || vehicle.subdealerLocation?.name}</CTableDataCell>
//                         <CTableDataCell>{formatDate(vehicle.createdAt)}</CTableDataCell>
//                         <CTableDataCell>{vehicle.type}</CTableDataCell>
//                         <CTableDataCell>{vehicle.modelName || ''}</CTableDataCell>
//                         <CTableDataCell>{vehicle.color?.name || vehicle.color?.id}</CTableDataCell>
//                         <CTableDataCell>{vehicle.chassisNumber}</CTableDataCell>
//                         <CTableDataCell>
//                           {vehicle.qrCode && (
//                             <a
//                               href={`${config.baseURL || ''}${vehicle.qrCode}`}
//                               target="_blank"
//                               rel="noopener noreferrer"
//                               style={{ display: 'inline-block' }}
//                             >
//                               <img
//                                 src={`${config.baseURL || ''}${vehicle.qrCode}`}
//                                 alt="QR Code"
//                                 style={{
//                                   maxWidth: '100px',
//                                   maxHeight: '50px',
//                                   objectFit: 'contain',
//                                   cursor: 'pointer'
//                                 }}
//                               />
//                             </a>
//                           )}
//                         </CTableDataCell>
//                         <CTableDataCell>
//                           <CBadge color={
//                             vehicle.status?.toLowerCase() === 'available' ? 'success' :
//                             vehicle.status?.toLowerCase() === 'blocked' ? 'danger' :
//                             vehicle.status?.toLowerCase() === 'booked' ? 'warning' :
//                             vehicle.status?.toLowerCase() === 'sold' ? 'secondary' :
//                             'warning'
//                           }>
//                             {vehicle.status}
//                           </CBadge>
//                         </CTableDataCell>
                        
//                         {(canUpdateInwardStock || canDeleteInwardStock || canViewInwardStock) && (
//                           <CTableDataCell>
//                             <CButton
//                               size="sm"
//                               className='option-button btn-sm'
//                               onClick={(event) => handleClick(event, vehicleId)}
//                               disabled={!canViewInwardStock && !canUpdateInwardStock && !canDeleteInwardStock}
//                             >
//                               <CIcon icon={cilSettings} />
//                               Options
//                             </CButton>
//                             <Menu 
//                               id={`action-menu-${vehicleId}`} 
//                               anchorEl={anchorEl} 
//                               open={menuId === vehicleId} 
//                               onClose={handleClose}
//                             >
//                               {/* Updated: Show Unblock for both Blocked and Booked status */}
//                               {canUpdateInwardStock && isVehicleBlockedOrBooked(vehicle.status) && (
//                                 <MenuItem onClick={() => handleUnblockClick(vehicleId)}>
//                                   <CIcon icon={cilLockUnlocked} className="me-2" />Unblock
//                                 </MenuItem>
//                               )}
                              
//                               {canUpdateInwardStock && isVehicleFriz(vehicle.status) && (
//                                 <MenuItem onClick={() => handleAllocateClick(vehicle)}>
//                                   <CIcon icon={cilShare} className="me-2" />Allocate
//                                 </MenuItem>
//                               )}
                              
//                               {canDeleteInwardStock && (
//                                 <MenuItem onClick={() => handleDelete(vehicleId)}>
//                                   <CIcon icon={cilTrash} className="me-2" />Delete
//                                 </MenuItem>
//                               )}
                              
//                               {canCreateInwardStock && (
//                                 <MenuItem onClick={() => handlePrintQR(vehicle)}>
//                                   <CIcon icon={cilPrint} className="me-2" />
//                                   Print QR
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

//           {/* Pagination Component */}
//           {pagination.totalCount > 0 && (
//             <div className="mt-4">
//               <div className="d-flex justify-content-between align-items-center mb-2">
//                 <span className="text-muted" style={{ fontSize: '13px' }}>
//                   {loading ? 'Loading…' : `Showing ${startRecord}–${endRecord} of ${pagination.totalCount} records`}
//                 </span>
//               </div>
              
//               {pagination.totalPages > 1 && (
//                 <CPagination align="center" aria-label="Page navigation example">
//                   {/* Previous Button */}
//                   <CPaginationItem 
//                     aria-label="Previous" 
//                     onClick={() => handlePageChange(pagination.page - 1)}
//                     disabled={pagination.page === 1 || loading}
//                     className={pagination.page === 1 ? 'disabled' : ''}
//                   >
//                     <CIcon icon={cilChevronLeft} />
//                   </CPaginationItem>
                  
//                   {/* First Page */}
//                   {pagination.page > 3 && pagination.totalPages > 5 && (
//                     <>
//                       <CPaginationItem 
//                         onClick={() => handlePageChange(1)}
//                         active={pagination.page === 1}
//                         disabled={loading}
//                       >
//                         1
//                       </CPaginationItem>
//                       {pagination.page > 4 && <CPaginationItem disabled>...</CPaginationItem>}
//                     </>
//                   )}
                  
//                   {/* Page Numbers */}
//                   {displayedPages.map(page => (
//                     <CPaginationItem 
//                       key={page}
//                       onClick={() => handlePageChange(page)}
//                       active={pagination.page === page}
//                       disabled={loading}
//                     >
//                       {page}
//                     </CPaginationItem>
//                   ))}
                  
//                   {/* Last Page */}
//                   {pagination.page < pagination.totalPages - 2 && pagination.totalPages > 5 && (
//                     <>
//                       {pagination.page < pagination.totalPages - 3 && <CPaginationItem disabled>...</CPaginationItem>}
//                       <CPaginationItem 
//                         onClick={() => handlePageChange(pagination.totalPages)}
//                         active={pagination.page === pagination.totalPages}
//                         disabled={loading}
//                       >
//                         {pagination.totalPages}
//                       </CPaginationItem>
//                     </>
//                   )}
                  
//                   {/* Next Button */}
//                   <CPaginationItem 
//                     aria-label="Next" 
//                     onClick={() => handlePageChange(pagination.page + 1)}
//                     disabled={pagination.page === pagination.totalPages || loading}
//                     className={pagination.page === pagination.totalPages ? 'disabled' : ''}
//                   >
//                     <CIcon icon={cilChevronRight} />
//                   </CPaginationItem>
//                 </CPagination>
//               )}
//             </div>
//           )}
//         </CCardBody>
//       </CCard>

//       {/* Unblock Modal */}
//       <CModal visible={unblockModalOpen} onClose={resetUnblockModal}>
//         <CModalHeader>
//           <CModalTitle>Unblock Vehicle</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="mb-3">
//             <label className="form-label">Reason for Unblocking<span className='required'>*</span></label>
//             <CFormTextarea
//               value={unblockReason}
//               onChange={(e) => setUnblockReason(e.target.value)}
//               rows={3}
//               required
//             />
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             color="secondary" 
//             onClick={resetUnblockModal}
//             disabled={unblockLoading}
//           >
//             Cancel
//           </CButton>
//           <CButton 
//             className='submit-button'
//             onClick={handleUnblockSubmit}
//             disabled={unblockLoading}
//           >
//             {unblockLoading ? (
//               <>
//                 <CSpinner size="sm" className="me-2" />
//                 Unblocking...
//               </>
//             ) : (
//               'Unblock Vehicle'
//             )}
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Filter Modal */}
//       <CModal visible={filterModalOpen} onClose={resetFilterModal}>
//         <CModalHeader>
//           <CModalTitle>Filter Vehicles</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="mb-3">
//             <label className="form-label">Type:</label>
//             <CFormSelect
//               value={filterType}
//               onChange={(e) => setFilterType(e.target.value)}
//             >
//               <option value="">-- All Types --</option>
//               <option value="EV">EV</option>
//               <option value="ICE">ICE</option>
//             </CFormSelect>
//           </div>

//           <div className="mb-3">
//             <label className="form-label">Branch:</label>
//             <CFormSelect
//               value={filterBranchId}
//               onChange={(e) => setFilterBranchId(e.target.value)}
//             >
//               <option value="">-- All Branches --</option>
//               {branches.map((branch) => (
//                 <option key={branch._id} value={branch._id}>
//                   {branch.name}
//                 </option>
//               ))}
//             </CFormSelect>
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={resetFilterModal}>Cancel</CButton>
//           <CButton className='submit-button' onClick={applyFilter}>
//             Apply Filters
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Export Excel Modal */}
//       <CModal visible={csvDialogOpen} onClose={resetExportModal}>
//         <CModalHeader>
//           <CModalTitle>Export Excel</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="mb-3">
//             <label className="form-label">Model Type:</label>
//             <CFormSelect
//               value={selectedType}
//               onChange={(e) => setSelectedType(e.target.value)}
//             >
//               <option value="">-- Select Model Type --</option>
//               <option value="EV">EV</option>
//               <option value="ICE">ICE</option>
//             </CFormSelect>
//           </div>

//           <div className="mb-3">
//             <label className="form-label">Branch:</label>
//             <CFormSelect
//               value={selectedBranchId}
//               onChange={(e) => setSelectedBranchId(e.target.value)}
//             >
//               <option value="">-- Select Branch --</option>
//               {branches.map((branch) => (
//                 <option key={branch._id} value={branch._id}>
//                   {branch.name}
//                 </option>
//               ))}
//             </CFormSelect>
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             className='submit-button' 
//             onClick={handleExportExcel}
//             disabled={exportLoading}
//           >
//             {exportLoading ? 'Exporting...' : 'Export'}
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Export Report Modal - Updated with Subdealer option */}
//       <CModal alignment="center" visible={exportReportModalOpen} onClose={resetExportReportModal} size="lg">
//         <CModalHeader>
//           <CModalTitle>
//             <CIcon icon={cilFile} className="me-2" />
//             Export Stock Report
//           </CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           {exportReportError && (
//             <CAlert color="warning" className="mb-3">
//               {exportReportError}
//             </CAlert>
//           )}
          
//           <LocalizationProvider 
//             dateAdapter={AdapterDateFns} 
//             adapterLocale={enIN} 
//           />
          
//           {/* Model Type Selection */}
//           <div className="mb-3">
//             <label className="form-label">Model Type:</label>
//             <CFormSelect
//               value={selectedType}
//               onChange={(e) => {
//                 setSelectedType(e.target.value);
//                 setExportReportError('');
//               }}
//               disabled={!canExportReport}
//             >
//               <option value="">-- Select Model Type --</option>
//               <option value="EV">EV</option>
//               <option value="ICE">ICE</option>
//             </CFormSelect>
//           </div>

//           {/* Location Type Selection - Branch or Subdealer */}
//           <div className="mb-3">
//             <label className="form-label">Location Type:<span className='required'>*</span></label>
//             <CFormSelect
//               value={selectedLocationType}
//               onChange={(e) => {
//                 setSelectedLocationType(e.target.value);
//                 setSelectedReportBranchId('');
//                 setSelectedSubdealerId('');
//                 setExportReportError('');
//               }}
//               disabled={!canExportReport}
//             >
//               <option value="">-- Select Location Type --</option>
//               <option value="branch">Branch</option>
//               <option value="subdealer">Subdealer</option>
//             </CFormSelect>
//           </div>

//           {/* Branch Selection - shown when Branch is selected */}
//           {selectedLocationType === 'branch' && (
//             <div className="mb-3">
//               <label className="form-label">Branch:<span className='required'>*</span></label>
//               <CFormSelect
//                 value={selectedReportBranchId}
//                 onChange={(e) => {
//                   setSelectedReportBranchId(e.target.value);
//                   setExportReportError('');
//                 }}
//                 disabled={!canExportReport}
//               >
//                 <option value="">-- Select Branch --</option>
//                 {hasAllBranchAccess && (
//                   <option value="all">All Branches</option>
//                 )}
//                 {branches.map((branch) => (
//                   <option key={branch._id} value={branch._id}>
//                     {branch.name}
//                   </option>
//                 ))}
//               </CFormSelect>
//             </div>
//           )}

//           {/* Subdealer Selection - shown when Subdealer is selected */}
//          {/* Subdealer Selection - shown when Subdealer is selected */}
// {selectedLocationType === 'subdealer' && (
//   <div className="mb-3">
//     <label className="form-label">Subdealer:<span className='required'>*</span></label>
//     <CFormSelect
//       value={selectedSubdealerId}
//       onChange={(e) => {
//         setSelectedSubdealerId(e.target.value);
//         setExportReportError('');
//       }}
//       disabled={!canExportReport || loadingSubdealers}
//     >
//       <option value="">-- Select Subdealer --</option>
//       <option value="all">All Subdealers</option>
//       {subdealers.map((subdealer) => (
//         <option key={subdealer._id} value={subdealer._id}>
//           {subdealer.name}
//         </option>
//       ))}
//     </CFormSelect>
//     {loadingSubdealers && (
//       <div className="mt-2">
//         <CSpinner size="sm" className="me-1" />
//         <small>Loading subdealers...</small>
//       </div>
//     )}
//   </div>
// )}
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             color="secondary" 
//             onClick={resetExportReportModal}
//             disabled={exportReportLoading}
//           >
//             Cancel
//           </CButton>
//           <CButton 
//   className="submit-button"
//   onClick={handleExportReport}
//   disabled={
//     !selectedType || 
//     !selectedLocationType ||
//     (selectedLocationType === 'branch' && !selectedReportBranchId) ||
//     (selectedLocationType === 'subdealer' && !selectedSubdealerId) ||
//     !canExportReport || 
//     exportReportLoading
//   }
// >
//   {exportReportLoading ? (
//     <>
//       <CSpinner size="sm" className="me-2" />
//       Exporting...
//     </>
//   ) : 'Export Report'}
// </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Import Response Modal */}
//       <ImportResponseModal />

//       {/* Print QR Selection Modal */}
//       <CModal visible={printQrModalOpen} onClose={resetPrintQRModal} size="lg">
//         <CModalHeader>
//           <CModalTitle>Select Chassis Numbers for QR Printing</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="mb-3">
//             <div className="d-flex justify-content-between align-items-center mb-3">
//               <div>
//                 <span className="badge bg-primary">Selected: {selectedChassisNumbers.length}/9</span>
//                 <small className="text-muted ms-2">(Maximum 9 chassis numbers allowed)</small>
//               </div>
//               <div>
//                 <CButton size="sm" className="me-2" onClick={selectAllChassis}>
//                   <CIcon icon={cilCheck} className="me-1" /> Select All (Max 9)
//                 </CButton>
//                 <CButton size="sm" color="secondary" onClick={clearAllSelections}>
//                   <CIcon icon={cilX} className="me-1" /> Clear All
//                 </CButton>
//               </div>
//             </div>
            
//             {availableChassisNumbers.length === 0 ? (
//               <div className="alert alert-info">
//                 No chassis numbers available for selection.
//               </div>
//             ) : (
//               <div className="chassis-selection-grid" style={{
//                 display: 'grid',
//                 gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
//                 gap: '10px',
//                 maxHeight: '400px',
//                 overflowY: 'auto',
//                 padding: '10px',
//                 border: '1px solid #dee2e6',
//                 borderRadius: '5px'
//               }}>
//                 {availableChassisNumbers.map((item, index) => (
//                   <div 
//                     key={index} 
//                     className={`chassis-item p-3 border rounded ${item.selected ? 'border-primary bg-light' : ''}`}
//                     style={{ cursor: 'pointer' }}
//                     onClick={() => toggleChassisSelection(item.chassisNumber)}
//                   >
//                     <div className="d-flex align-items-center">
//                       <CFormCheck
//                         checked={item.selected}
//                         onChange={() => toggleChassisSelection(item.chassisNumber)}
//                         className="me-2"
//                       />
//                       <div>
//                         <div className="fw-bold">{item.chassisNumber}</div>
//                         <small className="text-muted">{item.modelName}</small>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={resetPrintQRModal}>
//             Cancel
//           </CButton>
//           <CButton 
//             className='submit-button' 
//             onClick={handleProceedToQRPreview}
//             disabled={selectedChassisNumbers.length === 0}
//           >
//             Next <CIcon icon={cilPrint} className="ms-1" />
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* QR Preview and Print Modal */}
//       <CModal visible={qrChassisModalOpen} onClose={resetQRPreviewModal} fullscreen>
//         <CModalHeader>
//           <CModalTitle>QR Codes Preview ({qrPreviewData.length} items)</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           {qrLoading ? (
//             <div className="text-center py-5">
//               <CSpinner color="primary" />
//               <p className="mt-3">Loading QR codes...</p>
//             </div>
//           ) : (
//             <div className="qr-preview-container">
//               <div className="qr-grid" style={{
//                 display: 'grid',
//                 gridTemplateColumns: 'repeat(3, 1fr)',
//                 gap: '20px',
//                 marginBottom: '20px'
//               }}>
//                 {qrPreviewData.map((vehicle, index) => {
//                   const qrUrl = vehicle.qrCode ? `${config.baseURL || ''}${vehicle.qrCode}` : '';
//                   return (
//                     <div key={index} className="qr-preview-item text-center p-3 border rounded">
//                       {qrUrl ? (
//                         <img 
//                           src={qrUrl} 
//                           alt="QR Code" 
//                           style={{
//                             width: '150px',
//                             height: '150px',
//                             objectFit: 'contain',
//                             marginBottom: '10px'
//                           }}
//                         />
//                       ) : (
//                         <div className="d-flex align-items-center justify-content-center" style={{
//                           width: '150px',
//                           height: '150px',
//                           backgroundColor: '#f8f9fa',
//                           margin: '0 auto 10px',
//                           border: '1px dashed #dee2e6'
//                         }}>
//                           <span className="text-muted">No QR</span>
//                         </div>
//                       )}
//                       <div className="fw-bold text-truncate">{vehicle.chassisNumber}</div>
//                       <small className="text-muted">{vehicle.modelName || ''}</small>
//                     </div>
//                   );
//                 })}
//               </div>
              
//               {/* Fill remaining slots if less than 9 */}
//               {qrPreviewData.length < 9 && (
//                 <div className="alert alert-info">
//                   <CIcon icon={cilPrint} className="me-2" />
//                   Preview shows {qrPreviewData.length} QR codes. You can add up to {9 - qrPreviewData.length} more.
//                 </div>
//               )}
//             </div>
//           )}
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={resetQRPreviewModal}>
//             Cancel
//           </CButton>
//           <CButton 
//             color="secondary" 
//             onClick={() => {
//               resetQRPreviewModal();
//               setPrintQrModalOpen(true);
//             }}
//           >
//             <CIcon icon={cilSettings} className="me-1" /> Change Selection
//           </CButton>
//           <CButton 
//             className='submit-button' 
//             onClick={handlePrintQRs}
//             disabled={qrPreviewData.length === 0}
//           >
//             <CIcon icon={cilPrint} className="me-1" /> Print QR Codes
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       <AllocateVehicleModal
//         vehicleId={selectedVehicleForAllocation}
//         visible={allocateModalOpen}
//         onClose={() => {
//           setAllocateModalOpen(false);
//           setVehicleAllocationDetails(null);
//         }}
//         onSuccess={() => {
//           fetchData(); 
//           setAllocateModalOpen(false);
//         }}
//         vehicleDetails={vehicleAllocationDetails}
//       />
//     </div>
//   );
// };

// export default StockList;







// import '../../css/table.css';
// import {
//   React,
//   useState,
//   useEffect,
//   Link,
//   Menu,
//   MenuItem,
//   getDefaultSearchFields,
//   useTableFilter,
//   confirmDelete,
//   showError,
//   showSuccess,
//   axiosInstance
// } from '../../utils/tableImports';
// import '../../css/importCsv.css';
// import '../../css/form.css';
// import ImportInwardCSV from '../../views/csv/ImportInwardCSV';
// import { 
//   hasSafePagePermission,
//   MODULES, 
//   PAGES,
//   ACTIONS,
//   canViewPage,
//   canCreateInPage,
//   canUpdateInPage,
//   canDeleteInPage 
// } from '../../utils/modulePermissions';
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
//   CBadge,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CFormSelect,
//   CFormTextarea,
//   CFormCheck,
//   CAlert,
//   CAccordion,
//   CAccordionItem,
//   CAccordionHeader,
//   CAccordionBody,
//   CPagination,
//   CPaginationItem
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilPlus, cilSearch, cilSettings, cilPencil, cilTrash, cilCloudDownload, cilZoomOut, cilLockUnlocked, cilShare, cilPrint, cilCheck, cilX, cilInfo, cilWarning, cilCheckCircle, cilFile, cilChevronLeft, cilChevronRight } from '@coreui/icons';
// import { useNavigate } from 'react-router-dom';
// import config from '../../config';
// import { useAuth } from '../../context/AuthContext';
// import AllocateVehicleModal from './AllocateVehicleModal';
// import tvsLogo from '../../assets/images/logo1.png';

// // Import date picker components
// import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// import TextField from '@mui/material/TextField';
// import { enIN } from 'date-fns/locale';
// import { useRef } from 'react';

// const PAGE_SIZE_OPTIONS = [25, 50, 100];
// const DEFAULT_LIMIT = 100;

// const StockList = () => {
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [menuId, setMenuId] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
  
//   // Server-side state
//   const [vehicles, setVehicles] = useState([]);
//   const [pagination, setPagination] = useState({
//     page: 1,
//     limit: DEFAULT_LIMIT,
//     totalCount: 0,
//     totalPages: 1,
//     hasNextPage: false,
//     hasPrevPage: false
//   });
  
//   // Search state - separate from UI to prevent unnecessary re-renders
//   const [searchTerm, setSearchTerm] = useState('');
//   // Debounce timer ref
//   const searchTimer = useRef(null);
  
//   const [branches, setBranches] = useState([]);
//   const [filterModalOpen, setFilterModalOpen] = useState(false);
//   const [filterType, setFilterType] = useState('');
//   const [filterBranchId, setFilterBranchId] = useState('');
//   const [isFilterApplied, setIsFilterApplied] = useState(false);
//   const [exportLoading, setExportLoading] = useState(false);

//   // Filter location type states
//   const [filterLocationType, setFilterLocationType] = useState(''); // 'branch' or 'godown'
//   const [filterGodownId, setFilterGodownId] = useState('');
//   const [filterGodowns, setFilterGodowns] = useState([]);
//   const [loadingFilterGodowns, setLoadingFilterGodowns] = useState(false);

//   const [unblockModalOpen, setUnblockModalOpen] = useState(false);
//   const [selectedVehicleId, setSelectedVehicleId] = useState(null);
//   const [unblockReason, setUnblockReason] = useState('');
//   const [unblockLoading, setUnblockLoading] = useState(false);
//   const [allocateModalOpen, setAllocateModalOpen] = useState(false);
//   const [selectedVehicleForAllocation, setSelectedVehicleForAllocation] = useState(null);
//   const [vehicleAllocationDetails, setVehicleAllocationDetails] = useState(null);

//   // New states for Print QR functionality
//   const [printQrModalOpen, setPrintQrModalOpen] = useState(false);
//   const [qrChassisModalOpen, setQrChassisModalOpen] = useState(false);
//   const [selectedChassisNumbers, setSelectedChassisNumbers] = useState([]);
//   const [availableChassisNumbers, setAvailableChassisNumbers] = useState([]);
//   const [qrPreviewData, setQrPreviewData] = useState([]);
//   const [qrLoading, setQrLoading] = useState(false);
//   const [csvDialogOpen, setCsvDialogOpen] = useState(false);
//   const [selectedBranchId, setSelectedBranchId] = useState('');

//   // NEW: Export Excel location type states
//   const [exportLocationType, setExportLocationType] = useState(''); // 'branch' or 'godown'
//   const [exportGodownId, setExportGodownId] = useState('');
//   const [exportGodowns, setExportGodowns] = useState([]);
//   const [loadingExportGodowns, setLoadingExportGodowns] = useState(false);

//   // New state for import response modal
//   const [importResponseModalOpen, setImportResponseModalOpen] = useState(false);
//   const [importResponse, setImportResponse] = useState(null);
//   const [importLoading, setImportLoading] = useState(false);

//   // NEW: Import location type states
//   const [importLocationType, setImportLocationType] = useState(''); // 'branch' or 'godown'
//   const [importGodownId, setImportGodownId] = useState('');
//   const [importGodowns, setImportGodowns] = useState([]);
//   const [loadingImportGodowns, setLoadingImportGodowns] = useState(false);

//   // States for Export Report functionality
//   const [exportReportModalOpen, setExportReportModalOpen] = useState(false);
//   const [startDate, setStartDate] = useState(null);
//   const [endDate, setEndDate] = useState(null);
//   const [selectedReportBranchId, setSelectedReportBranchId] = useState('');
//   const [selectedType, setSelectedType] = useState('');
//   const [exportReportError, setExportReportError] = useState('');
//   const [exportReportLoading, setExportReportLoading] = useState(false);
  
//   // New states for Subdealer functionality in Export Report
//   const [selectedLocationType, setSelectedLocationType] = useState(''); // 'branch', 'subdealer', 'godown', or 'both'
//   const [selectedSubdealerId, setSelectedSubdealerId] = useState('');
//   const [subdealers, setSubdealers] = useState([]);
//   const [loadingSubdealers, setLoadingSubdealers] = useState(false);

//   // New states for Godown functionality in Export Report
//   const [selectedGodownId, setSelectedGodownId] = useState('');
//   const [godowns, setGodowns] = useState([]);
//   const [loadingGodowns, setLoadingGodowns] = useState(false);

//   const { permissions = [], user } = useAuth();
//   const hasAllBranchAccess = user?.branchAccess === "ALL";
//   const navigate = useNavigate();

//   // Check if user is SUPERADMIN - using both methods for safety
//   const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
//   const userRole = localStorage.getItem('userRole') || 
//                    (storedUser.roles?.[0]?.name || '').toUpperCase();
  
//   // Check if user is SUPERADMIN from API response
//   const isSuperAdminFromRoles = storedUser.roles?.some(role => role.name === 'SUPERADMIN') || false;
//   const isSuperAdmin = userRole === 'SUPERADMIN' || 
//                        storedUser.is_superadmin === true ||
//                        isSuperAdminFromRoles;

//   const formatDate = (dateString) => {
//     if (!dateString) return '';
    
//     try {
//       const date = new Date(dateString);
//       if (isNaN(date.getTime())) return '';
      
//       const day = String(date.getDate()).padStart(2, '0');
//       const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
//       const year = date.getFullYear();
      
//       return `${day}-${month}-${year}`;
//     } catch (error) {
//       console.error('Error formatting date:', error);
//       return '';
//     }
//   };

//   // Format date to YYYY-MM-DD for API
//   const formatDateForAPI = (date) => {
//     if (!date) return '';
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const day = String(date.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   // Page-level permission checks for Inward Stock page under Purchase module
//   const hasInwardStockView = hasSafePagePermission(
//     permissions, 
//     MODULES.PURCHASE, 
//     PAGES.PURCHASE.INWARD_STOCK, 
//     ACTIONS.VIEW
//   );
  
//   const hasInwardStockCreate = hasSafePagePermission(
//     permissions, 
//     MODULES.PURCHASE, 
//     PAGES.PURCHASE.INWARD_STOCK, 
//     ACTIONS.CREATE
//   );
  
//   const hasInwardStockUpdate = hasSafePagePermission(
//     permissions, 
//     MODULES.PURCHASE, 
//     PAGES.PURCHASE.INWARD_STOCK, 
//     ACTIONS.UPDATE
//   );
  
//   const hasInwardStockDelete = hasSafePagePermission(
//     permissions, 
//     MODULES.PURCHASE, 
//     PAGES.PURCHASE.INWARD_STOCK, 
//     ACTIONS.DELETE
//   );

//   // Using convenience functions for cleaner code
//   const canViewInwardStock = canViewPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
//   const canCreateInwardStock = canCreateInPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
//   const canUpdateInwardStock = canUpdateInPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
//   const canDeleteInwardStock = canDeleteInPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
  
//   // For export, you might need a specific permission or use CREATE permission
//   const canExportInwardStock = hasInwardStockCreate || canCreateInwardStock;
//   const canExportReport = canCreateInwardStock; // Using CREATE permission for report export

//   useEffect(() => {
//     if (!canViewInwardStock) {
//       showError('You do not have permission to view Inward Stock');
//       navigate('/dashboard');
//       return;
//     }
    
//     fetchBranches();
//   }, []);

//   // Initial data fetch
//   useEffect(() => {
//     if (canViewInwardStock) {
//       fetchData();
//     }
//   }, [pagination.page, pagination.limit, filterType, filterBranchId, filterLocationType, filterGodownId]);

//   // Debounced search
//   useEffect(() => {
//     if (!canViewInwardStock) return;
    
//     // Clear previous timer
//     if (searchTimer.current) {
//       clearTimeout(searchTimer.current);
//     }
    
//     // Set new timer
//     searchTimer.current = setTimeout(() => {
//       // Reset to page 1 when searching
//       setPagination(prev => ({ ...prev, page: 1 }));
//       fetchData(1, pagination.limit, searchTerm);
//     }, 500);
    
//     // Cleanup
//     return () => {
//       if (searchTimer.current) {
//         clearTimeout(searchTimer.current);
//       }
//     };
//   }, [searchTerm]);

//   // Fetch subdealers when location type changes to subdealer
//   useEffect(() => {
//     if (selectedLocationType === 'subdealer') {
//       fetchSubdealers();
//     }
//   }, [selectedLocationType]);

//   // Fetch godowns when location type changes to godown (Export Report)
//   useEffect(() => {
//     if (selectedLocationType === 'godown') {
//       fetchGodowns();
//     }
//   }, [selectedLocationType]);

//   // Fetch godowns for filter when filter location type changes to godown
//   useEffect(() => {
//     if (filterLocationType === 'godown') {
//       fetchFilterGodowns();
//     }
//   }, [filterLocationType]);

//   // NEW: Fetch godowns for export excel when export location type changes to godown
//   useEffect(() => {
//     if (exportLocationType === 'godown') {
//       fetchExportGodowns();
//     }
//   }, [exportLocationType]);

//   // NEW: Fetch godowns for import excel when import location type changes to godown
//   useEffect(() => {
//     if (importLocationType === 'godown') {
//       fetchImportGodowns();
//     }
//   }, [importLocationType]);

//   const fetchData = async (page = pagination.page, limit = pagination.limit, search = searchTerm) => {
//     try {
//       setLoading(true);
      
//       // Build URL with query parameters
//       const params = new URLSearchParams();
//       params.append('page', page);
//       params.append('limit', limit);
      
//       // Apply search if provided
//       if (search && search.trim()) {
//         params.append('search', search.trim());
//       }
      
//       // Apply type filter if provided
//       if (filterType) {
//         params.append('type', filterType);
//       }
      
//       // Apply location filters based on location type
//       if (filterLocationType === 'branch' && filterBranchId) {
//         params.append('locationType', 'branch');
//         params.append('location', filterBranchId);
//       } else if (filterLocationType === 'godown' && filterGodownId) {
//         params.append('locationType', 'godown');
//         params.append('godownLocation', filterGodownId);
//       }
      
//       const url = `/vehicles?${params.toString()}`;
      
//       const response = await axiosInstance.get(url);
      
//       // Filter out sold vehicles from the response
//       const nonSoldVehicles = response.data.data.vehicles.filter(
//         (vehicle) => vehicle.status !== 'sold' && vehicle.status !== 'Sold' && vehicle.status !== 'SOLD'
//       );
      
//       setVehicles(nonSoldVehicles);
//       setPagination({
//         page: response.data.data.pagination.page,
//         limit: response.data.data.pagination.limit,
//         totalCount: response.data.data.pagination.totalCount,
//         totalPages: response.data.data.pagination.totalPages,
//         hasNextPage: response.data.data.pagination.hasNextPage,
//         hasPrevPage: response.data.data.pagination.hasPrevPage
//       });
      
//       setError(null);
//     } catch (error) {
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchBranches = async () => {
//     try {
//       const response = await axiosInstance.get('/branches');
//       setBranches(response.data.data || []);
//     } catch (error) {
//       console.log('Error fetching branches', error);
//     }
//   };

//   const fetchSubdealers = async () => {
//     setLoadingSubdealers(true);
//     try {
//       const response = await axiosInstance.get('/subdealers');
//       // Extract subdealers from response
//       let subdealersList = response.data?.data?.subdealers || [];
//       setSubdealers(subdealersList);
//     } catch (error) {
//       console.error('Error fetching subdealers:', error);
//       showError('Failed to fetch subdealers');
//       setSubdealers([]);
//     } finally {
//       setLoadingSubdealers(false);
//     }
//   };

//   const fetchGodowns = async () => {
//     setLoadingGodowns(true);
//     try {
//       const response = await axiosInstance.get('/godowns');
//       // Extract godowns from response - the API returns data directly in response.data.data
//       let godownsList = response.data?.data || [];
//       setGodowns(godownsList);
//     } catch (error) {
//       console.error('Error fetching godowns:', error);
//       showError('Failed to fetch godowns');
//       setGodowns([]);
//     } finally {
//       setLoadingGodowns(false);
//     }
//   };

//   // Fetch godowns for filter modal
//   const fetchFilterGodowns = async () => {
//     setLoadingFilterGodowns(true);
//     try {
//       const response = await axiosInstance.get('/godowns');
//       let godownsList = response.data?.data || [];
//       setFilterGodowns(godownsList);
//     } catch (error) {
//       console.error('Error fetching godowns for filter:', error);
//       showError('Failed to fetch godowns');
//       setFilterGodowns([]);
//     } finally {
//       setLoadingFilterGodowns(false);
//     }
//   };

//   // NEW: Fetch godowns for export excel modal
//   const fetchExportGodowns = async () => {
//     setLoadingExportGodowns(true);
//     try {
//       const response = await axiosInstance.get('/godowns');
//       let godownsList = response.data?.data || [];
//       setExportGodowns(godownsList);
//     } catch (error) {
//       console.error('Error fetching godowns for export:', error);
//       showError('Failed to fetch godowns');
//       setExportGodowns([]);
//     } finally {
//       setLoadingExportGodowns(false);
//     }
//   };

//   // NEW: Fetch godowns for import excel modal
//   const fetchImportGodowns = async () => {
//     setLoadingImportGodowns(true);
//     try {
//       const response = await axiosInstance.get('/godowns');
//       let godownsList = response.data?.data || [];
//       setImportGodowns(godownsList);
//     } catch (error) {
//       console.error('Error fetching godowns for import:', error);
//       showError('Failed to fetch godowns');
//       setImportGodowns([]);
//     } finally {
//       setLoadingImportGodowns(false);
//     }
//   };

//   // Handle page change
//   const handlePageChange = (newPage) => {
//     if (newPage < 1 || newPage > pagination.totalPages) return;
    
//     setPagination(prev => ({ ...prev, page: newPage }));
//     // Scroll to top when page changes
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   // Handle rows per page change
//   const handleLimitChange = (newLimit) => {
//     setPagination(prev => ({ 
//       ...prev, 
//       limit: parseInt(newLimit, 10),
//       page: 1 // Reset to first page when changing limit
//     }));
//   };

//   // Handle search input
//   const handleSearch = (value) => {
//     setSearchTerm(value);
//   };

//   // Modified handleImportSuccess function to show response modal
//   const handleImportSuccess = (response) => {
//     if (!canCreateInwardStock) {
//       showError('You do not have permission to import vehicles');
//       return;
//     }
    
//     // Set import response and show modal
//     setImportResponse(response);
//     setImportResponseModalOpen(true);
    
//     // Refresh data if any vehicles were imported or updated
//     if (response?.data?.imported > 0 || response?.data?.updated > 0) {
//       fetchData();
//     }
//   };

//   // Reset functions
//   const resetExportModal = () => {
//     setSelectedType('');
//     setSelectedBranchId('');
//     setExportLocationType(''); // NEW
//     setExportGodownId(''); // NEW
//     setCsvDialogOpen(false);
//   };

//   const resetFilterModal = () => {
//     setFilterType('');
//     setFilterBranchId('');
//     setFilterLocationType('');
//     setFilterGodownId('');
//     setFilterModalOpen(false);
//   };

//   const resetUnblockModal = () => {
//     setUnblockReason('');
//     setSelectedVehicleId(null);
//     setUnblockModalOpen(false);
//   };

//   // Reset Print QR modal
//   const resetPrintQRModal = () => {
//     setPrintQrModalOpen(false);
//     setAvailableChassisNumbers([]);
//     setSelectedChassisNumbers([]);
//   };

//   // Reset QR Preview modal
//   const resetQRPreviewModal = () => {
//     setQrChassisModalOpen(false);
//     setQrPreviewData([]);
//   };

//   // Reset Import Response modal
//   const resetImportResponseModal = () => {
//     setImportResponse(null);
//     setImportResponseModalOpen(false);
//     // NEW: Reset import location type states
//     setImportLocationType('');
//     setImportGodownId('');
//   };

//   // Reset Export Report modal
//   const resetExportReportModal = () => {
//     setSelectedReportBranchId('');
//     setSelectedSubdealerId('');
//     setSelectedGodownId('');
//     setSelectedLocationType('');
//     setSelectedType('');
//     setExportReportError('');
//     setExportReportModalOpen(false);
//   };

//   // Handle Export Report
//   const handleExportReport = async () => {
//     if (!canExportReport) {
//       showError('You do not have permission to export reports');
//       return;
//     }
    
//     // Clear previous errors
//     setExportReportError('');
    
//     // Validate based on location type
//     if (!selectedLocationType) {
//       setExportReportError('Please select a location type (Branch, Subdealer, Godown, or All Territory)');
//       return;
//     }
    
//     // For Branch selection - require branch selection (unless All Branches is selected)
//     if (selectedLocationType === 'branch' && !selectedReportBranchId) {
//       setExportReportError('Please select a branch');
//       return;
//     }
    
//     // For Subdealer selection - require subdealer selection (unless All Subdealers is selected)
//     if (selectedLocationType === 'subdealer' && !selectedSubdealerId) {
//       setExportReportError('Please select a subdealer');
//       return;
//     }
    
//     // For Godown selection - require godown selection (unless All Godowns is selected)
//     if (selectedLocationType === 'godown' && !selectedGodownId) {
//       setExportReportError('Please select a godown');
//       return;
//     }
    
//     // For "both" (All Territory) - no additional validation needed
//     if (selectedLocationType === 'both') {
//       // No additional validation required for All Territory
//     }

//     if (!selectedType) {
//       setExportReportError('Please select a model type');
//       return;
//     }

//     try {
//       setExportReportLoading(true);
      
//       // Build query parameters for the stock report API
//       const params = new URLSearchParams({
//         modelType: selectedType,
//         format: 'excel',
//         locationType: selectedLocationType // This will be 'branch', 'subdealer', 'godown', or 'both'
//       });
      
//       // Add appropriate parameters based on location type
//       if (selectedLocationType === 'branch') {
//         params.append('branchId', selectedReportBranchId);
//       } else if (selectedLocationType === 'subdealer') {
//         // Only add subdealerId if not "all" (all subdealers)
//         if (selectedSubdealerId !== 'all') {
//           params.append('subdealerId', selectedSubdealerId);
//         }
//       } else if (selectedLocationType === 'godown') {
//         // Only add godownId if not "all" (all godowns)
//         if (selectedGodownId !== 'all') {
//           params.append('godownId', selectedGodownId);
//         }
//       } else if (selectedLocationType === 'both') {
//         // For All Territory, we don't add branchId, subdealerId or godownId
//         // The API will fetch data from all branches, subdealers, and godowns
//       }
      
//       const response = await axiosInstance.get(
//         `/reports/stock/current?${params.toString()}`,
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
//           setExportReportError(errorData.message);
//           showError(errorData.message);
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
      
//       // Generate filename based on location type
//       let locationName = '';
//       if (selectedLocationType === 'branch') {
//         const selectedBranch = branches.find(b => b._id === selectedReportBranchId);
//         locationName = selectedBranch?.name || (selectedReportBranchId === 'all' ? 'All_Branches' : 'Branch');
//       } else if (selectedLocationType === 'subdealer') {
//         if (selectedSubdealerId === 'all') {
//           locationName = 'All_Subdealers';
//         } else {
//           const selectedSubdealer = subdealers.find(s => s._id === selectedSubdealerId);
//           locationName = selectedSubdealer?.name || 'Subdealer';
//         }
//       } else if (selectedLocationType === 'godown') {
//         if (selectedGodownId === 'all') {
//           locationName = 'All_Godowns';
//         } else {
//           const selectedGodown = godowns.find(g => g._id === selectedGodownId);
//           locationName = selectedGodown?.name || 'Godown';
//         }
//       } else if (selectedLocationType === 'both') {
//         locationName = 'All_Territory';
//       }
      
//       const fileName = `Stock_Report_${locationName}_${selectedType}_${new Date().toLocaleDateString()}.xlsx`;
//       link.setAttribute('download', fileName);
      
//       document.body.appendChild(link);
//       link.click();
//       link.remove();
      
//       window.URL.revokeObjectURL(url);

//       resetExportReportModal();
//       showSuccess('Stock report exported successfully!');
      
//     } catch (error) {
//       console.error('Error exporting stock report:', error);
      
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
//             setExportReportError(errorData.message);
//             showError(errorData.message);
//           }
//         } catch (parseError) {
//           console.error('Error parsing error response:', parseError);
//           setExportReportError('Failed to export stock report');
//           showError('Failed to export stock report');
//         }
//       } else if (error.response?.data?.message) {
//         // Regular error with message in response
//         setExportReportError(error.response.data.message);
//         showError(error.response.data.message);
//       } else if (error.message) {
//         // Network or other errors
//         setExportReportError(error.message);
//         showError(error.message);
//       } else {
//         setExportReportError('Failed to export stock report');
//         showError('Failed to export stock report');
//       }
      
//     } finally {
//       setExportReportLoading(false);
//     }
//   };

//   // Custom Import CSV component with response handling
//   const CustomImportCSV = () => {
//     const [selectedFile, setSelectedFile] = useState(null);
//     const [importType, setImportType] = useState('ICE');
//     const [importBranchId, setImportBranchId] = useState('');

//     const handleFileChange = (e) => {
//       setSelectedFile(e.target.files[0]);
//     };

//     // UPDATED: Handle import with location type support
//     const handleImport = async () => {
//       if (!selectedFile) {
//         showError('Please select a file');
//         return;
//       }

//       // Validate based on import location type
//       if (!importLocationType) {
//         showError('Please select a location type');
//         return;
//       }

//       if (importLocationType === 'branch' && !importBranchId) {
//         showError('Please select a branch');
//         return;
//       }

//       if (importLocationType === 'godown' && !importGodownId) {
//         showError('Please select a godown');
//         return;
//       }

//       const formData = new FormData();
//       formData.append('file', selectedFile);

//       setImportLoading(true);
//       try {
//         // UPDATED: Build URL with location type params
//         let url = `/vehicles/import-excel?type=${importType}`;
        
//         if (importLocationType === 'branch' && importBranchId) {
//           url += `&branch_id=${importBranchId}`;
//         } else if (importLocationType === 'godown' && importGodownId) {
//           url += `&godownLocation=${importGodownId}`;
//         }

//         const response = await axiosInstance.post(
//           url,
//           formData,
//           {
//             headers: {
//               'Content-Type': 'multipart/form-data',
//             },
//           }
//         );
        
//         // Call the success handler with the response
//         handleImportSuccess(response.data);
        
//         // Reset file input
//         setSelectedFile(null);
//         document.getElementById('import-file-input').value = '';
        
//         // Reset import form
//         setImportType('ICE');
//         setImportBranchId('');
//         setImportLocationType('');
//         setImportGodownId('');
//       } catch (error) {
//         console.error('Import failed:', error);
//         showError(error.response?.data?.message || 'Failed to import Excel file');
//       } finally {
//         setImportLoading(false);
//       }
//     };

//     return (
//       <>
//         <CButton 
//           size="sm" 
//           className="action-btn me-1"
//           onClick={() => setCsvDialogOpen(true)}
//         >
//           <CIcon icon={cilCloudDownload} className='icon' /> Export Excel
//         </CButton>

//         <CButton 
//           size="sm" 
//           className="action-btn me-1"
//           onClick={() => {
//             // Clear any previous import response before opening modal
//             setImportResponse(null);
//             setImportResponseModalOpen(true);
//           }}
//         >
//           <CIcon icon={cilCloudDownload} className='icon' /> Import Excel
//         </CButton>

//         {/* Import Modal - UPDATED with Location Type */}
//         <CModal visible={importResponseModalOpen} onClose={resetImportResponseModal}>
//           <CModalHeader>
//             <CModalTitle>Import Excel File</CModalTitle>
//           </CModalHeader>
//           <CModalBody>
//             <div className="mb-3">
//               <label className="form-label">Model Type:</label>
//               <CFormSelect
//                 value={importType}
//                 onChange={(e) => setImportType(e.target.value)}
//               >
//                 <option value="EV">EV</option>
//                 <option value="ICE">ICE</option>
//               </CFormSelect>
//             </div>

//             {/* NEW: Location Type Selection */}
//             <div className="mb-3">
//               <label className="form-label">Location Type:<span className='required'>*</span></label>
//               <CFormSelect
//                 value={importLocationType}
//                 onChange={(e) => {
//                   setImportLocationType(e.target.value);
//                   setImportBranchId('');
//                   setImportGodownId('');
//                 }}
//               >
//                 <option value="">-- Select Location Type --</option>
//                 <option value="branch">Branch</option>
//                 <option value="godown">Godown</option>
//               </CFormSelect>
//             </div>

//             {/* Branch Selection - shown when Branch is selected */}
//             {importLocationType === 'branch' && (
//               <div className="mb-3">
//                 <label className="form-label">Branch:<span className='required'>*</span></label>
//                 <CFormSelect
//                   value={importBranchId}
//                   onChange={(e) => setImportBranchId(e.target.value)}
//                 >
//                   <option value="">-- Select Branch --</option>
//                   {branches.map((branch) => (
//                     <option key={branch._id} value={branch._id}>
//                       {branch.name}
//                     </option>
//                   ))}
//                 </CFormSelect>
//               </div>
//             )}

//             {/* Godown Selection - shown when Godown is selected */}
//             {importLocationType === 'godown' && (
//               <div className="mb-3">
//                 <label className="form-label">Godown:<span className='required'>*</span></label>
//                 <CFormSelect
//                   value={importGodownId}
//                   onChange={(e) => setImportGodownId(e.target.value)}
//                   disabled={loadingImportGodowns}
//                 >
//                   <option value="">-- Select Godown --</option>
//                   {importGodowns.map((godown) => (
//                     <option key={godown._id} value={godown._id}>
//                       {godown.name}
//                       {godown.branchDetails?.name ? ` (${godown.branchDetails.name})` : ''}
//                     </option>
//                   ))}
//                 </CFormSelect>
//                 {loadingImportGodowns && (
//                   <div className="mt-2">
//                     <CSpinner size="sm" className="me-1" />
//                     <small>Loading godowns...</small>
//                   </div>
//                 )}
//               </div>
//             )}

//             <div className="mb-3">
//               <label className="form-label">Select Excel File:</label>
//               <CFormInput
//                 type="file"
//                 id="import-file-input"
//                 accept=".xlsx,.xls"
//                 onChange={handleFileChange}
//               />
//               <small className="text-muted">
//                 Supported formats: .xlsx, .xls
//               </small>
//             </div>

//             {selectedFile && (
//               <CAlert color="info">
//                 Selected file: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(2)} KB)
//               </CAlert>
//             )}
//           </CModalBody>
//           <CModalFooter>
//             <CButton 
//               color="secondary" 
//               onClick={resetImportResponseModal}
//               disabled={importLoading}
//             >
//               Cancel
//             </CButton>
//             <CButton 
//               className='submit-button' 
//               onClick={handleImport}
//               disabled={
//                 !selectedFile || 
//                 !importLocationType ||
//                 (importLocationType === 'branch' && !importBranchId) ||
//                 (importLocationType === 'godown' && !importGodownId) ||
//                 importLoading
//               }
//             >
//               {importLoading ? (
//                 <>
//                   <CSpinner size="sm" className="me-2" />
//                   Importing...
//                 </>
//               ) : (
//                 'Import'
//               )}
//             </CButton>
//           </CModalFooter>
//         </CModal>
//       </>
//     );
//   };

//   // Import Response Modal
//   const ImportResponseModal = () => {
//     if (!importResponse) return null;

//     const { status, message, data } = importResponse;
//     const isSuccess = status === 'success';
    
//     const stats = [
//       { label: 'Total Processed', value: data.totalProcessed, icon: cilInfo, color: 'info' },
//       { label: 'Successfully Imported', value: data.imported, icon: cilCheckCircle, color: 'success' },
//       { label: 'Updated', value: data.updated, icon: cilPencil, color: 'warning' },
//       { label: 'Skipped', value: data.skipped, icon: cilWarning, color: 'danger' },
//       { label: 'Model Color Validations', value: data.modelColorValidations, icon: cilCheck, color: 'primary' },
//       { label: 'Cache Size', value: data.cacheSize, icon: cilCloudDownload, color: 'secondary' }
//     ];

//     return (
//       <CModal visible={importResponseModalOpen} onClose={resetImportResponseModal} size="lg">
//         <CModalHeader>
//           <CModalTitle>
//             <CIcon icon={isSuccess ? cilCheckCircle : cilWarning} className={`me-2 text-${isSuccess ? 'success' : 'warning'}`} />
//             Import Results
//           </CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <CAlert color={isSuccess ? 'success' : 'warning'} className="mb-4">
//             <h5 className="alert-heading">{message}</h5>
//             <p className="mb-0">Import process completed. Below are the details:</p>
//           </CAlert>

//           {/* Statistics Grid */}
//           <div className="row mb-4">
//             {stats.map((stat, index) => (
//               <div key={index} className="col-md-4 mb-3">
//                 <div className="card border-0 shadow-sm">
//                   <div className="card-body text-center">
//                     <CIcon icon={stat.icon} size="xl" className={`text-${stat.color} mb-2`} />
//                     <h3 className="card-title">{stat.value}</h3>
//                     <p className="card-text text-muted mb-0">{stat.label}</p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Errors Section */}
//           {data.errors && data.errors.length > 0 && (
//             <CAccordion className="mb-3">
//               <CAccordionItem itemKey="errors">
//                 <CAccordionHeader>
//                   <CIcon icon={cilWarning} className="me-2 text-danger" />
//                   Errors ({data.errors.length})
//                 </CAccordionHeader>
//                 <CAccordionBody>
//                   <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
//                     <ul className="list-group list-group-flush">
//                       {data.errors.map((error, index) => (
//                         <li key={index} className="list-group-item">
//                           <div className="d-flex">
//                             <span className="badge bg-danger me-2">{index + 1}</span>
//                             <span className="text-danger">{error}</span>
//                           </div>
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 </CAccordionBody>
//               </CAccordionItem>
//             </CAccordion>
//           )}

//           {/* Summary */}
//           <div className="alert alert-info">
//             <h6 className="alert-heading">Summary:</h6>
//             <ul className="mb-0">
//               <li>Total rows processed: <strong>{data.totalProcessed}</strong></li>
//               <li>New vehicles imported: <strong>{data.imported}</strong></li>
//               <li>Existing vehicles updated: <strong>{data.updated}</strong></li>
//               <li>Rows skipped due to errors: <strong>{data.skipped}</strong></li>
//               {data.errors && data.errors.length > 0 && (
//                 <li>Please review the errors above and fix them in your Excel file before re-importing.</li>
//               )}
//             </ul>
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             color="secondary" 
//             onClick={resetImportResponseModal}
//           >
//             Close
//           </CButton>
//         </CModalFooter>
//       </CModal>
//     );
//   };

//   // Function to open chassis selection modal for Print QR
//   const handleOpenPrintQR = () => {
//     if (!canViewInwardStock) {
//       showError('You do not have permission to print QR codes');
//       return;
//     }
    
//     // Get all available chassis numbers from current page data
//     const chassisList = vehicles.map(vehicle => ({
//       chassisNumber: vehicle.chassisNumber,
//       id: vehicle._id || vehicle.id,
//       modelName: vehicle.modelName || '',
//       selected: false
//     }));
    
//     setAvailableChassisNumbers(chassisList);
//     setSelectedChassisNumbers([]);
//     setPrintQrModalOpen(true);
//   };

//   // Function to toggle chassis selection
//   const toggleChassisSelection = (chassisNumber) => {
//     setAvailableChassisNumbers(prev => 
//       prev.map(item => 
//         item.chassisNumber === chassisNumber 
//           ? { ...item, selected: !item.selected }
//           : item
//       )
//     );

//     setSelectedChassisNumbers(prev => {
//       if (prev.includes(chassisNumber)) {
//         return prev.filter(num => num !== chassisNumber);
//       } else {
//         if (prev.length < 9) {
//           return [...prev, chassisNumber];
//         } else {
//           showError('Maximum 9 chassis numbers can be selected');
//           return prev;
//         }
//       }
//     });
//   };

//   // Function to select all chassis (max 9)
//   const selectAllChassis = () => {
//     const maxSelect = Math.min(availableChassisNumbers.length, 9);
//     const selected = availableChassisNumbers.slice(0, maxSelect).map(item => item.chassisNumber);
    
//     setAvailableChassisNumbers(prev => 
//       prev.map((item, index) => ({
//         ...item,
//         selected: index < maxSelect
//       }))
//     );
    
//     setSelectedChassisNumbers(selected);
//   };

//   // Function to clear all selections
//   const clearAllSelections = () => {
//     setAvailableChassisNumbers(prev => 
//       prev.map(item => ({ ...item, selected: false }))
//     );
//     setSelectedChassisNumbers([]);
//   };

//   // Function to proceed to QR preview
//   const handleProceedToQRPreview = () => {
//     if (selectedChassisNumbers.length === 0) {
//       showError('Please select at least one chassis number');
//       return;
//     }
    
//     // Find the vehicle data for selected chassis numbers from current page
//     const selectedVehicles = vehicles.filter(vehicle => 
//       selectedChassisNumbers.includes(vehicle.chassisNumber)
//     );
    
//     setQrPreviewData(selectedVehicles);
//     setPrintQrModalOpen(false);
//     setQrChassisModalOpen(true);
//   };

//   // Function to generate QR print HTML
//   const generateQRPrintHTML = (vehicles) => {
//     return `
//       <!DOCTYPE html>
//       <html>
//       <head>
//         <title>Print QR Codes</title>
//         <style>
//           body {
//             font-family: Arial, sans-serif;
//             margin: 0;
//             padding: 20px;
//             background-color: #fff;
//           }
//           .page {
//             width: 210mm;
//             margin: 0 auto;
//           }
//           .header {
//             text-align: center;
//             margin-bottom: 20px;
//             padding-bottom: 10px;
//             border-bottom: 2px solid #000;
//           }
//           .header img {
//             height: 60px;
//           }
//           .header h1 {
//             margin: 10px 0;
//             color: #333;
//             font-size: 24px;
//           }
//           .qr-grid {
//             display: grid;
//             grid-template-columns: repeat(3, 1fr);
//             gap: 20px;
//             margin-bottom: 20px;
//           }
//           .qr-item {
//             text-align: center;
//             padding: 10px;
//             border: 1px solid #ddd;
//             border-radius: 5px;
//             page-break-inside: avoid;
//           }
//           .qr-image {
//             width: 120px;
//             height: 120px;
//             object-fit: contain;
//             margin-bottom: 10px;
//           }
//           .chassis-number {
//             font-weight: bold;
//             color: #333;
//             margin-top: 5px;
//             font-size: 12px;
//             word-break: break-all;
//           }
//           .model-name {
//             color: #666;
//             font-size: 11px;
//             margin-bottom: 5px;
//           }
//           .footer {
//             text-align: center;
//             margin-top: 30px;
//             padding-top: 10px;
//             border-top: 1px solid #ddd;
//             color: #666;
//             font-size: 12px;
//           }
//           @media print {
//             body {
//               padding: 0;
//             }
//             .page {
//               width: 100%;
//             }
//             .qr-grid {
//               page-break-inside: avoid;
//             }
//             .qr-item {
//               border: 1px solid #000;
//             }
//           }
//         </style>
//       </head>
//       <body>
//         <div class="page">
//           <div class="header">
//             <img src="${tvsLogo}" alt="TVS Logo" />
//             <h1>QR Codes - Inward Stock</h1>
//             <p>Total QR Codes: ${vehicles.length} | Printed on: ${new Date().toLocaleDateString()}</p>
//           </div>
          
//           <div class="qr-grid">
//             ${vehicles.map((vehicle, index) => {
//               const qrUrl = vehicle.qrCode ? `${config.baseURL || ''}${vehicle.qrCode}` : '';
//               return `
//                 <div class="qr-item">
//                   ${qrUrl ? `<img src="${qrUrl}" class="qr-image" alt="QR Code" />` : '<div class="qr-image">No QR</div>'}
//                   <div class="model-name">${vehicle.modelName || ''}</div>
//                   <div class="chassis-number">${vehicle.chassisNumber || '-'}</div>
//                 </div>
//               `;
//             }).join('')}
//           </div>
          
//           <div class="footer">
//             <p>Generated by TVS Inventory Management System</p>
//           </div>
//         </div>
        
//         <script>
//           window.onload = function() {
//             window.print();
//             setTimeout(function() {
//               window.close();
//             }, 100);
//           };
//         </script>
//       </body>
//       </html>
//     `;
//   };

//   // Function to handle QR printing
//   const handlePrintQRs = () => {
//     if (qrPreviewData.length === 0) {
//       showError('No QR codes to print');
//       return;
//     }

//     const printWindow = window.open('', '_blank', 'width=800,height=600');
//     printWindow.document.write(generateQRPrintHTML(qrPreviewData));
//     printWindow.document.close();
//   };

//   const handlePrintQR = (vehicle) => {
//     if (!canViewInwardStock) {
//       showError('You do not have permission to print QR codes');
//       return;
//     }
    
//     const qrUrl = vehicle.qrCode
//       ? `${config.baseURL || ''}${vehicle.qrCode}`
//       : '';
  
//     const printWindow = window.open('', '_blank', 'width=400,height=500');
  
//     printWindow.document.write(`
//       <html>
//         <head>
//           <title>Print QR</title>
//           <style>
//             body {
//               font-family: Arial, sans-serif;
//               text-align: center,
//               padding: 20px,
//             }
//             .qr-container {
//               border: 1px solid #000,
//               padding: 15px,
//               width: 400px,
//               margin: auto,
//             }
//             img {
//               width: 250px,
//               height: 250px,
//               margin-bottom: 10px,
//             }
//             .label {
//               font-weight: bold,
//               margin-top: 8px,
//             }
//             .value {
//               margin-bottom: 6px,
//             }
//           </style>
//         </head>
//         <body>
//           <div class="qr-container">
//             ${qrUrl ? `<img src="${qrUrl}" />` : '<p>No QR Available</p>'}

//             <div class="label">Chassis Number</div>
//             <div class="value">${vehicle.chassisNumber || '-'}</div>

//             <div class="label">Model Name</div>
//             <div class="value">${vehicle.modelName || '-'}</div>

//             <div class="label">Key Number</div>
//             <div class="value">${vehicle.keyNumber || '-'}</div>
//           </div>

//           <script>
//             window.onload = function () {
//               window.print();
//               window.onafterprint = window.close;
//             }
//           </script>
//         </body>
//       </html>
//     `);
  
//     printWindow.document.close();
//   };

//   const handleClick = (event, id) => {
//     if (!canViewInwardStock && !canUpdateInwardStock && !canDeleteInwardStock) {
//       showError('You do not have permission to access this menu');
//       return;
//     }
    
//     setAnchorEl(event.currentTarget);
//     setMenuId(id);
//   };

//   const handleClose = () => {
//     setAnchorEl(null);
//     setMenuId(null);
//   };

//   // Add the handleEdit function - only for SUPERADMIN
//   const handleEdit = (vehicleId) => {
//     if (!isSuperAdmin) {
//       showError('Only SUPERADMIN users can edit vehicles');
//       return;
//     }
    
//     navigate(`/update-inward/${vehicleId}`);
//     handleClose();
//   };

//   const handleUnblockClick = (vehicleId) => {
//     if (!canUpdateInwardStock) {
//       showError('You do not have permission to unblock vehicles');
//       return;
//     }
//     setSelectedVehicleId(vehicleId);
//     setUnblockModalOpen(true);
//     handleClose();
//   };

//   const handleUnblockSubmit = async () => {
//     if (!canUpdateInwardStock) {
//       showError('You do not have permission to unblock vehicles');
//       return;
//     }

//     if (!unblockReason.trim()) {
//       showError('Please enter a reason for unblocking');
//       return;
//     }

//     setUnblockLoading(true);
//     try {
//       await axiosInstance.put(
//         `/vehicles/unblock-and-assign/${selectedVehicleId}`,
//         {
//           reason: unblockReason
//         }
//       );
      
//       showSuccess('Vehicle unblocked successfully!');

//       setUnblockReason('');
//       setUnblockModalOpen(false);
//       setSelectedVehicleId(null);
//       fetchData();
//     } catch (error) {
//       console.error('Error unblocking vehicle:', error);
//       showError(error.response?.data?.message || 'Failed to unblock vehicle');
//     } finally {
//       setUnblockLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!canDeleteInwardStock) {
//       showError('You do not have permission to delete vehicles');
//       return;
//     }

//     const result = await confirmDelete();
//     if (result.isConfirmed) {
//       try {
//         await axiosInstance.delete(`/vehicles/${id}`);
//         fetchData(); // Refresh the current page after delete
//         showSuccess();
//       } catch (error) {
//         console.log(error);
//         showError(error);
//       }
//     }
//   };

//   // Apply filter with location type support
//   const applyFilter = () => {
//     // Validate based on location type
//     if (filterLocationType === 'branch' && !filterBranchId) {
//       showError('Please select a branch');
//       return;
//     }
//     if (filterLocationType === 'godown' && !filterGodownId) {
//       showError('Please select a godown');
//       return;
//     }
    
//     if (filterType || (filterLocationType && (filterBranchId || filterGodownId))) {
//       setIsFilterApplied(true);
//       setFilterModalOpen(false);
//       // Reset to page 1 when applying filters
//       setPagination(prev => ({ ...prev, page: 1 }));
//       // fetchData will be triggered by useEffect dependency on filter states
//     } else {
//       showError('Please select type or location to apply filter');
//     }
//   };

//   // Clear filter including location type
//   const clearFilter = () => {
//     setFilterType('');
//     setFilterBranchId('');
//     setFilterLocationType('');
//     setFilterGodownId('');
//     setIsFilterApplied(false);
//     setPagination(prev => ({ ...prev, page: 1 }));
//   };

//   const addNewStock = () => {
//     if (!canCreateInwardStock) {
//       showError('You do not have permission to add new stock');
//       return;
//     }
//     navigate('/inward-stock');
//   };

//   // UPDATED: Handle Export Excel with location type support
//   const handleExportExcel = async () => {
//     if (!canExportInwardStock) {
//       showError('You do not have permission to export data');
//       return;
//     }

//     if (!selectedType) {
//       showError('Please select a type.');
//       return;
//     }

//     // Validate based on export location type
//     if (!exportLocationType) {
//       showError('Please select a location type.');
//       return;
//     }

//     if (exportLocationType === 'branch' && !selectedBranchId) {
//       showError('Please select a branch.');
//       return;
//     }

//     if (exportLocationType === 'godown' && !exportGodownId) {
//       showError('Please select a godown.');
//       return;
//     }

//     setExportLoading(true);
//     try {
//       // UPDATED: Build URL with location type params
//       let url = `/vehicles/export-excel?type=${selectedType}`;
      
//       if (exportLocationType === 'branch' && selectedBranchId) {
//         url += `&branch_id=${selectedBranchId}`;
//       } else if (exportLocationType === 'godown' && exportGodownId) {
//         url += `&godownLocation=${exportGodownId}`;
//       }

//       const response = await axiosInstance.get(
//         url,
//         {
//           responseType: 'blob'
//         }
//       );
//       const url2 = window.URL.createObjectURL(new Blob([response.data]));
//       const link = document.createElement('a');
//       link.href = url2;
//       link.setAttribute('download', `exported_data_${selectedType}.xlsx`);
//       document.body.appendChild(link);
//       link.click();
//       link.remove();
//       setCsvDialogOpen(false);
//       setSelectedType('');
//       setSelectedBranchId('');
//       setExportLocationType('');
//       setExportGodownId('');
//       showSuccess('Excel exported successfully!');
//     } catch (error) {
//       console.error('Excel export failed:', error);
//       showError('Failed to export Excel.');
//     } finally {
//       setExportLoading(false);
//     }
//   };

//   // Function to open Export Report modal
//   const handleOpenExportReport = () => {
//     if (!canExportReport) {
//       showError('You do not have permission to export reports');
//       return;
//     }
    
//     setExportReportModalOpen(true);
//     setExportReportError('');
//   };

//   const isVehicleBlocked = (status) => {
//     return status?.toLowerCase() === 'blocked';
//   };
  
//   const isVehicleBooked = (status) => {
//     return status?.toLowerCase() === 'booked';
//   };
  
//   const isVehicleBlockedOrBooked = (status) => {
//     return isVehicleBlocked(status) || isVehicleBooked(status);
//   };
  
//   const isVehicleFriz = (status) => {
//     return status?.toUpperCase() === 'FROZEN';
//   };

//   const handleAllocateClick = (vehicle) => {
//     if (!canUpdateInwardStock) {
//       showError('You do not have permission to allocate vehicles');
//       return;
//     }

//     const extractId = (item) => {
//       if (!item) return '';
//       if (typeof item === 'object') {
//         return item._id || item.id || '';
//       }
//       return item;
//     };

//     const vehicleDetails = {
//       vehicleId: vehicle._id || vehicle.id,
//       modelName: vehicle.modelName || '',
//       colorName: vehicle.color?.name || vehicle.color?.id || vehicle.color || '',
//       chassisNumber: vehicle.chassisNumber || '',
//       locationName: vehicle.unloadLocation?.name || vehicle.subdealerLocation?.name || '',
//       modelId: extractId(vehicle.model),
//       colorId: extractId(vehicle.color),
//       locationId: extractId(vehicle.unloadLocation || vehicle.subdealerLocation)
//     };
    
//     console.log('Vehicle details for allocation:', vehicleDetails);
    
//     setVehicleAllocationDetails(vehicleDetails);
//     setSelectedVehicleForAllocation(vehicle._id || vehicle.id);
//     setAllocateModalOpen(true);
//     handleClose();
//   };

//   if (loading && vehicles.length === 0) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <CSpinner color="primary" />
//       </div>
//     );
//   }

//   if (!canViewInwardStock) {
//     return (
//       <div className="alert alert-danger m-3" role="alert">
//         You do not have permission to view Inward Stock.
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

//   const startRecord = (pagination.page - 1) * pagination.limit + 1;
//   const endRecord = Math.min(pagination.page * pagination.limit, pagination.totalCount);

//   // Calculate displayed page numbers (max 5 pages shown)
//   let startPage = Math.max(1, pagination.page - 2);
//   let endPage = Math.min(pagination.totalPages, pagination.page + 2);
  
//   if (pagination.page <= 3) {
//     endPage = Math.min(5, pagination.totalPages);
//   }
  
//   if (pagination.page >= pagination.totalPages - 2) {
//     startPage = Math.max(1, pagination.totalPages - 4);
//   }
  
//   const displayedPages = [];
//   for (let i = startPage; i <= endPage; i++) {
//     displayedPages.push(i);
//   }

//   return (
//     <div>
//       <div className='title'>Inwarded Stock</div>
    
//       <CCard className='table-container mt-4'>
//         <CCardHeader className='card-header d-flex justify-content-between align-items-center'>
//           <div>
//             {canCreateInwardStock && (
//               <CButton 
//                 size="sm" 
//                 className="action-btn me-1"
//                 onClick={addNewStock}
//               >
//                 <CIcon icon={cilPlus} className='icon' /> New Stock
//               </CButton>
//             )}
            
//             <CButton 
//               size="sm" 
//               className="action-btn me-1"
//               onClick={() => setFilterModalOpen(true)}
//             >
//               <CIcon icon={cilSearch} className='icon' /> Filter
//             </CButton>
            
//             {isFilterApplied && (
//               <CButton 
//                 size="sm" 
//                 className="action-btn me-1"
//                 onClick={clearFilter}
//               >
//                 <CIcon icon={cilZoomOut} className='icon' /> Clear Filters
//               </CButton>
//             )}
           
//             {canCreateInwardStock && (
//               <CustomImportCSV />
//             )}

//             {/* Print QR Button */}
//             {canCreateInwardStock && (
//               <CButton 
//                 size="sm" 
//                 className="action-btn me-1"
//                 onClick={handleOpenPrintQR}
//               >
//                 <CIcon icon={cilPrint} className='icon' /> Print QR
//               </CButton>
//             )}

//             {/* Export Report Button */}
//             {canExportReport && (
//               <CButton 
//                 size="sm" 
//                 className="action-btn me-1"
//                 onClick={handleOpenExportReport}
//                 title="Export Stock Report"
//               >
//                 <CIcon icon={cilFile} className='icon' /> Export Report
//               </CButton>
//             )}
//           </div>
//         </CCardHeader>
        
//         <CCardBody>
//           <div className="d-flex justify-content-between mb-3 align-items-center">
//             <div className="d-flex align-items-center">
//               <CFormLabel className="mb-0 me-2">Rows per page:</CFormLabel>
//               <CFormSelect 
//                 value={pagination.limit} 
//                 onChange={(e) => handleLimitChange(e.target.value)}
//                 style={{ width: '80px' }}
//                 size="sm"
//               >
//                 {PAGE_SIZE_OPTIONS.map(option => (
//                   <option key={option} value={option}>{option}</option>
//                 ))}
//               </CFormSelect>
//             </div>
//             <div className='d-flex align-items-center'>
//               <CFormLabel className='mt-1 m-1'>Search:</CFormLabel>
//               <CFormInput
//                 type="text"
//                 className="d-inline-block square-search"
//                 value={searchTerm}
//                 onChange={(e) => handleSearch(e.target.value)}
//                 placeholder="Search by chassis, model..."
//                 style={{ width: '250px' }}
//               />
//             </div>
//           </div>

//           {loading && (
//             <div className="d-flex align-items-center py-2 text-muted" style={{ fontSize: '13px' }}>
//               <CSpinner size="sm" color="primary" className="me-2" /> Loading records…
//             </div>
//           )}

//           <div className="responsive-table-wrapper" style={{ opacity: loading ? 0.6 : 1, transition: 'opacity 0.2s' }}>
//             <CTable striped bordered hover className='responsive-table'>
//               <CTableHead>
//                 <CTableRow>
//                   <CTableHeaderCell>Sr.no</CTableHeaderCell>
//                   <CTableHeaderCell>Unload Location</CTableHeaderCell>
//                   <CTableHeaderCell>Inward Date</CTableHeaderCell>
//                   <CTableHeaderCell>Type</CTableHeaderCell>
//                   <CTableHeaderCell>Vehicle Model</CTableHeaderCell>
//                   <CTableHeaderCell>Color</CTableHeaderCell>
//                   <CTableHeaderCell>Chassis No</CTableHeaderCell>
//                   <CTableHeaderCell>QR Code</CTableHeaderCell>
//                   <CTableHeaderCell>Current Status</CTableHeaderCell>
//                   {(canUpdateInwardStock || canDeleteInwardStock || canViewInwardStock) && (
//                     <CTableHeaderCell>Action</CTableHeaderCell>
//                   )}
//                 </CTableRow>
//               </CTableHead>
//               <CTableBody>
//                 {vehicles.length === 0 && !loading ? (
//                   <CTableRow>
//                     <CTableDataCell 
//                       colSpan={(canUpdateInwardStock || canDeleteInwardStock || canViewInwardStock) ? "11" : "10"} 
//                       className="text-center"
//                     >
//                       {searchTerm ? `No results found for "${searchTerm}"` : 'No inward details available'}
//                     </CTableDataCell>
//                   </CTableRow>
//                 ) : (
//                   vehicles.map((vehicle, index) => {
//                     const vehicleId = vehicle._id || vehicle.id;
//                     const globalIndex = (pagination.page - 1) * pagination.limit + index + 1;
//                     return (
//                       <CTableRow key={vehicleId}>
//                         <CTableDataCell>{globalIndex}</CTableDataCell>
//                         <CTableDataCell>{vehicle.unloadLocation?.name || vehicle.subdealerLocation?.name}</CTableDataCell>
//                         <CTableDataCell>{formatDate(vehicle.createdAt)}</CTableDataCell>
//                         <CTableDataCell>{vehicle.type}</CTableDataCell>
//                         <CTableDataCell>{vehicle.modelName || ''}</CTableDataCell>
//                         <CTableDataCell>{vehicle.color?.name || vehicle.color?.id}</CTableDataCell>
//                         <CTableDataCell>{vehicle.chassisNumber}</CTableDataCell>
//                         <CTableDataCell>
//                           {vehicle.qrCode && (
//                             <a
//                               href={`${config.baseURL || ''}${vehicle.qrCode}`}
//                               target="_blank"
//                               rel="noopener noreferrer"
//                               style={{ display: 'inline-block' }}
//                             >
//                               <img
//                                 src={`${config.baseURL || ''}${vehicle.qrCode}`}
//                                 alt="QR Code"
//                                 style={{
//                                   maxWidth: '100px',
//                                   maxHeight: '50px',
//                                   objectFit: 'contain',
//                                   cursor: 'pointer'
//                                 }}
//                               />
//                             </a>
//                           )}
//                         </CTableDataCell>
//                         <CTableDataCell>
//                           <CBadge color={
//                             vehicle.status?.toLowerCase() === 'available' ? 'success' :
//                             vehicle.status?.toLowerCase() === 'blocked' ? 'danger' :
//                             vehicle.status?.toLowerCase() === 'booked' ? 'warning' :
//                             vehicle.status?.toLowerCase() === 'sold' ? 'secondary' :
//                             'warning'
//                           }>
//                             {vehicle.status}
//                           </CBadge>
//                         </CTableDataCell>
                        
//                         {(canUpdateInwardStock || canDeleteInwardStock || canViewInwardStock) && (
//                           <CTableDataCell>
//                             <CButton
//                               size="sm"
//                               className='option-button btn-sm'
//                               onClick={(event) => handleClick(event, vehicleId)}
//                               disabled={!canViewInwardStock && !canUpdateInwardStock && !canDeleteInwardStock}
//                             >
//                               <CIcon icon={cilSettings} />
//                               Options
//                             </CButton>
//                             <Menu 
//                               id={`action-menu-${vehicleId}`} 
//                               anchorEl={anchorEl} 
//                               open={menuId === vehicleId} 
//                               onClose={handleClose}
//                             >
//                               {/* Edit Option - Only for SUPERADMIN */}
//                               {isSuperAdmin && canUpdateInwardStock && (
//                                 <MenuItem onClick={() => handleEdit(vehicleId)}>
//                                   <CIcon icon={cilPencil} className="me-2" />
//                                   Edit
//                                 </MenuItem>
//                               )}
                              
//                               {/* Updated: Show Unblock for both Blocked and Booked status */}
//                               {canUpdateInwardStock && isVehicleBlockedOrBooked(vehicle.status) && (
//                                 <MenuItem onClick={() => handleUnblockClick(vehicleId)}>
//                                   <CIcon icon={cilLockUnlocked} className="me-2" />Unblock
//                                 </MenuItem>
//                               )}
                              
//                               {canUpdateInwardStock && isVehicleFriz(vehicle.status) && (
//                                 <MenuItem onClick={() => handleAllocateClick(vehicle)}>
//                                   <CIcon icon={cilShare} className="me-2" />Allocate
//                                 </MenuItem>
//                               )}
                              
//                               {canDeleteInwardStock && (
//                                 <MenuItem onClick={() => handleDelete(vehicleId)}>
//                                   <CIcon icon={cilTrash} className="me-2" />Delete
//                                 </MenuItem>
//                               )}
                              
//                               {canCreateInwardStock && (
//                                 <MenuItem onClick={() => handlePrintQR(vehicle)}>
//                                   <CIcon icon={cilPrint} className="me-2" />
//                                   Print QR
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

//           {/* Pagination Component */}
//           {pagination.totalCount > 0 && (
//             <div className="mt-4">
//               <div className="d-flex justify-content-between align-items-center mb-2">
//                 <span className="text-muted" style={{ fontSize: '13px' }}>
//                   {loading ? 'Loading…' : `Showing ${startRecord}–${endRecord} of ${pagination.totalCount} records`}
//                 </span>
//               </div>
              
//               {pagination.totalPages > 1 && (
//                 <CPagination align="center" aria-label="Page navigation example">
//                   {/* Previous Button */}
//                   <CPaginationItem 
//                     aria-label="Previous" 
//                     onClick={() => handlePageChange(pagination.page - 1)}
//                     disabled={pagination.page === 1 || loading}
//                     className={pagination.page === 1 ? 'disabled' : ''}
//                   >
//                     <CIcon icon={cilChevronLeft} />
//                   </CPaginationItem>
                  
//                   {/* First Page */}
//                   {pagination.page > 3 && pagination.totalPages > 5 && (
//                     <>
//                       <CPaginationItem 
//                         onClick={() => handlePageChange(1)}
//                         active={pagination.page === 1}
//                         disabled={loading}
//                       >
//                         1
//                       </CPaginationItem>
//                       {pagination.page > 4 && <CPaginationItem disabled>...</CPaginationItem>}
//                     </>
//                   )}
                  
//                   {/* Page Numbers */}
//                   {displayedPages.map(page => (
//                     <CPaginationItem 
//                       key={page}
//                       onClick={() => handlePageChange(page)}
//                       active={pagination.page === page}
//                       disabled={loading}
//                     >
//                       {page}
//                     </CPaginationItem>
//                   ))}
                  
//                   {/* Last Page */}
//                   {pagination.page < pagination.totalPages - 2 && pagination.totalPages > 5 && (
//                     <>
//                       {pagination.page < pagination.totalPages - 3 && <CPaginationItem disabled>...</CPaginationItem>}
//                       <CPaginationItem 
//                         onClick={() => handlePageChange(pagination.totalPages)}
//                         active={pagination.page === pagination.totalPages}
//                         disabled={loading}
//                       >
//                         {pagination.totalPages}
//                       </CPaginationItem>
//                     </>
//                   )}
                  
//                   {/* Next Button */}
//                   <CPaginationItem 
//                     aria-label="Next" 
//                     onClick={() => handlePageChange(pagination.page + 1)}
//                     disabled={pagination.page === pagination.totalPages || loading}
//                     className={pagination.page === pagination.totalPages ? 'disabled' : ''}
//                   >
//                     <CIcon icon={cilChevronRight} />
//                   </CPaginationItem>
//                 </CPagination>
//               )}
//             </div>
//           )}
//         </CCardBody>
//       </CCard>

//       {/* Unblock Modal */}
//       <CModal visible={unblockModalOpen} onClose={resetUnblockModal}>
//         <CModalHeader>
//           <CModalTitle>Unblock Vehicle</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="mb-3">
//             <label className="form-label">Reason for Unblocking<span className='required'>*</span></label>
//             <CFormTextarea
//               value={unblockReason}
//               onChange={(e) => setUnblockReason(e.target.value)}
//               rows={3}
//               required
//             />
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             color="secondary" 
//             onClick={resetUnblockModal}
//             disabled={unblockLoading}
//           >
//             Cancel
//           </CButton>
//           <CButton 
//             className='submit-button'
//             onClick={handleUnblockSubmit}
//             disabled={unblockLoading}
//           >
//             {unblockLoading ? (
//               <>
//                 <CSpinner size="sm" className="me-2" />
//                 Unblocking...
//               </>
//             ) : (
//               'Unblock Vehicle'
//             )}
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Filter Modal - with Location Type */}
//       <CModal visible={filterModalOpen} onClose={resetFilterModal}>
//         <CModalHeader>
//           <CModalTitle>Filter Vehicles</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="mb-3">
//             <label className="form-label">Type:</label>
//             <CFormSelect
//               value={filterType}
//               onChange={(e) => setFilterType(e.target.value)}
//             >
//               <option value="">-- All Types --</option>
//               <option value="EV">EV</option>
//               <option value="ICE">ICE</option>
//             </CFormSelect>
//           </div>

//           {/* Location Type Selection */}
//           <div className="mb-3">
//             <label className="form-label">Location Type:</label>
//             <CFormSelect
//               value={filterLocationType}
//               onChange={(e) => {
//                 setFilterLocationType(e.target.value);
//                 setFilterBranchId('');
//                 setFilterGodownId('');
//               }}
//             >
//               <option value="">-- All Locations --</option>
//               <option value="branch">Branch</option>
//               <option value="godown">Godown</option>
//             </CFormSelect>
//           </div>

//           {/* Branch Selection - shown when Branch is selected */}
//           {filterLocationType === 'branch' && (
//             <div className="mb-3">
//               <label className="form-label">Branch:</label>
//               <CFormSelect
//                 value={filterBranchId}
//                 onChange={(e) => setFilterBranchId(e.target.value)}
//               >
//                 <option value="">-- All Branches --</option>
//                 {branches.map((branch) => (
//                   <option key={branch._id} value={branch._id}>
//                     {branch.name}
//                   </option>
//                 ))}
//               </CFormSelect>
//             </div>
//           )}

//           {/* Godown Selection - shown when Godown is selected */}
//           {filterLocationType === 'godown' && (
//             <div className="mb-3">
//               <label className="form-label">Godown:</label>
//               <CFormSelect
//                 value={filterGodownId}
//                 onChange={(e) => setFilterGodownId(e.target.value)}
//                 disabled={loadingFilterGodowns}
//               >
//                 <option value="">-- All Godowns --</option>
//                 {filterGodowns.map((godown) => (
//                   <option key={godown._id} value={godown._id}>
//                     {godown.name}
//                     {godown.branchDetails?.name ? ` (${godown.branchDetails.name})` : ''}
//                   </option>
//                 ))}
//               </CFormSelect>
//               {loadingFilterGodowns && (
//                 <div className="mt-2">
//                   <CSpinner size="sm" className="me-1" />
//                   <small>Loading godowns...</small>
//                 </div>
//               )}
//             </div>
//           )}
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={resetFilterModal}>Cancel</CButton>
//           <CButton className='submit-button' onClick={applyFilter}>
//             Apply Filters
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Export Excel Modal - UPDATED with Location Type */}
//       <CModal visible={csvDialogOpen} onClose={resetExportModal}>
//         <CModalHeader>
//           <CModalTitle>Export Excel</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="mb-3">
//             <label className="form-label">Model Type:</label>
//             <CFormSelect
//               value={selectedType}
//               onChange={(e) => setSelectedType(e.target.value)}
//             >
//               <option value="">-- Select Model Type --</option>
//               <option value="EV">EV</option>
//               <option value="ICE">ICE</option>
//             </CFormSelect>
//           </div>

//           {/* NEW: Location Type Selection */}
//           <div className="mb-3">
//             <label className="form-label">Location Type:<span className='required'>*</span></label>
//             <CFormSelect
//               value={exportLocationType}
//               onChange={(e) => {
//                 setExportLocationType(e.target.value);
//                 setSelectedBranchId('');
//                 setExportGodownId('');
//               }}
//             >
//               <option value="">-- Select Location Type --</option>
//               <option value="branch">Branch</option>
//               <option value="godown">Godown</option>
//             </CFormSelect>
//           </div>

//           {/* Branch Selection - shown when Branch is selected */}
//           {exportLocationType === 'branch' && (
//             <div className="mb-3">
//               <label className="form-label">Branch:<span className='required'>*</span></label>
//               <CFormSelect
//                 value={selectedBranchId}
//                 onChange={(e) => setSelectedBranchId(e.target.value)}
//               >
//                 <option value="">-- Select Branch --</option>
//                 {branches.map((branch) => (
//                   <option key={branch._id} value={branch._id}>
//                     {branch.name}
//                   </option>
//                 ))}
//               </CFormSelect>
//             </div>
//           )}

//           {/* Godown Selection - shown when Godown is selected */}
//           {exportLocationType === 'godown' && (
//             <div className="mb-3">
//               <label className="form-label">Godown:<span className='required'>*</span></label>
//               <CFormSelect
//                 value={exportGodownId}
//                 onChange={(e) => setExportGodownId(e.target.value)}
//                 disabled={loadingExportGodowns}
//               >
//                 <option value="">-- Select Godown --</option>
//                 {exportGodowns.map((godown) => (
//                   <option key={godown._id} value={godown._id}>
//                     {godown.name}
//                     {godown.branchDetails?.name ? ` (${godown.branchDetails.name})` : ''}
//                   </option>
//                 ))}
//               </CFormSelect>
//               {loadingExportGodowns && (
//                 <div className="mt-2">
//                   <CSpinner size="sm" className="me-1" />
//                   <small>Loading godowns...</small>
//                 </div>
//               )}
//             </div>
//           )}
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             className='submit-button' 
//             onClick={handleExportExcel}
//             disabled={
//               !selectedType || 
//               !exportLocationType ||
//               (exportLocationType === 'branch' && !selectedBranchId) ||
//               (exportLocationType === 'godown' && !exportGodownId) ||
//               exportLoading
//             }
//           >
//             {exportLoading ? 'Exporting...' : 'Export'}
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Export Report Modal - Updated with Subdealer, Godown and All Territory options */}
//       <CModal alignment="center" visible={exportReportModalOpen} onClose={resetExportReportModal} size="lg">
//         <CModalHeader>
//           <CModalTitle>
//             <CIcon icon={cilFile} className="me-2" />
//             Export Stock Report
//           </CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           {exportReportError && (
//             <CAlert color="warning" className="mb-3">
//               {exportReportError}
//             </CAlert>
//           )}
          
//           <LocalizationProvider 
//             dateAdapter={AdapterDateFns} 
//             adapterLocale={enIN} 
//           />
          
//           {/* Model Type Selection */}
//           <div className="mb-3">
//             <label className="form-label">Model Type:</label>
//             <CFormSelect
//               value={selectedType}
//               onChange={(e) => {
//                 setSelectedType(e.target.value);
//                 setExportReportError('');
//               }}
//               disabled={!canExportReport}
//             >
//               <option value="">-- Select Model Type --</option>
//               <option value="EV">EV</option>
//               <option value="ICE">ICE</option>
//             </CFormSelect>
//           </div>

//           {/* Location Type Selection - Branch, Subdealer, Godown, or All Territory */}
//           <div className="mb-3">
//             <label className="form-label">Location Type:<span className='required'>*</span></label>
//             <CFormSelect
//               value={selectedLocationType}
//               onChange={(e) => {
//                 setSelectedLocationType(e.target.value);
//                 setSelectedReportBranchId('');
//                 setSelectedSubdealerId('');
//                 setSelectedGodownId('');
//                 setExportReportError('');
//               }}
//               disabled={!canExportReport}
//             >
//               <option value="">-- Select Location Type --</option>
//               <option value="branch">Branch</option>
//               <option value="subdealer">Subdealer</option>
//               <option value="godown">Godown</option>
//               <option value="both">All Territory</option>
//             </CFormSelect>
//           </div>

//           {/* Branch Selection - shown when Branch is selected */}
//           {selectedLocationType === 'branch' && (
//             <div className="mb-3">
//               <label className="form-label">Branch:<span className='required'>*</span></label>
//               <CFormSelect
//                 value={selectedReportBranchId}
//                 onChange={(e) => {
//                   setSelectedReportBranchId(e.target.value);
//                   setExportReportError('');
//                 }}
//                 disabled={!canExportReport}
//               >
//                 <option value="">-- Select Branch --</option>
//                 {hasAllBranchAccess && (
//                   <option value="all">All Branches</option>
//                 )}
//                 {branches.map((branch) => (
//                   <option key={branch._id} value={branch._id}>
//                     {branch.name}
//                   </option>
//                 ))}
//               </CFormSelect>
//             </div>
//           )}

//           {/* Subdealer Selection - shown when Subdealer is selected */}
//           {selectedLocationType === 'subdealer' && (
//             <div className="mb-3">
//               <label className="form-label">Subdealer:<span className='required'>*</span></label>
//               <CFormSelect
//                 value={selectedSubdealerId}
//                 onChange={(e) => {
//                   setSelectedSubdealerId(e.target.value);
//                   setExportReportError('');
//                 }}
//                 disabled={!canExportReport || loadingSubdealers}
//               >
//                 <option value="">-- Select Subdealer --</option>
//                 <option value="all">All Subdealers</option>
//                 {subdealers.map((subdealer) => (
//                   <option key={subdealer._id} value={subdealer._id}>
//                     {subdealer.name}
//                   </option>
//                 ))}
//               </CFormSelect>
//               {loadingSubdealers && (
//                 <div className="mt-2">
//                   <CSpinner size="sm" className="me-1" />
//                   <small>Loading subdealers...</small>
//                 </div>
//               )}
//             </div>
//           )}

//           {/* Godown Selection - shown when Godown is selected */}
//           {selectedLocationType === 'godown' && (
//             <div className="mb-3">
//               <label className="form-label">Godown:<span className='required'>*</span></label>
//               <CFormSelect
//                 value={selectedGodownId}
//                 onChange={(e) => {
//                   setSelectedGodownId(e.target.value);
//                   setExportReportError('');
//                 }}
//                 disabled={!canExportReport || loadingGodowns}
//               >
//                 <option value="">-- Select Godown --</option>
//                 <option value="all">All Godowns</option>
//                 {godowns.map((godown) => (
//                   <option key={godown._id} value={godown._id}>
//                     {godown.name}
//                     {godown.branchDetails?.name ? ` (${godown.branchDetails.name})` : ''}
//                   </option>
//                 ))}
//               </CFormSelect>
//               {loadingGodowns && (
//                 <div className="mt-2">
//                   <CSpinner size="sm" className="me-1" />
//                   <small>Loading godowns...</small>
//                 </div>
//               )}
//             </div>
//           )}

//           {/* Helpful message when All Territory is selected */}
//           {selectedLocationType === 'both' && (
//             <div className="alert alert-info mb-3">
//               <CIcon icon={cilInfo} className="me-2" />
//               Exporting stock report for all territories (Branches + Subdealers + Godowns combined)
//             </div>
//           )}
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             color="secondary" 
//             onClick={resetExportReportModal}
//             disabled={exportReportLoading}
//           >
//             Cancel
//           </CButton>
//           <CButton 
//             className="submit-button"
//             onClick={handleExportReport}
//             disabled={
//               !selectedType || 
//               !selectedLocationType ||
//               (selectedLocationType === 'branch' && !selectedReportBranchId) ||
//               (selectedLocationType === 'subdealer' && !selectedSubdealerId) ||
//               (selectedLocationType === 'godown' && !selectedGodownId) ||
//               !canExportReport || 
//               exportReportLoading
//             }
//           >
//             {exportReportLoading ? (
//               <>
//                 <CSpinner size="sm" className="me-2" />
//                 Exporting...
//               </>
//             ) : 'Export Report'}
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Import Response Modal */}
//       <ImportResponseModal />

//       {/* Print QR Selection Modal */}
//       <CModal visible={printQrModalOpen} onClose={resetPrintQRModal} size="lg">
//         <CModalHeader>
//           <CModalTitle>Select Chassis Numbers for QR Printing</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="mb-3">
//             <div className="d-flex justify-content-between align-items-center mb-3">
//               <div>
//                 <span className="badge bg-primary">Selected: {selectedChassisNumbers.length}/9</span>
//                 <small className="text-muted ms-2">(Maximum 9 chassis numbers allowed)</small>
//               </div>
//               <div>
//                 <CButton size="sm" className="me-2" onClick={selectAllChassis}>
//                   <CIcon icon={cilCheck} className="me-1" /> Select All (Max 9)
//                 </CButton>
//                 <CButton size="sm" color="secondary" onClick={clearAllSelections}>
//                   <CIcon icon={cilX} className="me-1" /> Clear All
//                 </CButton>
//               </div>
//             </div>
            
//             {availableChassisNumbers.length === 0 ? (
//               <div className="alert alert-info">
//                 No chassis numbers available for selection.
//               </div>
//             ) : (
//               <div className="chassis-selection-grid" style={{
//                 display: 'grid',
//                 gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
//                 gap: '10px',
//                 maxHeight: '400px',
//                 overflowY: 'auto',
//                 padding: '10px',
//                 border: '1px solid #dee2e6',
//                 borderRadius: '5px'
//               }}>
//                 {availableChassisNumbers.map((item, index) => (
//                   <div 
//                     key={index} 
//                     className={`chassis-item p-3 border rounded ${item.selected ? 'border-primary bg-light' : ''}`}
//                     style={{ cursor: 'pointer' }}
//                     onClick={() => toggleChassisSelection(item.chassisNumber)}
//                   >
//                     <div className="d-flex align-items-center">
//                       <CFormCheck
//                         checked={item.selected}
//                         onChange={() => toggleChassisSelection(item.chassisNumber)}
//                         className="me-2"
//                       />
//                       <div>
//                         <div className="fw-bold">{item.chassisNumber}</div>
//                         <small className="text-muted">{item.modelName}</small>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={resetPrintQRModal}>
//             Cancel
//           </CButton>
//           <CButton 
//             className='submit-button' 
//             onClick={handleProceedToQRPreview}
//             disabled={selectedChassisNumbers.length === 0}
//           >
//             Next <CIcon icon={cilPrint} className="ms-1" />
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* QR Preview and Print Modal */}
//       <CModal visible={qrChassisModalOpen} onClose={resetQRPreviewModal} fullscreen>
//         <CModalHeader>
//           <CModalTitle>QR Codes Preview ({qrPreviewData.length} items)</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           {qrLoading ? (
//             <div className="text-center py-5">
//               <CSpinner color="primary" />
//               <p className="mt-3">Loading QR codes...</p>
//             </div>
//           ) : (
//             <div className="qr-preview-container">
//               <div className="qr-grid" style={{
//                 display: 'grid',
//                 gridTemplateColumns: 'repeat(3, 1fr)',
//                 gap: '20px',
//                 marginBottom: '20px'
//               }}>
//                 {qrPreviewData.map((vehicle, index) => {
//                   const qrUrl = vehicle.qrCode ? `${config.baseURL || ''}${vehicle.qrCode}` : '';
//                   return (
//                     <div key={index} className="qr-preview-item text-center p-3 border rounded">
//                       {qrUrl ? (
//                         <img 
//                           src={qrUrl} 
//                           alt="QR Code" 
//                           style={{
//                             width: '150px',
//                             height: '150px',
//                             objectFit: 'contain',
//                             marginBottom: '10px'
//                           }}
//                         />
//                       ) : (
//                         <div className="d-flex align-items-center justify-content-center" style={{
//                           width: '150px',
//                           height: '150px',
//                           backgroundColor: '#f8f9fa',
//                           margin: '0 auto 10px',
//                           border: '1px dashed #dee2e6'
//                         }}>
//                           <span className="text-muted">No QR</span>
//                         </div>
//                       )}
//                       <div className="fw-bold text-truncate">{vehicle.chassisNumber}</div>
//                       <small className="text-muted">{vehicle.modelName || ''}</small>
//                     </div>
//                   );
//                 })}
//               </div>
              
//               {/* Fill remaining slots if less than 9 */}
//               {qrPreviewData.length < 9 && (
//                 <div className="alert alert-info">
//                   <CIcon icon={cilPrint} className="me-2" />
//                   Preview shows {qrPreviewData.length} QR codes. You can add up to {9 - qrPreviewData.length} more.
//                 </div>
//               )}
//             </div>
//           )}
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={resetQRPreviewModal}>
//             Cancel
//           </CButton>
//           <CButton 
//             color="secondary" 
//             onClick={() => {
//               resetQRPreviewModal();
//               setPrintQrModalOpen(true);
//             }}
//           >
//             <CIcon icon={cilSettings} className="me-1" /> Change Selection
//           </CButton>
//           <CButton 
//             className='submit-button' 
//             onClick={handlePrintQRs}
//             disabled={qrPreviewData.length === 0}
//           >
//             <CIcon icon={cilPrint} className="me-1" /> Print QR Codes
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       <AllocateVehicleModal
//         vehicleId={selectedVehicleForAllocation}
//         visible={allocateModalOpen}
//         onClose={() => {
//           setAllocateModalOpen(false);
//           setVehicleAllocationDetails(null);
//         }}
//         onSuccess={() => {
//           fetchData(); 
//           setAllocateModalOpen(false);
//         }}
//         vehicleDetails={vehicleAllocationDetails}
//       />
//     </div>
//   );
// };

// export default StockList;







// import '../../css/table.css';
// import {
//   React,
//   useState,
//   useEffect,
//   Link,
//   Menu,
//   MenuItem,
//   getDefaultSearchFields,
//   useTableFilter,
//   confirmDelete,
//   showError,
//   showSuccess,
//   axiosInstance
// } from '../../utils/tableImports';
// import '../../css/importCsv.css';
// import '../../css/form.css';
// import ImportInwardCSV from '../../views/csv/ImportInwardCSV';
// import { 
//   hasSafePagePermission,
//   MODULES, 
//   PAGES,
//   ACTIONS,
//   canViewPage,
//   canCreateInPage,
//   canUpdateInPage,
//   canDeleteInPage 
// } from '../../utils/modulePermissions';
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
//   CBadge,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CFormSelect,
//   CFormTextarea,
//   CFormCheck,
//   CAlert,
//   CAccordion,
//   CAccordionItem,
//   CAccordionHeader,
//   CAccordionBody,
//   CPagination,
//   CPaginationItem
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilPlus, cilSearch, cilSettings, cilPencil, cilTrash, cilCloudDownload, cilZoomOut, cilLockUnlocked, cilShare, cilPrint, cilCheck, cilX, cilInfo, cilWarning, cilCheckCircle, cilFile, cilChevronLeft, cilChevronRight } from '@coreui/icons';
// import { useNavigate } from 'react-router-dom';
// import config from '../../config';
// import { useAuth } from '../../context/AuthContext';
// import AllocateVehicleModal from './AllocateVehicleModal';
// import tvsLogo from '../../assets/images/logo1.png';

// // Import date picker components
// import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// import TextField from '@mui/material/TextField';
// import { enIN } from 'date-fns/locale';
// import { useRef } from 'react';

// const PAGE_SIZE_OPTIONS = [25, 50, 100];
// const DEFAULT_LIMIT = 100;

// const StockList = () => {
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [menuId, setMenuId] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
  
//   // Server-side state
//   const [vehicles, setVehicles] = useState([]);
//   const [pagination, setPagination] = useState({
//     page: 1,
//     limit: DEFAULT_LIMIT,
//     totalCount: 0,
//     totalPages: 1,
//     hasNextPage: false,
//     hasPrevPage: false
//   });
  
//   // Search state - separate from UI to prevent unnecessary re-renders
//   const [searchTerm, setSearchTerm] = useState('');
//   // Debounce timer ref
//   const searchTimer = useRef(null);
  
//   const [branches, setBranches] = useState([]);
//   const [filterModalOpen, setFilterModalOpen] = useState(false);
//   const [filterType, setFilterType] = useState('');
//   const [filterBranchId, setFilterBranchId] = useState('');
//   const [isFilterApplied, setIsFilterApplied] = useState(false);
//   const [exportLoading, setExportLoading] = useState(false);

//   // Filter location type states (APPLIED)
//   const [filterLocationType, setFilterLocationType] = useState(''); // 'branch' or 'godown'
//   const [filterGodownId, setFilterGodownId] = useState('');
//   const [filterGodowns, setFilterGodowns] = useState([]);
//   const [loadingFilterGodowns, setLoadingFilterGodowns] = useState(false);

//   // NEW: PENDING filter states (used inside the modal, only committed on Apply)
//   const [pendingFilterType, setPendingFilterType] = useState('');
//   const [pendingFilterLocationType, setPendingFilterLocationType] = useState('');
//   const [pendingFilterBranchId, setPendingFilterBranchId] = useState('');
//   const [pendingFilterGodownId, setPendingFilterGodownId] = useState('');

//   const [unblockModalOpen, setUnblockModalOpen] = useState(false);
//   const [selectedVehicleId, setSelectedVehicleId] = useState(null);
//   const [unblockReason, setUnblockReason] = useState('');
//   const [unblockLoading, setUnblockLoading] = useState(false);
//   const [allocateModalOpen, setAllocateModalOpen] = useState(false);
//   const [selectedVehicleForAllocation, setSelectedVehicleForAllocation] = useState(null);
//   const [vehicleAllocationDetails, setVehicleAllocationDetails] = useState(null);

//   // New states for Print QR functionality
//   const [printQrModalOpen, setPrintQrModalOpen] = useState(false);
//   const [qrChassisModalOpen, setQrChassisModalOpen] = useState(false);
//   const [selectedChassisNumbers, setSelectedChassisNumbers] = useState([]);
//   const [availableChassisNumbers, setAvailableChassisNumbers] = useState([]);
//   const [qrPreviewData, setQrPreviewData] = useState([]);
//   const [qrLoading, setQrLoading] = useState(false);
//   const [csvDialogOpen, setCsvDialogOpen] = useState(false);
//   const [selectedBranchId, setSelectedBranchId] = useState('');

//   // NEW: Export Excel location type states
//   const [exportLocationType, setExportLocationType] = useState(''); // 'branch' or 'godown'
//   const [exportGodownId, setExportGodownId] = useState('');
//   const [exportGodowns, setExportGodowns] = useState([]);
//   const [loadingExportGodowns, setLoadingExportGodowns] = useState(false);

//   // New state for import response modal
//   const [importResponseModalOpen, setImportResponseModalOpen] = useState(false);
//   const [importResponse, setImportResponse] = useState(null);
//   const [importLoading, setImportLoading] = useState(false);

//   // NEW: Import location type states
//   const [importLocationType, setImportLocationType] = useState(''); // 'branch' or 'godown'
//   const [importGodownId, setImportGodownId] = useState('');
//   const [importGodowns, setImportGodowns] = useState([]);
//   const [loadingImportGodowns, setLoadingImportGodowns] = useState(false);

//   // States for Export Report functionality
//   const [exportReportModalOpen, setExportReportModalOpen] = useState(false);
//   const [startDate, setStartDate] = useState(null);
//   const [endDate, setEndDate] = useState(null);
//   const [selectedReportBranchId, setSelectedReportBranchId] = useState('');
//   const [selectedType, setSelectedType] = useState('');
//   const [exportReportError, setExportReportError] = useState('');
//   const [exportReportLoading, setExportReportLoading] = useState(false);
  
//   // New states for Subdealer functionality in Export Report
//   const [selectedLocationType, setSelectedLocationType] = useState(''); // 'branch', 'subdealer', 'godown', or 'both'
//   const [selectedSubdealerId, setSelectedSubdealerId] = useState('');
//   const [subdealers, setSubdealers] = useState([]);
//   const [loadingSubdealers, setLoadingSubdealers] = useState(false);

//   // New states for Godown functionality in Export Report
//   const [selectedGodownId, setSelectedGodownId] = useState('');
//   const [godowns, setGodowns] = useState([]);
//   const [loadingGodowns, setLoadingGodowns] = useState(false);

//   const { permissions = [], user } = useAuth();
//   const hasAllBranchAccess = user?.branchAccess === "ALL";
//   const navigate = useNavigate();

//   // Check if user is SUPERADMIN - using both methods for safety
//   const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
//   const userRole = localStorage.getItem('userRole') || 
//                    (storedUser.roles?.[0]?.name || '').toUpperCase();
  
//   // Check if user is SUPERADMIN from API response
//   const isSuperAdminFromRoles = storedUser.roles?.some(role => role.name === 'SUPERADMIN') || false;
//   const isSuperAdmin = userRole === 'SUPERADMIN' || 
//                        storedUser.is_superadmin === true ||
//                        isSuperAdminFromRoles;

//   const formatDate = (dateString) => {
//     if (!dateString) return '';
    
//     try {
//       const date = new Date(dateString);
//       if (isNaN(date.getTime())) return '';
      
//       const day = String(date.getDate()).padStart(2, '0');
//       const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
//       const year = date.getFullYear();
      
//       return `${day}-${month}-${year}`;
//     } catch (error) {
//       console.error('Error formatting date:', error);
//       return '';
//     }
//   };

//   // Format date to YYYY-MM-DD for API
//   const formatDateForAPI = (date) => {
//     if (!date) return '';
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const day = String(date.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   // Page-level permission checks for Inward Stock page under Purchase module
//   const hasInwardStockView = hasSafePagePermission(
//     permissions, 
//     MODULES.PURCHASE, 
//     PAGES.PURCHASE.INWARD_STOCK, 
//     ACTIONS.VIEW
//   );
  
//   const hasInwardStockCreate = hasSafePagePermission(
//     permissions, 
//     MODULES.PURCHASE, 
//     PAGES.PURCHASE.INWARD_STOCK, 
//     ACTIONS.CREATE
//   );
  
//   const hasInwardStockUpdate = hasSafePagePermission(
//     permissions, 
//     MODULES.PURCHASE, 
//     PAGES.PURCHASE.INWARD_STOCK, 
//     ACTIONS.UPDATE
//   );
  
//   const hasInwardStockDelete = hasSafePagePermission(
//     permissions, 
//     MODULES.PURCHASE, 
//     PAGES.PURCHASE.INWARD_STOCK, 
//     ACTIONS.DELETE
//   );

//   // Using convenience functions for cleaner code
//   const canViewInwardStock = canViewPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
//   const canCreateInwardStock = canCreateInPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
//   const canUpdateInwardStock = canUpdateInPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
//   const canDeleteInwardStock = canDeleteInPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
  
//   // For export, you might need a specific permission or use CREATE permission
//   const canExportInwardStock = hasInwardStockCreate || canCreateInwardStock;
//   const canExportReport = canCreateInwardStock; // Using CREATE permission for report export

//   useEffect(() => {
//     if (!canViewInwardStock) {
//       showError('You do not have permission to view Inward Stock');
//       navigate('/dashboard');
//       return;
//     }
    
//     fetchBranches();
//   }, []);

//   // Initial data fetch
//   useEffect(() => {
//     if (canViewInwardStock) {
//       fetchData();
//     }
//   }, [pagination.page, pagination.limit, filterType, filterBranchId, filterLocationType, filterGodownId]);

//   // Debounced search
//   useEffect(() => {
//     if (!canViewInwardStock) return;
    
//     // Clear previous timer
//     if (searchTimer.current) {
//       clearTimeout(searchTimer.current);
//     }
    
//     // Set new timer
//     searchTimer.current = setTimeout(() => {
//       // Reset to page 1 when searching
//       setPagination(prev => ({ ...prev, page: 1 }));
//       fetchData(1, pagination.limit, searchTerm);
//     }, 500);
    
//     // Cleanup
//     return () => {
//       if (searchTimer.current) {
//         clearTimeout(searchTimer.current);
//       }
//     };
//   }, [searchTerm]);

//   // Fetch subdealers when location type changes to subdealer
//   useEffect(() => {
//     if (selectedLocationType === 'subdealer') {
//       fetchSubdealers();
//     }
//   }, [selectedLocationType]);

//   // Fetch godowns when location type changes to godown (Export Report)
//   useEffect(() => {
//     if (selectedLocationType === 'godown') {
//       fetchGodowns();
//     }
//   }, [selectedLocationType]);

//   // Fetch godowns for filter when filter location type changes to godown (APPLIED state)
//   useEffect(() => {
//     if (filterLocationType === 'godown') {
//       fetchFilterGodowns();
//     }
//   }, [filterLocationType]);

//   // NEW: Fetch godowns when PENDING filter location type changes to godown (modal)
//   useEffect(() => {
//     if (pendingFilterLocationType === 'godown' && filterGodowns.length === 0) {
//       fetchFilterGodowns();
//     }
//   }, [pendingFilterLocationType]);

//   // NEW: Fetch godowns for export excel when export location type changes to godown
//   useEffect(() => {
//     if (exportLocationType === 'godown') {
//       fetchExportGodowns();
//     }
//   }, [exportLocationType]);

//   // NEW: Fetch godowns for import excel when import location type changes to godown
//   useEffect(() => {
//     if (importLocationType === 'godown') {
//       fetchImportGodowns();
//     }
//   }, [importLocationType]);

//   const fetchData = async (page = pagination.page, limit = pagination.limit, search = searchTerm) => {
//     try {
//       setLoading(true);
      
//       // Build URL with query parameters
//       const params = new URLSearchParams();
//       params.append('page', page);
//       params.append('limit', limit);
      
//       // Apply search if provided
//       if (search && search.trim()) {
//         params.append('search', search.trim());
//       }
      
//       // Apply type filter if provided
//       if (filterType) {
//         params.append('type', filterType);
//       }
      
//       // Apply location filters based on location type (APPLIED state only)
//       if (filterLocationType === 'branch' && filterBranchId) {
//         params.append('locationType', 'branch');
//         params.append('location', filterBranchId);
//       } else if (filterLocationType === 'godown' && filterGodownId) {
//         params.append('locationType', 'godown');
//         params.append('godownLocation', filterGodownId);
//       }
      
//       const url = `/vehicles?${params.toString()}`;
      
//       const response = await axiosInstance.get(url);
      
//       // Filter out sold vehicles from the response
//       const nonSoldVehicles = response.data.data.vehicles.filter(
//         (vehicle) => vehicle.status !== 'sold' && vehicle.status !== 'Sold' && vehicle.status !== 'SOLD'
//       );
      
//       setVehicles(nonSoldVehicles);
//       setPagination({
//         page: response.data.data.pagination.page,
//         limit: response.data.data.pagination.limit,
//         totalCount: response.data.data.pagination.totalCount,
//         totalPages: response.data.data.pagination.totalPages,
//         hasNextPage: response.data.data.pagination.hasNextPage,
//         hasPrevPage: response.data.data.pagination.hasPrevPage
//       });
      
//       setError(null);
//     } catch (error) {
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchBranches = async () => {
//     try {
//       const response = await axiosInstance.get('/branches');
//       setBranches(response.data.data || []);
//     } catch (error) {
//       console.log('Error fetching branches', error);
//     }
//   };

//   const fetchSubdealers = async () => {
//     setLoadingSubdealers(true);
//     try {
//       const response = await axiosInstance.get('/subdealers');
//       // Extract subdealers from response
//       let subdealersList = response.data?.data?.subdealers || [];
//       setSubdealers(subdealersList);
//     } catch (error) {
//       console.error('Error fetching subdealers:', error);
//       showError('Failed to fetch subdealers');
//       setSubdealers([]);
//     } finally {
//       setLoadingSubdealers(false);
//     }
//   };

//   const fetchGodowns = async () => {
//     setLoadingGodowns(true);
//     try {
//       const response = await axiosInstance.get('/godowns');
//       // Extract godowns from response - the API returns data directly in response.data.data
//       let godownsList = response.data?.data || [];
//       setGodowns(godownsList);
//     } catch (error) {
//       console.error('Error fetching godowns:', error);
//       showError('Failed to fetch godowns');
//       setGodowns([]);
//     } finally {
//       setLoadingGodowns(false);
//     }
//   };

//   // Fetch godowns for filter modal
//   const fetchFilterGodowns = async () => {
//     setLoadingFilterGodowns(true);
//     try {
//       const response = await axiosInstance.get('/godowns');
//       let godownsList = response.data?.data || [];
//       setFilterGodowns(godownsList);
//     } catch (error) {
//       console.error('Error fetching godowns for filter:', error);
//       showError('Failed to fetch godowns');
//       setFilterGodowns([]);
//     } finally {
//       setLoadingFilterGodowns(false);
//     }
//   };

//   // NEW: Fetch godowns for export excel modal
//   const fetchExportGodowns = async () => {
//     setLoadingExportGodowns(true);
//     try {
//       const response = await axiosInstance.get('/godowns');
//       let godownsList = response.data?.data || [];
//       setExportGodowns(godownsList);
//     } catch (error) {
//       console.error('Error fetching godowns for export:', error);
//       showError('Failed to fetch godowns');
//       setExportGodowns([]);
//     } finally {
//       setLoadingExportGodowns(false);
//     }
//   };

//   // NEW: Fetch godowns for import excel modal
//   const fetchImportGodowns = async () => {
//     setLoadingImportGodowns(true);
//     try {
//       const response = await axiosInstance.get('/godowns');
//       let godownsList = response.data?.data || [];
//       setImportGodowns(godownsList);
//     } catch (error) {
//       console.error('Error fetching godowns for import:', error);
//       showError('Failed to fetch godowns');
//       setImportGodowns([]);
//     } finally {
//       setLoadingImportGodowns(false);
//     }
//   };

//   // Handle page change
//   const handlePageChange = (newPage) => {
//     if (newPage < 1 || newPage > pagination.totalPages) return;
    
//     setPagination(prev => ({ ...prev, page: newPage }));
//     // Scroll to top when page changes
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   // Handle rows per page change
//   const handleLimitChange = (newLimit) => {
//     setPagination(prev => ({ 
//       ...prev, 
//       limit: parseInt(newLimit, 10),
//       page: 1 // Reset to first page when changing limit
//     }));
//   };

//   // Handle search input
//   const handleSearch = (value) => {
//     setSearchTerm(value);
//   };

//   // Modified handleImportSuccess function to show response modal
//   const handleImportSuccess = (response) => {
//     if (!canCreateInwardStock) {
//       showError('You do not have permission to import vehicles');
//       return;
//     }
    
//     // Set import response and show modal
//     setImportResponse(response);
//     setImportResponseModalOpen(true);
    
//     // Refresh data if any vehicles were imported or updated
//     if (response?.data?.imported > 0 || response?.data?.updated > 0) {
//       fetchData();
//     }
//   };

//   // Reset functions
//   const resetExportModal = () => {
//     setSelectedType('');
//     setSelectedBranchId('');
//     setExportLocationType(''); // NEW
//     setExportGodownId(''); // NEW
//     setCsvDialogOpen(false);
//   };

//   const resetFilterModal = () => {
//     // Only reset PENDING states, not applied ones
//     setPendingFilterType(filterType);
//     setPendingFilterLocationType(filterLocationType);
//     setPendingFilterBranchId(filterBranchId);
//     setPendingFilterGodownId(filterGodownId);
//     setFilterModalOpen(false);
//   };

//   // NEW: Open filter modal and seed PENDING from applied
//   const openFilterModal = () => {
//     setPendingFilterType(filterType);
//     setPendingFilterLocationType(filterLocationType);
//     setPendingFilterBranchId(filterBranchId);
//     setPendingFilterGodownId(filterGodownId);
//     setFilterModalOpen(true);
//   };

//   const resetUnblockModal = () => {
//     setUnblockReason('');
//     setSelectedVehicleId(null);
//     setUnblockModalOpen(false);
//   };

//   // Reset Print QR modal
//   const resetPrintQRModal = () => {
//     setPrintQrModalOpen(false);
//     setAvailableChassisNumbers([]);
//     setSelectedChassisNumbers([]);
//   };

//   // Reset QR Preview modal
//   const resetQRPreviewModal = () => {
//     setQrChassisModalOpen(false);
//     setQrPreviewData([]);
//   };

//   // Reset Import Response modal
//   const resetImportResponseModal = () => {
//     setImportResponse(null);
//     setImportResponseModalOpen(false);
//     // NEW: Reset import location type states
//     setImportLocationType('');
//     setImportGodownId('');
//   };

//   // Reset Export Report modal
//   const resetExportReportModal = () => {
//     setSelectedReportBranchId('');
//     setSelectedSubdealerId('');
//     setSelectedGodownId('');
//     setSelectedLocationType('');
//     setSelectedType('');
//     setExportReportError('');
//     setExportReportModalOpen(false);
//   };

//   // Handle Export Report
//   const handleExportReport = async () => {
//     if (!canExportReport) {
//       showError('You do not have permission to export reports');
//       return;
//     }
    
//     // Clear previous errors
//     setExportReportError('');
    
//     // Validate based on location type
//     if (!selectedLocationType) {
//       setExportReportError('Please select a location type (Branch, Subdealer, Godown, or All Territory)');
//       return;
//     }
    
//     // For Branch selection - require branch selection (unless All Branches is selected)
//     if (selectedLocationType === 'branch' && !selectedReportBranchId) {
//       setExportReportError('Please select a branch');
//       return;
//     }
    
//     // For Subdealer selection - require subdealer selection (unless All Subdealers is selected)
//     if (selectedLocationType === 'subdealer' && !selectedSubdealerId) {
//       setExportReportError('Please select a subdealer');
//       return;
//     }
    
//     // For Godown selection - require godown selection (unless All Godowns is selected)
//     if (selectedLocationType === 'godown' && !selectedGodownId) {
//       setExportReportError('Please select a godown');
//       return;
//     }
    
//     // For "both" (All Territory) - no additional validation needed
//     if (selectedLocationType === 'both') {
//       // No additional validation required for All Territory
//     }

//     if (!selectedType) {
//       setExportReportError('Please select a model type');
//       return;
//     }

//     try {
//       setExportReportLoading(true);
      
//       // Build query parameters for the stock report API
//       const params = new URLSearchParams({
//         modelType: selectedType,
//         format: 'excel',
//         locationType: selectedLocationType // This will be 'branch', 'subdealer', 'godown', or 'both'
//       });
      
//       // Add appropriate parameters based on location type
//       if (selectedLocationType === 'branch') {
//         params.append('branchId', selectedReportBranchId);
//       } else if (selectedLocationType === 'subdealer') {
//         // Only add subdealerId if not "all" (all subdealers)
//         if (selectedSubdealerId !== 'all') {
//           params.append('subdealerId', selectedSubdealerId);
//         }
//       } else if (selectedLocationType === 'godown') {
//         // Only add godownId if not "all" (all godowns)
//         if (selectedGodownId !== 'all') {
//           params.append('godownId', selectedGodownId);
//         }
//       } else if (selectedLocationType === 'both') {
//         // For All Territory, we don't add branchId, subdealerId or godownId
//         // The API will fetch data from all branches, subdealers, and godowns
//       }
      
//       const response = await axiosInstance.get(
//         `/reports/stock/current?${params.toString()}`,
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
//           setExportReportError(errorData.message);
//           showError(errorData.message);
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
      
//       // Generate filename based on location type
//       let locationName = '';
//       if (selectedLocationType === 'branch') {
//         const selectedBranch = branches.find(b => b._id === selectedReportBranchId);
//         locationName = selectedBranch?.name || (selectedReportBranchId === 'all' ? 'All_Branches' : 'Branch');
//       } else if (selectedLocationType === 'subdealer') {
//         if (selectedSubdealerId === 'all') {
//           locationName = 'All_Subdealers';
//         } else {
//           const selectedSubdealer = subdealers.find(s => s._id === selectedSubdealerId);
//           locationName = selectedSubdealer?.name || 'Subdealer';
//         }
//       } else if (selectedLocationType === 'godown') {
//         if (selectedGodownId === 'all') {
//           locationName = 'All_Godowns';
//         } else {
//           const selectedGodown = godowns.find(g => g._id === selectedGodownId);
//           locationName = selectedGodown?.name || 'Godown';
//         }
//       } else if (selectedLocationType === 'both') {
//         locationName = 'All_Territory';
//       }
      
//       const fileName = `Stock_Report_${locationName}_${selectedType}_${new Date().toLocaleDateString()}.xlsx`;
//       link.setAttribute('download', fileName);
      
//       document.body.appendChild(link);
//       link.click();
//       link.remove();
      
//       window.URL.revokeObjectURL(url);

//       resetExportReportModal();
//       showSuccess('Stock report exported successfully!');
      
//     } catch (error) {
//       console.error('Error exporting stock report:', error);
      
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
//             setExportReportError(errorData.message);
//             showError(errorData.message);
//           }
//         } catch (parseError) {
//           console.error('Error parsing error response:', parseError);
//           setExportReportError('Failed to export stock report');
//           showError('Failed to export stock report');
//         }
//       } else if (error.response?.data?.message) {
//         // Regular error with message in response
//         setExportReportError(error.response.data.message);
//         showError(error.response.data.message);
//       } else if (error.message) {
//         // Network or other errors
//         setExportReportError(error.message);
//         showError(error.message);
//       } else {
//         setExportReportError('Failed to export stock report');
//         showError('Failed to export stock report');
//       }
      
//     } finally {
//       setExportReportLoading(false);
//     }
//   };

//   // Custom Import CSV component with response handling
//   const CustomImportCSV = () => {
//     const [selectedFile, setSelectedFile] = useState(null);
//     const [importType, setImportType] = useState('ICE');
//     const [importBranchId, setImportBranchId] = useState('');

//     const handleFileChange = (e) => {
//       setSelectedFile(e.target.files[0]);
//     };

//     // UPDATED: Handle import with location type support
//     const handleImport = async () => {
//       if (!selectedFile) {
//         showError('Please select a file');
//         return;
//       }

//       // Validate based on import location type
//       if (!importLocationType) {
//         showError('Please select a location type');
//         return;
//       }

//       if (importLocationType === 'branch' && !importBranchId) {
//         showError('Please select a branch');
//         return;
//       }

//       if (importLocationType === 'godown' && !importGodownId) {
//         showError('Please select a godown');
//         return;
//       }

//       const formData = new FormData();
//       formData.append('file', selectedFile);

//       setImportLoading(true);
//       try {
//         // UPDATED: Build URL with location type params
//         let url = `/vehicles/import-excel?type=${importType}`;
        
//         if (importLocationType === 'branch' && importBranchId) {
//           url += `&branch_id=${importBranchId}`;
//         } else if (importLocationType === 'godown' && importGodownId) {
//           url += `&godownLocation=${importGodownId}`;
//         }

//         const response = await axiosInstance.post(
//           url,
//           formData,
//           {
//             headers: {
//               'Content-Type': 'multipart/form-data',
//             },
//           }
//         );
        
//         // Call the success handler with the response
//         handleImportSuccess(response.data);
        
//         // Reset file input
//         setSelectedFile(null);
//         document.getElementById('import-file-input').value = '';
        
//         // Reset import form
//         setImportType('ICE');
//         setImportBranchId('');
//         setImportLocationType('');
//         setImportGodownId('');
//       } catch (error) {
//         console.error('Import failed:', error);
//         showError(error.response?.data?.message || 'Failed to import Excel file');
//       } finally {
//         setImportLoading(false);
//       }
//     };

//     return (
//       <>
//         <CButton 
//           size="sm" 
//           className="action-btn me-1"
//           onClick={() => setCsvDialogOpen(true)}
//         >
//           <CIcon icon={cilCloudDownload} className='icon' /> Export Excel
//         </CButton>

//         <CButton 
//           size="sm" 
//           className="action-btn me-1"
//           onClick={() => {
//             // Clear any previous import response before opening modal
//             setImportResponse(null);
//             setImportResponseModalOpen(true);
//           }}
//         >
//           <CIcon icon={cilCloudDownload} className='icon' /> Import Excel
//         </CButton>

//         {/* Import Modal - UPDATED with Location Type */}
//         <CModal visible={importResponseModalOpen} onClose={resetImportResponseModal}>
//           <CModalHeader>
//             <CModalTitle>Import Excel File</CModalTitle>
//           </CModalHeader>
//           <CModalBody>
//             <div className="mb-3">
//               <label className="form-label">Model Type:</label>
//               <CFormSelect
//                 value={importType}
//                 onChange={(e) => setImportType(e.target.value)}
//               >
//                 <option value="EV">EV</option>
//                 <option value="ICE">ICE</option>
//               </CFormSelect>
//             </div>

//             {/* NEW: Location Type Selection */}
//             <div className="mb-3">
//               <label className="form-label">Location Type:<span className='required'>*</span></label>
//               <CFormSelect
//                 value={importLocationType}
//                 onChange={(e) => {
//                   setImportLocationType(e.target.value);
//                   setImportBranchId('');
//                   setImportGodownId('');
//                 }}
//               >
//                 <option value="">-- Select Location Type --</option>
//                 <option value="branch">Branch</option>
//                 <option value="godown">Godown</option>
//               </CFormSelect>
//             </div>

//             {/* Branch Selection - shown when Branch is selected */}
//             {importLocationType === 'branch' && (
//               <div className="mb-3">
//                 <label className="form-label">Branch:<span className='required'>*</span></label>
//                 <CFormSelect
//                   value={importBranchId}
//                   onChange={(e) => setImportBranchId(e.target.value)}
//                 >
//                   <option value="">-- Select Branch --</option>
//                   {branches.map((branch) => (
//                     <option key={branch._id} value={branch._id}>
//                       {branch.name}
//                     </option>
//                   ))}
//                 </CFormSelect>
//               </div>
//             )}

//             {/* Godown Selection - shown when Godown is selected */}
//             {importLocationType === 'godown' && (
//               <div className="mb-3">
//                 <label className="form-label">Godown:<span className='required'>*</span></label>
//                 <CFormSelect
//                   value={importGodownId}
//                   onChange={(e) => setImportGodownId(e.target.value)}
//                   disabled={loadingImportGodowns}
//                 >
//                   <option value="">-- Select Godown --</option>
//                   {importGodowns.map((godown) => (
//                     <option key={godown._id} value={godown._id}>
//                       {godown.name}
//                       {godown.branchDetails?.name ? ` (${godown.branchDetails.name})` : ''}
//                     </option>
//                   ))}
//                 </CFormSelect>
//                 {loadingImportGodowns && (
//                   <div className="mt-2">
//                     <CSpinner size="sm" className="me-1" />
//                     <small>Loading godowns...</small>
//                   </div>
//                 )}
//               </div>
//             )}

//             <div className="mb-3">
//               <label className="form-label">Select Excel File:</label>
//               <CFormInput
//                 type="file"
//                 id="import-file-input"
//                 accept=".xlsx,.xls"
//                 onChange={handleFileChange}
//               />
//               <small className="text-muted">
//                 Supported formats: .xlsx, .xls
//               </small>
//             </div>

//             {selectedFile && (
//               <CAlert color="info">
//                 Selected file: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(2)} KB)
//               </CAlert>
//             )}
//           </CModalBody>
//           <CModalFooter>
//             <CButton 
//               color="secondary" 
//               onClick={resetImportResponseModal}
//               disabled={importLoading}
//             >
//               Cancel
//             </CButton>
//             <CButton 
//               className='submit-button' 
//               onClick={handleImport}
//               disabled={
//                 !selectedFile || 
//                 !importLocationType ||
//                 (importLocationType === 'branch' && !importBranchId) ||
//                 (importLocationType === 'godown' && !importGodownId) ||
//                 importLoading
//               }
//             >
//               {importLoading ? (
//                 <>
//                   <CSpinner size="sm" className="me-2" />
//                   Importing...
//                 </>
//               ) : (
//                 'Import'
//               )}
//             </CButton>
//           </CModalFooter>
//         </CModal>
//       </>
//     );
//   };

//   // Import Response Modal
//   const ImportResponseModal = () => {
//     if (!importResponse) return null;

//     const { status, message, data } = importResponse;
//     const isSuccess = status === 'success';
    
//     const stats = [
//       { label: 'Total Processed', value: data.totalProcessed, icon: cilInfo, color: 'info' },
//       { label: 'Successfully Imported', value: data.imported, icon: cilCheckCircle, color: 'success' },
//       { label: 'Updated', value: data.updated, icon: cilPencil, color: 'warning' },
//       { label: 'Skipped', value: data.skipped, icon: cilWarning, color: 'danger' },
//       { label: 'Model Color Validations', value: data.modelColorValidations, icon: cilCheck, color: 'primary' },
//       { label: 'Cache Size', value: data.cacheSize, icon: cilCloudDownload, color: 'secondary' }
//     ];

//     return (
//       <CModal visible={importResponseModalOpen} onClose={resetImportResponseModal} size="lg">
//         <CModalHeader>
//           <CModalTitle>
//             <CIcon icon={isSuccess ? cilCheckCircle : cilWarning} className={`me-2 text-${isSuccess ? 'success' : 'warning'}`} />
//             Import Results
//           </CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <CAlert color={isSuccess ? 'success' : 'warning'} className="mb-4">
//             <h5 className="alert-heading">{message}</h5>
//             <p className="mb-0">Import process completed. Below are the details:</p>
//           </CAlert>

//           {/* Statistics Grid */}
//           <div className="row mb-4">
//             {stats.map((stat, index) => (
//               <div key={index} className="col-md-4 mb-3">
//                 <div className="card border-0 shadow-sm">
//                   <div className="card-body text-center">
//                     <CIcon icon={stat.icon} size="xl" className={`text-${stat.color} mb-2`} />
//                     <h3 className="card-title">{stat.value}</h3>
//                     <p className="card-text text-muted mb-0">{stat.label}</p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Errors Section */}
//           {data.errors && data.errors.length > 0 && (
//             <CAccordion className="mb-3">
//               <CAccordionItem itemKey="errors">
//                 <CAccordionHeader>
//                   <CIcon icon={cilWarning} className="me-2 text-danger" />
//                   Errors ({data.errors.length})
//                 </CAccordionHeader>
//                 <CAccordionBody>
//                   <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
//                     <ul className="list-group list-group-flush">
//                       {data.errors.map((error, index) => (
//                         <li key={index} className="list-group-item">
//                           <div className="d-flex">
//                             <span className="badge bg-danger me-2">{index + 1}</span>
//                             <span className="text-danger">{error}</span>
//                           </div>
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 </CAccordionBody>
//               </CAccordionItem>
//             </CAccordion>
//           )}

//           {/* Summary */}
//           <div className="alert alert-info">
//             <h6 className="alert-heading">Summary:</h6>
//             <ul className="mb-0">
//               <li>Total rows processed: <strong>{data.totalProcessed}</strong></li>
//               <li>New vehicles imported: <strong>{data.imported}</strong></li>
//               <li>Existing vehicles updated: <strong>{data.updated}</strong></li>
//               <li>Rows skipped due to errors: <strong>{data.skipped}</strong></li>
//               {data.errors && data.errors.length > 0 && (
//                 <li>Please review the errors above and fix them in your Excel file before re-importing.</li>
//               )}
//             </ul>
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             color="secondary" 
//             onClick={resetImportResponseModal}
//           >
//             Close
//           </CButton>
//         </CModalFooter>
//       </CModal>
//     );
//   };

//   // Function to open chassis selection modal for Print QR
//   const handleOpenPrintQR = () => {
//     if (!canViewInwardStock) {
//       showError('You do not have permission to print QR codes');
//       return;
//     }
    
//     // Get all available chassis numbers from current page data
//     const chassisList = vehicles.map(vehicle => ({
//       chassisNumber: vehicle.chassisNumber,
//       id: vehicle._id || vehicle.id,
//       modelName: vehicle.modelName || '',
//       selected: false
//     }));
    
//     setAvailableChassisNumbers(chassisList);
//     setSelectedChassisNumbers([]);
//     setPrintQrModalOpen(true);
//   };

//   // Function to toggle chassis selection
//   const toggleChassisSelection = (chassisNumber) => {
//     setAvailableChassisNumbers(prev => 
//       prev.map(item => 
//         item.chassisNumber === chassisNumber 
//           ? { ...item, selected: !item.selected }
//           : item
//       )
//     );

//     setSelectedChassisNumbers(prev => {
//       if (prev.includes(chassisNumber)) {
//         return prev.filter(num => num !== chassisNumber);
//       } else {
//         if (prev.length < 9) {
//           return [...prev, chassisNumber];
//         } else {
//           showError('Maximum 9 chassis numbers can be selected');
//           return prev;
//         }
//       }
//     });
//   };

//   // Function to select all chassis (max 9)
//   const selectAllChassis = () => {
//     const maxSelect = Math.min(availableChassisNumbers.length, 9);
//     const selected = availableChassisNumbers.slice(0, maxSelect).map(item => item.chassisNumber);
    
//     setAvailableChassisNumbers(prev => 
//       prev.map((item, index) => ({
//         ...item,
//         selected: index < maxSelect
//       }))
//     );
    
//     setSelectedChassisNumbers(selected);
//   };

//   // Function to clear all selections
//   const clearAllSelections = () => {
//     setAvailableChassisNumbers(prev => 
//       prev.map(item => ({ ...item, selected: false }))
//     );
//     setSelectedChassisNumbers([]);
//   };

//   // Function to proceed to QR preview
//   const handleProceedToQRPreview = () => {
//     if (selectedChassisNumbers.length === 0) {
//       showError('Please select at least one chassis number');
//       return;
//     }
    
//     // Find the vehicle data for selected chassis numbers from current page
//     const selectedVehicles = vehicles.filter(vehicle => 
//       selectedChassisNumbers.includes(vehicle.chassisNumber)
//     );
    
//     setQrPreviewData(selectedVehicles);
//     setPrintQrModalOpen(false);
//     setQrChassisModalOpen(true);
//   };

//   // Function to generate QR print HTML
//   const generateQRPrintHTML = (vehicles) => {
//     return `
//       <!DOCTYPE html>
//       <html>
//       <head>
//         <title>Print QR Codes</title>
//         <style>
//           body {
//             font-family: Arial, sans-serif;
//             margin: 0;
//             padding: 20px;
//             background-color: #fff;
//           }
//           .page {
//             width: 210mm;
//             margin: 0 auto;
//           }
//           .header {
//             text-align: center;
//             margin-bottom: 20px;
//             padding-bottom: 10px;
//             border-bottom: 2px solid #000;
//           }
//           .header img {
//             height: 60px;
//           }
//           .header h1 {
//             margin: 10px 0;
//             color: #333;
//             font-size: 24px;
//           }
//           .qr-grid {
//             display: grid;
//             grid-template-columns: repeat(3, 1fr);
//             gap: 20px;
//             margin-bottom: 20px;
//           }
//           .qr-item {
//             text-align: center;
//             padding: 10px;
//             border: 1px solid #ddd;
//             border-radius: 5px;
//             page-break-inside: avoid;
//           }
//           .qr-image {
//             width: 120px;
//             height: 120px;
//             object-fit: contain;
//             margin-bottom: 10px;
//           }
//           .chassis-number {
//             font-weight: bold;
//             color: #333;
//             margin-top: 5px;
//             font-size: 12px;
//             word-break: break-all;
//           }
//           .model-name {
//             color: #666;
//             font-size: 11px;
//             margin-bottom: 5px;
//           }
//           .footer {
//             text-align: center;
//             margin-top: 30px;
//             padding-top: 10px;
//             border-top: 1px solid #ddd;
//             color: #666;
//             font-size: 12px;
//           }
//           @media print {
//             body {
//               padding: 0;
//             }
//             .page {
//               width: 100%;
//             }
//             .qr-grid {
//               page-break-inside: avoid;
//             }
//             .qr-item {
//               border: 1px solid #000;
//             }
//           }
//         </style>
//       </head>
//       <body>
//         <div class="page">
//           <div class="header">
//             <img src="${tvsLogo}" alt="TVS Logo" />
//             <h1>QR Codes - Inward Stock</h1>
//             <p>Total QR Codes: ${vehicles.length} | Printed on: ${new Date().toLocaleDateString()}</p>
//           </div>
          
//           <div class="qr-grid">
//             ${vehicles.map((vehicle, index) => {
//               const qrUrl = vehicle.qrCode ? `${config.baseURL || ''}${vehicle.qrCode}` : '';
//               return `
//                 <div class="qr-item">
//                   ${qrUrl ? `<img src="${qrUrl}" class="qr-image" alt="QR Code" />` : '<div class="qr-image">No QR</div>'}
//                   <div class="model-name">${vehicle.modelName || ''}</div>
//                   <div class="chassis-number">${vehicle.chassisNumber || '-'}</div>
//                 </div>
//               `;
//             }).join('')}
//           </div>
          
//           <div class="footer">
//             <p>Generated by TVS Inventory Management System</p>
//           </div>
//         </div>
        
//         <script>
//           window.onload = function() {
//             window.print();
//             setTimeout(function() {
//               window.close();
//             }, 100);
//           };
//         </script>
//       </body>
//       </html>
//     `;
//   };

//   // Function to handle QR printing
//   const handlePrintQRs = () => {
//     if (qrPreviewData.length === 0) {
//       showError('No QR codes to print');
//       return;
//     }

//     const printWindow = window.open('', '_blank', 'width=800,height=600');
//     printWindow.document.write(generateQRPrintHTML(qrPreviewData));
//     printWindow.document.close();
//   };

//   const handlePrintQR = (vehicle) => {
//     if (!canViewInwardStock) {
//       showError('You do not have permission to print QR codes');
//       return;
//     }
    
//     const qrUrl = vehicle.qrCode
//       ? `${config.baseURL || ''}${vehicle.qrCode}`
//       : '';
  
//     const printWindow = window.open('', '_blank', 'width=400,height=500');
  
//     printWindow.document.write(`
//       <html>
//         <head>
//           <title>Print QR</title>
//           <style>
//             body {
//               font-family: Arial, sans-serif;
//               text-align: center,
//               padding: 20px,
//             }
//             .qr-container {
//               border: 1px solid #000,
//               padding: 15px,
//               width: 400px,
//               margin: auto,
//             }
//             img {
//               width: 250px,
//               height: 250px,
//               margin-bottom: 10px,
//             }
//             .label {
//               font-weight: bold,
//               margin-top: 8px,
//             }
//             .value {
//               margin-bottom: 6px,
//             }
//           </style>
//         </head>
//         <body>
//           <div class="qr-container">
//             ${qrUrl ? `<img src="${qrUrl}" />` : '<p>No QR Available</p>'}

//             <div class="label">Chassis Number</div>
//             <div class="value">${vehicle.chassisNumber || '-'}</div>

//             <div class="label">Model Name</div>
//             <div class="value">${vehicle.modelName || '-'}</div>

//             <div class="label">Key Number</div>
//             <div class="value">${vehicle.keyNumber || '-'}</div>
//           </div>

//           <script>
//             window.onload = function () {
//               window.print();
//               window.onafterprint = window.close;
//             }
//           </script>
//         </body>
//       </html>
//     `);
  
//     printWindow.document.close();
//   };

//   const handleClick = (event, id) => {
//     if (!canViewInwardStock && !canUpdateInwardStock && !canDeleteInwardStock) {
//       showError('You do not have permission to access this menu');
//       return;
//     }
    
//     setAnchorEl(event.currentTarget);
//     setMenuId(id);
//   };

//   const handleClose = () => {
//     setAnchorEl(null);
//     setMenuId(null);
//   };

//   // Add the handleEdit function - only for SUPERADMIN
//   const handleEdit = (vehicleId) => {
//     if (!isSuperAdmin) {
//       showError('Only SUPERADMIN users can edit vehicles');
//       return;
//     }
    
//     navigate(`/update-inward/${vehicleId}`);
//     handleClose();
//   };

//   const handleUnblockClick = (vehicleId) => {
//     if (!canUpdateInwardStock) {
//       showError('You do not have permission to unblock vehicles');
//       return;
//     }
//     setSelectedVehicleId(vehicleId);
//     setUnblockModalOpen(true);
//     handleClose();
//   };

//   const handleUnblockSubmit = async () => {
//     if (!canUpdateInwardStock) {
//       showError('You do not have permission to unblock vehicles');
//       return;
//     }

//     if (!unblockReason.trim()) {
//       showError('Please enter a reason for unblocking');
//       return;
//     }

//     setUnblockLoading(true);
//     try {
//       await axiosInstance.put(
//         `/vehicles/unblock-and-assign/${selectedVehicleId}`,
//         {
//           reason: unblockReason
//         }
//       );
      
//       showSuccess('Vehicle unblocked successfully!');

//       setUnblockReason('');
//       setUnblockModalOpen(false);
//       setSelectedVehicleId(null);
//       fetchData();
//     } catch (error) {
//       console.error('Error unblocking vehicle:', error);
//       showError(error.response?.data?.message || 'Failed to unblock vehicle');
//     } finally {
//       setUnblockLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!canDeleteInwardStock) {
//       showError('You do not have permission to delete vehicles');
//       return;
//     }

//     const result = await confirmDelete();
//     if (result.isConfirmed) {
//       try {
//         await axiosInstance.delete(`/vehicles/${id}`);
//         fetchData(); // Refresh the current page after delete
//         showSuccess();
//       } catch (error) {
//         console.log(error);
//         showError(error);
//       }
//     }
//   };

//   // NEW: Apply filter commits PENDING to APPLIED state
//   const applyFilter = () => {
//     // Validate based on pending location type
//     if (pendingFilterLocationType === 'branch' && !pendingFilterBranchId) {
//       showError('Please select a branch');
//       return;
//     }
//     if (pendingFilterLocationType === 'godown' && !pendingFilterGodownId) {
//       showError('Please select a godown');
//       return;
//     }
    
//     if (pendingFilterType || (pendingFilterLocationType && (pendingFilterBranchId || pendingFilterGodownId))) {
//       // Commit pending -> applied (the useEffect will fire exactly once)
//       setFilterType(pendingFilterType);
//       setFilterLocationType(pendingFilterLocationType);
//       setFilterBranchId(pendingFilterBranchId);
//       setFilterGodownId(pendingFilterGodownId);
//       setIsFilterApplied(true);
//       setFilterModalOpen(false);
//       // Reset to page 1 when applying filters
//       setPagination(prev => ({ ...prev, page: 1 }));
//     } else {
//       showError('Please select type or location to apply filter');
//     }
//   };

//   // Clear filter including location type
//   const clearFilter = () => {
//     setFilterType('');
//     setFilterBranchId('');
//     setFilterLocationType('');
//     setFilterGodownId('');
//     // Also clear pending states
//     setPendingFilterType('');
//     setPendingFilterLocationType('');
//     setPendingFilterBranchId('');
//     setPendingFilterGodownId('');
//     setIsFilterApplied(false);
//     setPagination(prev => ({ ...prev, page: 1 }));
//   };

//   const addNewStock = () => {
//     if (!canCreateInwardStock) {
//       showError('You do not have permission to add new stock');
//       return;
//     }
//     navigate('/inward-stock');
//   };

//   // UPDATED: Handle Export Excel with location type support
//   const handleExportExcel = async () => {
//     if (!canExportInwardStock) {
//       showError('You do not have permission to export data');
//       return;
//     }

//     if (!selectedType) {
//       showError('Please select a type.');
//       return;
//     }

//     // Validate based on export location type
//     if (!exportLocationType) {
//       showError('Please select a location type.');
//       return;
//     }

//     if (exportLocationType === 'branch' && !selectedBranchId) {
//       showError('Please select a branch.');
//       return;
//     }

//     if (exportLocationType === 'godown' && !exportGodownId) {
//       showError('Please select a godown.');
//       return;
//     }

//     setExportLoading(true);
//     try {
//       // UPDATED: Build URL with location type params
//       let url = `/vehicles/export-excel?type=${selectedType}`;
      
//       if (exportLocationType === 'branch' && selectedBranchId) {
//         url += `&branch_id=${selectedBranchId}`;
//       } else if (exportLocationType === 'godown' && exportGodownId) {
//         url += `&godownLocation=${exportGodownId}`;
//       }

//       const response = await axiosInstance.get(
//         url,
//         {
//           responseType: 'blob'
//         }
//       );
//       const url2 = window.URL.createObjectURL(new Blob([response.data]));
//       const link = document.createElement('a');
//       link.href = url2;
//       link.setAttribute('download', `exported_data_${selectedType}.xlsx`);
//       document.body.appendChild(link);
//       link.click();
//       link.remove();
//       setCsvDialogOpen(false);
//       setSelectedType('');
//       setSelectedBranchId('');
//       setExportLocationType('');
//       setExportGodownId('');
//       showSuccess('Excel exported successfully!');
//     } catch (error) {
//       console.error('Excel export failed:', error);
//       showError('Failed to export Excel.');
//     } finally {
//       setExportLoading(false);
//     }
//   };

//   // Function to open Export Report modal
//   const handleOpenExportReport = () => {
//     if (!canExportReport) {
//       showError('You do not have permission to export reports');
//       return;
//     }
    
//     setExportReportModalOpen(true);
//     setExportReportError('');
//   };

//   const isVehicleBlocked = (status) => {
//     return status?.toLowerCase() === 'blocked';
//   };
  
//   const isVehicleBooked = (status) => {
//     return status?.toLowerCase() === 'booked';
//   };
  
//   const isVehicleBlockedOrBooked = (status) => {
//     return isVehicleBlocked(status) || isVehicleBooked(status);
//   };
  
//   const isVehicleFriz = (status) => {
//     return status?.toUpperCase() === 'FROZEN';
//   };

//   const handleAllocateClick = (vehicle) => {
//     if (!canUpdateInwardStock) {
//       showError('You do not have permission to allocate vehicles');
//       return;
//     }

//     const extractId = (item) => {
//       if (!item) return '';
//       if (typeof item === 'object') {
//         return item._id || item.id || '';
//       }
//       return item;
//     };

//     const vehicleDetails = {
//       vehicleId: vehicle._id || vehicle.id,
//       modelName: vehicle.modelName || '',
//       colorName: vehicle.color?.name || vehicle.color?.id || vehicle.color || '',
//       chassisNumber: vehicle.chassisNumber || '',
//       locationName: vehicle.unloadLocation?.name || vehicle.subdealerLocation?.name || '',
//       modelId: extractId(vehicle.model),
//       colorId: extractId(vehicle.color),
//       locationId: extractId(vehicle.unloadLocation || vehicle.subdealerLocation)
//     };
    
//     console.log('Vehicle details for allocation:', vehicleDetails);
    
//     setVehicleAllocationDetails(vehicleDetails);
//     setSelectedVehicleForAllocation(vehicle._id || vehicle.id);
//     setAllocateModalOpen(true);
//     handleClose();
//   };

//   if (loading && vehicles.length === 0) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <CSpinner color="primary" />
//       </div>
//     );
//   }

//   if (!canViewInwardStock) {
//     return (
//       <div className="alert alert-danger m-3" role="alert">
//         You do not have permission to view Inward Stock.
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

//   const startRecord = (pagination.page - 1) * pagination.limit + 1;
//   const endRecord = Math.min(pagination.page * pagination.limit, pagination.totalCount);

//   // Calculate displayed page numbers (max 5 pages shown)
//   let startPage = Math.max(1, pagination.page - 2);
//   let endPage = Math.min(pagination.totalPages, pagination.page + 2);
  
//   if (pagination.page <= 3) {
//     endPage = Math.min(5, pagination.totalPages);
//   }
  
//   if (pagination.page >= pagination.totalPages - 2) {
//     startPage = Math.max(1, pagination.totalPages - 4);
//   }
  
//   const displayedPages = [];
//   for (let i = startPage; i <= endPage; i++) {
//     displayedPages.push(i);
//   }

//   return (
//     <div>
//       <div className='title'>Inwarded Stock</div>
    
//       <CCard className='table-container mt-4'>
//         <CCardHeader className='card-header d-flex justify-content-between align-items-center'>
//           <div>
//             {canCreateInwardStock && (
//               <CButton 
//                 size="sm" 
//                 className="action-btn me-1"
//                 onClick={addNewStock}
//               >
//                 <CIcon icon={cilPlus} className='icon' /> New Stock
//               </CButton>
//             )}
            
//             <CButton 
//               size="sm" 
//               className="action-btn me-1"
//               onClick={openFilterModal}
//             >
//               <CIcon icon={cilSearch} className='icon' /> Filter
//             </CButton>
            
//             {isFilterApplied && (
//               <CButton 
//                 size="sm" 
//                 className="action-btn me-1"
//                 onClick={clearFilter}
//               >
//                 <CIcon icon={cilZoomOut} className='icon' /> Clear Filters
//               </CButton>
//             )}
           
//             {canCreateInwardStock && (
//               <CustomImportCSV />
//             )}

//             {/* Print QR Button */}
//             {canCreateInwardStock && (
//               <CButton 
//                 size="sm" 
//                 className="action-btn me-1"
//                 onClick={handleOpenPrintQR}
//               >
//                 <CIcon icon={cilPrint} className='icon' /> Print QR
//               </CButton>
//             )}

//             {/* Export Report Button */}
//             {canExportReport && (
//               <CButton 
//                 size="sm" 
//                 className="action-btn me-1"
//                 onClick={handleOpenExportReport}
//                 title="Export Stock Report"
//               >
//                 <CIcon icon={cilFile} className='icon' /> Export Report
//               </CButton>
//             )}
//           </div>
//         </CCardHeader>
        
//         <CCardBody>
//           <div className="d-flex justify-content-between mb-3 align-items-center">
//             <div className="d-flex align-items-center">
//               <CFormLabel className="mb-0 me-2">Rows per page:</CFormLabel>
//               <CFormSelect 
//                 value={pagination.limit} 
//                 onChange={(e) => handleLimitChange(e.target.value)}
//                 style={{ width: '80px' }}
//                 size="sm"
//               >
//                 {PAGE_SIZE_OPTIONS.map(option => (
//                   <option key={option} value={option}>{option}</option>
//                 ))}
//               </CFormSelect>
//             </div>
//             <div className='d-flex align-items-center'>
//               <CFormLabel className='mt-1 m-1'>Search:</CFormLabel>
//               <CFormInput
//                 type="text"
//                 className="d-inline-block square-search"
//                 value={searchTerm}
//                 onChange={(e) => handleSearch(e.target.value)}
//                 placeholder="Search by chassis, model..."
//                 style={{ width: '250px' }}
//               />
//             </div>
//           </div>

//           {loading && (
//             <div className="d-flex align-items-center py-2 text-muted" style={{ fontSize: '13px' }}>
//               <CSpinner size="sm" color="primary" className="me-2" /> Loading records…
//             </div>
//           )}

//           <div className="responsive-table-wrapper" style={{ opacity: loading ? 0.6 : 1, transition: 'opacity 0.2s' }}>
//             <CTable striped bordered hover className='responsive-table'>
//               <CTableHead>
//                 <CTableRow>
//                   <CTableHeaderCell>Sr.no</CTableHeaderCell>
//                   <CTableHeaderCell>Unload Location</CTableHeaderCell>
//                   <CTableHeaderCell>Inward Date</CTableHeaderCell>
//                   <CTableHeaderCell>Type</CTableHeaderCell>
//                   <CTableHeaderCell>Vehicle Model</CTableHeaderCell>
//                   <CTableHeaderCell>Color</CTableHeaderCell>
//                   <CTableHeaderCell>Chassis No</CTableHeaderCell>
//                   <CTableHeaderCell>QR Code</CTableHeaderCell>
//                   <CTableHeaderCell>Current Status</CTableHeaderCell>
//                   {(canUpdateInwardStock || canDeleteInwardStock || canViewInwardStock) && (
//                     <CTableHeaderCell>Action</CTableHeaderCell>
//                   )}
//                 </CTableRow>
//               </CTableHead>
//               <CTableBody>
//                 {vehicles.length === 0 && !loading ? (
//                   <CTableRow>
//                     <CTableDataCell 
//                       colSpan={(canUpdateInwardStock || canDeleteInwardStock || canViewInwardStock) ? "11" : "10"} 
//                       className="text-center"
//                     >
//                       {searchTerm ? `No results found for "${searchTerm}"` : 'No inward details available'}
//                     </CTableDataCell>
//                   </CTableRow>
//                 ) : (
//                   vehicles.map((vehicle, index) => {
//                     const vehicleId = vehicle._id || vehicle.id;
//                     const globalIndex = (pagination.page - 1) * pagination.limit + index + 1;
//                     return (
//                       <CTableRow key={vehicleId}>
//                         <CTableDataCell>{globalIndex}</CTableDataCell>
//                         <CTableDataCell>{vehicle.unloadLocation?.name || vehicle.subdealerLocation?.name}</CTableDataCell>
//                         <CTableDataCell>{formatDate(vehicle.createdAt)}</CTableDataCell>
//                         <CTableDataCell>{vehicle.type}</CTableDataCell>
//                         <CTableDataCell>{vehicle.modelName || ''}</CTableDataCell>
//                         <CTableDataCell>{vehicle.color?.name || vehicle.color?.id}</CTableDataCell>
//                         <CTableDataCell>{vehicle.chassisNumber}</CTableDataCell>
//                         <CTableDataCell>
//                           {vehicle.qrCode && (
//                             <a
//                               href={`${config.baseURL || ''}${vehicle.qrCode}`}
//                               target="_blank"
//                               rel="noopener noreferrer"
//                               style={{ display: 'inline-block' }}
//                             >
//                               <img
//                                 src={`${config.baseURL || ''}${vehicle.qrCode}`}
//                                 alt="QR Code"
//                                 style={{
//                                   maxWidth: '100px',
//                                   maxHeight: '50px',
//                                   objectFit: 'contain',
//                                   cursor: 'pointer'
//                                 }}
//                               />
//                             </a>
//                           )}
//                         </CTableDataCell>
//                         <CTableDataCell>
//                           <CBadge color={
//                             vehicle.status?.toLowerCase() === 'available' ? 'success' :
//                             vehicle.status?.toLowerCase() === 'blocked' ? 'danger' :
//                             vehicle.status?.toLowerCase() === 'booked' ? 'warning' :
//                             vehicle.status?.toLowerCase() === 'sold' ? 'secondary' :
//                             'warning'
//                           }>
//                             {vehicle.status}
//                           </CBadge>
//                         </CTableDataCell>
                        
//                         {(canUpdateInwardStock || canDeleteInwardStock || canViewInwardStock) && (
//                           <CTableDataCell>
//                             <CButton
//                               size="sm"
//                               className='option-button btn-sm'
//                               onClick={(event) => handleClick(event, vehicleId)}
//                               disabled={!canViewInwardStock && !canUpdateInwardStock && !canDeleteInwardStock}
//                             >
//                               <CIcon icon={cilSettings} />
//                               Options
//                             </CButton>
//                             <Menu 
//                               id={`action-menu-${vehicleId}`} 
//                               anchorEl={anchorEl} 
//                               open={menuId === vehicleId} 
//                               onClose={handleClose}
//                             >
//                               {/* Edit Option - Only for SUPERADMIN */}
//                               {isSuperAdmin && canUpdateInwardStock && (
//                                 <MenuItem onClick={() => handleEdit(vehicleId)}>
//                                   <CIcon icon={cilPencil} className="me-2" />
//                                   Edit
//                                 </MenuItem>
//                               )}
                              
//                               {/* Updated: Show Unblock for both Blocked and Booked status */}
//                               {canUpdateInwardStock && isVehicleBlockedOrBooked(vehicle.status) && (
//                                 <MenuItem onClick={() => handleUnblockClick(vehicleId)}>
//                                   <CIcon icon={cilLockUnlocked} className="me-2" />Unblock
//                                 </MenuItem>
//                               )}
                              
//                               {canUpdateInwardStock && isVehicleFriz(vehicle.status) && (
//                                 <MenuItem onClick={() => handleAllocateClick(vehicle)}>
//                                   <CIcon icon={cilShare} className="me-2" />Allocate
//                                 </MenuItem>
//                               )}
                              
//                               {canDeleteInwardStock && (
//                                 <MenuItem onClick={() => handleDelete(vehicleId)}>
//                                   <CIcon icon={cilTrash} className="me-2" />Delete
//                                 </MenuItem>
//                               )}
                              
//                               {canCreateInwardStock && (
//                                 <MenuItem onClick={() => handlePrintQR(vehicle)}>
//                                   <CIcon icon={cilPrint} className="me-2" />
//                                   Print QR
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

//           {/* Pagination Component */}
//           {pagination.totalCount > 0 && (
//             <div className="mt-4">
//               <div className="d-flex justify-content-between align-items-center mb-2">
//                 <span className="text-muted" style={{ fontSize: '13px' }}>
//                   {loading ? 'Loading…' : `Showing ${startRecord}–${endRecord} of ${pagination.totalCount} records`}
//                 </span>
//               </div>
              
//               {pagination.totalPages > 1 && (
//                 <CPagination align="center" aria-label="Page navigation example">
//                   {/* Previous Button */}
//                   <CPaginationItem 
//                     aria-label="Previous" 
//                     onClick={() => handlePageChange(pagination.page - 1)}
//                     disabled={pagination.page === 1 || loading}
//                     className={pagination.page === 1 ? 'disabled' : ''}
//                   >
//                     <CIcon icon={cilChevronLeft} />
//                   </CPaginationItem>
                  
//                   {/* First Page */}
//                   {pagination.page > 3 && pagination.totalPages > 5 && (
//                     <>
//                       <CPaginationItem 
//                         onClick={() => handlePageChange(1)}
//                         active={pagination.page === 1}
//                         disabled={loading}
//                       >
//                         1
//                       </CPaginationItem>
//                       {pagination.page > 4 && <CPaginationItem disabled>...</CPaginationItem>}
//                     </>
//                   )}
                  
//                   {/* Page Numbers */}
//                   {displayedPages.map(page => (
//                     <CPaginationItem 
//                       key={page}
//                       onClick={() => handlePageChange(page)}
//                       active={pagination.page === page}
//                       disabled={loading}
//                     >
//                       {page}
//                     </CPaginationItem>
//                   ))}
                  
//                   {/* Last Page */}
//                   {pagination.page < pagination.totalPages - 2 && pagination.totalPages > 5 && (
//                     <>
//                       {pagination.page < pagination.totalPages - 3 && <CPaginationItem disabled>...</CPaginationItem>}
//                       <CPaginationItem 
//                         onClick={() => handlePageChange(pagination.totalPages)}
//                         active={pagination.page === pagination.totalPages}
//                         disabled={loading}
//                       >
//                         {pagination.totalPages}
//                       </CPaginationItem>
//                     </>
//                   )}
                  
//                   {/* Next Button */}
//                   <CPaginationItem 
//                     aria-label="Next" 
//                     onClick={() => handlePageChange(pagination.page + 1)}
//                     disabled={pagination.page === pagination.totalPages || loading}
//                     className={pagination.page === pagination.totalPages ? 'disabled' : ''}
//                   >
//                     <CIcon icon={cilChevronRight} />
//                   </CPaginationItem>
//                 </CPagination>
//               )}
//             </div>
//           )}
//         </CCardBody>
//       </CCard>

//       {/* Unblock Modal */}
//       <CModal visible={unblockModalOpen} onClose={resetUnblockModal}>
//         <CModalHeader>
//           <CModalTitle>Unblock Vehicle</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="mb-3">
//             <label className="form-label">Reason for Unblocking<span className='required'>*</span></label>
//             <CFormTextarea
//               value={unblockReason}
//               onChange={(e) => setUnblockReason(e.target.value)}
//               rows={3}
//               required
//             />
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             color="secondary" 
//             onClick={resetUnblockModal}
//             disabled={unblockLoading}
//           >
//             Cancel
//           </CButton>
//           <CButton 
//             className='submit-button'
//             onClick={handleUnblockSubmit}
//             disabled={unblockLoading}
//           >
//             {unblockLoading ? (
//               <>
//                 <CSpinner size="sm" className="me-2" />
//                 Unblocking...
//               </>
//             ) : (
//               'Unblock Vehicle'
//             )}
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Filter Modal - NOW USES PENDING STATE */}
//       <CModal visible={filterModalOpen} onClose={resetFilterModal}>
//         <CModalHeader>
//           <CModalTitle>Filter Vehicles</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="mb-3">
//             <label className="form-label">Type:</label>
//             <CFormSelect
//               value={pendingFilterType}
//               onChange={(e) => setPendingFilterType(e.target.value)}
//             >
//               <option value="">-- All Types --</option>
//               <option value="EV">EV</option>
//               <option value="ICE">ICE</option>
//             </CFormSelect>
//           </div>

//           {/* Location Type Selection */}
//           <div className="mb-3">
//             <label className="form-label">Location Type:</label>
//             <CFormSelect
//               value={pendingFilterLocationType}
//               onChange={(e) => {
//                 setPendingFilterLocationType(e.target.value);
//                 setPendingFilterBranchId('');
//                 setPendingFilterGodownId('');
//               }}
//             >
//               <option value="">-- All Locations --</option>
//               <option value="branch">Branch</option>
//               <option value="godown">Godown</option>
//             </CFormSelect>
//           </div>

//           {/* Branch Selection - shown when Branch is selected */}
//           {pendingFilterLocationType === 'branch' && (
//             <div className="mb-3">
//               <label className="form-label">Branch:</label>
//               <CFormSelect
//                 value={pendingFilterBranchId}
//                 onChange={(e) => setPendingFilterBranchId(e.target.value)}
//               >
//                 <option value="">-- All Branches --</option>
//                 {branches.map((branch) => (
//                   <option key={branch._id} value={branch._id}>
//                     {branch.name}
//                   </option>
//                 ))}
//               </CFormSelect>
//             </div>
//           )}

//           {/* Godown Selection - shown when Godown is selected */}
//           {pendingFilterLocationType === 'godown' && (
//             <div className="mb-3">
//               <label className="form-label">Godown:</label>
//               <CFormSelect
//                 value={pendingFilterGodownId}
//                 onChange={(e) => setPendingFilterGodownId(e.target.value)}
//                 disabled={loadingFilterGodowns}
//               >
//                 <option value="">-- All Godowns --</option>
//                 {filterGodowns.map((godown) => (
//                   <option key={godown._id} value={godown._id}>
//                     {godown.name}
//                     {godown.branchDetails?.name ? ` (${godown.branchDetails.name})` : ''}
//                   </option>
//                 ))}
//               </CFormSelect>
//               {loadingFilterGodowns && (
//                 <div className="mt-2">
//                   <CSpinner size="sm" className="me-1" />
//                   <small>Loading godowns...</small>
//                 </div>
//               )}
//             </div>
//           )}
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={resetFilterModal}>Cancel</CButton>
//           <CButton className='submit-button' onClick={applyFilter}>
//             Apply Filters
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Export Excel Modal - UPDATED with Location Type */}
//       <CModal visible={csvDialogOpen} onClose={resetExportModal}>
//         <CModalHeader>
//           <CModalTitle>Export Excel</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="mb-3">
//             <label className="form-label">Model Type:</label>
//             <CFormSelect
//               value={selectedType}
//               onChange={(e) => setSelectedType(e.target.value)}
//             >
//               <option value="">-- Select Model Type --</option>
//               <option value="EV">EV</option>
//               <option value="ICE">ICE</option>
//             </CFormSelect>
//           </div>

//           {/* NEW: Location Type Selection */}
//           <div className="mb-3">
//             <label className="form-label">Location Type:<span className='required'>*</span></label>
//             <CFormSelect
//               value={exportLocationType}
//               onChange={(e) => {
//                 setExportLocationType(e.target.value);
//                 setSelectedBranchId('');
//                 setExportGodownId('');
//               }}
//             >
//               <option value="">-- Select Location Type --</option>
//               <option value="branch">Branch</option>
//               <option value="godown">Godown</option>
//             </CFormSelect>
//           </div>

//           {/* Branch Selection - shown when Branch is selected */}
//           {exportLocationType === 'branch' && (
//             <div className="mb-3">
//               <label className="form-label">Branch:<span className='required'>*</span></label>
//               <CFormSelect
//                 value={selectedBranchId}
//                 onChange={(e) => setSelectedBranchId(e.target.value)}
//               >
//                 <option value="">-- Select Branch --</option>
//                 {branches.map((branch) => (
//                   <option key={branch._id} value={branch._id}>
//                     {branch.name}
//                   </option>
//                 ))}
//               </CFormSelect>
//             </div>
//           )}

//           {/* Godown Selection - shown when Godown is selected */}
//           {exportLocationType === 'godown' && (
//             <div className="mb-3">
//               <label className="form-label">Godown:<span className='required'>*</span></label>
//               <CFormSelect
//                 value={exportGodownId}
//                 onChange={(e) => setExportGodownId(e.target.value)}
//                 disabled={loadingExportGodowns}
//               >
//                 <option value="">-- Select Godown --</option>
//                 {exportGodowns.map((godown) => (
//                   <option key={godown._id} value={godown._id}>
//                     {godown.name}
//                     {godown.branchDetails?.name ? ` (${godown.branchDetails.name})` : ''}
//                   </option>
//                 ))}
//               </CFormSelect>
//               {loadingExportGodowns && (
//                 <div className="mt-2">
//                   <CSpinner size="sm" className="me-1" />
//                   <small>Loading godowns...</small>
//                 </div>
//               )}
//             </div>
//           )}
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             className='submit-button' 
//             onClick={handleExportExcel}
//             disabled={
//               !selectedType || 
//               !exportLocationType ||
//               (exportLocationType === 'branch' && !selectedBranchId) ||
//               (exportLocationType === 'godown' && !exportGodownId) ||
//               exportLoading
//             }
//           >
//             {exportLoading ? 'Exporting...' : 'Export'}
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Export Report Modal - Updated with Subdealer, Godown and All Territory options */}
//       <CModal alignment="center" visible={exportReportModalOpen} onClose={resetExportReportModal} size="lg">
//         <CModalHeader>
//           <CModalTitle>
//             <CIcon icon={cilFile} className="me-2" />
//             Export Stock Report
//           </CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           {exportReportError && (
//             <CAlert color="warning" className="mb-3">
//               {exportReportError}
//             </CAlert>
//           )}
          
//           <LocalizationProvider 
//             dateAdapter={AdapterDateFns} 
//             adapterLocale={enIN} 
//           />
          
//           {/* Model Type Selection */}
//           <div className="mb-3">
//             <label className="form-label">Model Type:</label>
//             <CFormSelect
//               value={selectedType}
//               onChange={(e) => {
//                 setSelectedType(e.target.value);
//                 setExportReportError('');
//               }}
//               disabled={!canExportReport}
//             >
//               <option value="">-- Select Model Type --</option>
//               <option value="EV">EV</option>
//               <option value="ICE">ICE</option>
//             </CFormSelect>
//           </div>

//           {/* Location Type Selection - Branch, Subdealer, Godown, or All Territory */}
//           <div className="mb-3">
//             <label className="form-label">Location Type:<span className='required'>*</span></label>
//             <CFormSelect
//               value={selectedLocationType}
//               onChange={(e) => {
//                 setSelectedLocationType(e.target.value);
//                 setSelectedReportBranchId('');
//                 setSelectedSubdealerId('');
//                 setSelectedGodownId('');
//                 setExportReportError('');
//               }}
//               disabled={!canExportReport}
//             >
//               <option value="">-- Select Location Type --</option>
//               <option value="branch">Branch</option>
//               <option value="subdealer">Subdealer</option>
//               <option value="godown">Godown</option>
//               <option value="both">All Territory</option>
//             </CFormSelect>
//           </div>

//           {/* Branch Selection - shown when Branch is selected */}
//           {selectedLocationType === 'branch' && (
//             <div className="mb-3">
//               <label className="form-label">Branch:<span className='required'>*</span></label>
//               <CFormSelect
//                 value={selectedReportBranchId}
//                 onChange={(e) => {
//                   setSelectedReportBranchId(e.target.value);
//                   setExportReportError('');
//                 }}
//                 disabled={!canExportReport}
//               >
//                 <option value="">-- Select Branch --</option>
//                 {hasAllBranchAccess && (
//                   <option value="all">All Branches</option>
//                 )}
//                 {branches.map((branch) => (
//                   <option key={branch._id} value={branch._id}>
//                     {branch.name}
//                   </option>
//                 ))}
//               </CFormSelect>
//             </div>
//           )}

//           {/* Subdealer Selection - shown when Subdealer is selected */}
//           {selectedLocationType === 'subdealer' && (
//             <div className="mb-3">
//               <label className="form-label">Subdealer:<span className='required'>*</span></label>
//               <CFormSelect
//                 value={selectedSubdealerId}
//                 onChange={(e) => {
//                   setSelectedSubdealerId(e.target.value);
//                   setExportReportError('');
//                 }}
//                 disabled={!canExportReport || loadingSubdealers}
//               >
//                 <option value="">-- Select Subdealer --</option>
//                 <option value="all">All Subdealers</option>
//                 {subdealers.map((subdealer) => (
//                   <option key={subdealer._id} value={subdealer._id}>
//                     {subdealer.name}
//                   </option>
//                 ))}
//               </CFormSelect>
//               {loadingSubdealers && (
//                 <div className="mt-2">
//                   <CSpinner size="sm" className="me-1" />
//                   <small>Loading subdealers...</small>
//                 </div>
//               )}
//             </div>
//           )}

//           {/* Godown Selection - shown when Godown is selected */}
//           {selectedLocationType === 'godown' && (
//             <div className="mb-3">
//               <label className="form-label">Godown:<span className='required'>*</span></label>
//               <CFormSelect
//                 value={selectedGodownId}
//                 onChange={(e) => {
//                   setSelectedGodownId(e.target.value);
//                   setExportReportError('');
//                 }}
//                 disabled={!canExportReport || loadingGodowns}
//               >
//                 <option value="">-- Select Godown --</option>
//                 <option value="all">All Godowns</option>
//                 {godowns.map((godown) => (
//                   <option key={godown._id} value={godown._id}>
//                     {godown.name}
//                     {godown.branchDetails?.name ? ` (${godown.branchDetails.name})` : ''}
//                   </option>
//                 ))}
//               </CFormSelect>
//               {loadingGodowns && (
//                 <div className="mt-2">
//                   <CSpinner size="sm" className="me-1" />
//                   <small>Loading godowns...</small>
//                 </div>
//               )}
//             </div>
//           )}

//           {/* Helpful message when All Territory is selected */}
//           {selectedLocationType === 'both' && (
//             <div className="alert alert-info mb-3">
//               <CIcon icon={cilInfo} className="me-2" />
//               Exporting stock report for all territories (Branches + Subdealers + Godowns combined)
//             </div>
//           )}
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             color="secondary" 
//             onClick={resetExportReportModal}
//             disabled={exportReportLoading}
//           >
//             Cancel
//           </CButton>
//           <CButton 
//             className="submit-button"
//             onClick={handleExportReport}
//             disabled={
//               !selectedType || 
//               !selectedLocationType ||
//               (selectedLocationType === 'branch' && !selectedReportBranchId) ||
//               (selectedLocationType === 'subdealer' && !selectedSubdealerId) ||
//               (selectedLocationType === 'godown' && !selectedGodownId) ||
//               !canExportReport || 
//               exportReportLoading
//             }
//           >
//             {exportReportLoading ? (
//               <>
//                 <CSpinner size="sm" className="me-2" />
//                 Exporting...
//               </>
//             ) : 'Export Report'}
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Import Response Modal */}
//       <ImportResponseModal />

//       {/* Print QR Selection Modal */}
//       <CModal visible={printQrModalOpen} onClose={resetPrintQRModal} size="lg">
//         <CModalHeader>
//           <CModalTitle>Select Chassis Numbers for QR Printing</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="mb-3">
//             <div className="d-flex justify-content-between align-items-center mb-3">
//               <div>
//                 <span className="badge bg-primary">Selected: {selectedChassisNumbers.length}/9</span>
//                 <small className="text-muted ms-2">(Maximum 9 chassis numbers allowed)</small>
//               </div>
//               <div>
//                 <CButton size="sm" className="me-2" onClick={selectAllChassis}>
//                   <CIcon icon={cilCheck} className="me-1" /> Select All (Max 9)
//                 </CButton>
//                 <CButton size="sm" color="secondary" onClick={clearAllSelections}>
//                   <CIcon icon={cilX} className="me-1" /> Clear All
//                 </CButton>
//               </div>
//             </div>
            
//             {availableChassisNumbers.length === 0 ? (
//               <div className="alert alert-info">
//                 No chassis numbers available for selection.
//               </div>
//             ) : (
//               <div className="chassis-selection-grid" style={{
//                 display: 'grid',
//                 gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
//                 gap: '10px',
//                 maxHeight: '400px',
//                 overflowY: 'auto',
//                 padding: '10px',
//                 border: '1px solid #dee2e6',
//                 borderRadius: '5px'
//               }}>
//                 {availableChassisNumbers.map((item, index) => (
//                   <div 
//                     key={index} 
//                     className={`chassis-item p-3 border rounded ${item.selected ? 'border-primary bg-light' : ''}`}
//                     style={{ cursor: 'pointer' }}
//                     onClick={() => toggleChassisSelection(item.chassisNumber)}
//                   >
//                     <div className="d-flex align-items-center">
//                       <CFormCheck
//                         checked={item.selected}
//                         onChange={() => toggleChassisSelection(item.chassisNumber)}
//                         className="me-2"
//                       />
//                       <div>
//                         <div className="fw-bold">{item.chassisNumber}</div>
//                         <small className="text-muted">{item.modelName}</small>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={resetPrintQRModal}>
//             Cancel
//           </CButton>
//           <CButton 
//             className='submit-button' 
//             onClick={handleProceedToQRPreview}
//             disabled={selectedChassisNumbers.length === 0}
//           >
//             Next <CIcon icon={cilPrint} className="ms-1" />
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* QR Preview and Print Modal */}
//       <CModal visible={qrChassisModalOpen} onClose={resetQRPreviewModal} fullscreen>
//         <CModalHeader>
//           <CModalTitle>QR Codes Preview ({qrPreviewData.length} items)</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           {qrLoading ? (
//             <div className="text-center py-5">
//               <CSpinner color="primary" />
//               <p className="mt-3">Loading QR codes...</p>
//             </div>
//           ) : (
//             <div className="qr-preview-container">
//               <div className="qr-grid" style={{
//                 display: 'grid',
//                 gridTemplateColumns: 'repeat(3, 1fr)',
//                 gap: '20px',
//                 marginBottom: '20px'
//               }}>
//                 {qrPreviewData.map((vehicle, index) => {
//                   const qrUrl = vehicle.qrCode ? `${config.baseURL || ''}${vehicle.qrCode}` : '';
//                   return (
//                     <div key={index} className="qr-preview-item text-center p-3 border rounded">
//                       {qrUrl ? (
//                         <img 
//                           src={qrUrl} 
//                           alt="QR Code" 
//                           style={{
//                             width: '150px',
//                             height: '150px',
//                             objectFit: 'contain',
//                             marginBottom: '10px'
//                           }}
//                         />
//                       ) : (
//                         <div className="d-flex align-items-center justify-content-center" style={{
//                           width: '150px',
//                           height: '150px',
//                           backgroundColor: '#f8f9fa',
//                           margin: '0 auto 10px',
//                           border: '1px dashed #dee2e6'
//                         }}>
//                           <span className="text-muted">No QR</span>
//                         </div>
//                       )}
//                       <div className="fw-bold text-truncate">{vehicle.chassisNumber}</div>
//                       <small className="text-muted">{vehicle.modelName || ''}</small>
//                     </div>
//                   );
//                 })}
//               </div>
              
//               {/* Fill remaining slots if less than 9 */}
//               {qrPreviewData.length < 9 && (
//                 <div className="alert alert-info">
//                   <CIcon icon={cilPrint} className="me-2" />
//                   Preview shows {qrPreviewData.length} QR codes. You can add up to {9 - qrPreviewData.length} more.
//                 </div>
//               )}
//             </div>
//           )}
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={resetQRPreviewModal}>
//             Cancel
//           </CButton>
//           <CButton 
//             color="secondary" 
//             onClick={() => {
//               resetQRPreviewModal();
//               setPrintQrModalOpen(true);
//             }}
//           >
//             <CIcon icon={cilSettings} className="me-1" /> Change Selection
//           </CButton>
//           <CButton 
//             className='submit-button' 
//             onClick={handlePrintQRs}
//             disabled={qrPreviewData.length === 0}
//           >
//             <CIcon icon={cilPrint} className="me-1" /> Print QR Codes
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       <AllocateVehicleModal
//         vehicleId={selectedVehicleForAllocation}
//         visible={allocateModalOpen}
//         onClose={() => {
//           setAllocateModalOpen(false);
//           setVehicleAllocationDetails(null);
//         }}
//         onSuccess={() => {
//           fetchData(); 
//           setAllocateModalOpen(false);
//         }}
//         vehicleDetails={vehicleAllocationDetails}
//       />
//     </div>
//   );
// };

// export default StockList;






import '../../css/table.css';
import {
  React,
  useState,
  useEffect,
  Link,
  Menu,
  MenuItem,
  getDefaultSearchFields,
  useTableFilter,
  confirmDelete,
  showError,
  showSuccess,
  axiosInstance
} from '../../utils/tableImports';
import '../../css/importCsv.css';
import '../../css/form.css';
import ImportInwardCSV from '../../views/csv/ImportInwardCSV';
import { 
  hasSafePagePermission,
  MODULES, 
  PAGES,
  ACTIONS,
  canViewPage,
  canCreateInPage,
  canUpdateInPage,
  canDeleteInPage 
} from '../../utils/modulePermissions';
import { 
  CButton, 
  CCard, 
  CCardBody, 
  CCardHeader, 
  CFormInput, 
  CFormLabel, 
  CTable, 
  CTableBody, 
  CTableHead, 
  CTableHeaderCell, 
  CTableRow,
  CTableDataCell,
  CSpinner,
  CBadge,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CFormSelect,
  CFormTextarea,
  CFormCheck,
  CAlert,
  CAccordion,
  CAccordionItem,
  CAccordionHeader,
  CAccordionBody,
  CPagination,
  CPaginationItem
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { cilPlus, cilSearch, cilSettings, cilPencil, cilTrash, cilCloudDownload, cilZoomOut, cilLockUnlocked, cilShare, cilPrint, cilCheck, cilX, cilInfo, cilWarning, cilCheckCircle, cilFile, cilChevronLeft, cilChevronRight } from '@coreui/icons';
import { useNavigate } from 'react-router-dom';
import config from '../../config';
import { useAuth } from '../../context/AuthContext';
import AllocateVehicleModal from './AllocateVehicleModal';
import tvsLogo from '../../assets/images/logo1.png';

// Import date picker components
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import TextField from '@mui/material/TextField';
import { enIN } from 'date-fns/locale';
import { useRef } from 'react';

const PAGE_SIZE_OPTIONS = [25, 50, 100];
const DEFAULT_LIMIT = 100;

const StockList = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuId, setMenuId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Server-side state
  const [vehicles, setVehicles] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: DEFAULT_LIMIT,
    totalCount: 0,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false
  });
  
  // Search state - separate from UI to prevent unnecessary re-renders
  const [searchTerm, setSearchTerm] = useState('');
  // Debounce timer ref
  const searchTimer = useRef(null);
  
  const [branches, setBranches] = useState([]);
  const [filterModalOpen, setFilterModalOpen] = useState(false);
  const [filterType, setFilterType] = useState('');
  const [filterBranchId, setFilterBranchId] = useState('');
  const [isFilterApplied, setIsFilterApplied] = useState(false);
  const [exportLoading, setExportLoading] = useState(false);

  // Filter location type states (APPLIED)
  const [filterLocationType, setFilterLocationType] = useState(''); // 'branch' or 'godown'
  const [filterGodownId, setFilterGodownId] = useState('');
  const [filterGodowns, setFilterGodowns] = useState([]);
  const [loadingFilterGodowns, setLoadingFilterGodowns] = useState(false);

  // NEW: PENDING filter states (used inside the modal, only committed on Apply)
  const [pendingFilterType, setPendingFilterType] = useState('');
  const [pendingFilterLocationType, setPendingFilterLocationType] = useState('');
  const [pendingFilterBranchId, setPendingFilterBranchId] = useState('');
  const [pendingFilterGodownId, setPendingFilterGodownId] = useState('');

  const [unblockModalOpen, setUnblockModalOpen] = useState(false);
  const [selectedVehicleId, setSelectedVehicleId] = useState(null);
  const [unblockReason, setUnblockReason] = useState('');
  const [unblockLoading, setUnblockLoading] = useState(false);
  const [allocateModalOpen, setAllocateModalOpen] = useState(false);
  const [selectedVehicleForAllocation, setSelectedVehicleForAllocation] = useState(null);
  const [vehicleAllocationDetails, setVehicleAllocationDetails] = useState(null);

  // New states for Print QR functionality
  const [printQrModalOpen, setPrintQrModalOpen] = useState(false);
  const [qrChassisModalOpen, setQrChassisModalOpen] = useState(false);
  const [selectedChassisNumbers, setSelectedChassisNumbers] = useState([]);
  const [availableChassisNumbers, setAvailableChassisNumbers] = useState([]);
  const [qrPreviewData, setQrPreviewData] = useState([]);
  const [qrLoading, setQrLoading] = useState(false);
  const [csvDialogOpen, setCsvDialogOpen] = useState(false);
  const [selectedBranchId, setSelectedBranchId] = useState('');

  // NEW: Export Excel location type states
  const [exportLocationType, setExportLocationType] = useState(''); // 'branch' or 'godown'
  const [exportGodownId, setExportGodownId] = useState('');
  const [exportGodowns, setExportGodowns] = useState([]);
  const [loadingExportGodowns, setLoadingExportGodowns] = useState(false);

  // New state for import response modal
  const [importResponseModalOpen, setImportResponseModalOpen] = useState(false);
  const [importResponse, setImportResponse] = useState(null);
  const [importLoading, setImportLoading] = useState(false);

  // NEW: Import location type states
  const [importLocationType, setImportLocationType] = useState(''); // 'branch' or 'godown'
  const [importGodownId, setImportGodownId] = useState('');
  const [importGodowns, setImportGodowns] = useState([]);
  const [loadingImportGodowns, setLoadingImportGodowns] = useState(false);

  // States for Export Report functionality
  const [exportReportModalOpen, setExportReportModalOpen] = useState(false);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [selectedReportBranchId, setSelectedReportBranchId] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [exportReportError, setExportReportError] = useState('');
  const [exportReportLoading, setExportReportLoading] = useState(false);
  
  // New states for Subdealer functionality in Export Report
  const [selectedLocationType, setSelectedLocationType] = useState(''); // 'branch', 'subdealer', 'godown', or 'both'
  const [selectedSubdealerId, setSelectedSubdealerId] = useState('');
  const [subdealers, setSubdealers] = useState([]);
  const [loadingSubdealers, setLoadingSubdealers] = useState(false);

  // New states for Godown functionality in Export Report
  const [selectedGodownId, setSelectedGodownId] = useState('');
  const [godowns, setGodowns] = useState([]);
  const [loadingGodowns, setLoadingGodowns] = useState(false);

  // NEW: GRN Excel modal states (Model Type removed)
  const [grnExcelModalOpen, setGrnExcelModalOpen] = useState(false);
  const [grnFromDate, setGrnFromDate] = useState(null);
  const [grnToDate, setGrnToDate] = useState(null);
  const [grnError, setGrnError] = useState('');
  const [grnLoading, setGrnLoading] = useState(false);

  const { permissions = [], user } = useAuth();
  const hasAllBranchAccess = user?.branchAccess === "ALL";
  const navigate = useNavigate();

  // Check if user is SUPERADMIN - using both methods for safety
  const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
  const userRole = localStorage.getItem('userRole') || 
                   (storedUser.roles?.[0]?.name || '').toUpperCase();
  
  // Check if user is SUPERADMIN from API response
  const isSuperAdminFromRoles = storedUser.roles?.some(role => role.name === 'SUPERADMIN') || false;
  const isSuperAdmin = userRole === 'SUPERADMIN' || 
                       storedUser.is_superadmin === true ||
                       isSuperAdminFromRoles;

  const formatDate = (dateString) => {
    if (!dateString) return '';
    
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return '';
      
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
      const year = date.getFullYear();
      
      return `${day}-${month}-${year}`;
    } catch (error) {
      console.error('Error formatting date:', error);
      return '';
    }
  };

  // Format date to YYYY-MM-DD for API
  const formatDateForAPI = (date) => {
    if (!date) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Page-level permission checks for Inward Stock page under Purchase module
  const hasInwardStockView = hasSafePagePermission(
    permissions, 
    MODULES.PURCHASE, 
    PAGES.PURCHASE.INWARD_STOCK, 
    ACTIONS.VIEW
  );
  
  const hasInwardStockCreate = hasSafePagePermission(
    permissions, 
    MODULES.PURCHASE, 
    PAGES.PURCHASE.INWARD_STOCK, 
    ACTIONS.CREATE
  );
  
  const hasInwardStockUpdate = hasSafePagePermission(
    permissions, 
    MODULES.PURCHASE, 
    PAGES.PURCHASE.INWARD_STOCK, 
    ACTIONS.UPDATE
  );
  
  const hasInwardStockDelete = hasSafePagePermission(
    permissions, 
    MODULES.PURCHASE, 
    PAGES.PURCHASE.INWARD_STOCK, 
    ACTIONS.DELETE
  );

  // Using convenience functions for cleaner code
  const canViewInwardStock = canViewPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
  const canCreateInwardStock = canCreateInPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
  const canUpdateInwardStock = canUpdateInPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
  const canDeleteInwardStock = canDeleteInPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
  
  // For export, you might need a specific permission or use CREATE permission
  const canExportInwardStock = hasInwardStockCreate || canCreateInwardStock;
  const canExportReport = canCreateInwardStock; // Using CREATE permission for report export

  useEffect(() => {
    if (!canViewInwardStock) {
      showError('You do not have permission to view Inward Stock');
      navigate('/dashboard');
      return;
    }
    
    fetchBranches();
  }, []);

  // Initial data fetch
  useEffect(() => {
    if (canViewInwardStock) {
      fetchData();
    }
  }, [pagination.page, pagination.limit, filterType, filterBranchId, filterLocationType, filterGodownId]);

  // Debounced search
  useEffect(() => {
    if (!canViewInwardStock) return;
    
    // Clear previous timer
    if (searchTimer.current) {
      clearTimeout(searchTimer.current);
    }
    
    // Set new timer
    searchTimer.current = setTimeout(() => {
      // Reset to page 1 when searching
      setPagination(prev => ({ ...prev, page: 1 }));
      fetchData(1, pagination.limit, searchTerm);
    }, 500);
    
    // Cleanup
    return () => {
      if (searchTimer.current) {
        clearTimeout(searchTimer.current);
      }
    };
  }, [searchTerm]);

  // Fetch subdealers when location type changes to subdealer
  useEffect(() => {
    if (selectedLocationType === 'subdealer') {
      fetchSubdealers();
    }
  }, [selectedLocationType]);

  // Fetch godowns when location type changes to godown (Export Report)
  useEffect(() => {
    if (selectedLocationType === 'godown') {
      fetchGodowns();
    }
  }, [selectedLocationType]);

  // Fetch godowns for filter when filter location type changes to godown (APPLIED state)
  useEffect(() => {
    if (filterLocationType === 'godown') {
      fetchFilterGodowns();
    }
  }, [filterLocationType]);

  // NEW: Fetch godowns when PENDING filter location type changes to godown (modal)
  useEffect(() => {
    if (pendingFilterLocationType === 'godown' && filterGodowns.length === 0) {
      fetchFilterGodowns();
    }
  }, [pendingFilterLocationType]);

  // NEW: Fetch godowns for export excel when export location type changes to godown
  useEffect(() => {
    if (exportLocationType === 'godown') {
      fetchExportGodowns();
    }
  }, [exportLocationType]);

  // NEW: Fetch godowns for import excel when import location type changes to godown
  useEffect(() => {
    if (importLocationType === 'godown') {
      fetchImportGodowns();
    }
  }, [importLocationType]);

  const fetchData = async (page = pagination.page, limit = pagination.limit, search = searchTerm) => {
    try {
      setLoading(true);
      
      // Build URL with query parameters
      const params = new URLSearchParams();
      params.append('page', page);
      params.append('limit', limit);
      
      // Apply search if provided
      if (search && search.trim()) {
        params.append('search', search.trim());
      }
      
      // Apply type filter if provided
      if (filterType) {
        params.append('type', filterType);
      }
      
      // Apply location filters based on location type (APPLIED state only)
      if (filterLocationType === 'branch' && filterBranchId) {
        params.append('locationType', 'branch');
        params.append('location', filterBranchId);
      } else if (filterLocationType === 'godown' && filterGodownId) {
        params.append('locationType', 'godown');
        params.append('godownLocation', filterGodownId);
      }
      
      const url = `/vehicles?${params.toString()}`;
      
      const response = await axiosInstance.get(url);
      
      // Filter out sold vehicles from the response
      const nonSoldVehicles = response.data.data.vehicles.filter(
        (vehicle) => vehicle.status !== 'sold' && vehicle.status !== 'Sold' && vehicle.status !== 'SOLD'
      );
      
      setVehicles(nonSoldVehicles);
      setPagination({
        page: response.data.data.pagination.page,
        limit: response.data.data.pagination.limit,
        totalCount: response.data.data.pagination.totalCount,
        totalPages: response.data.data.pagination.totalPages,
        hasNextPage: response.data.data.pagination.hasNextPage,
        hasPrevPage: response.data.data.pagination.hasPrevPage
      });
      
      setError(null);
    } catch (error) {
      const message = showError(error);
      if (message) {
        setError(message);
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchBranches = async () => {
    try {
      const response = await axiosInstance.get('/branches');
      setBranches(response.data.data || []);
    } catch (error) {
      console.log('Error fetching branches', error);
    }
  };

  const fetchSubdealers = async () => {
    setLoadingSubdealers(true);
    try {
      const response = await axiosInstance.get('/subdealers');
      // Extract subdealers from response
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

  const fetchGodowns = async () => {
    setLoadingGodowns(true);
    try {
      const response = await axiosInstance.get('/godowns');
      // Extract godowns from response - the API returns data directly in response.data.data
      let godownsList = response.data?.data || [];
      setGodowns(godownsList);
    } catch (error) {
      console.error('Error fetching godowns:', error);
      showError('Failed to fetch godowns');
      setGodowns([]);
    } finally {
      setLoadingGodowns(false);
    }
  };

  // Fetch godowns for filter modal
  const fetchFilterGodowns = async () => {
    setLoadingFilterGodowns(true);
    try {
      const response = await axiosInstance.get('/godowns');
      let godownsList = response.data?.data || [];
      setFilterGodowns(godownsList);
    } catch (error) {
      console.error('Error fetching godowns for filter:', error);
      showError('Failed to fetch godowns');
      setFilterGodowns([]);
    } finally {
      setLoadingFilterGodowns(false);
    }
  };

  // NEW: Fetch godowns for export excel modal
  const fetchExportGodowns = async () => {
    setLoadingExportGodowns(true);
    try {
      const response = await axiosInstance.get('/godowns');
      let godownsList = response.data?.data || [];
      setExportGodowns(godownsList);
    } catch (error) {
      console.error('Error fetching godowns for export:', error);
      showError('Failed to fetch godowns');
      setExportGodowns([]);
    } finally {
      setLoadingExportGodowns(false);
    }
  };

  // NEW: Fetch godowns for import excel modal
  const fetchImportGodowns = async () => {
    setLoadingImportGodowns(true);
    try {
      const response = await axiosInstance.get('/godowns');
      let godownsList = response.data?.data || [];
      setImportGodowns(godownsList);
    } catch (error) {
      console.error('Error fetching godowns for import:', error);
      showError('Failed to fetch godowns');
      setImportGodowns([]);
    } finally {
      setLoadingImportGodowns(false);
    }
  };

  // Handle page change
  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > pagination.totalPages) return;
    
    setPagination(prev => ({ ...prev, page: newPage }));
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle rows per page change
  const handleLimitChange = (newLimit) => {
    setPagination(prev => ({ 
      ...prev, 
      limit: parseInt(newLimit, 10),
      page: 1 // Reset to first page when changing limit
    }));
  };

  // Handle search input
  const handleSearch = (value) => {
    setSearchTerm(value);
  };

  // Modified handleImportSuccess function to show response modal
  const handleImportSuccess = (response) => {
    if (!canCreateInwardStock) {
      showError('You do not have permission to import vehicles');
      return;
    }
    
    // Set import response and show modal
    setImportResponse(response);
    setImportResponseModalOpen(true);
    
    // Refresh data if any vehicles were imported or updated
    if (response?.data?.imported > 0 || response?.data?.updated > 0) {
      fetchData();
    }
  };

  // Reset functions
  const resetExportModal = () => {
    setSelectedType('');
    setSelectedBranchId('');
    setExportLocationType(''); // NEW
    setExportGodownId(''); // NEW
    setCsvDialogOpen(false);
  };

  const resetFilterModal = () => {
    // Only reset PENDING states, not applied ones
    setPendingFilterType(filterType);
    setPendingFilterLocationType(filterLocationType);
    setPendingFilterBranchId(filterBranchId);
    setPendingFilterGodownId(filterGodownId);
    setFilterModalOpen(false);
  };

  // NEW: Open filter modal and seed PENDING from applied
  const openFilterModal = () => {
    setPendingFilterType(filterType);
    setPendingFilterLocationType(filterLocationType);
    setPendingFilterBranchId(filterBranchId);
    setPendingFilterGodownId(filterGodownId);
    setFilterModalOpen(true);
  };

  const resetUnblockModal = () => {
    setUnblockReason('');
    setSelectedVehicleId(null);
    setUnblockModalOpen(false);
  };

  // Reset Print QR modal
  const resetPrintQRModal = () => {
    setPrintQrModalOpen(false);
    setAvailableChassisNumbers([]);
    setSelectedChassisNumbers([]);
  };

  // Reset QR Preview modal
  const resetQRPreviewModal = () => {
    setQrChassisModalOpen(false);
    setQrPreviewData([]);
  };

  // Reset Import Response modal
  const resetImportResponseModal = () => {
    setImportResponse(null);
    setImportResponseModalOpen(false);
    // NEW: Reset import location type states
    setImportLocationType('');
    setImportGodownId('');
  };

  // Reset Export Report modal
  const resetExportReportModal = () => {
    setSelectedReportBranchId('');
    setSelectedSubdealerId('');
    setSelectedGodownId('');
    setSelectedLocationType('');
    setSelectedType('');
    setExportReportError('');
    setExportReportModalOpen(false);
  };

  // NEW: Reset GRN Excel modal
  const resetGrnExcelModal = () => {
    setGrnFromDate(null);
    setGrnToDate(null);
    setGrnError('');
    setGrnExcelModalOpen(false);
  };

  // Handle Export Report
  const handleExportReport = async () => {
    if (!canExportReport) {
      showError('You do not have permission to export reports');
      return;
    }
    
    // Clear previous errors
    setExportReportError('');
    
    // Validate based on location type
    if (!selectedLocationType) {
      setExportReportError('Please select a location type (Branch, Subdealer, Godown, or All Territory)');
      return;
    }
    
    // For Branch selection - require branch selection (unless All Branches is selected)
    if (selectedLocationType === 'branch' && !selectedReportBranchId) {
      setExportReportError('Please select a branch');
      return;
    }
    
    // For Subdealer selection - require subdealer selection (unless All Subdealers is selected)
    if (selectedLocationType === 'subdealer' && !selectedSubdealerId) {
      setExportReportError('Please select a subdealer');
      return;
    }
    
    // For Godown selection - require godown selection (unless All Godowns is selected)
    if (selectedLocationType === 'godown' && !selectedGodownId) {
      setExportReportError('Please select a godown');
      return;
    }
    
    // For "both" (All Territory) - no additional validation needed
    if (selectedLocationType === 'both') {
      // No additional validation required for All Territory
    }

    if (!selectedType) {
      setExportReportError('Please select a model type');
      return;
    }

    try {
      setExportReportLoading(true);
      
      // Build query parameters for the stock report API
      const params = new URLSearchParams({
        modelType: selectedType,
        format: 'excel',
        locationType: selectedLocationType // This will be 'branch', 'subdealer', 'godown', or 'both'
      });
      
      // Add appropriate parameters based on location type
      if (selectedLocationType === 'branch') {
        params.append('branchId', selectedReportBranchId);
      } else if (selectedLocationType === 'subdealer') {
        // Only add subdealerId if not "all" (all subdealers)
        if (selectedSubdealerId !== 'all') {
          params.append('subdealerId', selectedSubdealerId);
        }
      } else if (selectedLocationType === 'godown') {
        // Only add godownId if not "all" (all godowns)
        if (selectedGodownId !== 'all') {
          params.append('godownId', selectedGodownId);
        }
      } else if (selectedLocationType === 'both') {
        // For All Territory, we don't add branchId, subdealerId or godownId
        // The API will fetch data from all branches, subdealers, and godowns
      }
      
      const response = await axiosInstance.get(
        `/reports/stock/current?${params.toString()}`,
        { responseType: 'blob' }
      );

      // Check content type to see if it's an error
      const contentType = response.headers['content-type'];
      
      if (contentType && contentType.includes('application/json')) {
        // It's a JSON error response, parse it
        const text = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsText(response.data);
        });
        
        const errorData = JSON.parse(text);
        
        // Show the exact error message from API
        if (!errorData.success && errorData.message) {
          setExportReportError(errorData.message);
          showError(errorData.message);
          return;
        }
      }

      // Handle Excel file download
      const blob = new Blob([response.data], { 
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
      });
      
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      
      // Generate filename based on location type
      let locationName = '';
      if (selectedLocationType === 'branch') {
        const selectedBranch = branches.find(b => b._id === selectedReportBranchId);
        locationName = selectedBranch?.name || (selectedReportBranchId === 'all' ? 'All_Branches' : 'Branch');
      } else if (selectedLocationType === 'subdealer') {
        if (selectedSubdealerId === 'all') {
          locationName = 'All_Subdealers';
        } else {
          const selectedSubdealer = subdealers.find(s => s._id === selectedSubdealerId);
          locationName = selectedSubdealer?.name || 'Subdealer';
        }
      } else if (selectedLocationType === 'godown') {
        if (selectedGodownId === 'all') {
          locationName = 'All_Godowns';
        } else {
          const selectedGodown = godowns.find(g => g._id === selectedGodownId);
          locationName = selectedGodown?.name || 'Godown';
        }
      } else if (selectedLocationType === 'both') {
        locationName = 'All_Territory';
      }
      
      const fileName = `Stock_Report_${locationName}_${selectedType}_${new Date().toLocaleDateString()}.xlsx`;
      link.setAttribute('download', fileName);
      
      document.body.appendChild(link);
      link.click();
      link.remove();
      
      window.URL.revokeObjectURL(url);

      resetExportReportModal();
      showSuccess('Stock report exported successfully!');
      
    } catch (error) {
      console.error('Error exporting stock report:', error);
      
      // For blob errors, we need to read the blob
      if (error.response && error.response.data instanceof Blob) {
        try {
          const text = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsText(error.response.data);
          });
          
          const errorData = JSON.parse(text);
          
          // Show the exact error message from API
          if (errorData.message) {
            setExportReportError(errorData.message);
            showError(errorData.message);
          }
        } catch (parseError) {
          console.error('Error parsing error response:', parseError);
          setExportReportError('Failed to export stock report');
          showError('Failed to export stock report');
        }
      } else if (error.response?.data?.message) {
        // Regular error with message in response
        setExportReportError(error.response.data.message);
        showError(error.response.data.message);
      } else if (error.message) {
        // Network or other errors
        setExportReportError(error.message);
        showError(error.message);
      } else {
        setExportReportError('Failed to export stock report');
        showError('Failed to export stock report');
      }
      
    } finally {
      setExportReportLoading(false);
    }
  };

  // NEW: Handle GRN Excel export (date range based, no model type)
  const handleGrnExcelExport = async () => {
    if (!canExportReport) {
      showError('You do not have permission to export GRN report');
      return;
    }

    setGrnError('');

    if (!grnFromDate) {
      setGrnError('Please select a From Date');
      return;
    }
    if (!grnToDate) {
      setGrnError('Please select a To Date');
      return;
    }
    if (grnFromDate > grnToDate) {
      setGrnError('From Date cannot be later than To Date');
      return;
    }

    try {
      setGrnLoading(true);

      const params = new URLSearchParams({
        fromDate: formatDateForAPI(grnFromDate),
        toDate: formatDateForAPI(grnToDate),
        format: 'excel'
      });

      const response = await axiosInstance.get(
        `/reports/stock/current-by-inward-date?${params.toString()}`,
        { responseType: 'blob' }
      );

      const contentType = response.headers['content-type'];
      if (contentType && contentType.includes('application/json')) {
        const text = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsText(response.data);
        });

        const errorData = JSON.parse(text);
        if (!errorData.success && errorData.message) {
          setGrnError(errorData.message);
          showError(errorData.message);
          return;
        }
      }

      const blob = new Blob([response.data], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      });

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;

      const fromStr = formatDateForAPI(grnFromDate);
      const toStr = formatDateForAPI(grnToDate);
      link.setAttribute('download', `GRN_Report_${fromStr}_to_${toStr}.xlsx`);

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);

      resetGrnExcelModal();
      showSuccess('GRN report exported successfully!');
    } catch (error) {
      console.error('Error exporting GRN report:', error);

      if (error.response && error.response.data instanceof Blob) {
        try {
          const text = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsText(error.response.data);
          });

          const errorData = JSON.parse(text);
          if (errorData.message) {
            setGrnError(errorData.message);
            showError(errorData.message);
          }
        } catch (parseError) {
          console.error('Error parsing error response:', parseError);
          setGrnError('Failed to export GRN report');
          showError('Failed to export GRN report');
        }
      } else if (error.response?.data?.message) {
        setGrnError(error.response.data.message);
        showError(error.response.data.message);
      } else if (error.message) {
        setGrnError(error.message);
        showError(error.message);
      } else {
        setGrnError('Failed to export GRN report');
        showError('Failed to export GRN report');
      }
    } finally {
      setGrnLoading(false);
    }
  };

  // Custom Import CSV component with response handling
  const CustomImportCSV = () => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [importType, setImportType] = useState('ICE');
    const [importBranchId, setImportBranchId] = useState('');

    const handleFileChange = (e) => {
      setSelectedFile(e.target.files[0]);
    };

    // UPDATED: Handle import with location type support
    const handleImport = async () => {
      if (!selectedFile) {
        showError('Please select a file');
        return;
      }

      // Validate based on import location type
      if (!importLocationType) {
        showError('Please select a location type');
        return;
      }

      if (importLocationType === 'branch' && !importBranchId) {
        showError('Please select a branch');
        return;
      }

      if (importLocationType === 'godown' && !importGodownId) {
        showError('Please select a godown');
        return;
      }

      const formData = new FormData();
      formData.append('file', selectedFile);

      setImportLoading(true);
      try {
        // UPDATED: Build URL with location type params
        let url = `/vehicles/import-excel?type=${importType}`;
        
        if (importLocationType === 'branch' && importBranchId) {
          url += `&branch_id=${importBranchId}`;
        } else if (importLocationType === 'godown' && importGodownId) {
          url += `&godownLocation=${importGodownId}`;
        }

        const response = await axiosInstance.post(
          url,
          formData,
          {
            headers: {
              'Content-Type': 'multipart/form-data',
            },
          }
        );
        
        // Call the success handler with the response
        handleImportSuccess(response.data);
        
        // Reset file input
        setSelectedFile(null);
        document.getElementById('import-file-input').value = '';
        
        // Reset import form
        setImportType('ICE');
        setImportBranchId('');
        setImportLocationType('');
        setImportGodownId('');
      } catch (error) {
        console.error('Import failed:', error);
        showError(error.response?.data?.message || 'Failed to import Excel file');
      } finally {
        setImportLoading(false);
      }
    };

    return (
      <>
        <CButton 
          size="sm" 
          className="action-btn me-1"
          onClick={() => setCsvDialogOpen(true)}
        >
          <CIcon icon={cilCloudDownload} className='icon' /> Export Excel
        </CButton>

        <CButton 
          size="sm" 
          className="action-btn me-1"
          onClick={() => {
            // Clear any previous import response before opening modal
            setImportResponse(null);
            setImportResponseModalOpen(true);
          }}
        >
          <CIcon icon={cilCloudDownload} className='icon' /> Import Excel
        </CButton>

        {/* Import Modal - UPDATED with Location Type */}
        <CModal visible={importResponseModalOpen} onClose={resetImportResponseModal}>
          <CModalHeader>
            <CModalTitle>Import Excel File</CModalTitle>
          </CModalHeader>
          <CModalBody>
            <div className="mb-3">
              <label className="form-label">Model Type:</label>
              <CFormSelect
                value={importType}
                onChange={(e) => setImportType(e.target.value)}
              >
                <option value="EV">EV</option>
                <option value="ICE">ICE</option>
              </CFormSelect>
            </div>

            {/* NEW: Location Type Selection */}
            <div className="mb-3">
              <label className="form-label">Location Type:<span className='required'>*</span></label>
              <CFormSelect
                value={importLocationType}
                onChange={(e) => {
                  setImportLocationType(e.target.value);
                  setImportBranchId('');
                  setImportGodownId('');
                }}
              >
                <option value="">-- Select Location Type --</option>
                <option value="branch">Branch</option>
                <option value="godown">Godown</option>
              </CFormSelect>
            </div>

            {/* Branch Selection - shown when Branch is selected */}
            {importLocationType === 'branch' && (
              <div className="mb-3">
                <label className="form-label">Branch:<span className='required'>*</span></label>
                <CFormSelect
                  value={importBranchId}
                  onChange={(e) => setImportBranchId(e.target.value)}
                >
                  <option value="">-- Select Branch --</option>
                  {branches.map((branch) => (
                    <option key={branch._id} value={branch._id}>
                      {branch.name}
                    </option>
                  ))}
                </CFormSelect>
              </div>
            )}

            {/* Godown Selection - shown when Godown is selected */}
            {importLocationType === 'godown' && (
              <div className="mb-3">
                <label className="form-label">Godown:<span className='required'>*</span></label>
                <CFormSelect
                  value={importGodownId}
                  onChange={(e) => setImportGodownId(e.target.value)}
                  disabled={loadingImportGodowns}
                >
                  <option value="">-- Select Godown --</option>
                  {importGodowns.map((godown) => (
                    <option key={godown._id} value={godown._id}>
                      {godown.name}
                      {godown.branchDetails?.name ? ` (${godown.branchDetails.name})` : ''}
                    </option>
                  ))}
                </CFormSelect>
                {loadingImportGodowns && (
                  <div className="mt-2">
                    <CSpinner size="sm" className="me-1" />
                    <small>Loading godowns...</small>
                  </div>
                )}
              </div>
            )}

            <div className="mb-3">
              <label className="form-label">Select Excel File:</label>
              <CFormInput
                type="file"
                id="import-file-input"
                accept=".xlsx,.xls"
                onChange={handleFileChange}
              />
              <small className="text-muted">
                Supported formats: .xlsx, .xls
              </small>
            </div>

            {selectedFile && (
              <CAlert color="info">
                Selected file: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(2)} KB)
              </CAlert>
            )}
          </CModalBody>
          <CModalFooter>
            <CButton 
              color="secondary" 
              onClick={resetImportResponseModal}
              disabled={importLoading}
            >
              Cancel
            </CButton>
            <CButton 
              className='submit-button' 
              onClick={handleImport}
              disabled={
                !selectedFile || 
                !importLocationType ||
                (importLocationType === 'branch' && !importBranchId) ||
                (importLocationType === 'godown' && !importGodownId) ||
                importLoading
              }
            >
              {importLoading ? (
                <>
                  <CSpinner size="sm" className="me-2" />
                  Importing...
                </>
              ) : (
                'Import'
              )}
            </CButton>
          </CModalFooter>
        </CModal>
      </>
    );
  };

  // Import Response Modal
  const ImportResponseModal = () => {
    if (!importResponse) return null;

    const { status, message, data } = importResponse;
    const isSuccess = status === 'success';
    
    const stats = [
      { label: 'Total Processed', value: data.totalProcessed, icon: cilInfo, color: 'info' },
      { label: 'Successfully Imported', value: data.imported, icon: cilCheckCircle, color: 'success' },
      { label: 'Updated', value: data.updated, icon: cilPencil, color: 'warning' },
      { label: 'Skipped', value: data.skipped, icon: cilWarning, color: 'danger' },
      { label: 'Model Color Validations', value: data.modelColorValidations, icon: cilCheck, color: 'primary' },
      { label: 'Cache Size', value: data.cacheSize, icon: cilCloudDownload, color: 'secondary' }
    ];

    return (
      <CModal visible={importResponseModalOpen} onClose={resetImportResponseModal} size="lg">
        <CModalHeader>
          <CModalTitle>
            <CIcon icon={isSuccess ? cilCheckCircle : cilWarning} className={`me-2 text-${isSuccess ? 'success' : 'warning'}`} />
            Import Results
          </CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CAlert color={isSuccess ? 'success' : 'warning'} className="mb-4">
            <h5 className="alert-heading">{message}</h5>
            <p className="mb-0">Import process completed. Below are the details:</p>
          </CAlert>

          {/* Statistics Grid */}
          <div className="row mb-4">
            {stats.map((stat, index) => (
              <div key={index} className="col-md-4 mb-3">
                <div className="card border-0 shadow-sm">
                  <div className="card-body text-center">
                    <CIcon icon={stat.icon} size="xl" className={`text-${stat.color} mb-2`} />
                    <h3 className="card-title">{stat.value}</h3>
                    <p className="card-text text-muted mb-0">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Errors Section */}
          {data.errors && data.errors.length > 0 && (
            <CAccordion className="mb-3">
              <CAccordionItem itemKey="errors">
                <CAccordionHeader>
                  <CIcon icon={cilWarning} className="me-2 text-danger" />
                  Errors ({data.errors.length})
                </CAccordionHeader>
                <CAccordionBody>
                  <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                    <ul className="list-group list-group-flush">
                      {data.errors.map((error, index) => (
                        <li key={index} className="list-group-item">
                          <div className="d-flex">
                            <span className="badge bg-danger me-2">{index + 1}</span>
                            <span className="text-danger">{error}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CAccordionBody>
              </CAccordionItem>
            </CAccordion>
          )}

          {/* Summary */}
          <div className="alert alert-info">
            <h6 className="alert-heading">Summary:</h6>
            <ul className="mb-0">
              <li>Total rows processed: <strong>{data.totalProcessed}</strong></li>
              <li>New vehicles imported: <strong>{data.imported}</strong></li>
              <li>Existing vehicles updated: <strong>{data.updated}</strong></li>
              <li>Rows skipped due to errors: <strong>{data.skipped}</strong></li>
              {data.errors && data.errors.length > 0 && (
                <li>Please review the errors above and fix them in your Excel file before re-importing.</li>
              )}
            </ul>
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton 
            color="secondary" 
            onClick={resetImportResponseModal}
          >
            Close
          </CButton>
        </CModalFooter>
      </CModal>
    );
  };

  // Function to open chassis selection modal for Print QR
  const handleOpenPrintQR = () => {
    if (!canViewInwardStock) {
      showError('You do not have permission to print QR codes');
      return;
    }
    
    // Get all available chassis numbers from current page data
    const chassisList = vehicles.map(vehicle => ({
      chassisNumber: vehicle.chassisNumber,
      id: vehicle._id || vehicle.id,
      modelName: vehicle.modelName || '',
      selected: false
    }));
    
    setAvailableChassisNumbers(chassisList);
    setSelectedChassisNumbers([]);
    setPrintQrModalOpen(true);
  };

  // Function to toggle chassis selection
  const toggleChassisSelection = (chassisNumber) => {
    setAvailableChassisNumbers(prev => 
      prev.map(item => 
        item.chassisNumber === chassisNumber 
          ? { ...item, selected: !item.selected }
          : item
      )
    );

    setSelectedChassisNumbers(prev => {
      if (prev.includes(chassisNumber)) {
        return prev.filter(num => num !== chassisNumber);
      } else {
        if (prev.length < 9) {
          return [...prev, chassisNumber];
        } else {
          showError('Maximum 9 chassis numbers can be selected');
          return prev;
        }
      }
    });
  };

  // Function to select all chassis (max 9)
  const selectAllChassis = () => {
    const maxSelect = Math.min(availableChassisNumbers.length, 9);
    const selected = availableChassisNumbers.slice(0, maxSelect).map(item => item.chassisNumber);
    
    setAvailableChassisNumbers(prev => 
      prev.map((item, index) => ({
        ...item,
        selected: index < maxSelect
      }))
    );
    
    setSelectedChassisNumbers(selected);
  };

  // Function to clear all selections
  const clearAllSelections = () => {
    setAvailableChassisNumbers(prev => 
      prev.map(item => ({ ...item, selected: false }))
    );
    setSelectedChassisNumbers([]);
  };

  // Function to proceed to QR preview
  const handleProceedToQRPreview = () => {
    if (selectedChassisNumbers.length === 0) {
      showError('Please select at least one chassis number');
      return;
    }
    
    // Find the vehicle data for selected chassis numbers from current page
    const selectedVehicles = vehicles.filter(vehicle => 
      selectedChassisNumbers.includes(vehicle.chassisNumber)
    );
    
    setQrPreviewData(selectedVehicles);
    setPrintQrModalOpen(false);
    setQrChassisModalOpen(true);
  };

  // Function to generate QR print HTML
  const generateQRPrintHTML = (vehicles) => {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Print QR Codes</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
            background-color: #fff;
          }
          .page {
            width: 210mm;
            margin: 0 auto;
          }
          .header {
            text-align: center;
            margin-bottom: 20px;
            padding-bottom: 10px;
            border-bottom: 2px solid #000;
          }
          .header img {
            height: 60px;
          }
          .header h1 {
            margin: 10px 0;
            color: #333;
            font-size: 24px;
          }
          .qr-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
            margin-bottom: 20px;
          }
          .qr-item {
            text-align: center;
            padding: 10px;
            border: 1px solid #ddd;
            border-radius: 5px;
            page-break-inside: avoid;
          }
          .qr-image {
            width: 120px;
            height: 120px;
            object-fit: contain;
            margin-bottom: 10px;
          }
          .chassis-number {
            font-weight: bold;
            color: #333;
            margin-top: 5px;
            font-size: 12px;
            word-break: break-all;
          }
          .model-name {
            color: #666;
            font-size: 11px;
            margin-bottom: 5px;
          }
          .footer {
            text-align: center;
            margin-top: 30px;
            padding-top: 10px;
            border-top: 1px solid #ddd;
            color: #666;
            font-size: 12px;
          }
          @media print {
            body {
              padding: 0;
            }
            .page {
              width: 100%;
            }
            .qr-grid {
              page-break-inside: avoid;
            }
            .qr-item {
              border: 1px solid #000;
            }
          }
        </style>
      </head>
      <body>
        <div class="page">
          <div class="header">
            <img src="${tvsLogo}" alt="TVS Logo" />
            <h1>QR Codes - Inward Stock</h1>
            <p>Total QR Codes: ${vehicles.length} | Printed on: ${new Date().toLocaleDateString()}</p>
          </div>
          
          <div class="qr-grid">
            ${vehicles.map((vehicle, index) => {
              const qrUrl = vehicle.qrCode ? `${config.baseURL || ''}${vehicle.qrCode}` : '';
              return `
                <div class="qr-item">
                  ${qrUrl ? `<img src="${qrUrl}" class="qr-image" alt="QR Code" />` : '<div class="qr-image">No QR</div>'}
                  <div class="model-name">${vehicle.modelName || ''}</div>
                  <div class="chassis-number">${vehicle.chassisNumber || '-'}</div>
                </div>
              `;
            }).join('')}
          </div>
          
          <div class="footer">
            <p>Generated by TVS Inventory Management System</p>
          </div>
        </div>
        
        <script>
          window.onload = function() {
            window.print();
            setTimeout(function() {
              window.close();
            }, 100);
          };
        </script>
      </body>
      </html>
    `;
  };

  // Function to handle QR printing
  const handlePrintQRs = () => {
    if (qrPreviewData.length === 0) {
      showError('No QR codes to print');
      return;
    }

    const printWindow = window.open('', '_blank', 'width=800,height=600');
    printWindow.document.write(generateQRPrintHTML(qrPreviewData));
    printWindow.document.close();
  };

  const handlePrintQR = (vehicle) => {
    if (!canViewInwardStock) {
      showError('You do not have permission to print QR codes');
      return;
    }
    
    const qrUrl = vehicle.qrCode
      ? `${config.baseURL || ''}${vehicle.qrCode}`
      : '';
  
    const printWindow = window.open('', '_blank', 'width=400,height=500');
  
    printWindow.document.write(`
      <html>
        <head>
          <title>Print QR</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              text-align: center,
              padding: 20px,
            }
            .qr-container {
              border: 1px solid #000,
              padding: 15px,
              width: 400px,
              margin: auto,
            }
            img {
              width: 250px,
              height: 250px,
              margin-bottom: 10px,
            }
            .label {
              font-weight: bold,
              margin-top: 8px,
            }
            .value {
              margin-bottom: 6px,
            }
          </style>
        </head>
        <body>
          <div class="qr-container">
            ${qrUrl ? `<img src="${qrUrl}" />` : '<p>No QR Available</p>'}

            <div class="label">Chassis Number</div>
            <div class="value">${vehicle.chassisNumber || '-'}</div>

            <div class="label">Model Name</div>
            <div class="value">${vehicle.modelName || '-'}</div>

            <div class="label">Key Number</div>
            <div class="value">${vehicle.keyNumber || '-'}</div>
          </div>

          <script>
            window.onload = function () {
              window.print();
              window.onafterprint = window.close;
            }
          </script>
        </body>
      </html>
    `);
  
    printWindow.document.close();
  };

  const handleClick = (event, id) => {
    if (!canViewInwardStock && !canUpdateInwardStock && !canDeleteInwardStock) {
      showError('You do not have permission to access this menu');
      return;
    }
    
    setAnchorEl(event.currentTarget);
    setMenuId(id);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setMenuId(null);
  };

  // Add the handleEdit function - only for SUPERADMIN
  const handleEdit = (vehicleId) => {
    if (!isSuperAdmin) {
      showError('Only SUPERADMIN users can edit vehicles');
      return;
    }
    
    navigate(`/update-inward/${vehicleId}`);
    handleClose();
  };

  const handleUnblockClick = (vehicleId) => {
    if (!canUpdateInwardStock) {
      showError('You do not have permission to unblock vehicles');
      return;
    }
    setSelectedVehicleId(vehicleId);
    setUnblockModalOpen(true);
    handleClose();
  };

  const handleUnblockSubmit = async () => {
    if (!canUpdateInwardStock) {
      showError('You do not have permission to unblock vehicles');
      return;
    }

    if (!unblockReason.trim()) {
      showError('Please enter a reason for unblocking');
      return;
    }

    setUnblockLoading(true);
    try {
      await axiosInstance.put(
        `/vehicles/unblock-and-assign/${selectedVehicleId}`,
        {
          reason: unblockReason
        }
      );
      
      showSuccess('Vehicle unblocked successfully!');

      setUnblockReason('');
      setUnblockModalOpen(false);
      setSelectedVehicleId(null);
      fetchData();
    } catch (error) {
      console.error('Error unblocking vehicle:', error);
      showError(error.response?.data?.message || 'Failed to unblock vehicle');
    } finally {
      setUnblockLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!canDeleteInwardStock) {
      showError('You do not have permission to delete vehicles');
      return;
    }

    const result = await confirmDelete();
    if (result.isConfirmed) {
      try {
        await axiosInstance.delete(`/vehicles/${id}`);
        fetchData(); // Refresh the current page after delete
        showSuccess();
      } catch (error) {
        console.log(error);
        showError(error);
      }
    }
  };

  // NEW: Apply filter commits PENDING to APPLIED state
  const applyFilter = () => {
    // Validate based on pending location type
    if (pendingFilterLocationType === 'branch' && !pendingFilterBranchId) {
      showError('Please select a branch');
      return;
    }
    if (pendingFilterLocationType === 'godown' && !pendingFilterGodownId) {
      showError('Please select a godown');
      return;
    }
    
    if (pendingFilterType || (pendingFilterLocationType && (pendingFilterBranchId || pendingFilterGodownId))) {
      // Commit pending -> applied (the useEffect will fire exactly once)
      setFilterType(pendingFilterType);
      setFilterLocationType(pendingFilterLocationType);
      setFilterBranchId(pendingFilterBranchId);
      setFilterGodownId(pendingFilterGodownId);
      setIsFilterApplied(true);
      setFilterModalOpen(false);
      // Reset to page 1 when applying filters
      setPagination(prev => ({ ...prev, page: 1 }));
    } else {
      showError('Please select type or location to apply filter');
    }
  };

  // Clear filter including location type
  const clearFilter = () => {
    setFilterType('');
    setFilterBranchId('');
    setFilterLocationType('');
    setFilterGodownId('');
    // Also clear pending states
    setPendingFilterType('');
    setPendingFilterLocationType('');
    setPendingFilterBranchId('');
    setPendingFilterGodownId('');
    setIsFilterApplied(false);
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const addNewStock = () => {
    if (!canCreateInwardStock) {
      showError('You do not have permission to add new stock');
      return;
    }
    navigate('/inward-stock');
  };

  // UPDATED: Handle Export Excel with location type support
  const handleExportExcel = async () => {
    if (!canExportInwardStock) {
      showError('You do not have permission to export data');
      return;
    }

    if (!selectedType) {
      showError('Please select a type.');
      return;
    }

    // Validate based on export location type
    if (!exportLocationType) {
      showError('Please select a location type.');
      return;
    }

    if (exportLocationType === 'branch' && !selectedBranchId) {
      showError('Please select a branch.');
      return;
    }

    if (exportLocationType === 'godown' && !exportGodownId) {
      showError('Please select a godown.');
      return;
    }

    setExportLoading(true);
    try {
      // UPDATED: Build URL with location type params
      let url = `/vehicles/export-excel?type=${selectedType}`;
      
      if (exportLocationType === 'branch' && selectedBranchId) {
        url += `&branch_id=${selectedBranchId}`;
      } else if (exportLocationType === 'godown' && exportGodownId) {
        url += `&godownLocation=${exportGodownId}`;
      }

      const response = await axiosInstance.get(
        url,
        {
          responseType: 'blob'
        }
      );
      const url2 = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url2;
      link.setAttribute('download', `exported_data_${selectedType}.xlsx`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      setCsvDialogOpen(false);
      setSelectedType('');
      setSelectedBranchId('');
      setExportLocationType('');
      setExportGodownId('');
      showSuccess('Excel exported successfully!');
    } catch (error) {
      console.error('Excel export failed:', error);
      showError('Failed to export Excel.');
    } finally {
      setExportLoading(false);
    }
  };

  // Function to open Export Report modal
  const handleOpenExportReport = () => {
    if (!canExportReport) {
      showError('You do not have permission to export reports');
      return;
    }
    
    setExportReportModalOpen(true);
    setExportReportError('');
  };

  // NEW: Function to open GRN Excel modal
  const handleOpenGrnExcel = () => {
    if (!canExportReport) {
      showError('You do not have permission to export GRN report');
      return;
    }
    setGrnError('');
    setGrnExcelModalOpen(true);
  };

  const isVehicleBlocked = (status) => {
    return status?.toLowerCase() === 'blocked';
  };
  
  const isVehicleBooked = (status) => {
    return status?.toLowerCase() === 'booked';
  };
  
  const isVehicleBlockedOrBooked = (status) => {
    return isVehicleBlocked(status) || isVehicleBooked(status);
  };
  
  const isVehicleFriz = (status) => {
    return status?.toUpperCase() === 'FROZEN';
  };

  const handleAllocateClick = (vehicle) => {
    if (!canUpdateInwardStock) {
      showError('You do not have permission to allocate vehicles');
      return;
    }

    const extractId = (item) => {
      if (!item) return '';
      if (typeof item === 'object') {
        return item._id || item.id || '';
      }
      return item;
    };

    const vehicleDetails = {
      vehicleId: vehicle._id || vehicle.id,
      modelName: vehicle.modelName || '',
      colorName: vehicle.color?.name || vehicle.color?.id || vehicle.color || '',
      chassisNumber: vehicle.chassisNumber || '',
      locationName: vehicle.unloadLocation?.name || vehicle.subdealerLocation?.name || '',
      modelId: extractId(vehicle.model),
      colorId: extractId(vehicle.color),
      locationId: extractId(vehicle.unloadLocation || vehicle.subdealerLocation)
    };
    
    console.log('Vehicle details for allocation:', vehicleDetails);
    
    setVehicleAllocationDetails(vehicleDetails);
    setSelectedVehicleForAllocation(vehicle._id || vehicle.id);
    setAllocateModalOpen(true);
    handleClose();
  };

  if (loading && vehicles.length === 0) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <CSpinner color="primary" />
      </div>
    );
  }

  if (!canViewInwardStock) {
    return (
      <div className="alert alert-danger m-3" role="alert">
        You do not have permission to view Inward Stock.
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        {error}
      </div>
    );
  }

  const startRecord = (pagination.page - 1) * pagination.limit + 1;
  const endRecord = Math.min(pagination.page * pagination.limit, pagination.totalCount);

  // Calculate displayed page numbers (max 5 pages shown)
  let startPage = Math.max(1, pagination.page - 2);
  let endPage = Math.min(pagination.totalPages, pagination.page + 2);
  
  if (pagination.page <= 3) {
    endPage = Math.min(5, pagination.totalPages);
  }
  
  if (pagination.page >= pagination.totalPages - 2) {
    startPage = Math.max(1, pagination.totalPages - 4);
  }
  
  const displayedPages = [];
  for (let i = startPage; i <= endPage; i++) {
    displayedPages.push(i);
  }

  return (
    <div>
      <div className='title'>Inwarded Stock</div>
    
      <CCard className='table-container mt-4'>
        <CCardHeader className='card-header d-flex justify-content-between align-items-center'>
          <div>
            {canCreateInwardStock && (
              <CButton 
                size="sm" 
                className="action-btn me-1"
                onClick={addNewStock}
              >
                <CIcon icon={cilPlus} className='icon' /> New Stock
              </CButton>
            )}
            
            <CButton 
              size="sm" 
              className="action-btn me-1"
              onClick={openFilterModal}
            >
              <CIcon icon={cilSearch} className='icon' /> Filter
            </CButton>
            
            {isFilterApplied && (
              <CButton 
                size="sm" 
                className="action-btn me-1"
                onClick={clearFilter}
              >
                <CIcon icon={cilZoomOut} className='icon' /> Clear Filters
              </CButton>
            )}
           
            {canCreateInwardStock && (
              <CustomImportCSV />
            )}

            {/* Print QR Button */}
            {canCreateInwardStock && (
              <CButton 
                size="sm" 
                className="action-btn me-1"
                onClick={handleOpenPrintQR}
              >
                <CIcon icon={cilPrint} className='icon' /> Print QR
              </CButton>
            )}

            {/* Export Report Button */}
            {canExportReport && (
              <CButton 
                size="sm" 
                className="action-btn me-1"
                onClick={handleOpenExportReport}
                title="Export Stock Report"
              >
                <CIcon icon={cilFile} className='icon' /> Export Report
              </CButton>
            )}

            {/* NEW: GRN Excel Button */}
            {canExportReport && (
              <CButton 
                size="sm" 
                className="action-btn me-1"
                onClick={handleOpenGrnExcel}
                title="Export GRN Report by Inward Date"
              >
                <CIcon icon={cilFile} className='icon' /> GRN Excel
              </CButton>
            )}
          </div>
        </CCardHeader>
        
        <CCardBody>
          <div className="d-flex justify-content-between mb-3 align-items-center">
            <div className="d-flex align-items-center">
              <CFormLabel className="mb-0 me-2">Rows per page:</CFormLabel>
              <CFormSelect 
                value={pagination.limit} 
                onChange={(e) => handleLimitChange(e.target.value)}
                style={{ width: '80px' }}
                size="sm"
              >
                {PAGE_SIZE_OPTIONS.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </CFormSelect>
            </div>
            <div className='d-flex align-items-center'>
              <CFormLabel className='mt-1 m-1'>Search:</CFormLabel>
              <CFormInput
                type="text"
                className="d-inline-block square-search"
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search by chassis, model..."
                style={{ width: '250px' }}
              />
            </div>
          </div>

          {loading && (
            <div className="d-flex align-items-center py-2 text-muted" style={{ fontSize: '13px' }}>
              <CSpinner size="sm" color="primary" className="me-2" /> Loading records…
            </div>
          )}

          <div className="responsive-table-wrapper" style={{ opacity: loading ? 0.6 : 1, transition: 'opacity 0.2s' }}>
            <CTable striped bordered hover className='responsive-table'>
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell>Sr.no</CTableHeaderCell>
                  <CTableHeaderCell>Unload Location</CTableHeaderCell>
                  <CTableHeaderCell>Inward Date</CTableHeaderCell>
                  <CTableHeaderCell>Type</CTableHeaderCell>
                  <CTableHeaderCell>Vehicle Model</CTableHeaderCell>
                  <CTableHeaderCell>Color</CTableHeaderCell>
                  <CTableHeaderCell>Chassis No</CTableHeaderCell>
                  <CTableHeaderCell>QR Code</CTableHeaderCell>
                  <CTableHeaderCell>Current Status</CTableHeaderCell>
                  {(canUpdateInwardStock || canDeleteInwardStock || canViewInwardStock) && (
                    <CTableHeaderCell>Action</CTableHeaderCell>
                  )}
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {vehicles.length === 0 && !loading ? (
                  <CTableRow>
                    <CTableDataCell 
                      colSpan={(canUpdateInwardStock || canDeleteInwardStock || canViewInwardStock) ? "11" : "10"} 
                      className="text-center"
                    >
                      {searchTerm ? `No results found for "${searchTerm}"` : 'No inward details available'}
                    </CTableDataCell>
                  </CTableRow>
                ) : (
                  vehicles.map((vehicle, index) => {
                    const vehicleId = vehicle._id || vehicle.id;
                    const globalIndex = (pagination.page - 1) * pagination.limit + index + 1;
                    return (
                      <CTableRow key={vehicleId}>
                        <CTableDataCell>{globalIndex}</CTableDataCell>
                        <CTableDataCell>{vehicle.unloadLocation?.name || vehicle.subdealerLocation?.name}</CTableDataCell>
                        <CTableDataCell>{formatDate(vehicle.createdAt)}</CTableDataCell>
                        <CTableDataCell>{vehicle.type}</CTableDataCell>
                        <CTableDataCell>{vehicle.modelName || ''}</CTableDataCell>
                        <CTableDataCell>{vehicle.color?.name || vehicle.color?.id}</CTableDataCell>
                        <CTableDataCell>{vehicle.chassisNumber}</CTableDataCell>
                        <CTableDataCell>
                          {vehicle.qrCode && (
                            <a
                              href={`${config.baseURL || ''}${vehicle.qrCode}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{ display: 'inline-block' }}
                            >
                              <img
                                src={`${config.baseURL || ''}${vehicle.qrCode}`}
                                alt="QR Code"
                                style={{
                                  maxWidth: '100px',
                                  maxHeight: '50px',
                                  objectFit: 'contain',
                                  cursor: 'pointer'
                                }}
                              />
                            </a>
                          )}
                        </CTableDataCell>
                        <CTableDataCell>
                          <CBadge color={
                            vehicle.status?.toLowerCase() === 'available' ? 'success' :
                            vehicle.status?.toLowerCase() === 'blocked' ? 'danger' :
                            vehicle.status?.toLowerCase() === 'booked' ? 'warning' :
                            vehicle.status?.toLowerCase() === 'sold' ? 'secondary' :
                            'warning'
                          }>
                            {vehicle.status}
                          </CBadge>
                        </CTableDataCell>
                        
                        {(canUpdateInwardStock || canDeleteInwardStock || canViewInwardStock) && (
                          <CTableDataCell>
                            <CButton
                              size="sm"
                              className='option-button btn-sm'
                              onClick={(event) => handleClick(event, vehicleId)}
                              disabled={!canViewInwardStock && !canUpdateInwardStock && !canDeleteInwardStock}
                            >
                              <CIcon icon={cilSettings} />
                              Options
                            </CButton>
                            <Menu 
                              id={`action-menu-${vehicleId}`} 
                              anchorEl={anchorEl} 
                              open={menuId === vehicleId} 
                              onClose={handleClose}
                            >
                              {/* Edit Option - Only for SUPERADMIN */}
                              {isSuperAdmin && canUpdateInwardStock && (
                                <MenuItem onClick={() => handleEdit(vehicleId)}>
                                  <CIcon icon={cilPencil} className="me-2" />
                                  Edit
                                </MenuItem>
                              )}
                              
                              {/* Updated: Show Unblock for both Blocked and Booked status */}
                              {canUpdateInwardStock && isVehicleBlockedOrBooked(vehicle.status) && (
                                <MenuItem onClick={() => handleUnblockClick(vehicleId)}>
                                  <CIcon icon={cilLockUnlocked} className="me-2" />Unblock
                                </MenuItem>
                              )}
                              
                              {canUpdateInwardStock && isVehicleFriz(vehicle.status) && (
                                <MenuItem onClick={() => handleAllocateClick(vehicle)}>
                                  <CIcon icon={cilShare} className="me-2" />Allocate
                                </MenuItem>
                              )}
                              
                              {canDeleteInwardStock && (
                                <MenuItem onClick={() => handleDelete(vehicleId)}>
                                  <CIcon icon={cilTrash} className="me-2" />Delete
                                </MenuItem>
                              )}
                              
                              {canCreateInwardStock && (
                                <MenuItem onClick={() => handlePrintQR(vehicle)}>
                                  <CIcon icon={cilPrint} className="me-2" />
                                  Print QR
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

          {/* Pagination Component */}
          {pagination.totalCount > 0 && (
            <div className="mt-4">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="text-muted" style={{ fontSize: '13px' }}>
                  {loading ? 'Loading…' : `Showing ${startRecord}–${endRecord} of ${pagination.totalCount} records`}
                </span>
              </div>
              
              {pagination.totalPages > 1 && (
                <CPagination align="center" aria-label="Page navigation example">
                  {/* Previous Button */}
                  <CPaginationItem 
                    aria-label="Previous" 
                    onClick={() => handlePageChange(pagination.page - 1)}
                    disabled={pagination.page === 1 || loading}
                    className={pagination.page === 1 ? 'disabled' : ''}
                  >
                    <CIcon icon={cilChevronLeft} />
                  </CPaginationItem>
                  
                  {/* First Page */}
                  {pagination.page > 3 && pagination.totalPages > 5 && (
                    <>
                      <CPaginationItem 
                        onClick={() => handlePageChange(1)}
                        active={pagination.page === 1}
                        disabled={loading}
                      >
                        1
                      </CPaginationItem>
                      {pagination.page > 4 && <CPaginationItem disabled>...</CPaginationItem>}
                    </>
                  )}
                  
                  {/* Page Numbers */}
                  {displayedPages.map(page => (
                    <CPaginationItem 
                      key={page}
                      onClick={() => handlePageChange(page)}
                      active={pagination.page === page}
                      disabled={loading}
                    >
                      {page}
                    </CPaginationItem>
                  ))}
                  
                  {/* Last Page */}
                  {pagination.page < pagination.totalPages - 2 && pagination.totalPages > 5 && (
                    <>
                      {pagination.page < pagination.totalPages - 3 && <CPaginationItem disabled>...</CPaginationItem>}
                      <CPaginationItem 
                        onClick={() => handlePageChange(pagination.totalPages)}
                        active={pagination.page === pagination.totalPages}
                        disabled={loading}
                      >
                        {pagination.totalPages}
                      </CPaginationItem>
                    </>
                  )}
                  
                  {/* Next Button */}
                  <CPaginationItem 
                    aria-label="Next" 
                    onClick={() => handlePageChange(pagination.page + 1)}
                    disabled={pagination.page === pagination.totalPages || loading}
                    className={pagination.page === pagination.totalPages ? 'disabled' : ''}
                  >
                    <CIcon icon={cilChevronRight} />
                  </CPaginationItem>
                </CPagination>
              )}
            </div>
          )}
        </CCardBody>
      </CCard>

      {/* Unblock Modal */}
      <CModal visible={unblockModalOpen} onClose={resetUnblockModal}>
        <CModalHeader>
          <CModalTitle>Unblock Vehicle</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <div className="mb-3">
            <label className="form-label">Reason for Unblocking<span className='required'>*</span></label>
            <CFormTextarea
              value={unblockReason}
              onChange={(e) => setUnblockReason(e.target.value)}
              rows={3}
              required
            />
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton 
            color="secondary" 
            onClick={resetUnblockModal}
            disabled={unblockLoading}
          >
            Cancel
          </CButton>
          <CButton 
            className='submit-button'
            onClick={handleUnblockSubmit}
            disabled={unblockLoading}
          >
            {unblockLoading ? (
              <>
                <CSpinner size="sm" className="me-2" />
                Unblocking...
              </>
            ) : (
              'Unblock Vehicle'
            )}
          </CButton>
        </CModalFooter>
      </CModal>

      {/* Filter Modal - NOW USES PENDING STATE */}
      <CModal visible={filterModalOpen} onClose={resetFilterModal}>
        <CModalHeader>
          <CModalTitle>Filter Vehicles</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <div className="mb-3">
            <label className="form-label">Type:</label>
            <CFormSelect
              value={pendingFilterType}
              onChange={(e) => setPendingFilterType(e.target.value)}
            >
              <option value="">-- All Types --</option>
              <option value="EV">EV</option>
              <option value="ICE">ICE</option>
            </CFormSelect>
          </div>

          {/* Location Type Selection */}
          <div className="mb-3">
            <label className="form-label">Location Type:</label>
            <CFormSelect
              value={pendingFilterLocationType}
              onChange={(e) => {
                setPendingFilterLocationType(e.target.value);
                setPendingFilterBranchId('');
                setPendingFilterGodownId('');
              }}
            >
              <option value="">-- All Locations --</option>
              <option value="branch">Branch</option>
              <option value="godown">Godown</option>
            </CFormSelect>
          </div>

          {/* Branch Selection - shown when Branch is selected */}
          {pendingFilterLocationType === 'branch' && (
            <div className="mb-3">
              <label className="form-label">Branch:</label>
              <CFormSelect
                value={pendingFilterBranchId}
                onChange={(e) => setPendingFilterBranchId(e.target.value)}
              >
                <option value="">-- All Branches --</option>
                {branches.map((branch) => (
                  <option key={branch._id} value={branch._id}>
                    {branch.name}
                  </option>
                ))}
              </CFormSelect>
            </div>
          )}

          {/* Godown Selection - shown when Godown is selected */}
          {pendingFilterLocationType === 'godown' && (
            <div className="mb-3">
              <label className="form-label">Godown:</label>
              <CFormSelect
                value={pendingFilterGodownId}
                onChange={(e) => setPendingFilterGodownId(e.target.value)}
                disabled={loadingFilterGodowns}
              >
                <option value="">-- All Godowns --</option>
                {filterGodowns.map((godown) => (
                  <option key={godown._id} value={godown._id}>
                    {godown.name}
                    {godown.branchDetails?.name ? ` (${godown.branchDetails.name})` : ''}
                  </option>
                ))}
              </CFormSelect>
              {loadingFilterGodowns && (
                <div className="mt-2">
                  <CSpinner size="sm" className="me-1" />
                  <small>Loading godowns...</small>
                </div>
              )}
            </div>
          )}
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={resetFilterModal}>Cancel</CButton>
          <CButton className='submit-button' onClick={applyFilter}>
            Apply Filters
          </CButton>
        </CModalFooter>
      </CModal>

      {/* Export Excel Modal - UPDATED with Location Type */}
      <CModal visible={csvDialogOpen} onClose={resetExportModal}>
        <CModalHeader>
          <CModalTitle>Export Excel</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <div className="mb-3">
            <label className="form-label">Model Type:</label>
            <CFormSelect
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
            >
              <option value="">-- Select Model Type --</option>
              <option value="EV">EV</option>
              <option value="ICE">ICE</option>
            </CFormSelect>
          </div>

          {/* NEW: Location Type Selection */}
          <div className="mb-3">
            <label className="form-label">Location Type:<span className='required'>*</span></label>
            <CFormSelect
              value={exportLocationType}
              onChange={(e) => {
                setExportLocationType(e.target.value);
                setSelectedBranchId('');
                setExportGodownId('');
              }}
            >
              <option value="">-- Select Location Type --</option>
              <option value="branch">Branch</option>
              <option value="godown">Godown</option>
            </CFormSelect>
          </div>

          {/* Branch Selection - shown when Branch is selected */}
          {exportLocationType === 'branch' && (
            <div className="mb-3">
              <label className="form-label">Branch:<span className='required'>*</span></label>
              <CFormSelect
                value={selectedBranchId}
                onChange={(e) => setSelectedBranchId(e.target.value)}
              >
                <option value="">-- Select Branch --</option>
                {branches.map((branch) => (
                  <option key={branch._id} value={branch._id}>
                    {branch.name}
                  </option>
                ))}
              </CFormSelect>
            </div>
          )}

          {/* Godown Selection - shown when Godown is selected */}
          {exportLocationType === 'godown' && (
            <div className="mb-3">
              <label className="form-label">Godown:<span className='required'>*</span></label>
              <CFormSelect
                value={exportGodownId}
                onChange={(e) => setExportGodownId(e.target.value)}
                disabled={loadingExportGodowns}
              >
                <option value="">-- Select Godown --</option>
                {exportGodowns.map((godown) => (
                  <option key={godown._id} value={godown._id}>
                    {godown.name}
                    {godown.branchDetails?.name ? ` (${godown.branchDetails.name})` : ''}
                  </option>
                ))}
              </CFormSelect>
              {loadingExportGodowns && (
                <div className="mt-2">
                  <CSpinner size="sm" className="me-1" />
                  <small>Loading godowns...</small>
                </div>
              )}
            </div>
          )}
        </CModalBody>
        <CModalFooter>
          <CButton 
            className='submit-button' 
            onClick={handleExportExcel}
            disabled={
              !selectedType || 
              !exportLocationType ||
              (exportLocationType === 'branch' && !selectedBranchId) ||
              (exportLocationType === 'godown' && !exportGodownId) ||
              exportLoading
            }
          >
            {exportLoading ? 'Exporting...' : 'Export'}
          </CButton>
        </CModalFooter>
      </CModal>

      {/* Export Report Modal - Updated with Subdealer, Godown and All Territory options */}
      <CModal alignment="center" visible={exportReportModalOpen} onClose={resetExportReportModal} size="lg">
        <CModalHeader>
          <CModalTitle>
            <CIcon icon={cilFile} className="me-2" />
            Export Stock Report
          </CModalTitle>
        </CModalHeader>
        <CModalBody>
          {exportReportError && (
            <CAlert color="warning" className="mb-3">
              {exportReportError}
            </CAlert>
          )}
          
          <LocalizationProvider 
            dateAdapter={AdapterDateFns} 
            adapterLocale={enIN} 
          />
          
          {/* Model Type Selection */}
          <div className="mb-3">
            <label className="form-label">Model Type:</label>
            <CFormSelect
              value={selectedType}
              onChange={(e) => {
                setSelectedType(e.target.value);
                setExportReportError('');
              }}
              disabled={!canExportReport}
            >
              <option value="">-- Select Model Type --</option>
              <option value="EV">EV</option>
              <option value="ICE">ICE</option>
            </CFormSelect>
          </div>

          {/* Location Type Selection - Branch, Subdealer, Godown, or All Territory */}
          <div className="mb-3">
            <label className="form-label">Location Type:<span className='required'>*</span></label>
            <CFormSelect
              value={selectedLocationType}
              onChange={(e) => {
                setSelectedLocationType(e.target.value);
                setSelectedReportBranchId('');
                setSelectedSubdealerId('');
                setSelectedGodownId('');
                setExportReportError('');
              }}
              disabled={!canExportReport}
            >
              <option value="">-- Select Location Type --</option>
              <option value="branch">Branch</option>
              <option value="subdealer">Subdealer</option>
              <option value="godown">Godown</option>
              <option value="both">All Territory</option>
            </CFormSelect>
          </div>

          {/* Branch Selection - shown when Branch is selected */}
          {selectedLocationType === 'branch' && (
            <div className="mb-3">
              <label className="form-label">Branch:<span className='required'>*</span></label>
              <CFormSelect
                value={selectedReportBranchId}
                onChange={(e) => {
                  setSelectedReportBranchId(e.target.value);
                  setExportReportError('');
                }}
                disabled={!canExportReport}
              >
                <option value="">-- Select Branch --</option>
                {hasAllBranchAccess && (
                  <option value="all">All Branches</option>
                )}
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
                  setExportReportError('');
                }}
                disabled={!canExportReport || loadingSubdealers}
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

          {/* Godown Selection - shown when Godown is selected */}
          {selectedLocationType === 'godown' && (
            <div className="mb-3">
              <label className="form-label">Godown:<span className='required'>*</span></label>
              <CFormSelect
                value={selectedGodownId}
                onChange={(e) => {
                  setSelectedGodownId(e.target.value);
                  setExportReportError('');
                }}
                disabled={!canExportReport || loadingGodowns}
              >
                <option value="">-- Select Godown --</option>
                <option value="all">All Godowns</option>
                {godowns.map((godown) => (
                  <option key={godown._id} value={godown._id}>
                    {godown.name}
                    {godown.branchDetails?.name ? ` (${godown.branchDetails.name})` : ''}
                  </option>
                ))}
              </CFormSelect>
              {loadingGodowns && (
                <div className="mt-2">
                  <CSpinner size="sm" className="me-1" />
                  <small>Loading godowns...</small>
                </div>
              )}
            </div>
          )}

          {/* Helpful message when All Territory is selected */}
          {selectedLocationType === 'both' && (
            <div className="alert alert-info mb-3">
              <CIcon icon={cilInfo} className="me-2" />
              Exporting stock report for all territories (Branches + Subdealers + Godowns combined)
            </div>
          )}
        </CModalBody>
        <CModalFooter>
          <CButton 
            color="secondary" 
            onClick={resetExportReportModal}
            disabled={exportReportLoading}
          >
            Cancel
          </CButton>
          <CButton 
            className="submit-button"
            onClick={handleExportReport}
            disabled={
              !selectedType || 
              !selectedLocationType ||
              (selectedLocationType === 'branch' && !selectedReportBranchId) ||
              (selectedLocationType === 'subdealer' && !selectedSubdealerId) ||
              (selectedLocationType === 'godown' && !selectedGodownId) ||
              !canExportReport || 
              exportReportLoading
            }
          >
            {exportReportLoading ? (
              <>
                <CSpinner size="sm" className="me-2" />
                Exporting...
              </>
            ) : 'Export Report'}
          </CButton>
        </CModalFooter>
      </CModal>

      {/* NEW: GRN Excel Modal (Model Type removed) */}
      <CModal alignment="center" visible={grnExcelModalOpen} onClose={resetGrnExcelModal} size="lg">
        <CModalHeader>
          <CModalTitle>
            <CIcon icon={cilFile} className="me-2" />
            GRN Excel (By Inward Date)
          </CModalTitle>
        </CModalHeader>
        <CModalBody>
          {grnError && (
            <CAlert color="warning" className="mb-3">
              {grnError}
            </CAlert>
          )}
          
          <LocalizationProvider 
            dateAdapter={AdapterDateFns} 
            adapterLocale={enIN} 
          >
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">From Date:<span className='required'>*</span></label>
                <DatePicker
                  value={grnFromDate}
                  onChange={(newValue) => {
                    setGrnFromDate(newValue);
                    setGrnError('');
                  }}
                  slotProps={{ textField: { fullWidth: true, size: 'small' } }}
                  maxDate={grnToDate || undefined}
                />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">To Date:<span className='required'>*</span></label>
                <DatePicker
                  value={grnToDate}
                  onChange={(newValue) => {
                    setGrnToDate(newValue);
                    setGrnError('');
                  }}
                  slotProps={{ textField: { fullWidth: true, size: 'small' } }}
                  minDate={grnFromDate || undefined}
                />
              </div>
            </div>
          </LocalizationProvider>

          <div className="alert alert-info mb-0">
            <CIcon icon={cilInfo} className="me-2" />
            This will export the GRN report for all vehicles with inward dates between the selected From and To dates.
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton 
            color="secondary" 
            onClick={resetGrnExcelModal}
            disabled={grnLoading}
          >
            Cancel
          </CButton>
          <CButton 
            className="submit-button"
            onClick={handleGrnExcelExport}
            disabled={
              !grnFromDate || 
              !grnToDate || 
              grnLoading
            }
          >
            {grnLoading ? (
              <>
                <CSpinner size="sm" className="me-2" />
                Exporting...
              </>
            ) : 'Export GRN Excel'}
          </CButton>
        </CModalFooter>
      </CModal>

      {/* Import Response Modal */}
      <ImportResponseModal />

      {/* Print QR Selection Modal */}
      <CModal visible={printQrModalOpen} onClose={resetPrintQRModal} size="lg">
        <CModalHeader>
          <CModalTitle>Select Chassis Numbers for QR Printing</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <div className="mb-3">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <span className="badge bg-primary">Selected: {selectedChassisNumbers.length}/9</span>
                <small className="text-muted ms-2">(Maximum 9 chassis numbers allowed)</small>
              </div>
              <div>
                <CButton size="sm" className="me-2" onClick={selectAllChassis}>
                  <CIcon icon={cilCheck} className="me-1" /> Select All (Max 9)
                </CButton>
                <CButton size="sm" color="secondary" onClick={clearAllSelections}>
                  <CIcon icon={cilX} className="me-1" /> Clear All
                </CButton>
              </div>
            </div>
            
            {availableChassisNumbers.length === 0 ? (
              <div className="alert alert-info">
                No chassis numbers available for selection.
              </div>
            ) : (
              <div className="chassis-selection-grid" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                gap: '10px',
                maxHeight: '400px',
                overflowY: 'auto',
                padding: '10px',
                border: '1px solid #dee2e6',
                borderRadius: '5px'
              }}>
                {availableChassisNumbers.map((item, index) => (
                  <div 
                    key={index} 
                    className={`chassis-item p-3 border rounded ${item.selected ? 'border-primary bg-light' : ''}`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => toggleChassisSelection(item.chassisNumber)}
                  >
                    <div className="d-flex align-items-center">
                      <CFormCheck
                        checked={item.selected}
                        onChange={() => toggleChassisSelection(item.chassisNumber)}
                        className="me-2"
                      />
                      <div>
                        <div className="fw-bold">{item.chassisNumber}</div>
                        <small className="text-muted">{item.modelName}</small>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={resetPrintQRModal}>
            Cancel
          </CButton>
          <CButton 
            className='submit-button' 
            onClick={handleProceedToQRPreview}
            disabled={selectedChassisNumbers.length === 0}
          >
            Next <CIcon icon={cilPrint} className="ms-1" />
          </CButton>
        </CModalFooter>
      </CModal>

      {/* QR Preview and Print Modal */}
      <CModal visible={qrChassisModalOpen} onClose={resetQRPreviewModal} fullscreen>
        <CModalHeader>
          <CModalTitle>QR Codes Preview ({qrPreviewData.length} items)</CModalTitle>
        </CModalHeader>
        <CModalBody>
          {qrLoading ? (
            <div className="text-center py-5">
              <CSpinner color="primary" />
              <p className="mt-3">Loading QR codes...</p>
            </div>
          ) : (
            <div className="qr-preview-container">
              <div className="qr-grid" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '20px',
                marginBottom: '20px'
              }}>
                {qrPreviewData.map((vehicle, index) => {
                  const qrUrl = vehicle.qrCode ? `${config.baseURL || ''}${vehicle.qrCode}` : '';
                  return (
                    <div key={index} className="qr-preview-item text-center p-3 border rounded">
                      {qrUrl ? (
                        <img 
                          src={qrUrl} 
                          alt="QR Code" 
                          style={{
                            width: '150px',
                            height: '150px',
                            objectFit: 'contain',
                            marginBottom: '10px'
                          }}
                        />
                      ) : (
                        <div className="d-flex align-items-center justify-content-center" style={{
                          width: '150px',
                          height: '150px',
                          backgroundColor: '#f8f9fa',
                          margin: '0 auto 10px',
                          border: '1px dashed #dee2e6'
                        }}>
                          <span className="text-muted">No QR</span>
                        </div>
                      )}
                      <div className="fw-bold text-truncate">{vehicle.chassisNumber}</div>
                      <small className="text-muted">{vehicle.modelName || ''}</small>
                    </div>
                  );
                })}
              </div>
              
              {/* Fill remaining slots if less than 9 */}
              {qrPreviewData.length < 9 && (
                <div className="alert alert-info">
                  <CIcon icon={cilPrint} className="me-2" />
                  Preview shows {qrPreviewData.length} QR codes. You can add up to {9 - qrPreviewData.length} more.
                </div>
              )}
            </div>
          )}
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={resetQRPreviewModal}>
            Cancel
          </CButton>
          <CButton 
            color="secondary" 
            onClick={() => {
              resetQRPreviewModal();
              setPrintQrModalOpen(true);
            }}
          >
            <CIcon icon={cilSettings} className="me-1" /> Change Selection
          </CButton>
          <CButton 
            className='submit-button' 
            onClick={handlePrintQRs}
            disabled={qrPreviewData.length === 0}
          >
            <CIcon icon={cilPrint} className="me-1" /> Print QR Codes
          </CButton>
        </CModalFooter>
      </CModal>

      <AllocateVehicleModal
        vehicleId={selectedVehicleForAllocation}
        visible={allocateModalOpen}
        onClose={() => {
          setAllocateModalOpen(false);
          setVehicleAllocationDetails(null);
        }}
        onSuccess={() => {
          fetchData(); 
          setAllocateModalOpen(false);
        }}
        vehicleDetails={vehicleAllocationDetails}
      />
    </div>
  );
};

export default StockList;







// import '../../css/table.css';
// import {
//   React,
//   useState,
//   useEffect,
//   Link,
//   Menu,
//   MenuItem,
//   getDefaultSearchFields,
//   useTableFilter,
//   confirmDelete,
//   showError,
//   showSuccess,
//   axiosInstance
// } from '../../utils/tableImports';
// import '../../css/importCsv.css';
// import '../../css/form.css';
// import ImportInwardCSV from '../../views/csv/ImportInwardCSV';
// import { 
//   hasSafePagePermission,
//   MODULES, 
//   PAGES,
//   ACTIONS,
//   canViewPage,
//   canCreateInPage,
//   canUpdateInPage,
//   canDeleteInPage 
// } from '../../utils/modulePermissions';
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
//   CBadge,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CFormSelect,
//   CFormTextarea,
//   CFormCheck,
//   CAlert,
//   CAccordion,
//   CAccordionItem,
//   CAccordionHeader,
//   CAccordionBody,
//   CPagination,
//   CPaginationItem
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import { cilPlus, cilSearch, cilSettings, cilPencil, cilTrash, cilCloudDownload, cilZoomOut, cilLockUnlocked, cilShare, cilPrint, cilCheck, cilX, cilInfo, cilWarning, cilCheckCircle, cilFile, cilChevronLeft, cilChevronRight } from '@coreui/icons';
// import { useNavigate } from 'react-router-dom';
// import config from '../../config';
// import { useAuth } from '../../context/AuthContext';
// import AllocateVehicleModal from './AllocateVehicleModal';
// import tvsLogo from '../../assets/images/logo1.png';

// // Import date picker components
// import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// import TextField from '@mui/material/TextField';
// import { enIN } from 'date-fns/locale';
// import { useRef } from 'react';

// const PAGE_SIZE_OPTIONS = [25, 50, 100];
// const DEFAULT_LIMIT = 100;

// const StockList = () => {
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [menuId, setMenuId] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
  
//   // Server-side state
//   const [vehicles, setVehicles] = useState([]);
//   const [pagination, setPagination] = useState({
//     page: 1,
//     limit: DEFAULT_LIMIT,
//     totalCount: 0,
//     totalPages: 1,
//     hasNextPage: false,
//     hasPrevPage: false
//   });
  
//   // Search state - separate from UI to prevent unnecessary re-renders
//   const [searchTerm, setSearchTerm] = useState('');
//   // Debounce timer ref
//   const searchTimer = useRef(null);
  
//   const [branches, setBranches] = useState([]);
//   const [filterModalOpen, setFilterModalOpen] = useState(false);
//   const [filterType, setFilterType] = useState('');
//   const [filterBranchId, setFilterBranchId] = useState('');
//   const [isFilterApplied, setIsFilterApplied] = useState(false);
//   const [exportLoading, setExportLoading] = useState(false);

//   const [unblockModalOpen, setUnblockModalOpen] = useState(false);
//   const [selectedVehicleId, setSelectedVehicleId] = useState(null);
//   const [unblockReason, setUnblockReason] = useState('');
//   const [unblockLoading, setUnblockLoading] = useState(false);
//   const [allocateModalOpen, setAllocateModalOpen] = useState(false);
//   const [selectedVehicleForAllocation, setSelectedVehicleForAllocation] = useState(null);
//   const [vehicleAllocationDetails, setVehicleAllocationDetails] = useState(null);

//   // New states for Print QR functionality
//   const [printQrModalOpen, setPrintQrModalOpen] = useState(false);
//   const [qrChassisModalOpen, setQrChassisModalOpen] = useState(false);
//   const [selectedChassisNumbers, setSelectedChassisNumbers] = useState([]);
//   const [availableChassisNumbers, setAvailableChassisNumbers] = useState([]);
//   const [qrPreviewData, setQrPreviewData] = useState([]);
//   const [qrLoading, setQrLoading] = useState(false);
//   const [csvDialogOpen, setCsvDialogOpen] = useState(false);
//   const [selectedBranchId, setSelectedBranchId] = useState('');

//   // New state for import response modal
//   const [importResponseModalOpen, setImportResponseModalOpen] = useState(false);
//   const [importResponse, setImportResponse] = useState(null);
//   const [importLoading, setImportLoading] = useState(false);

//   // States for Export Report functionality
//   const [exportReportModalOpen, setExportReportModalOpen] = useState(false);
//   const [startDate, setStartDate] = useState(null);
//   const [endDate, setEndDate] = useState(null);
//   const [selectedReportBranchId, setSelectedReportBranchId] = useState('');
//   const [selectedType, setSelectedType] = useState('');
//   const [exportReportError, setExportReportError] = useState('');
//   const [exportReportLoading, setExportReportLoading] = useState(false);
  
//   // New states for subdealer filter in Export Report
//   const [subdealers, setSubdealers] = useState([]);
//   const [selectedSubdealer, setSelectedSubdealer] = useState('');
//   const [subdealerSearchTerm, setSubdealerSearchTerm] = useState('');
//   const [showSubdealerDropdown, setShowSubdealerDropdown] = useState(false);
//   const [subdealerLoading, setSubdealerLoading] = useState(false);

//   const { permissions = [], user } = useAuth();
//   const hasAllBranchAccess = user?.branchAccess === "ALL";
//   const navigate = useNavigate();

//   const formatDate = (dateString) => {
//     if (!dateString) return '';
    
//     try {
//       const date = new Date(dateString);
//       if (isNaN(date.getTime())) return '';
      
//       const day = String(date.getDate()).padStart(2, '0');
//       const month = String(date.getMonth() + 1).padStart(2, '0');
//       const year = date.getFullYear();
      
//       return `${day}-${month}-${year}`;
//     } catch (error) {
//       console.error('Error formatting date:', error);
//       return '';
//     }
//   };

//   // Format date to YYYY-MM-DD for API
//   const formatDateForAPI = (date) => {
//     if (!date) return '';
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const day = String(date.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   // Page-level permission checks for Inward Stock page under Purchase module
//   const hasInwardStockView = hasSafePagePermission(
//     permissions, 
//     MODULES.PURCHASE, 
//     PAGES.PURCHASE.INWARD_STOCK, 
//     ACTIONS.VIEW
//   );
  
//   const hasInwardStockCreate = hasSafePagePermission(
//     permissions, 
//     MODULES.PURCHASE, 
//     PAGES.PURCHASE.INWARD_STOCK, 
//     ACTIONS.CREATE
//   );
  
//   const hasInwardStockUpdate = hasSafePagePermission(
//     permissions, 
//     MODULES.PURCHASE, 
//     PAGES.PURCHASE.INWARD_STOCK, 
//     ACTIONS.UPDATE
//   );
  
//   const hasInwardStockDelete = hasSafePagePermission(
//     permissions, 
//     MODULES.PURCHASE, 
//     PAGES.PURCHASE.INWARD_STOCK, 
//     ACTIONS.DELETE
//   );

//   // Using convenience functions for cleaner code
//   const canViewInwardStock = canViewPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
//   const canCreateInwardStock = canCreateInPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
//   const canUpdateInwardStock = canUpdateInPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
//   const canDeleteInwardStock = canDeleteInPage(permissions, MODULES.PURCHASE, PAGES.PURCHASE.INWARD_STOCK);
  
//   // For export, you might need a specific permission or use CREATE permission
//   const canExportInwardStock = hasInwardStockCreate || canCreateInwardStock;
//   const canExportReport = canCreateInwardStock; // Using CREATE permission for report export

//   const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
//   const branchId = storedUser.branch?._id;
//   const userRole = localStorage.getItem('userRole') || 
//                    (storedUser.roles?.[0]?.name || '').toUpperCase();

//   // Check if user is SUPERADMIN
//   const isSuperAdmin = userRole === 'SUPERADMIN' || 
//                        (storedUser.roles?.[0]?.isSuperAdmin === true);

//   useEffect(() => {
//     if (!canViewInwardStock) {
//       showError('You do not have permission to view Inward Stock');
//       navigate('/dashboard');
//       return;
//     }
    
//     fetchBranches();
//     fetchSubdealers(); // Fetch subdealers when component mounts
//   }, []);

//   // Initial data fetch
//   useEffect(() => {
//     if (canViewInwardStock) {
//       fetchData();
//     }
//   }, [pagination.page, pagination.limit, filterType, filterBranchId]);

//   // Debounced search
//   useEffect(() => {
//     if (!canViewInwardStock) return;
    
//     // Clear previous timer
//     if (searchTimer.current) {
//       clearTimeout(searchTimer.current);
//     }
    
//     // Set new timer
//     searchTimer.current = setTimeout(() => {
//       // Reset to page 1 when searching
//       setPagination(prev => ({ ...prev, page: 1 }));
//       fetchData(1, pagination.limit, searchTerm);
//     }, 500);
    
//     // Cleanup
//     return () => {
//       if (searchTimer.current) {
//         clearTimeout(searchTimer.current);
//       }
//     };
//   }, [searchTerm]);

//   const fetchData = async (page = pagination.page, limit = pagination.limit, search = searchTerm) => {
//     try {
//       setLoading(true);
      
//       // Build URL with query parameters
//       const params = new URLSearchParams();
//       params.append('page', page);
//       params.append('limit', limit);
      
//       // Apply search if provided
//       if (search && search.trim()) {
//         params.append('search', search.trim());
//       }
      
//       // Apply type filter if provided
//       if (filterType) {
//         params.append('type', filterType);
//       }
      
//       // Apply branch filter if provided
//       if (filterBranchId) {
//         params.append('location', filterBranchId);
//       }
      
//       const url = `/vehicles?${params.toString()}`;
      
//       const response = await axiosInstance.get(url);
      
//       // Filter out sold vehicles from the response
//       const nonSoldVehicles = response.data.data.vehicles.filter(
//         (vehicle) => vehicle.status !== 'sold' && vehicle.status !== 'Sold' && vehicle.status !== 'SOLD'
//       );
      
//       setVehicles(nonSoldVehicles);
//       setPagination({
//         page: response.data.data.pagination.page,
//         limit: response.data.data.pagination.limit,
//         totalCount: response.data.data.pagination.totalCount,
//         totalPages: response.data.data.pagination.totalPages,
//         hasNextPage: response.data.data.pagination.hasNextPage,
//         hasPrevPage: response.data.data.pagination.hasPrevPage
//       });
      
//       setError(null);
//     } catch (error) {
//       const message = showError(error);
//       if (message) {
//         setError(message);
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchBranches = async () => {
//     try {
//       const response = await axiosInstance.get('/branches');
//       setBranches(response.data.data || []);
//     } catch (error) {
//       console.log('Error fetching branches', error);
//     }
//   };

//   // Fetch subdealers for the export report modal
//   const fetchSubdealers = async () => {
//     try {
//       setSubdealerLoading(true);
//       const response = await axiosInstance.get('/subdealers');
      
//       if (response.data?.data?.subdealers) {
//         // Filter only active subdealers
//         const activeSubdealers = response.data.data.subdealers.filter(
//           subdealer => subdealer.status === 'active'
//         );
//         setSubdealers(activeSubdealers);
//       }
//     } catch (error) {
//       console.error('Error fetching subdealers:', error);
//       toast.error('Failed to load subdealers');
//     } finally {
//       setSubdealerLoading(false);
//     }
//   };

//   // Filter subdealers based on search term
//   const filteredSubdealers = subdealers.filter(subdealer =>
//     subdealer.name.toLowerCase().includes(subdealerSearchTerm.toLowerCase())
//   );

//   // Handle page change
//   const handlePageChange = (newPage) => {
//     if (newPage < 1 || newPage > pagination.totalPages) return;
    
//     setPagination(prev => ({ ...prev, page: newPage }));
//     // Scroll to top when page changes
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   // Handle rows per page change
//   const handleLimitChange = (newLimit) => {
//     setPagination(prev => ({ 
//       ...prev, 
//       limit: parseInt(newLimit, 10),
//       page: 1 // Reset to first page when changing limit
//     }));
//   };

//   // Handle search input
//   const handleSearch = (value) => {
//     setSearchTerm(value);
//   };

//   // Modified handleImportSuccess function to show response modal
//   const handleImportSuccess = (response) => {
//     if (!canCreateInwardStock) {
//       showError('You do not have permission to import vehicles');
//       return;
//     }
    
//     // Set import response and show modal
//     setImportResponse(response);
//     setImportResponseModalOpen(true);
    
//     // Refresh data if any vehicles were imported or updated
//     if (response?.data?.imported > 0 || response?.data?.updated > 0) {
//       fetchData();
//     }
//   };

//   // Reset functions
//   const resetExportModal = () => {
//     setSelectedType('');
//     setSelectedBranchId('');
//     setCsvDialogOpen(false);
//   };

//   const resetFilterModal = () => {
//     setFilterType('');
//     setFilterBranchId('');
//     setFilterModalOpen(false);
//   };

//   const resetUnblockModal = () => {
//     setUnblockReason('');
//     setSelectedVehicleId(null);
//     setUnblockModalOpen(false);
//   };

//   // Reset Print QR modal
//   const resetPrintQRModal = () => {
//     setPrintQrModalOpen(false);
//     setAvailableChassisNumbers([]);
//     setSelectedChassisNumbers([]);
//   };

//   // Reset QR Preview modal
//   const resetQRPreviewModal = () => {
//     setQrChassisModalOpen(false);
//     setQrPreviewData([]);
//   };

//   // Reset Import Response modal
//   const resetImportResponseModal = () => {
//     setImportResponse(null);
//     setImportResponseModalOpen(false);
//   };

//   // Reset Export Report modal
//   const resetExportReportModal = () => {
//     setSelectedReportBranchId('');
//     setSelectedSubdealer(''); // Reset subdealer selection
//     setSubdealerSearchTerm(''); // Reset subdealer search term
//     setExportReportError('');
//     setExportReportModalOpen(false);
//   };

//   // Close subdealer dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (showSubdealerDropdown && !event.target.closest('.subdealer-dropdown-container')) {
//         setShowSubdealerDropdown(false);
//       }
//     };
//     document.addEventListener('click', handleClickOutside);
//     return () => document.removeEventListener('click', handleClickOutside);
//   }, [showSubdealerDropdown]);

//   // Reset branch selection when subdealer is selected
//   useEffect(() => {
//     if (selectedSubdealer) {
//       setSelectedReportBranchId('');
//     }
//   }, [selectedSubdealer]);

//   // Reset subdealer selection when branch is selected
//   useEffect(() => {
//     if (selectedReportBranchId) {
//       setSelectedSubdealer('');
//       setSubdealerSearchTerm('');
//     }
//   }, [selectedReportBranchId]);

//   // Handle Export Report
//   // Handle Export Report
// const handleExportReport = async () => {
//   if (!canExportReport) {
//     showError('You do not have permission to export reports');
//     return;
//   }
  
//   // Clear previous errors
//   setExportReportError('');
  
//   // Validate that either branch or subdealer is selected
//   if (!selectedReportBranchId && !selectedSubdealer) {
//     setExportReportError('Please select either a branch or a subdealer');
//     return;
//   }

//   try {
//     setExportReportLoading(true);
    
//     const formattedStartDate = formatDateForAPI(startDate);
//     const formattedEndDate = formatDateForAPI(endDate);

//     // Build query parameters for the stock report API
//     const params = new URLSearchParams({
//       modelType: selectedType,
//       format: 'excel'
//     });

//     // Add dates if provided
//     if (formattedStartDate) {
//       params.append('startDate', formattedStartDate);
//     }
//     if (formattedEndDate) {
//       params.append('endDate', formattedEndDate);
//     }

//     // Handle subdealer selection
//     if (selectedSubdealer) {
//       params.append('locationType', 'SUBDEALER');
//       if (selectedSubdealer === 'all') {
//         params.append('subdealerId', 'all');
//       } else {
//         params.append('subdealerId', selectedSubdealer);
//       }
//     } 
//     // Handle branch selection
//     else if (selectedReportBranchId) {
//       params.append('locationType', 'BRANCH');
//       params.append('branchId', selectedReportBranchId);
//     }
    
//     const response = await axiosInstance.get(
//       `/reports/stock/current?${params.toString()}`,
//       { responseType: 'blob' }
//     );

//     // Check content type to see if it's an error
//     const contentType = response.headers['content-type'];
    
//     if (contentType && contentType.includes('application/json')) {
//       // It's a JSON error response, parse it
//       const text = await new Promise((resolve, reject) => {
//         const reader = new FileReader();
//         reader.onload = () => resolve(reader.result);
//         reader.onerror = reject;
//         reader.readAsText(response.data);
//       });
      
//       const errorData = JSON.parse(text);
      
//       // Show the exact error message from API
//       if (!errorData.success && errorData.message) {
//         setExportReportError(errorData.message);
//         showError(errorData.message);
//         return;
//       }
//     }

//     // Handle Excel file download
//     const blob = new Blob([response.data], { 
//       type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
//     });
    
//     const url = window.URL.createObjectURL(blob);
//     const link = document.createElement('a');
//     link.href = url;
    
//     // Generate filename
//     let sourceName = '';
//     if (selectedSubdealer) {
//       if (selectedSubdealer === 'all') {
//         sourceName = 'All_Subdealers';
//       } else {
//         const subdealer = subdealers.find(s => s._id === selectedSubdealer);
//         sourceName = subdealer?.name || 'Subdealer';
//       }
//     } else if (selectedReportBranchId) {
//       sourceName = branches.find(b => b._id === selectedReportBranchId)?.name || 'Branch';
//     }
    
//     const currentDate = formatDate(new Date());
//     const fileName = `Stock_Report_${sourceName}_${currentDate}.xlsx`;
//     link.setAttribute('download', fileName);
    
//     document.body.appendChild(link);
//     link.click();
//     link.remove();
    
//     window.URL.revokeObjectURL(url);

//     resetExportReportModal();
//     showSuccess('Stock report exported successfully!');
    
//   } catch (error) {
//     console.error('Error exporting stock report:', error);
    
//     // For blob errors, we need to read the blob
//     if (error.response && error.response.data instanceof Blob) {
//       try {
//         const text = await new Promise((resolve, reject) => {
//           const reader = new FileReader();
//           reader.onload = () => resolve(reader.result);
//           reader.onerror = reject;
//           reader.readAsText(error.response.data);
//         });
        
//         const errorData = JSON.parse(text);
        
//         // Show the exact error message from API
//         if (errorData.message) {
//           setExportReportError(errorData.message);
//           showError(errorData.message);
//         }
//       } catch (parseError) {
//         console.error('Error parsing error response:', parseError);
//         setExportReportError('Failed to export stock report');
//         showError('Failed to export stock report');
//       }
//     } else if (error.response?.data?.message) {
//       // Regular error with message in response
//       setExportReportError(error.response.data.message);
//       showError(error.response.data.message);
//     } else if (error.message) {
//       // Network or other errors
//       setExportReportError(error.message);
//       showError(error.message);
//     } else {
//       setExportReportError('Failed to export stock report');
//       showError('Failed to export stock report');
//     }
    
//   } finally {
//     setExportReportLoading(false);
//   }
// };

//   // Custom Import CSV component with response handling
//   const CustomImportCSV = () => {
//     const [selectedFile, setSelectedFile] = useState(null);
//     const [importType, setImportType] = useState('ICE');
//     const [importBranchId, setImportBranchId] = useState('');

//     const handleFileChange = (e) => {
//       setSelectedFile(e.target.files[0]);
//     };

//     const handleImport = async () => {
//       if (!selectedFile) {
//         showError('Please select a file');
//         return;
//       }

//       if (!importBranchId) {
//         showError('Please select a branch');
//         return;
//       }

//       const formData = new FormData();
//       formData.append('file', selectedFile);

//       setImportLoading(true);
//       try {
//         const response = await axiosInstance.post(
//           `/vehicles/import-excel?type=${importType}&branch_id=${importBranchId}`,
//           formData,
//           {
//             headers: {
//               'Content-Type': 'multipart/form-data',
//             },
//           }
//         );
        
//         // Call the success handler with the response
//         handleImportSuccess(response.data);
        
//         // Reset file input
//         setSelectedFile(null);
//         document.getElementById('import-file-input').value = '';
        
//         // Reset import form
//         setImportType('ICE');
//         setImportBranchId('');
//       } catch (error) {
//         console.error('Import failed:', error);
//         showError(error.response?.data?.message || 'Failed to import Excel file');
//       } finally {
//         setImportLoading(false);
//       }
//     };

//     return (
//       <>
//         <CButton 
//           size="sm" 
//           className="action-btn me-1"
//           onClick={() => setCsvDialogOpen(true)}
//         >
//           <CIcon icon={cilCloudDownload} className='icon' /> Export Excel
//         </CButton>

//         <CButton 
//           size="sm" 
//           className="action-btn me-1"
//           onClick={() => {
//             // Clear any previous import response before opening modal
//             setImportResponse(null);
//             setImportResponseModalOpen(true);
//           }}
//         >
//           <CIcon icon={cilCloudDownload} className='icon' /> Import Excel
//         </CButton>

//         {/* Import Modal */}
//         <CModal visible={importResponseModalOpen} onClose={resetImportResponseModal}>
//           <CModalHeader>
//             <CModalTitle>Import Excel File</CModalTitle>
//           </CModalHeader>
//           <CModalBody>
//             <div className="mb-3">
//               <label className="form-label">Model Type:</label>
//               <CFormSelect
//                 value={importType}
//                 onChange={(e) => setImportType(e.target.value)}
//               >
//                 <option value="EV">EV</option>
//                 <option value="ICE">ICE</option>
//               </CFormSelect>
//             </div>

//             <div className="mb-3">
//               <label className="form-label">Branch:</label>
//               <CFormSelect
//                 value={importBranchId}
//                 onChange={(e) => setImportBranchId(e.target.value)}
//               >
//                 <option value="">-- Select Branch --</option>
//                 {branches.map((branch) => (
//                   <option key={branch._id} value={branch._id}>
//                     {branch.name}
//                   </option>
//                 ))}
//               </CFormSelect>
//             </div>

//             <div className="mb-3">
//               <label className="form-label">Select Excel File:</label>
//               <CFormInput
//                 type="file"
//                 id="import-file-input"
//                 accept=".xlsx,.xls"
//                 onChange={handleFileChange}
//               />
//               <small className="text-muted">
//                 Supported formats: .xlsx, .xls
//               </small>
//             </div>

//             {selectedFile && (
//               <CAlert color="info">
//                 Selected file: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(2)} KB)
//               </CAlert>
//             )}
//           </CModalBody>
//           <CModalFooter>
//             <CButton 
//               color="secondary" 
//               onClick={resetImportResponseModal}
//               disabled={importLoading}
//             >
//               Cancel
//             </CButton>
//             <CButton 
//               className='submit-button' 
//               onClick={handleImport}
//               disabled={!selectedFile || !importBranchId || importLoading}
//             >
//               {importLoading ? (
//                 <>
//                   <CSpinner size="sm" className="me-2" />
//                   Importing...
//                 </>
//               ) : (
//                 'Import'
//               )}
//             </CButton>
//           </CModalFooter>
//         </CModal>
//       </>
//     );
//   };

//   // Import Response Modal
//   const ImportResponseModal = () => {
//     if (!importResponse) return null;

//     const { status, message, data } = importResponse;
//     const isSuccess = status === 'success';
    
//     const stats = [
//       { label: 'Total Processed', value: data.totalProcessed, icon: cilInfo, color: 'info' },
//       { label: 'Successfully Imported', value: data.imported, icon: cilCheckCircle, color: 'success' },
//       { label: 'Updated', value: data.updated, icon: cilPencil, color: 'warning' },
//       { label: 'Skipped', value: data.skipped, icon: cilWarning, color: 'danger' },
//       { label: 'Model Color Validations', value: data.modelColorValidations, icon: cilCheck, color: 'primary' },
//       { label: 'Cache Size', value: data.cacheSize, icon: cilCloudDownload, color: 'secondary' }
//     ];

//     return (
//       <CModal visible={importResponseModalOpen} onClose={resetImportResponseModal} size="lg">
//         <CModalHeader>
//           <CModalTitle>
//             <CIcon icon={isSuccess ? cilCheckCircle : cilWarning} className={`me-2 text-${isSuccess ? 'success' : 'warning'}`} />
//             Import Results
//           </CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <CAlert color={isSuccess ? 'success' : 'warning'} className="mb-4">
//             <h5 className="alert-heading">{message}</h5>
//             <p className="mb-0">Import process completed. Below are the details:</p>
//           </CAlert>

//           {/* Statistics Grid */}
//           <div className="row mb-4">
//             {stats.map((stat, index) => (
//               <div key={index} className="col-md-4 mb-3">
//                 <div className="card border-0 shadow-sm">
//                   <div className="card-body text-center">
//                     <CIcon icon={stat.icon} size="xl" className={`text-${stat.color} mb-2`} />
//                     <h3 className="card-title">{stat.value}</h3>
//                     <p className="card-text text-muted mb-0">{stat.label}</p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Errors Section */}
//           {data.errors && data.errors.length > 0 && (
//             <CAccordion className="mb-3">
//               <CAccordionItem itemKey="errors">
//                 <CAccordionHeader>
//                   <CIcon icon={cilWarning} className="me-2 text-danger" />
//                   Errors ({data.errors.length})
//                 </CAccordionHeader>
//                 <CAccordionBody>
//                   <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
//                     <ul className="list-group list-group-flush">
//                       {data.errors.map((error, index) => (
//                         <li key={index} className="list-group-item">
//                           <div className="d-flex">
//                             <span className="badge bg-danger me-2">{index + 1}</span>
//                             <span className="text-danger">{error}</span>
//                           </div>
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 </CAccordionBody>
//               </CAccordionItem>
//             </CAccordion>
//           )}

//           {/* Summary */}
//           <div className="alert alert-info">
//             <h6 className="alert-heading">Summary:</h6>
//             <ul className="mb-0">
//               <li>Total rows processed: <strong>{data.totalProcessed}</strong></li>
//               <li>New vehicles imported: <strong>{data.imported}</strong></li>
//               <li>Existing vehicles updated: <strong>{data.updated}</strong></li>
//               <li>Rows skipped due to errors: <strong>{data.skipped}</strong></li>
//               {data.errors && data.errors.length > 0 && (
//                 <li>Please review the errors above and fix them in your Excel file before re-importing.</li>
//               )}
//             </ul>
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             color="secondary" 
//             onClick={resetImportResponseModal}
//           >
//             Close
//           </CButton>
//         </CModalFooter>
//       </CModal>
//     );
//   };

//   // Function to open chassis selection modal for Print QR
//   const handleOpenPrintQR = () => {
//     if (!canViewInwardStock) {
//       showError('You do not have permission to print QR codes');
//       return;
//     }
    
//     // Get all available chassis numbers from current page data
//     const chassisList = vehicles.map(vehicle => ({
//       chassisNumber: vehicle.chassisNumber,
//       id: vehicle._id || vehicle.id,
//       modelName: vehicle.modelName || '',
//       selected: false
//     }));
    
//     setAvailableChassisNumbers(chassisList);
//     setSelectedChassisNumbers([]);
//     setPrintQrModalOpen(true);
//   };

//   // Function to toggle chassis selection
//   const toggleChassisSelection = (chassisNumber) => {
//     setAvailableChassisNumbers(prev => 
//       prev.map(item => 
//         item.chassisNumber === chassisNumber 
//           ? { ...item, selected: !item.selected }
//           : item
//       )
//     );

//     setSelectedChassisNumbers(prev => {
//       if (prev.includes(chassisNumber)) {
//         return prev.filter(num => num !== chassisNumber);
//       } else {
//         if (prev.length < 9) {
//           return [...prev, chassisNumber];
//         } else {
//           showError('Maximum 9 chassis numbers can be selected');
//           return prev;
//         }
//       }
//     });
//   };

//   // Function to select all chassis (max 9)
//   const selectAllChassis = () => {
//     const maxSelect = Math.min(availableChassisNumbers.length, 9);
//     const selected = availableChassisNumbers.slice(0, maxSelect).map(item => item.chassisNumber);
    
//     setAvailableChassisNumbers(prev => 
//       prev.map((item, index) => ({
//         ...item,
//         selected: index < maxSelect
//       }))
//     );
    
//     setSelectedChassisNumbers(selected);
//   };

//   // Function to clear all selections
//   const clearAllSelections = () => {
//     setAvailableChassisNumbers(prev => 
//       prev.map(item => ({ ...item, selected: false }))
//     );
//     setSelectedChassisNumbers([]);
//   };

//   // Function to proceed to QR preview
//   const handleProceedToQRPreview = () => {
//     if (selectedChassisNumbers.length === 0) {
//       showError('Please select at least one chassis number');
//       return;
//     }
    
//     // Find the vehicle data for selected chassis numbers from current page
//     const selectedVehicles = vehicles.filter(vehicle => 
//       selectedChassisNumbers.includes(vehicle.chassisNumber)
//     );
    
//     setQrPreviewData(selectedVehicles);
//     setPrintQrModalOpen(false);
//     setQrChassisModalOpen(true);
//   };

//   // Function to generate QR print HTML
//   const generateQRPrintHTML = (vehicles) => {
//     return `
//       <!DOCTYPE html>
//       <html>
//       <head>
//         <title>Print QR Codes</title>
//         <style>
//           body {
//             font-family: Arial, sans-serif;
//             margin: 0;
//             padding: 20px;
//             background-color: #fff;
//           }
//           .page {
//             width: 210mm;
//             margin: 0 auto;
//           }
//           .header {
//             text-align: center;
//             margin-bottom: 20px;
//             padding-bottom: 10px;
//             border-bottom: 2px solid #000;
//           }
//           .header img {
//             height: 60px;
//           }
//           .header h1 {
//             margin: 10px 0;
//             color: #333;
//             font-size: 24px;
//           }
//           .qr-grid {
//             display: grid;
//             grid-template-columns: repeat(3, 1fr);
//             gap: 20px;
//             margin-bottom: 20px;
//           }
//           .qr-item {
//             text-align: center;
//             padding: 10px;
//             border: 1px solid #ddd;
//             border-radius: 5px;
//             page-break-inside: avoid;
//           }
//           .qr-image {
//             width: 120px;
//             height: 120px;
//             object-fit: contain;
//             margin-bottom: 10px;
//           }
//           .chassis-number {
//             font-weight: bold;
//             color: #333;
//             margin-top: 5px;
//             font-size: 12px;
//             word-break: break-all;
//           }
//           .model-name {
//             color: #666;
//             font-size: 11px;
//             margin-bottom: 5px;
//           }
//           .footer {
//             text-align: center;
//             margin-top: 30px;
//             padding-top: 10px;
//             border-top: 1px solid #ddd;
//             color: #666;
//             font-size: 12px;
//           }
//           @media print {
//             body {
//               padding: 0;
//             }
//             .page {
//               width: 100%;
//             }
//             .qr-grid {
//               page-break-inside: avoid;
//             }
//             .qr-item {
//               border: 1px solid #000;
//             }
//           }
//         </style>
//       </head>
//       <body>
//         <div class="page">
//           <div class="header">
//             <img src="${tvsLogo}" alt="TVS Logo" />
//             <h1>QR Codes - Inward Stock</h1>
//             <p>Total QR Codes: ${vehicles.length} | Printed on: ${new Date().toLocaleDateString()}</p>
//           </div>
          
//           <div class="qr-grid">
//             ${vehicles.map((vehicle, index) => {
//               const qrUrl = vehicle.qrCode ? `${config.baseURL || ''}${vehicle.qrCode}` : '';
//               return `
//                 <div class="qr-item">
//                   ${qrUrl ? `<img src="${qrUrl}" class="qr-image" alt="QR Code" />` : '<div class="qr-image">No QR</div>'}
//                   <div class="model-name">${vehicle.modelName || ''}</div>
//                   <div class="chassis-number">${vehicle.chassisNumber || '-'}</div>
//                 </div>
//               `;
//             }).join('')}
//           </div>
          
//           <div class="footer">
//             <p>Generated by TVS Inventory Management System</p>
//           </div>
//         </div>
        
//         <script>
//           window.onload = function() {
//             window.print();
//             setTimeout(function() {
//               window.close();
//             }, 100);
//           };
//         </script>
//       </body>
//       </html>
//     `;
//   };

//   // Function to handle QR printing
//   const handlePrintQRs = () => {
//     if (qrPreviewData.length === 0) {
//       showError('No QR codes to print');
//       return;
//     }

//     const printWindow = window.open('', '_blank', 'width=800,height=600');
//     printWindow.document.write(generateQRPrintHTML(qrPreviewData));
//     printWindow.document.close();
//   };

//   const handlePrintQR = (vehicle) => {
//     if (!canViewInwardStock) {
//       showError('You do not have permission to print QR codes');
//       return;
//     }
    
//     const qrUrl = vehicle.qrCode
//       ? `${config.baseURL || ''}${vehicle.qrCode}`
//       : '';
  
//     const printWindow = window.open('', '_blank', 'width=400,height=500');
  
//     printWindow.document.write(`
//       <html>
//         <head>
//           <title>Print QR</title>
//           <style>
//             body {
//               font-family: Arial, sans-serif;
//               text-align: center,
//               padding: 20px,
//             }
//             .qr-container {
//               border: 1px solid #000,
//               padding: 15px,
//               width: 400px,
//               margin: auto,
//             }
//             img {
//               width: 250px,
//               height: 250px,
//               margin-bottom: 10px,
//             }
//             .label {
//               font-weight: bold,
//               margin-top: 8px,
//             }
//             .value {
//               margin-bottom: 6px,
//             }
//           </style>
//         </head>
//         <body>
//           <div class="qr-container">
//             ${qrUrl ? `<img src="${qrUrl}" />` : '<p>No QR Available</p>'}

//             <div class="label">Chassis Number</div>
//             <div class="value">${vehicle.chassisNumber || '-'}</div>

//             <div class="label">Model Name</div>
//             <div class="value">${vehicle.modelName || '-'}</div>

//             <div class="label">Key Number</div>
//             <div class="value">${vehicle.keyNumber || '-'}</div>
//           </div>

//           <script>
//             window.onload = function () {
//               window.print();
//               window.onafterprint = window.close;
//             }
//           </script>
//         </body>
//       </html>
//     `);
  
//     printWindow.document.close();
//   };

//   const handleClick = (event, id) => {
//     if (!canViewInwardStock && !canUpdateInwardStock && !canDeleteInwardStock) {
//       showError('You do not have permission to access this menu');
//       return;
//     }
    
//     setAnchorEl(event.currentTarget);
//     setMenuId(id);
//   };

//   const handleClose = () => {
//     setAnchorEl(null);
//     setMenuId(null);
//   };

//   const handleUnblockClick = (vehicleId) => {
//     if (!canUpdateInwardStock) {
//       showError('You do not have permission to unblock vehicles');
//       return;
//     }
//     setSelectedVehicleId(vehicleId);
//     setUnblockModalOpen(true);
//     handleClose();
//   };

//   const handleUnblockSubmit = async () => {
//     if (!canUpdateInwardStock) {
//       showError('You do not have permission to unblock vehicles');
//       return;
//     }

//     if (!unblockReason.trim()) {
//       showError('Please enter a reason for unblocking');
//       return;
//     }

//     setUnblockLoading(true);
//     try {
//       await axiosInstance.put(
//         `/vehicles/unblock-and-assign/${selectedVehicleId}`,
//         {
//           reason: unblockReason
//         }
//       );
      
//       showSuccess('Vehicle unblocked successfully!');

//       setUnblockReason('');
//       setUnblockModalOpen(false);
//       setSelectedVehicleId(null);
//       fetchData();
//     } catch (error) {
//       console.error('Error unblocking vehicle:', error);
//       showError(error.response?.data?.message || 'Failed to unblock vehicle');
//     } finally {
//       setUnblockLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!canDeleteInwardStock) {
//       showError('You do not have permission to delete vehicles');
//       return;
//     }

//     const result = await confirmDelete();
//     if (result.isConfirmed) {
//       try {
//         await axiosInstance.delete(`/vehicles/${id}`);
//         fetchData(); // Refresh the current page after delete
//         showSuccess();
//       } catch (error) {
//         console.log(error);
//         showError(error);
//       }
//     }
//   };

//   const applyFilter = () => {
//     if (filterType || filterBranchId) {
//       setIsFilterApplied(true);
//       setFilterModalOpen(false);
//       // Reset to page 1 when applying filters
//       setPagination(prev => ({ ...prev, page: 1 }));
//       // fetchData will be triggered by useEffect dependency on filterType/filterBranchId
//     } else {
//       showError('Please select type or branch to apply filter');
//     }
//   };

//   const clearFilter = () => {
//     setFilterType('');
//     setFilterBranchId('');
//     setIsFilterApplied(false);
//     setPagination(prev => ({ ...prev, page: 1 }));
//   };

//   const addNewStock = () => {
//     if (!canCreateInwardStock) {
//       showError('You do not have permission to add new stock');
//       return;
//     }
//     navigate('/inward-stock');
//   };

//   const handleExportExcel = async () => {
//     if (!canExportInwardStock) {
//       showError('You do not have permission to export data');
//       return;
//     }

//     if (!selectedType) {
//       showError('Please select a type.');
//       return;
//     }
//     if (!selectedBranchId) {
//       showError('Please select a branch.');
//       return;
//     }

//     setExportLoading(true);
//     try {
//       const response = await axiosInstance.get(
//         `/vehicles/export-excel?&type=${selectedType}&branch_id=${selectedBranchId}`,
//         {
//           responseType: 'blob'
//         }
//       );
//       const url = window.URL.createObjectURL(new Blob([response.data]));
//       const link = document.createElement('a');
//       link.href = url;
//       link.setAttribute('download', `exported_data_${selectedType}.xlsx`);
//       document.body.appendChild(link);
//       link.click();
//       link.remove();
//       setCsvDialogOpen(false);
//       setSelectedType('');
//       setSelectedBranchId('');
//       showSuccess('Excel exported successfully!');
//     } catch (error) {
//       console.error('Excel export failed:', error);
//       showError('Failed to export Excel.');
//     } finally {
//       setExportLoading(false);
//     }
//   };

//   // Function to open Export Report modal
//   const handleOpenExportReport = () => {
//     if (!canExportReport) {
//       showError('You do not have permission to export reports');
//       return;
//     }
    
//     setExportReportModalOpen(true);
//     setExportReportError('');
//   };

//   const isVehicleBlocked = (status) => {
//     return status?.toLowerCase() === 'blocked';
//   };
  
//   const isVehicleBooked = (status) => {
//     return status?.toLowerCase() === 'booked';
//   };
  
//   const isVehicleBlockedOrBooked = (status) => {
//     return isVehicleBlocked(status) || isVehicleBooked(status);
//   };
  
//   const isVehicleFriz = (status) => {
//     return status?.toUpperCase() === 'FROZEN';
//   };

//   const handleAllocateClick = (vehicle) => {
//     if (!canUpdateInwardStock) {
//       showError('You do not have permission to allocate vehicles');
//       return;
//     }

//     const extractId = (item) => {
//       if (!item) return '';
//       if (typeof item === 'object') {
//         return item._id || item.id || '';
//       }
//       return item;
//     };

//     const vehicleDetails = {
//       vehicleId: vehicle._id || vehicle.id,
//       modelName: vehicle.modelName || '',
//       colorName: vehicle.color?.name || vehicle.color?.id || vehicle.color || '',
//       chassisNumber: vehicle.chassisNumber || '',
//       locationName: vehicle.unloadLocation?.name || vehicle.subdealerLocation?.name || '',
//       modelId: extractId(vehicle.model),
//       colorId: extractId(vehicle.color),
//       locationId: extractId(vehicle.unloadLocation || vehicle.subdealerLocation)
//     };
    
//     console.log('Vehicle details for allocation:', vehicleDetails);
    
//     setVehicleAllocationDetails(vehicleDetails);
//     setSelectedVehicleForAllocation(vehicle._id || vehicle.id);
//     setAllocateModalOpen(true);
//     handleClose();
//   };

//   if (loading && vehicles.length === 0) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <CSpinner color="primary" />
//       </div>
//     );
//   }

//   if (!canViewInwardStock) {
//     return (
//       <div className="alert alert-danger m-3" role="alert">
//         You do not have permission to view Inward Stock.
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

//   const startRecord = (pagination.page - 1) * pagination.limit + 1;
//   const endRecord = Math.min(pagination.page * pagination.limit, pagination.totalCount);

//   // Calculate displayed page numbers (max 5 pages shown)
//   let startPage = Math.max(1, pagination.page - 2);
//   let endPage = Math.min(pagination.totalPages, pagination.page + 2);
  
//   if (pagination.page <= 3) {
//     endPage = Math.min(5, pagination.totalPages);
//   }
  
//   if (pagination.page >= pagination.totalPages - 2) {
//     startPage = Math.max(1, pagination.totalPages - 4);
//   }
  
//   const displayedPages = [];
//   for (let i = startPage; i <= endPage; i++) {
//     displayedPages.push(i);
//   }

//   return (
//     <div>
//       <div className='title'>Inwarded Stock</div>
    
//       <CCard className='table-container mt-4'>
//         <CCardHeader className='card-header d-flex justify-content-between align-items-center'>
//           <div>
//             {canCreateInwardStock && (
//               <CButton 
//                 size="sm" 
//                 className="action-btn me-1"
//                 onClick={addNewStock}
//               >
//                 <CIcon icon={cilPlus} className='icon' /> New Stock
//               </CButton>
//             )}
            
//             <CButton 
//               size="sm" 
//               className="action-btn me-1"
//               onClick={() => setFilterModalOpen(true)}
//             >
//               <CIcon icon={cilSearch} className='icon' /> Filter
//             </CButton>
            
//             {isFilterApplied && (
//               <CButton 
//                 size="sm" 
//                 className="action-btn me-1"
//                 onClick={clearFilter}
//               >
//                 <CIcon icon={cilZoomOut} className='icon' /> Clear Filters
//               </CButton>
//             )}
           
//             {canCreateInwardStock && (
//               <CustomImportCSV />
//             )}

//             {/* Print QR Button */}
//             {canCreateInwardStock && (
//               <CButton 
//                 size="sm" 
//                 className="action-btn me-1"
//                 onClick={handleOpenPrintQR}
//               >
//                 <CIcon icon={cilPrint} className='icon' /> Print QR
//               </CButton>
//             )}

//             {/* Export Report Button */}
//             {canExportReport && (
//               <CButton 
//                 size="sm" 
//                 className="action-btn me-1"
//                 onClick={handleOpenExportReport}
//                 title="Export Stock Report"
//               >
//                 <CIcon icon={cilFile} className='icon' /> Export Report
//               </CButton>
//             )}
//           </div>
//         </CCardHeader>
        
//         <CCardBody>
//           <div className="d-flex justify-content-between mb-3 align-items-center">
//             <div className="d-flex align-items-center">
//               <CFormLabel className="mb-0 me-2">Rows per page:</CFormLabel>
//               <CFormSelect 
//                 value={pagination.limit} 
//                 onChange={(e) => handleLimitChange(e.target.value)}
//                 style={{ width: '80px' }}
//                 size="sm"
//               >
//                 {PAGE_SIZE_OPTIONS.map(option => (
//                   <option key={option} value={option}>{option}</option>
//                 ))}
//               </CFormSelect>
//             </div>
//             <div className='d-flex align-items-center'>
//               <CFormLabel className='mt-1 m-1'>Search:</CFormLabel>
//               <CFormInput
//                 type="text"
//                 className="d-inline-block square-search"
//                 value={searchTerm}
//                 onChange={(e) => handleSearch(e.target.value)}
//                 placeholder="Search by chassis, model..."
//                 style={{ width: '250px' }}
//               />
//             </div>
//           </div>

//           {loading && (
//             <div className="d-flex align-items-center py-2 text-muted" style={{ fontSize: '13px' }}>
//               <CSpinner size="sm" color="primary" className="me-2" /> Loading records…
//             </div>
//           )}

//           <div className="responsive-table-wrapper" style={{ opacity: loading ? 0.6 : 1, transition: 'opacity 0.2s' }}>
//             <CTable striped bordered hover className='responsive-table'>
//               <CTableHead>
//                 <CTableRow>
//                   <CTableHeaderCell>Sr.no</CTableHeaderCell>
//                   <CTableHeaderCell>Unload Location</CTableHeaderCell>
//                   <CTableHeaderCell>Inward Date</CTableHeaderCell>
//                   <CTableHeaderCell>Type</CTableHeaderCell>
//                   <CTableHeaderCell>Vehicle Model</CTableHeaderCell>
//                   <CTableHeaderCell>Color</CTableHeaderCell>
//                   <CTableHeaderCell>Chassis No</CTableHeaderCell>
//                   <CTableHeaderCell>QR Code</CTableHeaderCell>
//                   <CTableHeaderCell>Current Status</CTableHeaderCell>
//                   {(canUpdateInwardStock || canDeleteInwardStock || canViewInwardStock) && (
//                     <CTableHeaderCell>Action</CTableHeaderCell>
//                   )}
//                 </CTableRow>
//               </CTableHead>
//               <CTableBody>
//                 {vehicles.length === 0 && !loading ? (
//                   <CTableRow>
//                     <CTableDataCell 
//                       colSpan={(canUpdateInwardStock || canDeleteInwardStock || canViewInwardStock) ? "11" : "10"} 
//                       className="text-center"
//                     >
//                       {searchTerm ? `No results found for "${searchTerm}"` : 'No inward details available'}
//                     </CTableDataCell>
//                   </CTableRow>
//                 ) : (
//                   vehicles.map((vehicle, index) => {
//                     const vehicleId = vehicle._id || vehicle.id;
//                     const globalIndex = (pagination.page - 1) * pagination.limit + index + 1;
//                     return (
//                       <CTableRow key={vehicleId}>
//                         <CTableDataCell>{globalIndex}</CTableDataCell>
//                         <CTableDataCell>{vehicle.unloadLocation?.name || vehicle.subdealerLocation?.name}</CTableDataCell>
//                         <CTableDataCell>{formatDate(vehicle.createdAt)}</CTableDataCell>
//                         <CTableDataCell>{vehicle.type}</CTableDataCell>
//                         <CTableDataCell>{vehicle.modelName || ''}</CTableDataCell>
//                         <CTableDataCell>{vehicle.color?.name || vehicle.color?.id}</CTableDataCell>
//                         <CTableDataCell>{vehicle.chassisNumber}</CTableDataCell>
//                         <CTableDataCell>
//                           {vehicle.qrCode && (
//                             <a
//                               href={`${config.baseURL || ''}${vehicle.qrCode}`}
//                               target="_blank"
//                               rel="noopener noreferrer"
//                               style={{ display: 'inline-block' }}
//                             >
//                               <img
//                                 src={`${config.baseURL || ''}${vehicle.qrCode}`}
//                                 alt="QR Code"
//                                 style={{
//                                   maxWidth: '100px',
//                                   maxHeight: '50px',
//                                   objectFit: 'contain',
//                                   cursor: 'pointer'
//                                 }}
//                               />
//                             </a>
//                           )}
//                         </CTableDataCell>
//                         <CTableDataCell>
//                           <CBadge color={
//                             vehicle.status?.toLowerCase() === 'available' ? 'success' :
//                             vehicle.status?.toLowerCase() === 'blocked' ? 'danger' :
//                             vehicle.status?.toLowerCase() === 'booked' ? 'warning' :
//                             vehicle.status?.toLowerCase() === 'sold' ? 'secondary' :
//                             'warning'
//                           }>
//                             {vehicle.status}
//                           </CBadge>
//                         </CTableDataCell>
                        
//                         {(canUpdateInwardStock || canDeleteInwardStock || canViewInwardStock) && (
//                           <CTableDataCell>
//                             <CButton
//                               size="sm"
//                               className='option-button btn-sm'
//                               onClick={(event) => handleClick(event, vehicleId)}
//                               disabled={!canViewInwardStock && !canUpdateInwardStock && !canDeleteInwardStock}
//                             >
//                               <CIcon icon={cilSettings} />
//                               Options
//                             </CButton>
//                             <Menu 
//                               id={`action-menu-${vehicleId}`} 
//                               anchorEl={anchorEl} 
//                               open={menuId === vehicleId} 
//                               onClose={handleClose}
//                             >
//                               {/* Updated: Show Unblock for both Blocked and Booked status */}
//                               {canUpdateInwardStock && isVehicleBlockedOrBooked(vehicle.status) && (
//                                 <MenuItem onClick={() => handleUnblockClick(vehicleId)}>
//                                   <CIcon icon={cilLockUnlocked} className="me-2" />Unblock
//                                 </MenuItem>
//                               )}
                              
//                               {canUpdateInwardStock && isVehicleFriz(vehicle.status) && (
//                                 <MenuItem onClick={() => handleAllocateClick(vehicle)}>
//                                   <CIcon icon={cilShare} className="me-2" />Allocate
//                                 </MenuItem>
//                               )}
                              
//                               {canDeleteInwardStock && (
//                                 <MenuItem onClick={() => handleDelete(vehicleId)}>
//                                   <CIcon icon={cilTrash} className="me-2" />Delete
//                                 </MenuItem>
//                               )}
                              
//                               {canCreateInwardStock && (
//                                 <MenuItem onClick={() => handlePrintQR(vehicle)}>
//                                   <CIcon icon={cilPrint} className="me-2" />
//                                   Print QR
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

//           {/* Pagination Component */}
//           {pagination.totalCount > 0 && (
//             <div className="mt-4">
//               <div className="d-flex justify-content-between align-items-center mb-2">
//                 <span className="text-muted" style={{ fontSize: '13px' }}>
//                   {loading ? 'Loading…' : `Showing ${startRecord}–${endRecord} of ${pagination.totalCount} records`}
//                 </span>
//               </div>
              
//               {pagination.totalPages > 1 && (
//                 <CPagination align="center" aria-label="Page navigation example">
//                   {/* Previous Button */}
//                   <CPaginationItem 
//                     aria-label="Previous" 
//                     onClick={() => handlePageChange(pagination.page - 1)}
//                     disabled={pagination.page === 1 || loading}
//                     className={pagination.page === 1 ? 'disabled' : ''}
//                   >
//                     <CIcon icon={cilChevronLeft} />
//                   </CPaginationItem>
                  
//                   {/* First Page */}
//                   {pagination.page > 3 && pagination.totalPages > 5 && (
//                     <>
//                       <CPaginationItem 
//                         onClick={() => handlePageChange(1)}
//                         active={pagination.page === 1}
//                         disabled={loading}
//                       >
//                         1
//                       </CPaginationItem>
//                       {pagination.page > 4 && <CPaginationItem disabled>...</CPaginationItem>}
//                     </>
//                   )}
                  
//                   {/* Page Numbers */}
//                   {displayedPages.map(page => (
//                     <CPaginationItem 
//                       key={page}
//                       onClick={() => handlePageChange(page)}
//                       active={pagination.page === page}
//                       disabled={loading}
//                     >
//                       {page}
//                     </CPaginationItem>
//                   ))}
                  
//                   {/* Last Page */}
//                   {pagination.page < pagination.totalPages - 2 && pagination.totalPages > 5 && (
//                     <>
//                       {pagination.page < pagination.totalPages - 3 && <CPaginationItem disabled>...</CPaginationItem>}
//                       <CPaginationItem 
//                         onClick={() => handlePageChange(pagination.totalPages)}
//                         active={pagination.page === pagination.totalPages}
//                         disabled={loading}
//                       >
//                         {pagination.totalPages}
//                       </CPaginationItem>
//                     </>
//                   )}
                  
//                   {/* Next Button */}
//                   <CPaginationItem 
//                     aria-label="Next" 
//                     onClick={() => handlePageChange(pagination.page + 1)}
//                     disabled={pagination.page === pagination.totalPages || loading}
//                     className={pagination.page === pagination.totalPages ? 'disabled' : ''}
//                   >
//                     <CIcon icon={cilChevronRight} />
//                   </CPaginationItem>
//                 </CPagination>
//               )}
//             </div>
//           )}
//         </CCardBody>
//       </CCard>

//       {/* Unblock Modal */}
//       <CModal visible={unblockModalOpen} onClose={resetUnblockModal}>
//         <CModalHeader>
//           <CModalTitle>Unblock Vehicle</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="mb-3">
//             <label className="form-label">Reason for Unblocking<span className='required'>*</span></label>
//             <CFormTextarea
//               value={unblockReason}
//               onChange={(e) => setUnblockReason(e.target.value)}
//               rows={3}
//               required
//             />
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             color="secondary" 
//             onClick={resetUnblockModal}
//             disabled={unblockLoading}
//           >
//             Cancel
//           </CButton>
//           <CButton 
//             className='submit-button'
//             onClick={handleUnblockSubmit}
//             disabled={unblockLoading}
//           >
//             {unblockLoading ? (
//               <>
//                 <CSpinner size="sm" className="me-2" />
//                 Unblocking...
//               </>
//             ) : (
//               'Unblock Vehicle'
//             )}
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Filter Modal */}
//       <CModal visible={filterModalOpen} onClose={resetFilterModal}>
//         <CModalHeader>
//           <CModalTitle>Filter Vehicles</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="mb-3">
//             <label className="form-label">Type:</label>
//             <CFormSelect
//               value={filterType}
//               onChange={(e) => setFilterType(e.target.value)}
//             >
//               <option value="">-- All Types --</option>
//               <option value="EV">EV</option>
//               <option value="ICE">ICE</option>
//             </CFormSelect>
//           </div>

//           <div className="mb-3">
//             <label className="form-label">Branch:</label>
//             <CFormSelect
//               value={filterBranchId}
//               onChange={(e) => setFilterBranchId(e.target.value)}
//             >
//               <option value="">-- All Branches --</option>
//               {branches.map((branch) => (
//                 <option key={branch._id} value={branch._id}>
//                   {branch.name}
//                 </option>
//               ))}
//             </CFormSelect>
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={resetFilterModal}>Cancel</CButton>
//           <CButton className='submit-button' onClick={applyFilter}>
//             Apply Filters
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Export Excel Modal */}
//       <CModal visible={csvDialogOpen} onClose={resetExportModal}>
//         <CModalHeader>
//           <CModalTitle>Export Excel</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="mb-3">
//             <label className="form-label">Model Type:</label>
//             <CFormSelect
//               value={selectedType}
//               onChange={(e) => setSelectedType(e.target.value)}
//             >
//               <option value="">-- Select Model Type --</option>
//               <option value="EV">EV</option>
//               <option value="ICE">ICE</option>
//             </CFormSelect>
//           </div>

//           <div className="mb-3">
//             <label className="form-label">Branch:</label>
//             <CFormSelect
//               value={selectedBranchId}
//               onChange={(e) => setSelectedBranchId(e.target.value)}
//             >
//               <option value="">-- Select Branch --</option>
//               {branches.map((branch) => (
//                 <option key={branch._id} value={branch._id}>
//                   {branch.name}
//                 </option>
//               ))}
//             </CFormSelect>
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             className='submit-button' 
//             onClick={handleExportExcel}
//             disabled={exportLoading}
//           >
//             {exportLoading ? 'Exporting...' : 'Export'}
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Export Report Modal with Subdealer Filter */}
//       <CModal alignment="center" visible={exportReportModalOpen} onClose={resetExportReportModal}>
//         <CModalHeader>
//           <CModalTitle>
//             <CIcon icon={cilFile} className="me-2" />
//             Export Stock Report
//           </CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           {exportReportError && (
//             <CAlert color="warning" className="mb-3">
//               {exportReportError}
//             </CAlert>
//           )}
          
//           <div className="mb-3">
//             <label className="form-label">Model Type:</label>
//             <CFormSelect
//               value={selectedType}
//               onChange={(e) => {
//                 setSelectedType(e.target.value);
//                 setExportReportError('');
//               }}
//               disabled={!canExportReport}
//             >
//               <option value="">-- Select Model Type --</option>
//               <option value="EV">EV</option>
//               <option value="ICE">ICE</option>
//             </CFormSelect>
//           </div>

//           <div className="mb-3">
//             <label className="form-label">Select Branch:</label>
//             <CFormSelect
//               value={selectedReportBranchId}
//               onChange={(e) => {
//                 setSelectedReportBranchId(e.target.value);
//                 setExportReportError('');
//               }}
//               disabled={!canExportReport || selectedSubdealer !== ''}
//             >
//               <option value="">-- Select Branch --</option>
//               {hasAllBranchAccess && (
//                 <option value="all">All Branches</option>
//               )}
//               {branches.map((branch) => (
//                 <option key={branch._id} value={branch._id}>
//                   {branch.name}
//                 </option>
//               ))}
//             </CFormSelect>
//           </div>

//           {/* Subdealer Filter */}
//           <div className="mb-3 subdealer-dropdown-container" style={{ position: 'relative' }}>
//             <label className="form-label">Select Subdealer:</label>
//             {subdealerLoading ? (
//               <div>
//                 <CSpinner size="sm" />
//                 <span className="ms-2">Loading subdealers...</span>
//               </div>
//             ) : (
//               <div style={{ position: 'relative' }}>
//                 <CFormInput
//                   type="text"
//                   placeholder="Search and select subdealer..."
//                   value={selectedSubdealer ? 
//                     (selectedSubdealer === 'all' ? 'All Subdealers' : 
//                       subdealers.find(s => s._id === selectedSubdealer)?.name || '') 
//                     : subdealerSearchTerm}
//                   onChange={(e) => {
//                     if (selectedSubdealer) {
//                       setSelectedSubdealer('');
//                     }
//                     setSubdealerSearchTerm(e.target.value);
//                     setShowSubdealerDropdown(true);
//                     setExportReportError('');
//                   }}
//                   onFocus={() => setShowSubdealerDropdown(true)}
//                   disabled={selectedReportBranchId !== ''}
//                 />
//                 {showSubdealerDropdown && (
//                   <div style={{
//                     position: 'absolute',
//                     top: '100%',
//                     left: 0,
//                     right: 0,
//                     maxHeight: '200px',
//                     overflowY: 'auto',
//                     backgroundColor: 'white',
//                     border: '1px solid #ddd',
//                     borderRadius: '4px',
//                     zIndex: 1000,
//                     boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
//                   }}>
//                     <div
//                       style={{
//                         padding: '8px 12px',
//                         cursor: 'pointer',
//                         backgroundColor: selectedSubdealer === 'all' ? '#f0f0f0' : 'white',
//                         borderBottom: '1px solid #eee'
//                       }}
//                       onClick={() => {
//                         setSelectedSubdealer('all');
//                         setSubdealerSearchTerm('');
//                         setShowSubdealerDropdown(false);
//                       }}
//                       onMouseEnter={(e) => e.target.style.backgroundColor = '#f5f5f5'}
//                       onMouseLeave={(e) => e.target.style.backgroundColor = selectedSubdealer === 'all' ? '#f0f0f0' : 'white'}
//                     >
//                       <strong>All Subdealers</strong>
//                     </div>
//                     {filteredSubdealers.length > 0 ? (
//                       filteredSubdealers.map((subdealer) => (
//                         <div
//                           key={subdealer._id}
//                           style={{
//                             padding: '8px 12px',
//                             cursor: 'pointer',
//                             backgroundColor: selectedSubdealer === subdealer._id ? '#f0f0f0' : 'white'
//                           }}
//                           onClick={() => {
//                             setSelectedSubdealer(subdealer._id);
//                             setSubdealerSearchTerm('');
//                             setShowSubdealerDropdown(false);
//                           }}
//                           onMouseEnter={(e) => e.target.style.backgroundColor = '#f5f5f5'}
//                           onMouseLeave={(e) => e.target.style.backgroundColor = selectedSubdealer === subdealer._id ? '#f0f0f0' : 'white'}
//                         >
//                           {subdealer.name}
//                         </div>
//                       ))
//                     ) : (
//                       <div style={{ padding: '8px 12px', color: '#999' }}>
//                         No subdealers found
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton 
//             color="secondary" 
//             onClick={resetExportReportModal}
//             disabled={exportReportLoading}
//           >
//             Cancel
//           </CButton>
//           <CButton 
//             className="submit-button"
//             onClick={handleExportReport}
//             disabled={(!selectedReportBranchId && !selectedSubdealer) || !canExportReport || exportReportLoading}
//           >
//             {exportReportLoading ? (
//               <>
//                 <CSpinner size="sm" className="me-2" />
//                 Exporting...
//               </>
//             ) : 'Export'}
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* Import Response Modal */}
//       <ImportResponseModal />

//       {/* Print QR Selection Modal */}
//       <CModal visible={printQrModalOpen} onClose={resetPrintQRModal} size="lg">
//         <CModalHeader>
//           <CModalTitle>Select Chassis Numbers for QR Printing</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           <div className="mb-3">
//             <div className="d-flex justify-content-between align-items-center mb-3">
//               <div>
//                 <span className="badge bg-primary">Selected: {selectedChassisNumbers.length}/9</span>
//                 <small className="text-muted ms-2">(Maximum 9 chassis numbers allowed)</small>
//               </div>
//               <div>
//                 <CButton size="sm" className="me-2" onClick={selectAllChassis}>
//                   <CIcon icon={cilCheck} className="me-1" /> Select All (Max 9)
//                 </CButton>
//                 <CButton size="sm" color="secondary" onClick={clearAllSelections}>
//                   <CIcon icon={cilX} className="me-1" /> Clear All
//                 </CButton>
//               </div>
//             </div>
            
//             {availableChassisNumbers.length === 0 ? (
//               <div className="alert alert-info">
//                 No chassis numbers available for selection.
//               </div>
//             ) : (
//               <div className="chassis-selection-grid" style={{
//                 display: 'grid',
//                 gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
//                 gap: '10px',
//                 maxHeight: '400px',
//                 overflowY: 'auto',
//                 padding: '10px',
//                 border: '1px solid #dee2e6',
//                 borderRadius: '5px'
//               }}>
//                 {availableChassisNumbers.map((item, index) => (
//                   <div 
//                     key={index} 
//                     className={`chassis-item p-3 border rounded ${item.selected ? 'border-primary bg-light' : ''}`}
//                     style={{ cursor: 'pointer' }}
//                     onClick={() => toggleChassisSelection(item.chassisNumber)}
//                   >
//                     <div className="d-flex align-items-center">
//                       <CFormCheck
//                         checked={item.selected}
//                         onChange={() => toggleChassisSelection(item.chassisNumber)}
//                         className="me-2"
//                       />
//                       <div>
//                         <div className="fw-bold">{item.chassisNumber}</div>
//                         <small className="text-muted">{item.modelName}</small>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={resetPrintQRModal}>
//             Cancel
//           </CButton>
//           <CButton 
//             className='submit-button' 
//             onClick={handleProceedToQRPreview}
//             disabled={selectedChassisNumbers.length === 0}
//           >
//             Next <CIcon icon={cilPrint} className="ms-1" />
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* QR Preview and Print Modal */}
//       <CModal visible={qrChassisModalOpen} onClose={resetQRPreviewModal} fullscreen>
//         <CModalHeader>
//           <CModalTitle>QR Codes Preview ({qrPreviewData.length} items)</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           {qrLoading ? (
//             <div className="text-center py-5">
//               <CSpinner color="primary" />
//               <p className="mt-3">Loading QR codes...</p>
//             </div>
//           ) : (
//             <div className="qr-preview-container">
//               <div className="qr-grid" style={{
//                 display: 'grid',
//                 gridTemplateColumns: 'repeat(3, 1fr)',
//                 gap: '20px',
//                 marginBottom: '20px'
//               }}>
//                 {qrPreviewData.map((vehicle, index) => {
//                   const qrUrl = vehicle.qrCode ? `${config.baseURL || ''}${vehicle.qrCode}` : '';
//                   return (
//                     <div key={index} className="qr-preview-item text-center p-3 border rounded">
//                       {qrUrl ? (
//                         <img 
//                           src={qrUrl} 
//                           alt="QR Code" 
//                           style={{
//                             width: '150px',
//                             height: '150px',
//                             objectFit: 'contain',
//                             marginBottom: '10px'
//                           }}
//                         />
//                       ) : (
//                         <div className="d-flex align-items-center justify-content-center" style={{
//                           width: '150px',
//                           height: '150px',
//                           backgroundColor: '#f8f9fa',
//                           margin: '0 auto 10px',
//                           border: '1px dashed #dee2e6'
//                         }}>
//                           <span className="text-muted">No QR</span>
//                         </div>
//                       )}
//                       <div className="fw-bold text-truncate">{vehicle.chassisNumber}</div>
//                       <small className="text-muted">{vehicle.modelName || ''}</small>
//                     </div>
//                   );
//                 })}
//               </div>
              
//               {/* Fill remaining slots if less than 9 */}
//               {qrPreviewData.length < 9 && (
//                 <div className="alert alert-info">
//                   <CIcon icon={cilPrint} className="me-2" />
//                   Preview shows {qrPreviewData.length} QR codes. You can add up to {9 - qrPreviewData.length} more.
//                 </div>
//               )}
//             </div>
//           )}
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={resetQRPreviewModal}>
//             Cancel
//           </CButton>
//           <CButton 
//             color="secondary" 
//             onClick={() => {
//               resetQRPreviewModal();
//               setPrintQrModalOpen(true);
//             }}
//           >
//             <CIcon icon={cilSettings} className="me-1" /> Change Selection
//           </CButton>
//           <CButton 
//             className='submit-button' 
//             onClick={handlePrintQRs}
//             disabled={qrPreviewData.length === 0}
//           >
//             <CIcon icon={cilPrint} className="me-1" /> Print QR Codes
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       <AllocateVehicleModal
//         vehicleId={selectedVehicleForAllocation}
//         visible={allocateModalOpen}
//         onClose={() => {
//           setAllocateModalOpen(false);
//           setVehicleAllocationDetails(null);
//         }}
//         onSuccess={() => {
//           fetchData(); 
//           setAllocateModalOpen(false);
//         }}
//         vehicleDetails={vehicleAllocationDetails}
//       />
//     </div>
//   );
// };

// export default StockList;