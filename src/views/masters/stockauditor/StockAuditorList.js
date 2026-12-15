// import { CFormSwitch } from '@coreui/react';
// import '../../../css/table.css';
// import {
//   React,
//   useState,
//   useEffect,
//   Link,
//   Menu,
//   MenuItem,
//   getDefaultSearchFields,
//   useTableFilter,
//   usePagination,
//   confirmDelete,
//   showError,
//   showSuccess,
//   axiosInstance
// } from '../../../utils/tableImports';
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
//   CAlert,
//   CPagination,
//   CPaginationItem,
//   CFormSelect,
//   CBadge,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import {
//   cilPlus,
//   cilCheckCircle,
//   cilXCircle,
//   cilSettings,
//   cilPencil,
//   cilTrash,
//   cilChevronLeft,
//   cilChevronRight,
//   cilLockLocked
// } from '@coreui/icons';
// import { useNavigate } from 'react-router-dom';
// import {
//   MODULES,
//   PAGES,
//   canViewPage,
//   canCreateInPage,
//   canUpdateInPage,
//   canDeleteInPage,
// } from '../../../utils/modulePermissions';
// import { useAuth } from '../../../context/AuthContext';

// // Pagination constants
// const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];
// const DEFAULT_LIMIT = 20;

// const StockAuditorList = () => {
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [menuId, setMenuId] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [successMessage, setSuccessMessage] = useState('');
//   const { setData, setFilteredData } = useTableFilter([]);
//   const navigate = useNavigate();

//   // Password Modal State
//   const [showPasswordModal, setShowPasswordModal] = useState(false);
//   const [selectedAuditorId, setSelectedAuditorId] = useState(null);
//   const [newPassword, setNewPassword] = useState('');
//   const [confirmPassword, setConfirmPassword] = useState('');
//   const [passwordError, setPasswordError] = useState('');
//   const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

//   // Pagination state (server-side)
//   const [pagination, setPagination] = useState({
//     docs: [],
//     total: 0,
//     pages: 1,
//     currentPage: 1,
//     limit: DEFAULT_LIMIT,
//     loading: false,
//     search: '',
//     count: 0
//   });

//   // Debounce timer for search
//   const searchTimer = React.useRef(null);

//   // Permissions
//   const { permissions } = useAuth();

//   const canViewStockAuditor = canViewPage(
//     permissions,
//     MODULES.MASTERS,
//     PAGES.MASTERS.STOCK_AUDITOR_LIST
//   );

//   const canCreateStockAuditor = canCreateInPage(
//     permissions,
//     MODULES.MASTERS,
//     PAGES.MASTERS.STOCK_AUDITOR_LIST
//   );

//   const canUpdateStockAuditor = canUpdateInPage(
//     permissions,
//     MODULES.MASTERS,
//     PAGES.MASTERS.STOCK_AUDITOR_LIST
//   );

//   const canDeleteStockAuditor = canDeleteInPage(
//     permissions,
//     MODULES.MASTERS,
//     PAGES.MASTERS.STOCK_AUDITOR_LIST
//   );

//   useEffect(() => {
//     if (!canViewStockAuditor) return;
//     fetchData(1, DEFAULT_LIMIT, '');
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [canViewStockAuditor]);

//   // Fetch data with pagination and search
//   const fetchData = async (
//     page = pagination.currentPage,
//     limit = pagination.limit,
//     search = pagination.search
//   ) => {
//     if (!canViewStockAuditor) return;

//     try {
//       setPagination((prev) => ({ ...prev, loading: true }));

//       // Build query parameters
//       const params = new URLSearchParams();
//       params.append('page', page);
//       params.append('limit', limit);
//       if (search) params.append('search', search);

//       const response = await axiosInstance.get(`/stock-auditors?${params.toString()}`);
//       const payload = response.data || {};

//       if (payload.success !== false) {
//         const items = payload.data || [];
//         const pg = payload.pagination || {};
//         const total = pg.total ?? items.length;
//         const pages = pg.totalPages ?? Math.ceil(total / limit);
//         const currentPage = pg.page ?? page;

//         setPagination({
//           docs: items,
//           total,
//           pages,
//           currentPage,
//           limit,
//           loading: false,
//           search,
//           count: items.length
//         });

