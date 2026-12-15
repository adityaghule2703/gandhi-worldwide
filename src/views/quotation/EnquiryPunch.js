// import React, { useEffect, useState, useCallback, useRef } from 'react';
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
//   CAlert,
//   CBadge,
//   CPagination,
//   CPaginationItem,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
// } from '@coreui/react';
// import { DatePicker } from '@mui/x-date-pickers/DatePicker';
// import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
// import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
// import { enIN } from 'date-fns/locale';
// import TextField from '@mui/material/TextField';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import {
//   faFileExcel,
//   faCalendarAlt,
//   faPlay,
//   faStop,
// } from '@fortawesome/free-solid-svg-icons';
// import Swal from 'sweetalert2';
// import CIcon from '@coreui/icons-react';
// import {
//   cilChevronLeft,
//   cilChevronRight,
//   cilReload,
//   cilCheckCircle,
//   cilXCircle,
//   cilClock,
//   cilPowerStandby,
// } from '@coreui/icons';
// import '../../css/table.css';
// import '../../css/form.css';
// import axiosInstance from '../../axiosInstance';
// import { showError } from '../../utils/sweetAlerts';
// import {
//   MODULES,
//   PAGES,
//   canViewPage,
// } from '../../utils/modulePermissions';
// import { useAuth } from '../../context/AuthContext';

// const PAGE_SIZE_OPTIONS = [25, 50, 100];
// const DEFAULT_LIMIT = 25;

// // PM2 process name as it appears in `GET /pm2/status` → data[].name
// const PM2_PROCESS_NAME = 'quotationEnquiry';
// // Slug used in POST /pm2/:slug/start and /pm2/:slug/stop
// const PM2_ROUTE_SLUG = 'quotationEnquiry';

// const normalizePm2Name = (s) =>
//   String(s || '')
//     .toLowerCase()
//     .replace(/[-_\s]/g, '');

// const EnquiryPunch = () => {
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [successMessage, setSuccessMessage] = useState('');
//   const [refreshing, setRefreshing] = useState(false);

//   // Export modal states
//   const [openDateModal, setOpenDateModal] = useState(false);
//   const [startDate, setStartDate] = useState(null);
//   const [endDate, setEndDate] = useState(null);
//   const [exportError, setExportError] = useState('');
//   const [exportLoading, setExportLoading] = useState(false);

//   // Server-side pagination states
//   const [currentPage, setCurrentPage] = useState(1);
//   const [limit, setLimit] = useState(DEFAULT_LIMIT);
//   const [totalPages, setTotalPages] = useState(1);
//   const [totalResults, setTotalResults] = useState(0);
//   const [quotations, setQuotations] = useState([]);
//   const [displayedPages, setDisplayedPages] = useState([]);

//   // Summary states
//   const [summary, setSummary] = useState({ success: 0, failed: 0 });

//   // ---------- PM2 states ----------
//   const [pm2Status, setPm2Status] = useState(null);
//   const [pm2Loading, setPm2Loading] = useState(true);
//   const [pm2ActionLoading, setPm2ActionLoading] = useState(false);

//   // Debounce timer ref for search
//   const searchTimer = useRef(null);

//   const { permissions } = useAuth();

//   const canViewEnquiry = canViewPage(
//     permissions,
//     MODULES.QUOTATION,
//     PAGES.QUOTATION.QUOTATION_LIST
//   );

//   // ---------- Date helpers ----------
//   const formatDateForAPI = (date) => {
//     if (!date) return '';
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const day = String(date.getDate()).padStart(2, '0');
//     return `${year}-${month}-${day}`;
//   };

//   const formatDateDDMMYYYY = (date) => {
//     if (!date) return '';
//     const day = String(date.getDate()).padStart(2, '0');
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const year = date.getFullYear();
//     return `${day}-${month}-${year}`;
//   };

//   // ---------- PM2 status ----------
//   const fetchPm2Status = useCallback(async () => {
//     if (!canViewEnquiry) return;
//     try {
//       setPm2Loading(true);
//       const response = await axiosInstance.get('/pm2/status');
//       const list = response.data?.data || [];

//       const target =
//         list.find(
//           (p) =>
//             normalizePm2Name(p.name) === normalizePm2Name(PM2_PROCESS_NAME)
//         ) ||
//         list.find(
//           (p) =>
//             normalizePm2Name(p.name) === normalizePm2Name(PM2_ROUTE_SLUG)
//         ) ||
//         null;

//       setPm2Status(target);
//     } catch (err) {
//       console.error('Failed to fetch PM2 status:', err);
//       setPm2Status(null);
//     } finally {
//       setPm2Loading(false);
//     }
//   }, [canViewEnquiry]);

//   const handlePm2Toggle = async () => {
//     if (!pm2Status) return;
//     const isOnline = pm2Status.isOnline;
//     const action = isOnline ? 'stop' : 'start';

//     const confirm = await Swal.fire({
//       icon: 'question',
//       title: `${isOnline ? 'Stop' : 'Start'} quotation enquiry?`,
//       text: `Are you sure you want to ${action} the ${PM2_PROCESS_NAME} process?`,
//       showCancelButton: true,
//       confirmButtonText: `Yes, ${action}`,
//       cancelButtonText: 'Cancel',
//       confirmButtonColor: isOnline ? '#dc3545' : '#198754',
//     });

//     if (!confirm.isConfirmed) return;

//     try {
//       setPm2ActionLoading(true);
//       // No body — POST only
//       await axiosInstance.post(`/pm2/${PM2_ROUTE_SLUG}/${action}`);

//       Swal.fire({
//         toast: true,
//         position: 'top-end',
//         icon: 'success',
//         title: `Process ${action} request sent`,
//         showConfirmButton: false,
//         timer: 2500,
//         timerProgressBar: true,
//       });

