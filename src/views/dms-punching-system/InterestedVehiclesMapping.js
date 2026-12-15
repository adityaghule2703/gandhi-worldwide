// import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
// import {
//   CCard,
//   CCardBody,
//   CCardHeader,
//   CTable,
//   CTableHead,
//   CTableRow,
//   CTableHeaderCell,
//   CTableBody,
//   CTableDataCell,
//   CButton,
//   CSpinner,
//   CFormLabel,
//   CFormInput,
//   CFormSelect,
//   CFormCheck,
//   CInputGroup,
//   CInputGroupText,
//   CModal,
//   CModalHeader,
//   CModalTitle,
//   CModalBody,
//   CModalFooter,
//   CAlert,
//   CPagination,
//   CPaginationItem,
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import {
//   cilPlus,
//   cilPencil,
//   cilTrash,
//   cilSearch,
//   cilChevronLeft,
//   cilChevronRight,
// } from '@coreui/icons';
// import axiosInstance from '../../axiosInstance';
// import '../../css/table.css';
// import '../../css/form.css';

// const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];
// const DEFAULT_LIMIT = 25;

// const emptyForm = () => ({
//   model_names: [], // array of selected model_name strings
//   compatible_name: '',
//   status: 'active',
// });

// const InterestedVehiclesMapping = () => {
//   // ── List state ───────────────────────────────────────────────────────────
//   const [rows, setRows] = useState([]);
//   const [total, setTotal] = useState(0);
//   const [page, setPage] = useState(1);
//   const [pages, setPages] = useState(1);
//   const [limit, setLimit] = useState(DEFAULT_LIMIT);
//   const [search, setSearch] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [successMsg, setSuccessMsg] = useState('');

//   // ── Modal state ──────────────────────────────────────────────────────────
//   const [showModal, setShowModal] = useState(false);
//   const [editingId, setEditingId] = useState(null);
//   const [form, setForm] = useState(emptyForm());
//   const [formErrors, setFormErrors] = useState({});
//   const [saving, setSaving] = useState(false);

//   // ── Checkbox options (fetched from /models, same as AddCustomer) ─────────
//   const [models, setModels] = useState([]);
//   const [modelsLoading, setModelsLoading] = useState(false);
//   const [modelsError, setModelsError] = useState('');
//   const [modelSearch, setModelSearch] = useState('');

//   // ── Delete state ─────────────────────────────────────────────────────────
//   const [deleteTarget, setDeleteTarget] = useState(null);
//   const [deleting, setDeleting] = useState(false);

//   const searchTimer = useRef(null);

//   // ── Fetch list ───────────────────────────────────────────────────────────
//   const fetchList = useCallback(
//     async (targetPage = page, targetLimit = limit, targetSearch = search) => {
//       setLoading(true);
//       setError('');
//       try {
//         const params = { page: targetPage, limit: targetLimit };
//         if (targetSearch.trim()) params.search = targetSearch.trim();

//         const res = await axiosInstance.get('/model-name-masters', { params });
//         const data = res.data?.data || {};

//         setRows(data.modelNameMasters || []);
//         setTotal(res.data?.total ?? data.modelNameMasters?.length ?? 0);
//         setPage(res.data?.page ?? targetPage);
//         setPages(res.data?.pages ?? 1);
//       } catch (err) {
//         setError(
//           err.response?.data?.message ||
//             err.message ||
//             'Failed to load model name masters'
//         );
//       } finally {
//         setLoading(false);
//       }
//     },
//     [page, limit, search]
//   );

//   useEffect(() => {
//     fetchList(1, limit, '');
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   // ── Fetch all models for checkbox options (same /models API as AddCustomer) ──
//   const fetchModels = async () => {
//     setModelsLoading(true);
//     setModelsError('');
//     try {
//       const res = await axiosInstance.get('/models');
//       const list =
//         res.data?.data?.models ||
//         res.data?.models ||
//         res.data?.data ||
//         [];
//       setModels(Array.isArray(list) ? list : []);
//     } catch (err) {
//       setModelsError(
//         err.response?.data?.message ||
//           err.message ||
//           'Failed to load models'
//       );
//     } finally {
//       setModelsLoading(false);
//     }
//   };

//   // ── Debounced list search ────────────────────────────────────────────────
//   const handleSearchChange = (value) => {
//     setSearch(value);
//     clearTimeout(searchTimer.current);
//     searchTimer.current = setTimeout(() => {
//       fetchList(1, limit, value);
//     }, 500);
//   };

//   // ── Limit / page handlers ────────────────────────────────────────────────
//   const handleLimitChange = (newLimit) => {
//     const l = parseInt(newLimit, 10);
//     setLimit(l);
//     fetchList(1, l, search);
//   };

//   const handlePageChange = (newPage) => {
//     if (newPage < 1 || newPage > pages) return;
//     fetchList(newPage, limit, search);
//   };

//   // ── Open modals ──────────────────────────────────────────────────────────
//   const openCreate = () => {
//     setEditingId(null);
//     setForm(emptyForm());
//     setFormErrors({});
//     setModelSearch('');
//     setShowModal(true);
//     fetchModels(); // same as AddCustomer
//   };

//   const openEdit = (row) => {
//     setEditingId(row._id);
//     setForm({
//       model_names: Array.isArray(row.model_names)
//         ? [...row.model_names]
//         : row.model_name
//         ? [row.model_name]
//         : [],
//       compatible_name: row.compatible_name || '',
//       status: row.status || 'active',
//     });
//     setFormErrors({});
//     setModelSearch('');
//     setShowModal(true);
//     fetchModels(); // same as AddCustomer
//   };

//   const closeModal = () => {
//     if (saving) return;
//     setShowModal(false);
//   };

//   // ── Checkbox toggle for model_names ──────────────────────────────────────
//   // Each model contributes its `model_name` string to form.model_names[]
//   const handleModelToggle = (model) => {
//     const name = model.model_name;
//     if (!name) return;
//     const alreadySelected = form.model_names.includes(name);
//     const next = alreadySelected
//       ? form.model_names.filter((n) => n !== name)
//       : [...form.model_names, name];
//     setForm({ ...form, model_names: next });
//     if (formErrors.model_names)
//       setFormErrors({ ...formErrors, model_names: '' });
//   };

//   // Filter models by search (same pattern as AddCustomer)
//   const filteredModels = useMemo(() => {
//     if (!modelSearch.trim()) return models;
//     const q = modelSearch.toLowerCase();
//     return models.filter((m) =>
//       (m.model_name || '').toLowerCase().includes(q)
//     );
//   }, [models, modelSearch]);

//   // ── Validation ───────────────────────────────────────────────────────────
//   const validate = () => {
//     const errs = {};
//     const cleanedNames = form.model_names
//       .map((n) => (n || '').trim())
//       .filter((n) => n !== '');

//     if (cleanedNames.length === 0)
//       errs.model_names = 'Please select at least one model';
//     if (!form.compatible_name.trim())
//       errs.compatible_name = 'Compatible name is required';
//     if (!form.status) errs.status = 'Status is required';

//     setFormErrors(errs);
//     return Object.keys(errs).length === 0;
//   };

//   // ── Save (create / update) ───────────────────────────────────────────────
//   const handleSave = async () => {
//     if (!validate()) return;

//     const modelNames = Array.from(
//       new Set(form.model_names.map((n) => n.trim()).filter((n) => n !== ''))
//     );

//     const payload = {
//       compatible_name: form.compatible_name.trim(),
//       model_names: modelNames,
//       status: form.status,
//     };

//     try {
//       setSaving(true);
//       setError('');
//       if (editingId) {
//         await axiosInstance.put(`/model-name-masters/${editingId}`, payload);
//         setSuccessMsg('Model name master updated successfully');
//       } else {
//         await axiosInstance.post('/model-name-masters', payload);
//         setSuccessMsg('Model name master created successfully');
//       }
//       setShowModal(false);
//       fetchList(editingId ? page : 1, limit, search);
//     } catch (err) {
//       const data = err.response?.data || {};
//       const msg =
//         data.message ||
//         data.error ||
//         (Array.isArray(data.errors) && data.errors[0]?.msg) ||
//         err.message ||
//         'Failed to save model name master';
//       setError(msg);
//     } finally {
//       setSaving(false);
//     }
//   };

//   // ── Delete ───────────────────────────────────────────────────────────────
//   const handleDelete = async () => {
//     if (!deleteTarget) return;
//     try {
//       setDeleting(true);
//       setError('');
//       await axiosInstance.delete(`/model-name-masters/${deleteTarget._id}`);
//       setSuccessMsg('Model name master deleted successfully');
//       setDeleteTarget(null);
//       fetchList(page, limit, search);
//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//           err.message ||
//           'Failed to delete model name master'
//       );
//     } finally {
//       setDeleting(false);
//     }
//   };

//   // ── Derived UI helpers ───────────────────────────────────────────────────
//   const start = total === 0 ? 0 : (page - 1) * limit + 1;
//   const end = Math.min(page * limit, total);

//   const pageNums = (() => {
//     let sp = Math.max(1, page - 2);
//     let ep = Math.min(pages, page + 2);
//     if (page <= 3) ep = Math.min(5, pages);
//     if (page >= pages - 2) sp = Math.max(1, pages - 4);
//     const out = [];
//     for (let i = sp; i <= ep; i++) out.push(i);
//     return out;
//   })();

//   const renderModelNames = (row) => {
//     if (Array.isArray(row.model_names) && row.model_names.length) {
//       return row.model_names.join(', ');
//     }
//     return row.model_name || '—';
//   };

//   return (
//     <div>
//       <div className="title">Interested Vehicles Mapping</div>

//       {error && (
//         <CAlert color="danger" className="mb-3" dismissible onClose={() => setError('')}>
//           {error}
//         </CAlert>
//       )}
//       {successMsg && (
//         <CAlert
//           color="success"
//           className="mb-3"
//           dismissible
//           onClose={() => setSuccessMsg('')}
//         >
//           {successMsg}
//         </CAlert>
//       )}

//       <CCard className="table-container mt-4">
//         <CCardHeader className="card-header d-flex justify-content-between align-items-center flex-wrap gap-2">
//           <div>
//             <CButton className="action-btn me-1" size="sm" onClick={openCreate}>
//               <CIcon icon={cilPlus} className="icon" /> Add Mapping
//             </CButton>
//           </div>
//           <div className="d-flex align-items-center gap-2">
//             <CFormLabel className="mb-0 text-nowrap" style={{ fontSize: '14px' }}>
//               Search:
//             </CFormLabel>
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => handleSearchChange(e.target.value)}
//               placeholder="Search by model or compatible name..."
//               className="square-search"
//               style={{
//                 maxWidth: '320px',
//                 height: '30px',
//                 borderRadius: '0',
//                 border: '1px solid #ced4da',
//                 padding: '0 8px',
//                 outline: 'none',
//                 fontSize: '14px',
//               }}
//               autoComplete="off"
//             />
//           </div>
//         </CCardHeader>