//         setData(items);
//         setFilteredData(items);
//       } else {
//         throw new Error('Failed to fetch stock auditors');
//       }
//     } catch (err) {
//       const message = showError(err);
//       if (message) setError(message);
//       setPagination((prev) => ({ ...prev, loading: false, docs: [], total: 0 }));
//       setData([]);
//       setFilteredData([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Handle page change
//   const handlePageChange = (newPage) => {
//     if (newPage < 1 || newPage > pagination.pages) return;
//     fetchData(newPage, pagination.limit, pagination.search);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   // Handle limit change
//   const handleLimitChange = (newLimit) => {
//     const limit = parseInt(newLimit, 10);
//     fetchData(1, limit, pagination.search);
//   };

//   // Handle search with debounce
//   const handleSearch = (value) => {
//     setSearchTerm(value);
//     setPagination((prev) => ({ ...prev, search: value }));

//     clearTimeout(searchTimer.current);
//     searchTimer.current = setTimeout(() => {
//       fetchData(1, pagination.limit, value);
//     }, 400);
//   };

//   // Render pagination component
//   const renderPagination = () => {
//     const { currentPage, pages, total, limit, loading: pgLoading } = pagination;
//     if (!total || pages <= 1) return null;

//     const start = (currentPage - 1) * limit + 1;
//     const end = Math.min(currentPage * limit, total);

//     let startPage = Math.max(1, currentPage - 2);
//     let endPage = Math.min(pages, currentPage + 2);
//     if (currentPage <= 3) endPage = Math.min(5, pages);
//     if (currentPage >= pages - 2) startPage = Math.max(1, pages - 4);

//     const pageNums = [];
//     for (let i = startPage; i <= endPage; i++) pageNums.push(i);

//     return (
//       <div className="mt-3 border-top pt-3">
//         <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
//           <div className="d-flex align-items-center gap-2">
//             <CFormLabel className="mb-0 text-muted" style={{ fontSize: '13px' }}>
//               Records per page:
//             </CFormLabel>
//             <CFormSelect
//               value={limit}
//               onChange={(e) => handleLimitChange(e.target.value)}
//               style={{ width: '80px', height: '32px', fontSize: '13px' }}
//               size="sm"
//               disabled={pgLoading}
//             >
//               {PAGE_SIZE_OPTIONS.map((n) => (
//                 <option key={n} value={n}>
//                   {n}
//                 </option>
//               ))}
//             </CFormSelect>
//           </div>
//           <span className="text-muted" style={{ fontSize: '13px' }}>
//             {pgLoading ? 'Loading…' : `Showing ${start}–${end} of ${total} entries`}
//           </span>
//         </div>
//         {pages > 1 && (
//           <CPagination align="center" size="sm">
//             <CPaginationItem onClick={() => handlePageChange(1)} disabled={currentPage === 1 || pgLoading}>
//               «
//             </CPaginationItem>
//             <CPaginationItem
//               onClick={() => handlePageChange(currentPage - 1)}
//               disabled={currentPage === 1 || pgLoading}
//             >
//               <CIcon icon={cilChevronLeft} />
//             </CPaginationItem>

//             {startPage > 1 && (
//               <>
//                 <CPaginationItem onClick={() => handlePageChange(1)} disabled={pgLoading}>
//                   1
//                 </CPaginationItem>
//                 {startPage > 2 && <CPaginationItem disabled>…</CPaginationItem>}
//               </>
//             )}

//             {pageNums.map((p) => (
//               <CPaginationItem
//                 key={p}
//                 active={p === currentPage}
//                 onClick={() => handlePageChange(p)}
//                 disabled={pgLoading}
//               >
//                 {p}
//               </CPaginationItem>
//             ))}

//             {endPage < pages && (
//               <>
//                 {endPage < pages - 1 && <CPaginationItem disabled>…</CPaginationItem>}
//                 <CPaginationItem onClick={() => handlePageChange(pages)} disabled={pgLoading}>
//                   {pages}
//                 </CPaginationItem>
//               </>
//             )}

//             <CPaginationItem
//               onClick={() => handlePageChange(currentPage + 1)}
//               disabled={currentPage === pages || pgLoading}
//             >
//               <CIcon icon={cilChevronRight} />
//             </CPaginationItem>
//             <CPaginationItem
//               onClick={() => handlePageChange(pages)}
//               disabled={currentPage === pages || pgLoading}
//             >
//               »
//             </CPaginationItem>
//           </CPagination>
//         )}
//       </div>
//     );
//   };

//   const handleClick = (event, id) => {
//     setAnchorEl(event.currentTarget);
//     setMenuId(id);
//   };

//   const handleClose = () => {
//     setAnchorEl(null);
//     setMenuId(null);
//   };