//       // Give PM2 a moment, then refresh the status
//       setTimeout(() => fetchPm2Status(), 800);
//     } catch (err) {
//       const message = showError(err);
//       Swal.fire({
//         icon: 'error',
//         title: 'Action Failed',
//         text: message || `Failed to ${action} the process`,
//       });
//     } finally {
//       setPm2ActionLoading(false);
//     }
//   };

//   // ---------- Fetch list ----------
//   const fetchData = useCallback(
//     async (page = currentPage, search = searchTerm) => {
//       if (!canViewEnquiry) return;

//       try {
//         setLoading(true);
//         setError(null);

//         const params = new URLSearchParams({
//           page,
//           limit,
//           ...(search && { search: search.trim() }),
//         });

//         const response = await axiosInstance.get(
//           `/quotations/enquiry-sync/all?${params.toString()}`
//         );

//         const responseData = response.data;
//         const quotationsData = responseData.data?.quotations || [];
//         const pagination = responseData.pagination || {};
//         const summaryData = responseData.data?.summary || {
//           success: 0,
//           failed: 0,
//         };

//         setQuotations(quotationsData);
//         setSummary(summaryData);
//         setTotalPages(pagination.totalPages || 1);
//         setTotalResults(pagination.total || 0);
//         setCurrentPage(pagination.page || page);
//       } catch (err) {
//         const message = showError(err);
//         setError(message || 'Failed to load enquiry sync data');
//       } finally {
//         setLoading(false);
//         setRefreshing(false);
//       }
//     },
//     [canViewEnquiry, limit, currentPage, searchTerm]
//   );

//   const handleSearch = (value) => {
//     setSearchTerm(value);

//     if (searchTimer.current) clearTimeout(searchTimer.current);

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

//   const handleRefresh = () => {
//     setRefreshing(true);
//     fetchData(currentPage);
//     fetchPm2Status();
//   };

//   // ---------- Export modal handlers ----------
//   const handleOpenDateModal = () => {
//     if (!canViewEnquiry) {
//       showError('You do not have permission to export data');
//       return;
//     }
//     setStartDate(null);
//     setEndDate(null);
//     setExportError('');
//     setOpenDateModal(true);
//   };

//   const handleCloseDateModal = () => {
//     setOpenDateModal(false);
//     setStartDate(null);
//     setEndDate(null);
//     setExportError('');
//   };

//   const handleExcelExport = async () => {
//     setExportError('');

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
//         startDate: formattedStartDate,
//         endDate: formattedEndDate,
//       });

//       const response = await axiosInstance.get(
//         `/reports/quotations-ai-enquiry?${params.toString()}`,
//         { responseType: 'blob' }
//       );

//       const blob = new Blob([response.data], {
//         type:
//           'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
//       });

//       const url = window.URL.createObjectURL(blob);
//       const link = document.createElement('a');
//       link.href = url;

//       const startDateStr = formatDateDDMMYYYY(startDate);
//       const endDateStr = formatDateDDMMYYYY(endDate);
//       const fileName = `Quotations_AI_Enquiry_${startDateStr}_to_${endDateStr}.xlsx`;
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
//         timerProgressBar: true,
//       });

//       handleCloseDateModal();
//     } catch (err) {
//       console.error('Error exporting report:', err);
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

//   // ---------- Pagination display ----------
//   useEffect(() => {
//     const pages = [];
//     let startPage = Math.max(1, currentPage - 2);
//     let endPage = Math.min(totalPages, currentPage + 2);

//     if (currentPage <= 3) endPage = Math.min(5, totalPages);
//     if (currentPage >= totalPages - 2)
//       startPage = Math.max(1, totalPages - 4);

//     for (let i = startPage; i <= endPage; i++) pages.push(i);
//     setDisplayedPages(pages);
//   }, [currentPage, totalPages]);

//   useEffect(() => {
//     if (canViewEnquiry) fetchData();
//   }, [canViewEnquiry, currentPage, limit, fetchData]);

//   // Initial PM2 fetch only — no polling
//   useEffect(() => {
//     if (!canViewEnquiry) return;
//     fetchPm2Status();
//   }, [canViewEnquiry, fetchPm2Status]);

//   useEffect(() => {
//     return () => {
//       if (searchTimer.current) clearTimeout(searchTimer.current);
//     };
//   }, []);

//   // ---------- Helpers ----------
//   const formatDateTime = (dateStr) => {
//     if (!dateStr) return 'N/A';
//     const date = new Date(dateStr);
//     const day = String(date.getDate()).padStart(2, '0');
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const year = date.getFullYear();
//     const hours = String(date.getHours()).padStart(2, '0');
//     const minutes = String(date.getMinutes()).padStart(2, '0');
//     return `${day}-${month}-${year} ${hours}:${minutes}`;
//   };

//   const getStatusBadge = (status) => {
//     if (status === 'success') return 'success';
//     if (status === 'failed') return 'danger';
//     return 'secondary';
//   };

//   const getStageBadge = (stage) => {
//     switch (stage) {
//       case 'assign':
//         return 'info';
//       case 'search':
//         return 'warning';
//       case 'process':
//         return 'primary';
//       default:
//         return 'secondary';
//     }
//   };

//   if (!canViewEnquiry) {
//     return (
//       <div className="alert alert-danger m-3" role="alert">
//         You do not have permission to view Enquiry Punch.
//       </div>
//     );
//   }

//   const startRecord = totalResults === 0 ? 0 : (currentPage - 1) * limit + 1;
//   const endRecord = Math.min(currentPage * limit, totalResults);

//   return (
//     <div>
//       <div className="title">Enquiry Punch</div>

//       {successMessage && (
//         <CAlert color="success" className="mb-3">
//           {successMessage}
//         </CAlert>
//       )}