//         <CCardBody>
//           {loading && rows.length === 0 ? (
//             <div className="d-flex justify-content-center py-5">
//               <CSpinner color="primary" />
//             </div>
//           ) : (
//             <>
//               <div className="responsive-table-wrapper">
//                 <CTable striped bordered hover className="responsive-table">
//                   <CTableHead>
//                     <CTableRow>
//                       <CTableHeaderCell>Sr.no</CTableHeaderCell>
//                       <CTableHeaderCell>Model Names</CTableHeaderCell>
//                       <CTableHeaderCell>Compatible Name</CTableHeaderCell>
//                       <CTableHeaderCell>Status</CTableHeaderCell>
//                       <CTableHeaderCell>Created By</CTableHeaderCell>
//                       <CTableHeaderCell>Created At</CTableHeaderCell>
//                       <CTableHeaderCell>Actions</CTableHeaderCell>
//                     </CTableRow>
//                   </CTableHead>
//                   <CTableBody>
//                     {rows.length === 0 ? (
//                       <CTableRow>
//                         <CTableDataCell colSpan={7} className="text-center text-danger">
//                           {search ? `No results found for "${search}"` : 'No mappings available'}
//                         </CTableDataCell>
//                       </CTableRow>
//                     ) : (
//                       rows.map((row, i) => (
//                         <CTableRow key={row._id}>
//                           <CTableDataCell>{(page - 1) * limit + i + 1}</CTableDataCell>
//                           <CTableDataCell>{renderModelNames(row)}</CTableDataCell>
//                           <CTableDataCell>{row.compatible_name}</CTableDataCell>
//                           <CTableDataCell>
//                             <span
//                               className="status-badge"
//                               style={{
//                                 backgroundColor:
//                                   row.status === 'active' ? '#198754' : '#6c757d',
//                                 color: '#fff',
//                                 padding: '2px 8px',
//                                 borderRadius: '12px',
//                                 fontSize: '12px',
//                                 fontWeight: '500',
//                               }}
//                             >
//                               {row.status}
//                             </span>
//                           </CTableDataCell>
//                           <CTableDataCell>{row.created_by?.name || 'N/A'}</CTableDataCell>
//                           <CTableDataCell>
//                             {row.created_at
//                               ? new Date(row.created_at).toLocaleDateString('en-GB')
//                               : 'N/A'}
//                           </CTableDataCell>
//                           <CTableDataCell>
//                             <div className="d-flex gap-2">
//                               <CButton
//                                 size="sm"
//                                 className="upload-kyc-btn icon-only"
//                                 onClick={() => openEdit(row)}
//                                 title="Edit"
//                               >
//                                 <CIcon icon={cilPencil} />
//                               </CButton>
//                               <CButton
//                                 size="sm"
//                                 color="danger"
//                                 className="icon-only"
//                                 onClick={() => setDeleteTarget(row)}
//                                 title="Delete"
//                               >
//                                 <CIcon icon={cilTrash} />
//                               </CButton>
//                             </div>
//                           </CTableDataCell>
//                         </CTableRow>
//                       ))
//                     )}
//                   </CTableBody>
//                 </CTable>
//               </div>