//   const handleDelete = async (id) => {
//     if (!canDeleteStockAuditor) {
//       showError('You do not have permission to delete a stock auditor');
//       return;
//     }
//     const result = await confirmDelete();
//     if (result.isConfirmed) {
//       try {
//         await axiosInstance.delete(`/stock-auditors/${id}`);
//         fetchData(pagination.currentPage, pagination.limit, pagination.search);
//         setSuccessMessage('Stock auditor deleted successfully');
//         setTimeout(() => setSuccessMessage(''), 3000);
//       } catch (err) {
//         console.log(err);
//         showError(err);
//       }
//     }
//   };

//   // Password Change Handlers
//   const openPasswordModal = (id) => {
//     if (!canUpdateStockAuditor) {
//       showError('You do not have permission to change the password');
//       return;
//     }
//     setSelectedAuditorId(id);
//     setNewPassword('');
//     setConfirmPassword('');
//     setPasswordError('');
//     setShowPasswordModal(true);
//     handleClose();
//   };

//   const handlePasswordSubmit = async (e) => {
//     e.preventDefault();
//     if (!canUpdateStockAuditor) {
//       showError('You do not have permission to change the password');
//       return;
//     }
//     setPasswordError('');

//     if (newPassword.length < 6) {
//       setPasswordError('Password must be at least 6 characters long.');
//       return;
//     }

//     if (newPassword !== confirmPassword) {
//       setPasswordError('Passwords do not match.');
//       return;
//     }

//     setIsUpdatingPassword(true);
//     try {
//       await axiosInstance.put(`/stock-auditors/${selectedAuditorId}`, {
//         password: newPassword
//       });
//       setShowPasswordModal(false);
//       setSuccessMessage('Password updated successfully');
//       setTimeout(() => setSuccessMessage(''), 3000);
//     } catch (err) {
//       const apiError = err.response?.data;
//       const message = apiError?.message || apiError?.error || 'Failed to update password';
//       setPasswordError(message);
//       showError(err);
//     } finally {
//       setIsUpdatingPassword(false);
//     }
//   };

//   const addNew = () => {
//     if (!canCreateStockAuditor) {
//       showError('You do not have permission to add a stock auditor');
//       return;
//     }
//     navigate('/stock-auditor/add-stock-auditor');
//   };

//   if (!canViewStockAuditor) {
//     return (
//       <CAlert color="danger" className="m-3">
//         You do not have permission to view Stock Auditor List.
//       </CAlert>
//     );
//   }

//   if (loading && pagination.docs.length === 0) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
//         <CSpinner color="primary" />
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <CAlert color="danger" className="m-3">
//         {error}
//       </CAlert>
//     );
//   }

//   return (
//     <div>
//       <div className='title'>Stock Auditors</div>

//       {successMessage && (
//         <CAlert color="success" className="mb-3">
//           {successMessage}
//         </CAlert>
//       )}

//       <CCard className='table-container mt-4'>
//         <CCardHeader className='card-header d-flex justify-content-between align-items-center'>
//           <div>
//             {canCreateStockAuditor && (
//               <CButton size="sm" className="action-btn me-1" onClick={addNew}>
//                 <CIcon icon={cilPlus} className='icon' /> New Stock Auditor
//               </CButton>
//             )}
//           </div>
//           <div className="text-muted">Total Records: {pagination.total || 0}</div>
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
//                 style={{ maxWidth: '350px', height: '30px', borderRadius: '0' }}
//                 placeholder="Search by name, user ID, email, mobile..."
//               />
//             </div>
//           </div>

//           {pagination.loading && pagination.docs.length > 0 && (
//             <div className="d-flex align-items-center py-2 text-muted" style={{ fontSize: '13px' }}>
//               <CSpinner size="sm" color="primary" className="me-2" /> Loading records…
//             </div>
//           )}

//           <div
//             className="responsive-table-wrapper"
//             style={{ opacity: pagination.loading ? 0.6 : 1, transition: 'opacity 0.2s' }}
//           >
//             <CTable striped bordered hover className='responsive-table'>
//               <CTableHead>
//                 <CTableRow>
//                   <CTableHeaderCell>Sr.no</CTableHeaderCell>
//                   <CTableHeaderCell>Name</CTableHeaderCell>
//                   <CTableHeaderCell>User ID</CTableHeaderCell>
//                   {/* <CTableHeaderCell>Email</CTableHeaderCell>
//                   <CTableHeaderCell>Mobile</CTableHeaderCell> */}
//                   <CTableHeaderCell>Assignment</CTableHeaderCell>
//                   <CTableHeaderCell>Branches / Subdealers</CTableHeaderCell>
//                   <CTableHeaderCell>Status</CTableHeaderCell>
//                   <CTableHeaderCell>Action</CTableHeaderCell>
//                 </CTableRow>
//               </CTableHead>
//               <CTableBody>
//                 {!pagination.docs?.length ? (
//                   <CTableRow>
//                     <CTableDataCell colSpan="9" className="text-center">
//                       {pagination.search
//                         ? 'No matching stock auditors found'
//                         : 'No stock auditors available'}
//                     </CTableDataCell>
//                   </CTableRow>
//                 ) : (
//                   pagination.docs.map((auditor, index) => {
//                     const globalIndex =
//                       (pagination.currentPage - 1) * pagination.limit + index + 1;