//       {/* ---------- PM2 Process Card ---------- */}
//       <div className="mt-4 mb-3">
//         <CCard
//           className={`summary-card border-start border-4 ${
//             pm2Status?.isOnline ? 'border-success' : 'border-danger'
//           }`}
//         >
//           <CCardBody>
//             <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
//               <div className="d-flex align-items-center">
//                 <div
//                   className={`summary-icon me-3 ${
//                     pm2Status?.isOnline
//                       ? 'bg-success bg-opacity-10 text-success'
//                       : 'bg-danger bg-opacity-10 text-danger'
//                   }`}
//                 >
//                   <CIcon icon={cilPowerStandby} size="xl" />
//                 </div>
//                 <div>
//                   <div className="text-muted small">
//                     PM2 Process · <strong>{PM2_PROCESS_NAME}</strong>
//                   </div>
//                   <div className="h5 mb-0 d-flex align-items-center gap-2 flex-wrap">
//                     {pm2Loading ? (
//                       <CSpinner size="sm" />
//                     ) : pm2Status ? (
//                       <CBadge
//                         color={pm2Status.isOnline ? 'success' : 'danger'}
//                         shape="rounded-pill"
//                       >
//                         {pm2Status.status?.toUpperCase() || 'UNKNOWN'}
//                       </CBadge>
//                     ) : (
//                       <span className="text-muted small">
//                         Not found in PM2 list
//                       </span>
//                     )}
//                   </div>
//                 </div>
//               </div>

//               <div className="d-flex gap-2">
//                 <CButton
//                   size="sm"
//                   className="action-btn"
//                   onClick={fetchPm2Status}
//                   disabled={pm2Loading || pm2ActionLoading}
//                   title="Refresh PM2 status"
//                 >
//                   <CIcon icon={cilReload} className="me-1" />
//                   Refresh
//                 </CButton>
//                 <CButton
//                   size="sm"
//                   color={pm2Status?.isOnline ? 'danger' : 'success'}
//                   onClick={handlePm2Toggle}
//                   disabled={pm2Loading || pm2ActionLoading || !pm2Status}
//                   title={
//                     pm2Status?.isOnline ? 'Stop process' : 'Start process'
//                   }
//                 >
//                   {pm2ActionLoading ? (
//                     <CSpinner size="sm" className="me-2" />
//                   ) : (
//                     <FontAwesomeIcon
//                       icon={pm2Status?.isOnline ? faStop : faPlay}
//                       className="me-2"
//                     />
//                   )}
//                   {pm2Status?.isOnline ? 'Stop' : 'Start'}
//                 </CButton>
//               </div>
//             </div>
//           </CCardBody>
//         </CCard>
//       </div>

//       {/* Summary Cards */}
//       <div className="row mt-4 mb-3">
//         <div className="col-md-6 col-lg-3 mb-3">
//           <CCard className="summary-card border-start border-success border-4">
//             <CCardBody className="d-flex align-items-center">
//               <div className="summary-icon bg-success bg-opacity-10 text-success me-3">
//                 <CIcon icon={cilCheckCircle} size="xl" />
//               </div>
//               <div>
//                 <div className="text-muted small">Success</div>
//                 <div className="h4 mb-0">{summary.success}</div>
//               </div>
//             </CCardBody>
//           </CCard>
//         </div>
//         <div className="col-md-6 col-lg-3 mb-3">
//           <CCard className="summary-card border-start border-danger border-4">
//             <CCardBody className="d-flex align-items-center">
//               <div className="summary-icon bg-danger bg-opacity-10 text-danger me-3">
//                 <CIcon icon={cilXCircle} size="xl" />
//               </div>
//               <div>
//                 <div className="text-muted small">Failed</div>
//                 <div className="h4 mb-0">{summary.failed}</div>
//               </div>
//             </CCardBody>
//           </CCard>
//         </div>
//         <div className="col-md-6 col-lg-3 mb-3">
//           <CCard className="summary-card border-start border-primary border-4">
//             <CCardBody className="d-flex align-items-center">
//               <div className="summary-icon bg-primary bg-opacity-10 text-primary me-3">
//                 <CIcon icon={cilReload} size="xl" />
//               </div>
//               <div>
//                 <div className="text-muted small">Total Sync</div>
//                 <div className="h4 mb-0">
//                   {summary.success + summary.failed}
//                 </div>
//               </div>
//             </CCardBody>
//           </CCard>
//         </div>
//         <div className="col-md-6 col-lg-3 mb-3">
//           <CCard className="summary-card border-start border-info border-4">
//             <CCardBody className="d-flex align-items-center">
//               <div className="summary-icon bg-info bg-opacity-10 text-info me-3">
//                 <CIcon icon={cilClock} size="xl" />
//               </div>
//               <div>
//                 <div className="text-muted small">Total Records</div>
//                 <div className="h4 mb-0">{totalResults}</div>
//               </div>
//             </CCardBody>
//           </CCard>
//         </div>
//       </div>

//       <CCard className="table-container">
//         <CCardHeader className="card-header d-flex justify-content-between align-items-center">
//           <div>
//             <CButton
//               size="sm"
//               className="action-btn me-1"
//               onClick={handleRefresh}
//               disabled={loading || refreshing}
//               title="Refresh"
//             >
//               {refreshing ? (
//                 <CSpinner size="sm" className="me-1" />
//               ) : (
//                 <CIcon icon={cilReload} className="me-1" />
//               )}
//               Refresh
//             </CButton>
//             <CButton
//               size="sm"
//               className="action-btn me-1"
//               onClick={handleOpenDateModal}
//               title="Excel Export"
//               disabled={!canViewEnquiry}
//             >
//               <FontAwesomeIcon icon={faFileExcel} className="me-1" />
//               Export Excel
//             </CButton>
//           </div>
//           <div className="text-muted small">Enquiry Sync Records</div>
//         </CCardHeader>