//               {/* Pagination */}
//               <div className="mt-3 border-top pt-3">
//                 <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
//                   <div className="d-flex align-items-center gap-2">
//                     <CFormLabel
//                       className="mb-0 text-muted"
//                       style={{ fontSize: '13px' }}
//                     >
//                       Rows per page:
//                     </CFormLabel>
//                     <CFormSelect
//                       value={limit}
//                       onChange={(e) => handleLimitChange(e.target.value)}
//                       style={{ width: '80px', height: '32px', fontSize: '13px' }}
//                       size="sm"
//                       disabled={loading}
//                     >
//                       {PAGE_SIZE_OPTIONS.map((n) => (
//                         <option key={n} value={n}>
//                           {n}
//                         </option>
//                       ))}
//                     </CFormSelect>
//                   </div>
//                   <span className="text-muted" style={{ fontSize: '13px' }}>
//                     {loading
//                       ? 'Loading…'
//                       : total === 0
//                       ? 'No records'
//                       : `Showing ${start}–${end} of ${total} records`}
//                   </span>
//                 </div>
//                 {pages > 1 && (
//                   <CPagination align="center" size="sm">
//                     <CPaginationItem
//                       onClick={() => handlePageChange(1)}
//                       disabled={page === 1 || loading}
//                     >
//                       «
//                     </CPaginationItem>
//                     <CPaginationItem
//                       onClick={() => handlePageChange(page - 1)}
//                       disabled={page === 1 || loading}
//                     >
//                       <CIcon icon={cilChevronLeft} />
//                     </CPaginationItem>
//                     {pageNums.map((p) => (
//                       <CPaginationItem
//                         key={p}
//                         active={p === page}
//                         onClick={() => handlePageChange(p)}
//                         disabled={loading}
//                       >
//                         {p}
//                       </CPaginationItem>
//                     ))}
//                     <CPaginationItem
//                       onClick={() => handlePageChange(page + 1)}
//                       disabled={page === pages || loading}
//                     >
//                       <CIcon icon={cilChevronRight} />
//                     </CPaginationItem>
//                     <CPaginationItem
//                       onClick={() => handlePageChange(pages)}
//                       disabled={page === pages || loading}
//                     >
//                       »
//                     </CPaginationItem>
//                   </CPagination>
//                 )}
//               </div>
//             </>
//           )}
//         </CCardBody>
//       </CCard>