//                     const assignedNames =
//                       auditor.assignmentType === 'BRANCH'
//                         ? (auditor.branches || []).map((b) => b.name || b._id).join(', ')
//                         : (auditor.subdealers || []).map((s) => s.name || s._id).join(', ');

//                     return (
//                       <CTableRow key={auditor._id || index}>
//                         <CTableDataCell>{globalIndex}</CTableDataCell>
//                         <CTableDataCell>{auditor.name}</CTableDataCell>
                        
//                         {/* Re-enabled User ID */}
//                         <CTableDataCell>{auditor.userId || '—'}</CTableDataCell>
                        
//                         {/* Added fallback '—' for optional fields */}
//                         {/* <CTableDataCell>{auditor.email || '—'}</CTableDataCell>
//                         <CTableDataCell>{auditor.mobile || '—'}</CTableDataCell> */}
                        
//                         <CTableDataCell>{auditor.assignmentType}</CTableDataCell>
//                         <CTableDataCell>{assignedNames || '—'}</CTableDataCell>
//                         <CTableDataCell>
//                           <CBadge color={auditor.status === 'ACTIVE' ? 'success' : 'secondary'}>
//                             {auditor.status === 'ACTIVE' ? (
//                               <>
//                                 <CIcon icon={cilCheckCircle} className="me-1" />
//                                 Active
//                               </>
//                             ) : (
//                               <>
//                                 <CIcon icon={cilXCircle} className="me-1" />
//                                 Inactive
//                               </>
//                             )}
//                           </CBadge>
//                         </CTableDataCell>
//                         <CTableDataCell>
//                           {(canUpdateStockAuditor || canDeleteStockAuditor) && (
//                             <>
//                               <CButton
//                                 size="sm"
//                                 className='option-button btn-sm'
//                                 onClick={(event) => handleClick(event, auditor._id)}
//                               >
//                                 <CIcon icon={cilSettings} />
//                                 Options
//                               </CButton>
//                               <Menu
//                                 id={`action-menu-${auditor._id}`}
//                                 anchorEl={anchorEl}
//                                 open={menuId === auditor._id}
//                                 onClose={handleClose}
//                               >
//                                 {canUpdateStockAuditor && (
//                                   <Link
//                                     className="Link"
//                                     to={`/stock-auditor/update-stock-auditor/${auditor._id}`}
//                                   >
//                                     <MenuItem style={{ color: 'black' }}>
//                                       <CIcon icon={cilPencil} className="me-2" />
//                                       Edit
//                                     </MenuItem>
//                                   </Link>
//                                 )}
                                
//                                 {canUpdateStockAuditor && (
//                                   <MenuItem onClick={() => openPasswordModal(auditor._id)}>
//                                     <CIcon icon={cilLockLocked} className="me-2" />
//                                     Change Password
//                                   </MenuItem>
//                                 )}

//                                 {canDeleteStockAuditor && (
//                                   <MenuItem onClick={() => handleDelete(auditor._id)}>
//                                     <CIcon icon={cilTrash} className="me-2" />
//                                     Delete
//                                   </MenuItem>
//                                 )}
//                               </Menu>
//                             </>
//                           )}
//                         </CTableDataCell>
//                       </CTableRow>
//                     );
//                   })
//                 )}
//               </CTableBody>
//             </CTable>
//           </div>

//           {renderPagination()}
//         </CCardBody>
//       </CCard>