//         <CCardBody>
//           <div className="d-flex justify-content-between mb-3">
//             <div className="d-flex align-items-center gap-2">
//               <CFormLabel
//                 className="mb-0 text-muted"
//                 style={{ fontSize: '13px' }}
//               >
//                 Rows per page:
//               </CFormLabel>
//               <CFormSelect
//                 value={limit}
//                 onChange={(e) => handleLimitChange(e.target.value)}
//                 style={{ width: '80px', height: '32px', fontSize: '13px' }}
//                 size="sm"
//               >
//                 {PAGE_SIZE_OPTIONS.map((n) => (
//                   <option key={n} value={n}>
//                     {n}
//                   </option>
//                 ))}
//               </CFormSelect>
//             </div>
//             <div className="d-flex">
//               <CFormLabel className="mt-1 m-1">Search:</CFormLabel>
//               <CFormInput
//                 type="text"
//                 className="d-inline-block square-search"
//                 value={searchTerm}
//                 onChange={(e) => handleSearch(e.target.value)}
//                 placeholder="Search by name, mobile, quotation..."
//                 disabled={!canViewEnquiry}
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
//                 <CTable striped bordered hover className="responsive-table">
//                   <CTableHead>
//                     <CTableRow>
//                       <CTableHeaderCell>Sr.no</CTableHeaderCell>
//                       <CTableHeaderCell>Customer</CTableHeaderCell>
//                       <CTableHeaderCell>Mobile</CTableHeaderCell>
//                       <CTableHeaderCell>Model</CTableHeaderCell>
//                       <CTableHeaderCell>Quotation #</CTableHeaderCell>
//                       <CTableHeaderCell>Created By</CTableHeaderCell>
//                       <CTableHeaderCell>Assign Match</CTableHeaderCell>
//                       <CTableHeaderCell>Assigned To</CTableHeaderCell>
//                       <CTableHeaderCell>Stage</CTableHeaderCell>
//                       <CTableHeaderCell>Status</CTableHeaderCell>
//                       <CTableHeaderCell>Attempts</CTableHeaderCell>
//                       <CTableHeaderCell>Processed At</CTableHeaderCell>
//                     </CTableRow>
//                   </CTableHead>
//                   <CTableBody>
//                     {quotations.length === 0 ? (
//                       <CTableRow>
//                         <CTableDataCell colSpan="12" className="text-center">
//                           {searchTerm
//                             ? 'No matching enquiry sync records found'
//                             : 'No enquiry sync records available'}
//                         </CTableDataCell>
//                       </CTableRow>
//                     ) : (
//                       quotations.map((item, index) => {
//                         const globalIndex =
//                           (currentPage - 1) * limit + index + 1;
//                         const sync = item.enquirySync || {};
//                         return (
//                           <CTableRow key={item._id || index}>
//                             <CTableDataCell>{globalIndex}</CTableDataCell>
//                             <CTableDataCell>
//                               {item.customerDetails?.name || 'N/A'}
//                             </CTableDataCell>
//                             <CTableDataCell>
//                               {item.customerDetails?.mobile1 || 'N/A'}
//                             </CTableDataCell>
//                             <CTableDataCell>
//                               {item.base_model_name || 'N/A'}
//                             </CTableDataCell>
//                             <CTableDataCell>
//                               {item.quotation_number || 'N/A'}
//                             </CTableDataCell>
//                             <CTableDataCell>
//                               {item.userDetails?.full_name || 'N/A'}
//                             </CTableDataCell>
//                             <CTableDataCell>
//                               <CBadge color="secondary" shape="rounded-pill">
//                                 {sync.assignMatch || 'N/A'}
//                               </CBadge>
//                             </CTableDataCell>
//                             <CTableDataCell>
//                               {sync.assignedTo || 'N/A'}
//                             </CTableDataCell>
//                             <CTableDataCell>
//                               <CBadge
//                                 color={getStageBadge(sync.stage)}
//                                 shape="rounded-pill"
//                               >
//                                 {sync.stage || 'N/A'}
//                               </CBadge>
//                             </CTableDataCell>
//                             <CTableDataCell>
//                               <CBadge
//                                 color={getStatusBadge(sync.status)}
//                                 shape="rounded-pill"
//                               >
//                                 {sync.status || 'N/A'}
//                               </CBadge>
//                               {sync.error && (
//                                 <div
//                                   className="text-danger small mt-1"
//                                   title={sync.error}
//                                   style={{
//                                     maxWidth: '150px',
//                                     overflow: 'hidden',
//                                     textOverflow: 'ellipsis',
//                                     whiteSpace: 'nowrap',
//                                   }}
//                                 >
//                                   {sync.error}
//                                 </div>
//                               )}
//                             </CTableDataCell>
//                             <CTableDataCell>
//                               <CBadge color="light" textColor="dark">
//                                 {sync.attempts ?? 0}
//                               </CBadge>
//                             </CTableDataCell>
//                             <CTableDataCell>
//                               {formatDateTime(sync.processedAt)}
//                             </CTableDataCell>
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
//                     <span
//                       className="text-muted"
//                       style={{ fontSize: '13px' }}
//                     >
//                       Showing {startRecord}–{endRecord} of {totalResults}{' '}
//                       records
//                     </span>
//                   </div>

//                   {totalPages > 1 && (
//                     <CPagination
//                       align="center"
//                       aria-label="Page navigation example"
//                     >
//                       <CPaginationItem
//                         aria-label="Previous"
//                         onClick={() => handlePageChange(currentPage - 1)}
//                         disabled={currentPage === 1}
//                       >
//                         <CIcon icon={cilChevronLeft} />
//                       </CPaginationItem>

//                       {currentPage > 3 && totalPages > 5 && (
//                         <>
//                           <CPaginationItem
//                             onClick={() => handlePageChange(1)}
//                             active={currentPage === 1}
//                           >
//                             1
//                           </CPaginationItem>
//                           {currentPage > 4 && (
//                             <CPaginationItem disabled>...</CPaginationItem>
//                           )}
//                         </>
//                       )}

//                       {displayedPages.map((page) => (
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
//                           {currentPage < totalPages - 3 && (
//                             <CPaginationItem disabled>...</CPaginationItem>
//                           )}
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