//       {/* ── Create / Edit Modal ─────────────────────────────────────────── */}
//       <CModal visible={showModal} onClose={closeModal} alignment="center" size="lg">
//         <CModalHeader>
//           <CModalTitle>
//             {editingId ? 'Edit Model Name Master' : 'Add Model Name Master'}
//           </CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           {/* Compatible Name */}
//           <div className="mb-3">
//             <CFormLabel htmlFor="compatible_name">
//               Compatible Name <span className="required">*</span>
//             </CFormLabel>
//             <CFormInput
//               id="compatible_name"
//               value={form.compatible_name}
//               onChange={(e) => {
//                 setForm({ ...form, compatible_name: e.target.value });
//                 if (formErrors.compatible_name)
//                   setFormErrors({ ...formErrors, compatible_name: '' });
//               }}
//               placeholder="e.g. iPhone 14 Series"
//             />
//             {formErrors.compatible_name && (
//               <small className="text-danger">{formErrors.compatible_name}</small>
//             )}
//           </div>

//           {/* Model Names — checkbox picker from /models */}
//           <div className="mb-3">
//             <CFormLabel>
//               Model Names <span className="required">*</span>
//             </CFormLabel>

//             {/* Search inside modal */}
//             <div style={{ marginBottom: 12 }}>
//               <CInputGroup>
//                 <CInputGroupText className="input-icon">
//                   <CIcon icon={cilSearch} />
//                 </CInputGroupText>
//                 <CFormInput
//                   type="text"
//                   placeholder="Search models by name..."
//                   value={modelSearch}
//                   onChange={(e) => setModelSearch(e.target.value)}
//                   disabled={modelsLoading}
//                 />
//               </CInputGroup>
//             </div>

//             {/* Checkbox list */}
//             <div
//               className="models-list"
//               style={{
//                 maxHeight: 260,
//                 overflowY: 'auto',
//                 border: '1px solid #dee2e6',
//                 borderRadius: 4,
//                 padding: 12,
//               }}
//             >
//               {modelsLoading ? (
//                 <div className="text-center py-3">
//                   <CSpinner size="sm" />
//                   <span className="ms-2">Loading models…</span>
//                 </div>
//               ) : modelsError ? (
//                 <div className="text-center py-3 text-danger">
//                   {modelsError}{' '}
//                   <CButton
//                     color="link"
//                     size="sm"
//                     className="p-0"
//                     onClick={fetchModels}
//                   >
//                     Retry
//                   </CButton>
//                 </div>
//               ) : filteredModels.length > 0 ? (
//                 filteredModels.map((model) => (
//                   <div key={model._id} className="model-checkbox mb-1">
//                     <CFormCheck
//                       id={`model-${model._id}`}
//                       label={model.model_name || '(unnamed)'}
//                       checked={form.model_names.includes(model.model_name)}
//                       onChange={() => handleModelToggle(model)}
//                     />
//                   </div>
//                 ))
//               ) : (
//                 <div className="text-center py-3 text-muted" style={{ fontStyle: 'italic' }}>
//                   {modelSearch
//                     ? 'No models found matching your search.'
//                     : 'No models available.'}
//                 </div>
//               )}
//             </div>

//             {/* Selected summary */}
//             {form.model_names.length > 0 && (
//               <div
//                 style={{
//                   marginTop: 12,
//                   padding: '8px 12px',
//                   backgroundColor: '#f8f9fa',
//                   border: '1px solid #dee2e6',
//                   borderRadius: 4,
//                   fontSize: 13,
//                 }}
//               >
//                 <strong>Selected ({form.model_names.length}):</strong>{' '}
//                 {form.model_names.join(', ')}
//               </div>
//             )}

//             {formErrors.model_names && (
//               <div>
//                 <small className="text-danger">{formErrors.model_names}</small>
//               </div>
//             )}
//           </div>

//           {/* Status */}
//           <div className="mb-3">
//             <CFormLabel htmlFor="status">
//               Status <span className="required">*</span>
//             </CFormLabel>
//             <CFormSelect
//               id="status"
//               value={form.status}
//               onChange={(e) => setForm({ ...form, status: e.target.value })}
//             >
//               <option value="active">active</option>
//               <option value="inactive">inactive</option>
//             </CFormSelect>
//           </div>
//         </CModalBody>
//         <CModalFooter>
//           <CButton color="secondary" onClick={closeModal} disabled={saving}>
//             Cancel
//           </CButton>
//           <CButton className="submit-button" onClick={handleSave} disabled={saving}>
//             {saving ? (
//               <>
//                 <CSpinner size="sm" className="me-2" />
//                 Saving…
//               </>
//             ) : editingId ? (
//               'Update'
//             ) : (
//               'Create'
//             )}
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* ── Delete Confirm Modal ────────────────────────────────────────── */}
//       <CModal
//         visible={!!deleteTarget}
//         onClose={() => (deleting ? null : setDeleteTarget(null))}
//         alignment="center"
//       >
//         <CModalHeader>
//           <CModalTitle>Delete Model Name Master</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           Are you sure you want to delete{' '}
//           <strong>{deleteTarget?.compatible_name || 'this mapping'}</strong>? This
//           action cannot be undone.
//         </CModalBody>
//         <CModalFooter>
//           <CButton
//             color="secondary"
//             onClick={() => setDeleteTarget(null)}
//             disabled={deleting}
//           >
//             Cancel
//           </CButton>
//           <CButton color="danger" onClick={handleDelete} disabled={deleting}>
//             {deleting ? (
//               <>
//                 <CSpinner size="sm" className="me-2" />
//                 Deleting…
//               </>
//             ) : (
//               'Delete'
//             )}
//           </CButton>
//         </CModalFooter>
//       </CModal>
//     </div>
//   );
// };