//       {/* Password Change Modal */}
//       <CModal visible={showPasswordModal} onClose={() => setShowPasswordModal(false)}>
//         <CModalHeader>
//           <CModalTitle>Change Password</CModalTitle>
//         </CModalHeader>
//         <form onSubmit={handlePasswordSubmit}>
//           <CModalBody>
//             {passwordError && (
//               <CAlert color="danger" className="mb-3 py-2">
//                 {passwordError}
//               </CAlert>
//             )}
//             <div className="mb-3">
//               <CFormLabel>New Password</CFormLabel>
//               <CFormInput
//                 type="password"
//                 value={newPassword}
//                 onChange={(e) => setNewPassword(e.target.value)}
//                 placeholder="Enter new password"
//                 required
//               />
//             </div>
//             <div className="mb-3">
//               <CFormLabel>Confirm New Password</CFormLabel>
//               <CFormInput
//                 type="password"
//                 value={confirmPassword}
//                 onChange={(e) => setConfirmPassword(e.target.value)}
//                 placeholder="Confirm new password"
//                 required
//               />
//             </div>
//           </CModalBody>
//           <CModalFooter>
//             <CButton color="secondary" onClick={() => setShowPasswordModal(false)}>
//               Cancel
//             </CButton>
//             <CButton color="primary" type="submit" disabled={isUpdatingPassword}>
//               {isUpdatingPassword ? (
//                 <>
//                   <CSpinner size="sm" className="me-2" /> Updating...
//                 </>
//               ) : (
//                 'Save Password'
//               )}
//             </CButton>
//           </CModalFooter>
//         </form>
//       </CModal>
//     </div>
//   );
// };

// export default StockAuditorList;








import { CFormSwitch } from '@coreui/react';
import '../../../css/table.css';
import {
  React,
  useState,
  useEffect,
  Link,
  Menu,
  MenuItem,
  getDefaultSearchFields,
  useTableFilter,
  usePagination,
  confirmDelete,
  showError,
  showSuccess,
  axiosInstance
} from '../../../utils/tableImports';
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
  CAlert,
  CPagination,
  CPaginationItem,
  CFormSelect,
  CBadge,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import {
  cilPlus,
  cilCheckCircle,
  cilXCircle,
  cilSettings,
  cilPencil,
  cilTrash,
  cilChevronLeft,
  cilChevronRight,
  cilLockLocked
} from '@coreui/icons';
import { useNavigate } from 'react-router-dom';
import {
  MODULES,
  PAGES,
  canViewPage,
  canCreateInPage,
  canUpdateInPage,
  canDeleteInPage,
} from '../../../utils/modulePermissions';
import { useAuth } from '../../../context/AuthContext';

// Pagination constants
const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];
const DEFAULT_LIMIT = 20;