//       {/* ---------- Export Date Range Modal ---------- */}
//       <CModal
//         alignment="center"
//         visible={openDateModal}
//         onClose={handleCloseDateModal}
//         size="lg"
//       >
//         <CModalHeader>
//           <CModalTitle>
//             <FontAwesomeIcon icon={faCalendarAlt} className="me-2" />
//             Export Quotations AI Enquiry Report
//           </CModalTitle>
//         </CModalHeader>
//         <CModalBody>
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
//                 renderInput={(params) => (
//                   <TextField {...params} fullWidth size="small" />
//                 )}
//                 inputFormat="dd/MM/yyyy"
//                 mask="__/__/____"
//                 views={['day', 'month', 'year']}
//                 disabled={!canViewEnquiry}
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
//                 renderInput={(params) => (
//                   <TextField {...params} fullWidth size="small" />
//                 )}
//                 inputFormat="dd/MM/yyyy"
//                 mask="__/__/____"
//                 minDate={startDate}
//                 views={['day', 'month', 'year']}
//                 disabled={!canViewEnquiry}
//               />
//             </div>
//           </LocalizationProvider>
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={handleCloseDateModal}>
//             Cancel
//           </CButton>
//           <CButton
//             className="submit-button"
//             onClick={handleExcelExport}
//             disabled={
//               !startDate ||
//               !endDate ||
//               !canViewEnquiry ||
//               exportLoading
//             }
//           >
//             {exportLoading ? (
//               <>
//                 <CSpinner size="sm" className="me-2" />
//                 Exporting...
//               </>
//             ) : (
//               'Export'
//             )}
//           </CButton>
//         </CModalFooter>
//       </CModal>
//     </div>
//   );
// };

// export default EnquiryPunch;









import React, { useEffect, useState, useCallback, useRef } from 'react';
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
  CAlert,
  CBadge,
  CPagination,
  CPaginationItem,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
} from '@coreui/react';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { enIN } from 'date-fns/locale';
import TextField from '@mui/material/TextField';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faFileExcel,
  faCalendarAlt,
  faPlay,
  faStop,
} from '@fortawesome/free-solid-svg-icons';
import Swal from 'sweetalert2';
import CIcon from '@coreui/icons-react';
import {
  cilChevronLeft,
  cilChevronRight,
  cilReload,
  cilCheckCircle,
  cilXCircle,
  cilClock,
  cilPowerStandby,
} from '@coreui/icons';
import '../../css/table.css';
import '../../css/form.css';
import axiosInstance from '../../axiosInstance';
import { showError } from '../../utils/sweetAlerts';
import {
  MODULES,
  PAGES,
  ACTIONS,
  canViewPage,
  hasSafePagePermission,
} from '../../utils/modulePermissions';
import { useAuth } from '../../context/AuthContext';

const PAGE_SIZE_OPTIONS = [25, 50, 100];
const DEFAULT_LIMIT = 25;

// PM2 process name as it appears in `GET /pm2/status` → data[].name
const PM2_PROCESS_NAME = 'quotationEnquiry';
// Slug used in POST /pm2/:slug/start and /pm2/:slug/stop
const PM2_ROUTE_SLUG = 'quotationEnquiry';

const normalizePm2Name = (s) =>
  String(s || '')
    .toLowerCase()
    .replace(/[-_\s]/g, '');