// export default InterestedVehiclesMapping;









import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import {
  CCard,
  CCardBody,
  CCardHeader,
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
  CButton,
  CSpinner,
  CFormLabel,
  CFormInput,
  CFormSelect,
  CFormCheck,
  CInputGroup,
  CInputGroupText,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CAlert,
  CPagination,
  CPaginationItem,
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import {
  cilPlus,
  cilPencil,
  cilTrash,
  cilSearch,
  cilChevronLeft,
  cilChevronRight,
} from '@coreui/icons';
import axiosInstance from '../../axiosInstance';
import { showError } from '../../utils/sweetAlerts';
import {
  MODULES,
  PAGES,
  canViewPage,
  canCreateInPage,
  canUpdateInPage,
  canDeleteInPage,
} from '../../utils/modulePermissions';
import { useAuth } from '../../context/AuthContext';
import '../../css/table.css';
import '../../css/form.css';

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];
const DEFAULT_LIMIT = 25;

const emptyForm = () => ({
  model_names: [], // array of selected model_name strings
  compatible_name: '',
  status: 'active',
});

const InterestedVehiclesMapping = () => {
  // ── List state ───────────────────────────────────────────────────────────
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [limit, setLimit] = useState(DEFAULT_LIMIT);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // ── Modal state ──────────────────────────────────────────────────────────
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm());
  const [formErrors, setFormErrors] = useState({});
  const [saving, setSaving] = useState(false);

  // ── Checkbox options (fetched from /models, same as AddCustomer) ─────────
  const [models, setModels] = useState([]);
  const [modelsLoading, setModelsLoading] = useState(false);
  const [modelsError, setModelsError] = useState('');
  const [modelSearch, setModelSearch] = useState('');

  // ── Delete state ─────────────────────────────────────────────────────────
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const searchTimer = useRef(null);

  // ── Permissions ──────────────────────────────────────────────────────────
  const { permissions } = useAuth();

  const canViewDms = canViewPage(
    permissions,
    MODULES.DMS_PUNCHING_SYSTEM,
    PAGES.DMS_PUNCHING_SYSTEM.INTERESTED_VEHICLES_MAPPING
  );

  const canCreateDms = canCreateInPage(
    permissions,
    MODULES.DMS_PUNCHING_SYSTEM,
    PAGES.DMS_PUNCHING_SYSTEM.INTERESTED_VEHICLES_MAPPING
  );

  const canUpdateDms = canUpdateInPage(
    permissions,
    MODULES.DMS_PUNCHING_SYSTEM,
    PAGES.DMS_PUNCHING_SYSTEM.INTERESTED_VEHICLES_MAPPING
  );

  const canDeleteDms = canDeleteInPage(
    permissions,
    MODULES.DMS_PUNCHING_SYSTEM,
    PAGES.DMS_PUNCHING_SYSTEM.INTERESTED_VEHICLES_MAPPING
  );

  // ── Fetch list ───────────────────────────────────────────────────────────
  const fetchList = useCallback(
    async (targetPage = page, targetLimit = limit, targetSearch = search) => {
      setLoading(true);
      setError('');
      try {
        const params = { page: targetPage, limit: targetLimit };
        if (targetSearch.trim()) params.search = targetSearch.trim();

        const res = await axiosInstance.get('/model-name-masters', { params });
        const data = res.data?.data || {};

        setRows(data.modelNameMasters || []);
        setTotal(res.data?.total ?? data.modelNameMasters?.length ?? 0);
        setPage(res.data?.page ?? targetPage);
        setPages(res.data?.pages ?? 1);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            err.message ||
            'Failed to load model name masters'
        );
      } finally {
        setLoading(false);
      }
    },
    [page, limit, search]
  );

  useEffect(() => {
    fetchList(1, limit, '');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Fetch all models for checkbox options (same /models API as AddCustomer) ──
  const fetchModels = async () => {
    setModelsLoading(true);
    setModelsError('');
    try {
      const res = await axiosInstance.get('/models');
      const list =
        res.data?.data?.models ||
        res.data?.models ||
        res.data?.data ||
        [];
      setModels(Array.isArray(list) ? list : []);
    } catch (err) {
      setModelsError(
        err.response?.data?.message ||
          err.message ||
          'Failed to load models'
      );
    } finally {
      setModelsLoading(false);
    }
  };

  // ── Debounced list search ────────────────────────────────────────────────
  const handleSearchChange = (value) => {
    setSearch(value);
    clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => {
      fetchList(1, limit, value);
    }, 500);
  };

  // ── Limit / page handlers ────────────────────────────────────────────────
  const handleLimitChange = (newLimit) => {
    const l = parseInt(newLimit, 10);
    setLimit(l);
    fetchList(1, l, search);
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > pages) return;
    fetchList(newPage, limit, search);
  };

  // ── Open modals ──────────────────────────────────────────────────────────
  const openCreate = () => {
    if (!canCreateDms) {
      showError('You do not have permission to create a mapping');
      return;
    }
    setEditingId(null);
    setForm(emptyForm());
    setFormErrors({});
    setModelSearch('');
    setShowModal(true);
    fetchModels(); // same as AddCustomer
  };

  const openEdit = (row) => {
    if (!canUpdateDms) {
      showError('You do not have permission to edit a mapping');
      return;
    }
    setEditingId(row._id);
    setForm({
      model_names: Array.isArray(row.model_names)
        ? [...row.model_names]
        : row.model_name
        ? [row.model_name]
        : [],
      compatible_name: row.compatible_name || '',
      status: row.status || 'active',
    });
    setFormErrors({});
    setModelSearch('');
    setShowModal(true);
    fetchModels(); // same as AddCustomer
  };

  const closeModal = () => {
    if (saving) return;
    setShowModal(false);
  };

  // ── Checkbox toggle for model_names ──────────────────────────────────────
  // Each model contributes its `model_name` string to form.model_names[]
  const handleModelToggle = (model) => {
    const name = model.model_name;
    if (!name) return;
    const alreadySelected = form.model_names.includes(name);
    const next = alreadySelected
      ? form.model_names.filter((n) => n !== name)
      : [...form.model_names, name];
    setForm({ ...form, model_names: next });
    if (formErrors.model_names)
      setFormErrors({ ...formErrors, model_names: '' });
  };

  // Filter models by search (same pattern as AddCustomer)
  const filteredModels = useMemo(() => {
    if (!modelSearch.trim()) return models;
    const q = modelSearch.toLowerCase();
    return models.filter((m) =>
      (m.model_name || '').toLowerCase().includes(q)
    );
  }, [models, modelSearch]);

  // ── Validation ───────────────────────────────────────────────────────────
  const validate = () => {
    const errs = {};
    const cleanedNames = form.model_names
      .map((n) => (n || '').trim())
      .filter((n) => n !== '');

    if (cleanedNames.length === 0)
      errs.model_names = 'Please select at least one model';
    if (!form.compatible_name.trim())
      errs.compatible_name = 'Compatible name is required';
    if (!form.status) errs.status = 'Status is required';

    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // ── Save (create / update) ───────────────────────────────────────────────
  const handleSave = async () => {
    if (editingId ? !canUpdateDms : !canCreateDms) {
      showError(
        editingId
          ? 'You do not have permission to edit a mapping'
          : 'You do not have permission to create a mapping'
      );
      return;
    }
    if (!validate()) return;

    const modelNames = Array.from(
      new Set(form.model_names.map((n) => n.trim()).filter((n) => n !== ''))
    );

    const payload = {
      compatible_name: form.compatible_name.trim(),
      model_names: modelNames,
      status: form.status,
    };

    try {
      setSaving(true);
      setError('');
      if (editingId) {
        await axiosInstance.put(`/model-name-masters/${editingId}`, payload);
        setSuccessMsg('Model name master updated successfully');
      } else {
        await axiosInstance.post('/model-name-masters', payload);
        setSuccessMsg('Model name master created successfully');
      }
      setShowModal(false);
      fetchList(editingId ? page : 1, limit, search);
    } catch (err) {
      const data = err.response?.data || {};
      const msg =
        data.message ||
        data.error ||
        (Array.isArray(data.errors) && data.errors[0]?.msg) ||
        err.message ||
        'Failed to save model name master';
      setError(msg);
    } finally {
      setSaving(false);
    }
  };

  // ── Delete ───────────────────────────────────────────────────────────────
  const handleDelete = async () => {
    if (!canDeleteDms) {
      showError('You do not have permission to delete a mapping');
      return;
    }
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      setError('');
      await axiosInstance.delete(`/model-name-masters/${deleteTarget._id}`);
      setSuccessMsg('Model name master deleted successfully');
      setDeleteTarget(null);
      fetchList(page, limit, search);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          'Failed to delete model name master'
      );
    } finally {
      setDeleting(false);
    }
  };

  // ── Derived UI helpers ───────────────────────────────────────────────────
  const start = total === 0 ? 0 : (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  const pageNums = (() => {
    let sp = Math.max(1, page - 2);
    let ep = Math.min(pages, page + 2);
    if (page <= 3) ep = Math.min(5, pages);
    if (page >= pages - 2) sp = Math.max(1, pages - 4);
    const out = [];
    for (let i = sp; i <= ep; i++) out.push(i);
    return out;
  })();

  const renderModelNames = (row) => {
    if (Array.isArray(row.model_names) && row.model_names.length) {
      return row.model_names.join(', ');
    }
    return row.model_name || '—';
  };

  if (!canViewDms) {
    return (
      <div className="alert alert-danger m-3" role="alert">
        You do not have permission to view Interested Vehicles Mapping.
      </div>
    );
  }

  return (
    <div>
      <div className="title">Interested Vehicles Mapping</div>

      {error && (
        <CAlert color="danger" className="mb-3" dismissible onClose={() => setError('')}>
          {error}
        </CAlert>
      )}
      {successMsg && (
        <CAlert
          color="success"
          className="mb-3"
          dismissible
          onClose={() => setSuccessMsg('')}
        >
          {successMsg}
        </CAlert>
      )}

      <CCard className="table-container mt-4">
        <CCardHeader className="card-header d-flex justify-content-between align-items-center flex-wrap gap-2">
          <div>
            {canCreateDms && (
              <CButton className="action-btn me-1" size="sm" onClick={openCreate}>
                <CIcon icon={cilPlus} className="icon" /> Add Mapping
              </CButton>
            )}
          </div>
          <div className="d-flex align-items-center gap-2">
            <CFormLabel className="mb-0 text-nowrap" style={{ fontSize: '14px' }}>
              Search:
            </CFormLabel>
            <input
              type="text"
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search by model or compatible name..."
              className="square-search"
              style={{
                maxWidth: '320px',
                height: '30px',
                borderRadius: '0',
                border: '1px solid #ced4da',
                padding: '0 8px',
                outline: 'none',
                fontSize: '14px',
              }}
              autoComplete="off"
            />
          </div>
        </CCardHeader>

        <CCardBody>
          {loading && rows.length === 0 ? (
            <div className="d-flex justify-content-center py-5">
              <CSpinner color="primary" />
            </div>
          ) : (
            <>
              <div className="responsive-table-wrapper">
                <CTable striped bordered hover className="responsive-table">
                  <CTableHead>
                    <CTableRow>
                      <CTableHeaderCell>Sr.no</CTableHeaderCell>
                      <CTableHeaderCell>Model Names</CTableHeaderCell>
                      <CTableHeaderCell>Compatible Name</CTableHeaderCell>
                      <CTableHeaderCell>Status</CTableHeaderCell>
                      <CTableHeaderCell>Created By</CTableHeaderCell>
                      <CTableHeaderCell>Created At</CTableHeaderCell>
                      <CTableHeaderCell>Actions</CTableHeaderCell>
                    </CTableRow>
                  </CTableHead>
                  <CTableBody>
                    {rows.length === 0 ? (
                      <CTableRow>
                        <CTableDataCell colSpan={7} className="text-center text-danger">
                          {search ? `No results found for "${search}"` : 'No mappings available'}
                        </CTableDataCell>
                      </CTableRow>
                    ) : (
                      rows.map((row, i) => (
                        <CTableRow key={row._id}>
                          <CTableDataCell>{(page - 1) * limit + i + 1}</CTableDataCell>
                          <CTableDataCell>{renderModelNames(row)}</CTableDataCell>
                          <CTableDataCell>{row.compatible_name}</CTableDataCell>
                          <CTableDataCell>
                            <span
                              className="status-badge"
                              style={{
                                backgroundColor:
                                  row.status === 'active' ? '#198754' : '#6c757d',
                                color: '#fff',
                                padding: '2px 8px',
                                borderRadius: '12px',
                                fontSize: '12px',
                                fontWeight: '500',
                              }}
                            >
                              {row.status}
                            </span>
                          </CTableDataCell>
                          <CTableDataCell>{row.created_by?.name || 'N/A'}</CTableDataCell>
                          <CTableDataCell>
                            {row.created_at
                              ? new Date(row.created_at).toLocaleDateString('en-GB')
                              : 'N/A'}
                          </CTableDataCell>
                          <CTableDataCell>
                            <div className="d-flex gap-2">
                              {canUpdateDms && (
                                <CButton
                                  size="sm"
                                  className="upload-kyc-btn icon-only"
                                  onClick={() => openEdit(row)}
                                  title="Edit"
                                >
                                  <CIcon icon={cilPencil} />
                                </CButton>
                              )}
                              {canDeleteDms && (
                                <CButton
                                  size="sm"
                                  color="danger"
                                  className="icon-only"
                                  onClick={() => setDeleteTarget(row)}
                                  title="Delete"
                                >
                                  <CIcon icon={cilTrash} />
                                </CButton>
                              )}
                            </div>
                          </CTableDataCell>
                        </CTableRow>
                      ))
                    )}
                  </CTableBody>
                </CTable>
              </div>

              {/* Pagination */}
              <div className="mt-3 border-top pt-3">
                <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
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
                      disabled={loading}
                    >
                      {PAGE_SIZE_OPTIONS.map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </CFormSelect>
                  </div>
                  <span className="text-muted" style={{ fontSize: '13px' }}>
                    {loading
                      ? 'Loading…'
                      : total === 0
                      ? 'No records'
                      : `Showing ${start}–${end} of ${total} records`}
                  </span>
                </div>
                {pages > 1 && (
                  <CPagination align="center" size="sm">
                    <CPaginationItem
                      onClick={() => handlePageChange(1)}
                      disabled={page === 1 || loading}
                    >
                      «
                    </CPaginationItem>
                    <CPaginationItem
                      onClick={() => handlePageChange(page - 1)}
                      disabled={page === 1 || loading}
                    >
                      <CIcon icon={cilChevronLeft} />
                    </CPaginationItem>
                    {pageNums.map((p) => (
                      <CPaginationItem
                        key={p}
                        active={p === page}
                        onClick={() => handlePageChange(p)}
                        disabled={loading}
                      >
                        {p}
                      </CPaginationItem>
                    ))}
                    <CPaginationItem
                      onClick={() => handlePageChange(page + 1)}
                      disabled={page === pages || loading}
                    >
                      <CIcon icon={cilChevronRight} />
                    </CPaginationItem>
                    <CPaginationItem
                      onClick={() => handlePageChange(pages)}
                      disabled={page === pages || loading}
                    >
                      »
                    </CPaginationItem>
                  </CPagination>
                )}
              </div>
            </>
          )}
        </CCardBody>
      </CCard>

      {/* ── Create / Edit Modal ─────────────────────────────────────────── */}
      <CModal visible={showModal} onClose={closeModal} alignment="center" size="lg">
        <CModalHeader>
          <CModalTitle>
            {editingId ? 'Edit Model Name Master' : 'Add Model Name Master'}
          </CModalTitle>
        </CModalHeader>
        <CModalBody>
          {/* Compatible Name */}
          <div className="mb-3">
            <CFormLabel htmlFor="compatible_name">
              Compatible Name <span className="required">*</span>
            </CFormLabel>
            <CFormInput
              id="compatible_name"
              value={form.compatible_name}
              onChange={(e) => {
                setForm({ ...form, compatible_name: e.target.value });
                if (formErrors.compatible_name)
                  setFormErrors({ ...formErrors, compatible_name: '' });
              }}
              placeholder="e.g. iPhone 14 Series"
            />
            {formErrors.compatible_name && (
              <small className="text-danger">{formErrors.compatible_name}</small>
            )}
          </div>

          {/* Model Names — checkbox picker from /models */}
          <div className="mb-3">
            <CFormLabel>
              Model Names <span className="required">*</span>
            </CFormLabel>

            {/* Search inside modal */}
            <div style={{ marginBottom: 12 }}>
              <CInputGroup>
                <CInputGroupText className="input-icon">
                  <CIcon icon={cilSearch} />
                </CInputGroupText>
                <CFormInput
                  type="text"
                  placeholder="Search models by name..."
                  value={modelSearch}
                  onChange={(e) => setModelSearch(e.target.value)}
                  disabled={modelsLoading}
                />
              </CInputGroup>
            </div>

            {/* Checkbox list */}
            <div
              className="models-list"
              style={{
                maxHeight: 260,
                overflowY: 'auto',
                border: '1px solid #dee2e6',
                borderRadius: 4,
                padding: 12,
              }}
            >
              {modelsLoading ? (
                <div className="text-center py-3">
                  <CSpinner size="sm" />
                  <span className="ms-2">Loading models…</span>
                </div>
              ) : modelsError ? (
                <div className="text-center py-3 text-danger">
                  {modelsError}{' '}
                  <CButton
                    color="link"
                    size="sm"
                    className="p-0"
                    onClick={fetchModels}
                  >
                    Retry
                  </CButton>
                </div>
              ) : filteredModels.length > 0 ? (
                filteredModels.map((model) => (
                  <div key={model._id} className="model-checkbox mb-1">
                    <CFormCheck
                      id={`model-${model._id}`}
                      label={model.model_name || '(unnamed)'}
                      checked={form.model_names.includes(model.model_name)}
                      onChange={() => handleModelToggle(model)}
                    />
                  </div>
                ))
              ) : (
                <div className="text-center py-3 text-muted" style={{ fontStyle: 'italic' }}>
                  {modelSearch
                    ? 'No models found matching your search.'
                    : 'No models available.'}
                </div>
              )}
            </div>

            {/* Selected summary */}
            {form.model_names.length > 0 && (
              <div
                style={{
                  marginTop: 12,
                  padding: '8px 12px',
                  backgroundColor: '#f8f9fa',
                  border: '1px solid #dee2e6',
                  borderRadius: 4,
                  fontSize: 13,
                }}
              >
                <strong>Selected ({form.model_names.length}):</strong>{' '}
                {form.model_names.join(', ')}
              </div>
            )}

            {formErrors.model_names && (
              <div>
                <small className="text-danger">{formErrors.model_names}</small>
              </div>
            )}
          </div>

          {/* Status */}
          <div className="mb-3">
            <CFormLabel htmlFor="status">
              Status <span className="required">*</span>
            </CFormLabel>
            <CFormSelect
              id="status"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option value="active">active</option>
              <option value="inactive">inactive</option>
            </CFormSelect>
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={closeModal} disabled={saving}>
            Cancel
          </CButton>
          <CButton className="submit-button" onClick={handleSave} disabled={saving}>
            {saving ? (
              <>
                <CSpinner size="sm" className="me-2" />
                Saving…
              </>
            ) : editingId ? (
              'Update'
            ) : (
              'Create'
            )}
          </CButton>
        </CModalFooter>
      </CModal>

      {/* ── Delete Confirm Modal ────────────────────────────────────────── */}
      <CModal
        visible={!!deleteTarget}
        onClose={() => (deleting ? null : setDeleteTarget(null))}
        alignment="center"
      >
        <CModalHeader>
          <CModalTitle>Delete Model Name Master</CModalTitle>
        </CModalHeader>
        <CModalBody>
          Are you sure you want to delete{' '}
          <strong>{deleteTarget?.compatible_name || 'this mapping'}</strong>? This
          action cannot be undone.
        </CModalBody>
        <CModalFooter>
          <CButton
            color="secondary"
            onClick={() => setDeleteTarget(null)}
            disabled={deleting}
          >
            Cancel
          </CButton>
          <CButton color="danger" onClick={handleDelete} disabled={deleting}>
            {deleting ? (
              <>
                <CSpinner size="sm" className="me-2" />
                Deleting…
              </>
            ) : (
              'Delete'
            )}
          </CButton>
        </CModalFooter>
      </CModal>
    </div>
  );
};

export default InterestedVehiclesMapping;