const StockAuditorList = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuId, setMenuId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const { setData, setFilteredData } = useTableFilter([]);
  const navigate = useNavigate();

  // Password Modal State
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [selectedAuditorId, setSelectedAuditorId] = useState(null);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  // Pagination state (server-side)
  const [pagination, setPagination] = useState({
    docs: [],
    total: 0,
    pages: 1,
    currentPage: 1,
    limit: DEFAULT_LIMIT,
    loading: false,
    search: '',
    count: 0
  });

  // Debounce timer for search
  const searchTimer = React.useRef(null);

  // Permissions
  const { permissions } = useAuth();

  const canViewStockAuditor = canViewPage(
    permissions,
    MODULES.MASTERS,
    PAGES.MASTERS.STOCK_AUDITOR_LIST
  );

  const canCreateStockAuditor = canCreateInPage(
    permissions,
    MODULES.MASTERS,
    PAGES.MASTERS.STOCK_AUDITOR_LIST
  );

  const canUpdateStockAuditor = canUpdateInPage(
    permissions,
    MODULES.MASTERS,
    PAGES.MASTERS.STOCK_AUDITOR_LIST
  );

  const canDeleteStockAuditor = canDeleteInPage(
    permissions,
    MODULES.MASTERS,
    PAGES.MASTERS.STOCK_AUDITOR_LIST
  );

  useEffect(() => {
    if (!canViewStockAuditor) return;
    fetchData(1, DEFAULT_LIMIT, '');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canViewStockAuditor]);

  // Fetch data with pagination and search
  const fetchData = async (
    page = pagination.currentPage,
    limit = pagination.limit,
    search = pagination.search
  ) => {
    if (!canViewStockAuditor) return;

    try {
      setPagination((prev) => ({ ...prev, loading: true }));

      // Build query parameters
      const params = new URLSearchParams();
      params.append('page', page);
      params.append('limit', limit);
      if (search) params.append('search', search);

      const response = await axiosInstance.get(`/stock-auditors?${params.toString()}`);
      const payload = response.data || {};

      if (payload.success !== false) {
        const items = payload.data || [];
        const pg = payload.pagination || {};
        const total = pg.total ?? items.length;
        const pages = pg.totalPages ?? Math.ceil(total / limit);
        const currentPage = pg.page ?? page;

        setPagination({
          docs: items,
          total,
          pages,
          currentPage,
          limit,
          loading: false,
          search,
          count: items.length
        });

        setData(items);
        setFilteredData(items);
      } else {
        throw new Error('Failed to fetch stock auditors');
      }
    } catch (err) {
      const message = showError(err);
      if (message) setError(message);
      setPagination((prev) => ({ ...prev, loading: false, docs: [], total: 0 }));
      setData([]);
      setFilteredData([]);
    } finally {
      setLoading(false);
    }
  };

  // Handle page change
  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > pagination.pages) return;
    fetchData(newPage, pagination.limit, pagination.search);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle limit change
  const handleLimitChange = (newLimit) => {
    const limit = parseInt(newLimit, 10);
    fetchData(1, limit, pagination.search);
  };

  // Handle search with debounce
  const handleSearch = (value) => {
    setSearchTerm(value);
    setPagination((prev) => ({ ...prev, search: value }));

    clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => {
      fetchData(1, pagination.limit, value);
    }, 400);
  };

  // Render pagination component
  const renderPagination = () => {
    const { currentPage, pages, total, limit, loading: pgLoading } = pagination;
    if (!total || pages <= 1) return null;

    const start = (currentPage - 1) * limit + 1;
    const end = Math.min(currentPage * limit, total);

    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(pages, currentPage + 2);
    if (currentPage <= 3) endPage = Math.min(5, pages);
    if (currentPage >= pages - 2) startPage = Math.max(1, pages - 4);

    const pageNums = [];
    for (let i = startPage; i <= endPage; i++) pageNums.push(i);

    return (
      <div className="mt-3 border-top pt-3">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
          <div className="d-flex align-items-center gap-2">
            <CFormLabel className="mb-0 text-muted" style={{ fontSize: '13px' }}>
              Records per page:
            </CFormLabel>
            <CFormSelect
              value={limit}
              onChange={(e) => handleLimitChange(e.target.value)}
              style={{ width: '80px', height: '32px', fontSize: '13px' }}
              size="sm"
              disabled={pgLoading}
            >
              {PAGE_SIZE_OPTIONS.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </CFormSelect>
          </div>
          <span className="text-muted" style={{ fontSize: '13px' }}>
            {pgLoading ? 'Loading…' : `Showing ${start}–${end} of ${total} entries`}
          </span>
        </div>
        {pages > 1 && (
          <CPagination align="center" size="sm">
            <CPaginationItem onClick={() => handlePageChange(1)} disabled={currentPage === 1 || pgLoading}>
              «
            </CPaginationItem>
            <CPaginationItem
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1 || pgLoading}
            >
              <CIcon icon={cilChevronLeft} />
            </CPaginationItem>

            {startPage > 1 && (
              <>
                <CPaginationItem onClick={() => handlePageChange(1)} disabled={pgLoading}>
                  1
                </CPaginationItem>
                {startPage > 2 && <CPaginationItem disabled>…</CPaginationItem>}
              </>
            )}

            {pageNums.map((p) => (
              <CPaginationItem
                key={p}
                active={p === currentPage}
                onClick={() => handlePageChange(p)}
                disabled={pgLoading}
              >
                {p}
              </CPaginationItem>
            ))}

            {endPage < pages && (
              <>
                {endPage < pages - 1 && <CPaginationItem disabled>…</CPaginationItem>}
                <CPaginationItem onClick={() => handlePageChange(pages)} disabled={pgLoading}>
                  {pages}
                </CPaginationItem>
              </>
            )}

            <CPaginationItem
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === pages || pgLoading}
            >
              <CIcon icon={cilChevronRight} />
            </CPaginationItem>
            <CPaginationItem
              onClick={() => handlePageChange(pages)}
              disabled={currentPage === pages || pgLoading}
            >
              »
            </CPaginationItem>
          </CPagination>
        )}
      </div>
    );
  };

  const handleClick = (event, id) => {
    setAnchorEl(event.currentTarget);
    setMenuId(id);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setMenuId(null);
  };

  const handleDelete = async (id) => {
    if (!canDeleteStockAuditor) {
      showError('You do not have permission to delete a stock auditor');
      return;
    }
    const result = await confirmDelete();
    if (result.isConfirmed) {
      try {
        await axiosInstance.delete(`/stock-auditors/${id}`);
        fetchData(pagination.currentPage, pagination.limit, pagination.search);
        setSuccessMessage('Stock auditor deleted successfully');
        setTimeout(() => setSuccessMessage(''), 3000);
      } catch (err) {
        console.log(err);
        showError(err);
      }
    }
  };

  // Password Change Handlers
  const openPasswordModal = (id) => {
    if (!canUpdateStockAuditor) {
      showError('You do not have permission to change the password');
      return;
    }
    setSelectedAuditorId(id);
    setNewPassword('');
    setConfirmPassword('');
    setPasswordError('');
    setShowPasswordModal(true);
    handleClose();
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (!canUpdateStockAuditor) {
      showError('You do not have permission to change the password');
      return;
    }
    setPasswordError('');

    if (newPassword.length < 6) {
      setPasswordError('Password must be at least 6 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match.');
      return;
    }

    setIsUpdatingPassword(true);
    try {
      await axiosInstance.put(`/stock-auditors/${selectedAuditorId}`, {
        password: newPassword
      });
      setShowPasswordModal(false);
      setSuccessMessage('Password updated successfully');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      const apiError = err.response?.data;
      const message = apiError?.message || apiError?.error || 'Failed to update password';
      setPasswordError(message);
      showError(err);
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  const addNew = () => {
    if (!canCreateStockAuditor) {
      showError('You do not have permission to add a stock auditor');
      return;
    }
    navigate('/stock-auditor/add-stock-auditor');
  };

  // Build the assigned-names string for any assignment type
  const getAssignedNames = (auditor) => {
    const parts = [];

    if (auditor.assignmentType === 'BRANCH' || auditor.assignmentType === 'BOTH') {
      const branchNames = (auditor.branches || [])
        .map((b) => b.name || b._id)
        .filter(Boolean);
      if (branchNames.length) parts.push(branchNames.join(', '));
    }

    if (auditor.assignmentType === 'SUBDEALER' || auditor.assignmentType === 'BOTH') {
      const subNames = (auditor.subdealers || [])
        .map((s) => s.name || s._id)
        .filter(Boolean);
      if (subNames.length) parts.push(subNames.join(', '));
    }

    if (auditor.assignmentType === 'GODOWN' || auditor.assignmentType === 'BOTH') {
      const godownNames = (auditor.godowns || [])
        .map((g) => g.name || g._id)
        .filter(Boolean);
      if (godownNames.length) parts.push(godownNames.join(', '));
    }

    return parts.join(' | ') || '—';
  };

  if (!canViewStockAuditor) {
    return (
      <CAlert color="danger" className="m-3">
        You do not have permission to view Stock Auditor List.
      </CAlert>
    );
  }

  if (loading && pagination.docs.length === 0) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <CSpinner color="primary" />
      </div>
    );
  }

  if (error) {
    return (
      <CAlert color="danger" className="m-3">
        {error}
      </CAlert>
    );
  }

  return (
    <div>
      <div className='title'>Stock Auditors</div>

      {successMessage && (
        <CAlert color="success" className="mb-3">
          {successMessage}
        </CAlert>
      )}

      <CCard className='table-container mt-4'>
        <CCardHeader className='card-header d-flex justify-content-between align-items-center'>
          <div>
            {canCreateStockAuditor && (
              <CButton size="sm" className="action-btn me-1" onClick={addNew}>
                <CIcon icon={cilPlus} className='icon' /> New Stock Auditor
              </CButton>
            )}
          </div>
          <div className="text-muted">Total Records: {pagination.total || 0}</div>
        </CCardHeader>

        <CCardBody>
          <div className="d-flex justify-content-between mb-3">
            <div></div>
            <div className='d-flex'>
              <CFormLabel className='mt-1 m-1'>Search:</CFormLabel>
              <CFormInput
                type="text"
                className="d-inline-block square-search"
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                style={{ maxWidth: '350px', height: '30px', borderRadius: '0' }}
                placeholder="Search by name, user ID, email, mobile..."
              />
            </div>
          </div>

          {pagination.loading && pagination.docs.length > 0 && (
            <div className="d-flex align-items-center py-2 text-muted" style={{ fontSize: '13px' }}>
              <CSpinner size="sm" color="primary" className="me-2" /> Loading records…
            </div>
          )}

          <div
            className="responsive-table-wrapper"
            style={{ opacity: pagination.loading ? 0.6 : 1, transition: 'opacity 0.2s' }}
          >
            <CTable striped bordered hover className='responsive-table'>
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell>Sr.no</CTableHeaderCell>
                  <CTableHeaderCell>Name</CTableHeaderCell>
                  <CTableHeaderCell>User ID</CTableHeaderCell>
                  <CTableHeaderCell>Assignment</CTableHeaderCell>
                  <CTableHeaderCell>Branches / Subdealers / Godowns</CTableHeaderCell>
                  <CTableHeaderCell>Status</CTableHeaderCell>
                  <CTableHeaderCell>Action</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {!pagination.docs?.length ? (
                  <CTableRow>
                    <CTableDataCell colSpan="7" className="text-center">
                      {pagination.search
                        ? 'No matching stock auditors found'
                        : 'No stock auditors available'}
                    </CTableDataCell>
                  </CTableRow>
                ) : (
                  pagination.docs.map((auditor, index) => {
                    const globalIndex =
                      (pagination.currentPage - 1) * pagination.limit + index + 1;

                    const assignedNames = getAssignedNames(auditor);

                    return (
                      <CTableRow key={auditor._id || index}>
                        <CTableDataCell>{globalIndex}</CTableDataCell>
                        <CTableDataCell>{auditor.name}</CTableDataCell>
                        <CTableDataCell>{auditor.userId || '—'}</CTableDataCell>
                        <CTableDataCell>
                          {auditor.assignmentType === 'BOTH' ? 'ALL' : auditor.assignmentType}
                        </CTableDataCell>
                        <CTableDataCell>{assignedNames}</CTableDataCell>
                        <CTableDataCell>
                          <CBadge color={auditor.status === 'ACTIVE' ? 'success' : 'secondary'}>
                            {auditor.status === 'ACTIVE' ? (
                              <>
                                <CIcon icon={cilCheckCircle} className="me-1" />
                                Active
                              </>
                            ) : (
                              <>
                                <CIcon icon={cilXCircle} className="me-1" />
                                Inactive
                              </>
                            )}
                          </CBadge>
                        </CTableDataCell>
                        <CTableDataCell>
                          {(canUpdateStockAuditor || canDeleteStockAuditor) && (
                            <>
                              <CButton
                                size="sm"
                                className='option-button btn-sm'
                                onClick={(event) => handleClick(event, auditor._id)}
                              >
                                <CIcon icon={cilSettings} />
                                Options
                              </CButton>
                              <Menu
                                id={`action-menu-${auditor._id}`}
                                anchorEl={anchorEl}
                                open={menuId === auditor._id}
                                onClose={handleClose}
                              >
                                {canUpdateStockAuditor && (
                                  <Link
                                    className="Link"
                                    to={`/stock-auditor/update-stock-auditor/${auditor._id}`}
                                  >
                                    <MenuItem style={{ color: 'black' }}>
                                      <CIcon icon={cilPencil} className="me-2" />
                                      Edit
                                    </MenuItem>
                                  </Link>
                                )}

                                {canUpdateStockAuditor && (
                                  <MenuItem onClick={() => openPasswordModal(auditor._id)}>
                                    <CIcon icon={cilLockLocked} className="me-2" />
                                    Change Password
                                  </MenuItem>
                                )}

                                {canDeleteStockAuditor && (
                                  <MenuItem onClick={() => handleDelete(auditor._id)}>
                                    <CIcon icon={cilTrash} className="me-2" />
                                    Delete
                                  </MenuItem>
                                )}
                              </Menu>
                            </>
                          )}
                        </CTableDataCell>
                      </CTableRow>
                    );
                  })
                )}
              </CTableBody>
            </CTable>
          </div>

          {renderPagination()}
        </CCardBody>
      </CCard>

      {/* Password Change Modal */}
      <CModal visible={showPasswordModal} onClose={() => setShowPasswordModal(false)}>
        <CModalHeader>
          <CModalTitle>Change Password</CModalTitle>
        </CModalHeader>
        <form onSubmit={handlePasswordSubmit}>
          <CModalBody>
            {passwordError && (
              <CAlert color="danger" className="mb-3 py-2">
                {passwordError}
              </CAlert>
            )}
            <div className="mb-3">
              <CFormLabel>New Password</CFormLabel>
              <CFormInput
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                required
              />
            </div>
            <div className="mb-3">
              <CFormLabel>Confirm New Password</CFormLabel>
              <CFormInput
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                required
              />
            </div>
          </CModalBody>
          <CModalFooter>
            <CButton color="secondary" onClick={() => setShowPasswordModal(false)}>
              Cancel
            </CButton>
            <CButton color="primary" type="submit" disabled={isUpdatingPassword}>
              {isUpdatingPassword ? (
                <>
                  <CSpinner size="sm" className="me-2" /> Updating...
                </>
              ) : (
                'Save Password'
              )}
            </CButton>
          </CModalFooter>
        </form>
      </CModal>
    </div>
  );
};

export default StockAuditorList;