const EnquiryPunch = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  // Export modal states
  const [openDateModal, setOpenDateModal] = useState(false);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [exportError, setExportError] = useState('');
  const [exportLoading, setExportLoading] = useState(false);

  // Server-side pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(DEFAULT_LIMIT);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [quotations, setQuotations] = useState([]);
  const [displayedPages, setDisplayedPages] = useState([]);

  // Summary states
  const [summary, setSummary] = useState({ success: 0, failed: 0 });

  // ---------- PM2 states ----------
  const [pm2Status, setPm2Status] = useState(null);
  const [pm2Loading, setPm2Loading] = useState(true);
  const [pm2ActionLoading, setPm2ActionLoading] = useState(false);

  // Debounce timer ref for search
  const searchTimer = useRef(null);

  const { permissions } = useAuth();

  const canViewEnquiry = canViewPage(
    permissions,
    MODULES.ENQUIRY_PUNCH,
    PAGES.ENQUIRY_PUNCH.ENQUIRY_PUNCH
  );

  const canCreateEnquiry = hasSafePagePermission(
    permissions,
    MODULES.ENQUIRY_PUNCH,
    PAGES.ENQUIRY_PUNCH.ENQUIRY_PUNCH,
    ACTIONS.CREATE
  );

  // ---------- Date helpers ----------
  const formatDateForAPI = (date) => {
    if (!date) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const formatDateDDMMYYYY = (date) => {
    if (!date) return '';
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  // ---------- PM2 status ----------
  const fetchPm2Status = useCallback(async () => {
    if (!canViewEnquiry) return;
    try {
      setPm2Loading(true);
      const response = await axiosInstance.get('/pm2/status');
      const list = response.data?.data || [];

      const target =
        list.find(
          (p) =>
            normalizePm2Name(p.name) === normalizePm2Name(PM2_PROCESS_NAME)
        ) ||
        list.find(
          (p) =>
            normalizePm2Name(p.name) === normalizePm2Name(PM2_ROUTE_SLUG)
        ) ||
        null;

      setPm2Status(target);
    } catch (err) {
      console.error('Failed to fetch PM2 status:', err);
      setPm2Status(null);
    } finally {
      setPm2Loading(false);
    }
  }, [canViewEnquiry]);

  const handlePm2Toggle = async () => {
    if (!canCreateEnquiry) {
      showError('You do not have permission to start/stop the process');
      return;
    }
    if (!pm2Status) return;
    const isOnline = pm2Status.isOnline;
    const action = isOnline ? 'stop' : 'start';

    const confirm = await Swal.fire({
      icon: 'question',
      title: `${isOnline ? 'Stop' : 'Start'} quotation enquiry?`,
      text: `Are you sure you want to ${action} the ${PM2_PROCESS_NAME} process?`,
      showCancelButton: true,
      confirmButtonText: `Yes, ${action}`,
      cancelButtonText: 'Cancel',
      confirmButtonColor: isOnline ? '#dc3545' : '#198754',
    });

    if (!confirm.isConfirmed) return;

    try {
      setPm2ActionLoading(true);
      // No body — POST only
      await axiosInstance.post(`/pm2/${PM2_ROUTE_SLUG}/${action}`);

      Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'success',
        title: `Process ${action} request sent`,
        showConfirmButton: false,
        timer: 2500,
        timerProgressBar: true,
      });

      // Give PM2 a moment, then refresh the status
      setTimeout(() => fetchPm2Status(), 800);
    } catch (err) {
      const message = showError(err);
      Swal.fire({
        icon: 'error',
        title: 'Action Failed',
        text: message || `Failed to ${action} the process`,
      });
    } finally {
      setPm2ActionLoading(false);
    }
  };

  // ---------- Fetch list ----------
  const fetchData = useCallback(
    async (page = currentPage, search = searchTerm) => {
      if (!canViewEnquiry) return;

      try {
        setLoading(true);
        setError(null);

        const params = new URLSearchParams({
          page,
          limit,
          ...(search && { search: search.trim() }),
        });

        const response = await axiosInstance.get(
          `/quotations/enquiry-sync/all?${params.toString()}`
        );

        const responseData = response.data;
        const quotationsData = responseData.data?.quotations || [];
        const pagination = responseData.pagination || {};
        const summaryData = responseData.data?.summary || {
          success: 0,
          failed: 0,
        };

        setQuotations(quotationsData);
        setSummary(summaryData);
        setTotalPages(pagination.totalPages || 1);
        setTotalResults(pagination.total || 0);
        setCurrentPage(pagination.page || page);
      } catch (err) {
        const message = showError(err);
        setError(message || 'Failed to load enquiry sync data');
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [canViewEnquiry, limit, currentPage, searchTerm]
  );

  const handleSearch = (value) => {
    setSearchTerm(value);

    if (searchTimer.current) clearTimeout(searchTimer.current);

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

  const handleRefresh = () => {
    setRefreshing(true);
    fetchData(currentPage);
    fetchPm2Status();
  };

  // ---------- Export modal handlers ----------
  const handleOpenDateModal = () => {
    if (!canViewEnquiry) {
      showError('You do not have permission to export data');
      return;
    }
    setStartDate(null);
    setEndDate(null);
    setExportError('');
    setOpenDateModal(true);
  };

  const handleCloseDateModal = () => {
    setOpenDateModal(false);
    setStartDate(null);
    setEndDate(null);
    setExportError('');
  };

  const handleExcelExport = async () => {
    setExportError('');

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
      });

      const response = await axiosInstance.get(
        `/reports/quotations-ai-enquiry?${params.toString()}`,
        { responseType: 'blob' }
      );

      const blob = new Blob([response.data], {
        type:
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;

      const startDateStr = formatDateDDMMYYYY(startDate);
      const endDateStr = formatDateDDMMYYYY(endDate);
      const fileName = `Quotations_AI_Enquiry_${startDateStr}_to_${endDateStr}.xlsx`;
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
        timerProgressBar: true,
      });

      handleCloseDateModal();
    } catch (err) {
      console.error('Error exporting report:', err);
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

  // ---------- Pagination display ----------
  useEffect(() => {
    const pages = [];
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, currentPage + 2);

    if (currentPage <= 3) endPage = Math.min(5, totalPages);
    if (currentPage >= totalPages - 2)
      startPage = Math.max(1, totalPages - 4);

    for (let i = startPage; i <= endPage; i++) pages.push(i);
    setDisplayedPages(pages);
  }, [currentPage, totalPages]);

  useEffect(() => {
    if (canViewEnquiry) fetchData();
  }, [canViewEnquiry, currentPage, limit, fetchData]);

  // Initial PM2 fetch only — no polling
  useEffect(() => {
    if (!canViewEnquiry) return;
    fetchPm2Status();
  }, [canViewEnquiry, fetchPm2Status]);

  useEffect(() => {
    return () => {
      if (searchTimer.current) clearTimeout(searchTimer.current);
    };
  }, []);

  // ---------- Helpers ----------
  const formatDateTime = (dateStr) => {
    if (!dateStr) return 'N/A';
    const date = new Date(dateStr);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${day}-${month}-${year} ${hours}:${minutes}`;
  };

  const getStatusBadge = (status) => {
    if (status === 'success') return 'success';
    if (status === 'failed') return 'danger';
    return 'secondary';
  };

  const getStageBadge = (stage) => {
    switch (stage) {
      case 'assign':
        return 'info';
      case 'search':
        return 'warning';
      case 'process':
        return 'primary';
      default:
        return 'secondary';
    }
  };

  if (!canViewEnquiry) {
    return (
      <div className="alert alert-danger m-3" role="alert">
        You do not have permission to view Enquiry Punch.
      </div>
    );
  }

  const startRecord = totalResults === 0 ? 0 : (currentPage - 1) * limit + 1;
  const endRecord = Math.min(currentPage * limit, totalResults);

  return (
    <div>
      <div className="title">Enquiry Punch</div>

      {successMessage && (
        <CAlert color="success" className="mb-3">
          {successMessage}
        </CAlert>
      )}

      {/* ---------- PM2 Process Card ---------- */}
      <div className="mt-4 mb-3">
        <CCard
          className={`summary-card border-start border-4 ${
            pm2Status?.isOnline ? 'border-success' : 'border-danger'
          }`}
        >
          <CCardBody>
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
              <div className="d-flex align-items-center">
                <div
                  className={`summary-icon me-3 ${
                    pm2Status?.isOnline
                      ? 'bg-success bg-opacity-10 text-success'
                      : 'bg-danger bg-opacity-10 text-danger'
                  }`}
                >
                  <CIcon icon={cilPowerStandby} size="xl" />
                </div>
                <div>
                  <div className="text-muted small">
                    PM2 Process · <strong>{PM2_PROCESS_NAME}</strong>
                  </div>
                  <div className="h5 mb-0 d-flex align-items-center gap-2 flex-wrap">
                    {pm2Loading ? (
                      <CSpinner size="sm" />
                    ) : pm2Status ? (
                      <CBadge
                        color={pm2Status.isOnline ? 'success' : 'danger'}
                        shape="rounded-pill"
                      >
                        {pm2Status.status?.toUpperCase() || 'UNKNOWN'}
                      </CBadge>
                    ) : (
                      <span className="text-muted small">
                        Not found in PM2 list
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="d-flex gap-2">
                <CButton
                  size="sm"
                  className="action-btn"
                  onClick={fetchPm2Status}
                  disabled={pm2Loading || pm2ActionLoading}
                  title="Refresh PM2 status"
                >
                  <CIcon icon={cilReload} className="me-1" />
                  Refresh
                </CButton>
                <CButton
                  size="sm"
                  color={pm2Status?.isOnline ? 'danger' : 'success'}
                  onClick={handlePm2Toggle}
                  disabled={pm2Loading || pm2ActionLoading || !pm2Status || !canCreateEnquiry}
                  title={
                    !canCreateEnquiry
                      ? 'You do not have permission to start/stop the process'
                      : pm2Status?.isOnline
                        ? 'Stop process'
                        : 'Start process'
                  }
                >
                  {pm2ActionLoading ? (
                    <CSpinner size="sm" className="me-2" />
                  ) : (
                    <FontAwesomeIcon
                      icon={pm2Status?.isOnline ? faStop : faPlay}
                      className="me-2"
                    />
                  )}
                  {pm2Status?.isOnline ? 'Stop' : 'Start'}
                </CButton>
              </div>
            </div>
          </CCardBody>
        </CCard>
      </div>

      {/* Summary Cards */}
      <div className="row mt-4 mb-3">
        <div className="col-md-6 col-lg-3 mb-3">
          <CCard className="summary-card border-start border-success border-4">
            <CCardBody className="d-flex align-items-center">
              <div className="summary-icon bg-success bg-opacity-10 text-success me-3">
                <CIcon icon={cilCheckCircle} size="xl" />
              </div>
              <div>
                <div className="text-muted small">Success</div>
                <div className="h4 mb-0">{summary.success}</div>
              </div>
            </CCardBody>
          </CCard>
        </div>
        <div className="col-md-6 col-lg-3 mb-3">
          <CCard className="summary-card border-start border-danger border-4">
            <CCardBody className="d-flex align-items-center">
              <div className="summary-icon bg-danger bg-opacity-10 text-danger me-3">
                <CIcon icon={cilXCircle} size="xl" />
              </div>
              <div>
                <div className="text-muted small">Failed</div>
                <div className="h4 mb-0">{summary.failed}</div>
              </div>
            </CCardBody>
          </CCard>
        </div>
        <div className="col-md-6 col-lg-3 mb-3">
          <CCard className="summary-card border-start border-primary border-4">
            <CCardBody className="d-flex align-items-center">
              <div className="summary-icon bg-primary bg-opacity-10 text-primary me-3">
                <CIcon icon={cilReload} size="xl" />
              </div>
              <div>
                <div className="text-muted small">Total Sync</div>
                <div className="h4 mb-0">
                  {summary.success + summary.failed}
                </div>
              </div>
            </CCardBody>
          </CCard>
        </div>
        <div className="col-md-6 col-lg-3 mb-3">
          <CCard className="summary-card border-start border-info border-4">
            <CCardBody className="d-flex align-items-center">
              <div className="summary-icon bg-info bg-opacity-10 text-info me-3">
                <CIcon icon={cilClock} size="xl" />
              </div>
              <div>
                <div className="text-muted small">Total Records</div>
                <div className="h4 mb-0">{totalResults}</div>
              </div>
            </CCardBody>
          </CCard>
        </div>
      </div>

      <CCard className="table-container">
        <CCardHeader className="card-header d-flex justify-content-between align-items-center">
          <div>
            <CButton
              size="sm"
              className="action-btn me-1"
              onClick={handleRefresh}
              disabled={loading || refreshing}
              title="Refresh"
            >
              {refreshing ? (
                <CSpinner size="sm" className="me-1" />
              ) : (
                <CIcon icon={cilReload} className="me-1" />
              )}
              Refresh
            </CButton>
            <CButton
              size="sm"
              className="action-btn me-1"
              onClick={handleOpenDateModal}
              title="Excel Export"
              disabled={!canViewEnquiry}
            >
              <FontAwesomeIcon icon={faFileExcel} className="me-1" />
              Export Excel
            </CButton>
          </div>
          <div className="text-muted small">Enquiry Sync Records</div>
        </CCardHeader>

        <CCardBody>
          <div className="d-flex justify-content-between mb-3">
            <div className="d-flex align-items-center gap-2">
              <CFormLabel
                className="mb-0 text-muted"
                style={{ fontSize: '13px' }}
              >
                Rows per page:
              </CFormLabel>
              <CFormSelect
                value={limit}
                onChange={(e) => handleLimitChange(e.target.value)}
                style={{ width: '80px', height: '32px', fontSize: '13px' }}
                size="sm"
              >
                {PAGE_SIZE_OPTIONS.map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </CFormSelect>
            </div>
            <div className="d-flex">
              <CFormLabel className="mt-1 m-1">Search:</CFormLabel>
              <CFormInput
                type="text"
                className="d-inline-block square-search"
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search by name, mobile, quotation..."
                disabled={!canViewEnquiry}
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
                <CTable striped bordered hover className="responsive-table">
                  <CTableHead>
                    <CTableRow>
                      <CTableHeaderCell>Sr.no</CTableHeaderCell>
                      <CTableHeaderCell>Customer</CTableHeaderCell>
                      <CTableHeaderCell>Mobile</CTableHeaderCell>
                      <CTableHeaderCell>Model</CTableHeaderCell>
                      <CTableHeaderCell>Quotation #</CTableHeaderCell>
                      <CTableHeaderCell>Created By</CTableHeaderCell>
                      <CTableHeaderCell>Assign Match</CTableHeaderCell>
                      <CTableHeaderCell>Assigned To</CTableHeaderCell>
                      <CTableHeaderCell>Stage</CTableHeaderCell>
                      <CTableHeaderCell>Status</CTableHeaderCell>
                      <CTableHeaderCell>Attempts</CTableHeaderCell>
                      <CTableHeaderCell>Processed At</CTableHeaderCell>
                    </CTableRow>
                  </CTableHead>
                  <CTableBody>
                    {quotations.length === 0 ? (
                      <CTableRow>
                        <CTableDataCell colSpan="12" className="text-center">
                          {searchTerm
                            ? 'No matching enquiry sync records found'
                            : 'No enquiry sync records available'}
                        </CTableDataCell>
                      </CTableRow>
                    ) : (
                      quotations.map((item, index) => {
                        const globalIndex =
                          (currentPage - 1) * limit + index + 1;
                        const sync = item.enquirySync || {};
                        return (
                          <CTableRow key={item._id || index}>
                            <CTableDataCell>{globalIndex}</CTableDataCell>
                            <CTableDataCell>
                              {item.customerDetails?.name || 'N/A'}
                            </CTableDataCell>
                            <CTableDataCell>
                              {item.customerDetails?.mobile1 || 'N/A'}
                            </CTableDataCell>
                            <CTableDataCell>
                              {item.base_model_name || 'N/A'}
                            </CTableDataCell>
                            <CTableDataCell>
                              {item.quotation_number || 'N/A'}
                            </CTableDataCell>
                            <CTableDataCell>
                              {item.userDetails?.full_name || 'N/A'}
                            </CTableDataCell>
                            <CTableDataCell>
                              <CBadge color="secondary" shape="rounded-pill">
                                {sync.assignMatch || 'N/A'}
                              </CBadge>
                            </CTableDataCell>
                            <CTableDataCell>
                              {sync.assignedTo || 'N/A'}
                            </CTableDataCell>
                            <CTableDataCell>
                              <CBadge
                                color={getStageBadge(sync.stage)}
                                shape="rounded-pill"
                              >
                                {sync.stage || 'N/A'}
                              </CBadge>
                            </CTableDataCell>
                            <CTableDataCell>
                              <CBadge
                                color={getStatusBadge(sync.status)}
                                shape="rounded-pill"
                              >
                                {sync.status || 'N/A'}
                              </CBadge>
                              {sync.error && (
                                <div
                                  className="text-danger small mt-1"
                                  title={sync.error}
                                  style={{
                                    maxWidth: '150px',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap',
                                  }}
                                >
                                  {sync.error}
                                </div>
                              )}
                            </CTableDataCell>
                            <CTableDataCell>
                              <CBadge color="light" textColor="dark">
                                {sync.attempts ?? 0}
                              </CBadge>
                            </CTableDataCell>
                            <CTableDataCell>
                              {formatDateTime(sync.processedAt)}
                            </CTableDataCell>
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
                    <span
                      className="text-muted"
                      style={{ fontSize: '13px' }}
                    >
                      Showing {startRecord}–{endRecord} of {totalResults}{' '}
                      records
                    </span>
                  </div>

                  {totalPages > 1 && (
                    <CPagination
                      align="center"
                      aria-label="Page navigation example"
                    >
                      <CPaginationItem
                        aria-label="Previous"
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                      >
                        <CIcon icon={cilChevronLeft} />
                      </CPaginationItem>

                      {currentPage > 3 && totalPages > 5 && (
                        <>
                          <CPaginationItem
                            onClick={() => handlePageChange(1)}
                            active={currentPage === 1}
                          >
                            1
                          </CPaginationItem>
                          {currentPage > 4 && (
                            <CPaginationItem disabled>...</CPaginationItem>
                          )}
                        </>
                      )}

                      {displayedPages.map((page) => (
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
                          {currentPage < totalPages - 3 && (
                            <CPaginationItem disabled>...</CPaginationItem>
                          )}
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

      {/* ---------- Export Date Range Modal ---------- */}
      <CModal
        alignment="center"
        visible={openDateModal}
        onClose={handleCloseDateModal}
        size="lg"
      >
        <CModalHeader>
          <CModalTitle>
            <FontAwesomeIcon icon={faCalendarAlt} className="me-2" />
            Export Quotations AI Enquiry Report
          </CModalTitle>
        </CModalHeader>
        <CModalBody>
          {exportError && (
            <CAlert color="warning" className="mb-3">
              {exportError}
            </CAlert>
          )}

          <LocalizationProvider
            dateAdapter={AdapterDateFns}
            adapterLocale={enIN}
          >
            <div className="mb-3">
              <DatePicker
                label="Start Date"
                value={startDate}
                onChange={(newValue) => {
                  setStartDate(newValue);
                  setExportError('');
                }}
                renderInput={(params) => (
                  <TextField {...params} fullWidth size="small" />
                )}
                inputFormat="dd/MM/yyyy"
                mask="__/__/____"
                views={['day', 'month', 'year']}
                disabled={!canViewEnquiry}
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
                renderInput={(params) => (
                  <TextField {...params} fullWidth size="small" />
                )}
                inputFormat="dd/MM/yyyy"
                mask="__/__/____"
                minDate={startDate}
                views={['day', 'month', 'year']}
                disabled={!canViewEnquiry}
              />
            </div>
          </LocalizationProvider>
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
              !canViewEnquiry ||
              exportLoading
            }
          >
            {exportLoading ? (
              <>
                <CSpinner size="sm" className="me-2" />
                Exporting...
              </>
            ) : (
              'Export'
            )}
          </CButton>
        </CModalFooter>
      </CModal>
    </div>
  );
};

export default EnquiryPunch;