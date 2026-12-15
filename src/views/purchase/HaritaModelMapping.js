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
//   CFormSelect,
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
//   cilTrash,
//   cilChevronLeft,
//   cilChevronRight,
// } from '@coreui/icons';
// import Select, { components } from 'react-select';
// import axiosInstance from '../../axiosInstance';
// import '../../css/table.css';
// import '../../css/form.css';

// const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];
// const DEFAULT_LIMIT = 25;
// const DMS_PAGE_SIZE = 100;

// const selectStyles = {
//   control: (provided, state) => ({
//     ...provided,
//     borderColor: state.isFocused ? '#80bdff' : '#ced4da',
//     boxShadow: state.isFocused ? '0 0 0 0.2rem rgba(0,123,255,.25)' : null,
//     '&:hover': { borderColor: '#80bdff' },
//   }),
//   menu: (provided) => ({ ...provided, zIndex: 9999 }),
// };

// const emptyForm = () => ({
//   our_model_id: '',
//   dms_model_id: '',
//   our_color_id: '',
//   dms_color_id: '',
//   status: 'active',
// });

// const LOAD_MORE_VALUE = '__load_more__';

// const LoadMoreOption = (props) => {
//   if (props.data.__loadMore) {
//     return (
//       <div
//         onMouseDown={(e) => {
//           e.preventDefault();
//           e.stopPropagation();
//           props.selectProps.__onLoadMore?.();
//         }}
//         style={{
//           padding: '8px 12px',
//           textAlign: 'center',
//           fontSize: '13px',
//           color: '#2759a2',
//           cursor: 'pointer',
//           borderTop: '1px solid #e0e0e0',
//         }}
//       >
//         {props.data.__loading ? (
//           <>
//             <CSpinner size="sm" className="me-2" /> Loading…
//           </>
//         ) : (
//           <>▼ Load more ({props.data.__remaining} remaining)</>
//         )}
//       </div>
//     );
//   }
//   return <components.Option {...props} />;
// };

// const HaritaModelMapping = () => {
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

//   // ── Create modal ─────────────────────────────────────────────────────────
//   const [showModal, setShowModal] = useState(false);
//   const [form, setForm] = useState(emptyForm());
//   const [formErrors, setFormErrors] = useState({});
//   const [saving, setSaving] = useState(false);

//   // ── Harita (DMS) models (paged & accumulated) ────────────────────────────
//   const [dmsList, setDmsList] = useState([]);
//   const [dmsPage, setDmsPage] = useState(1);
//   const [dmsTotal, setDmsTotal] = useState(0);
//   const [dmsLoading, setDmsLoading] = useState(false);
//   const [dmsLoadingMore, setDmsLoadingMore] = useState(false);
//   const [dmsQuery, setDmsQuery] = useState('');
//   const dmsQueryRef = useRef('');
//   const dmsPageRef = useRef(1);
//   const dmsReqId = useRef(0);

//   // ── Harita colors (scoped to selected Harita model) ──────────────────────
//   const [haritaColorList, setHaritaColorList] = useState([]); // string[]
//   const [haritaColorsLoading, setHaritaColorsLoading] = useState(false);
//   const haritaColorReqId = useRef(0);

//   // ── Harita select UI state ───────────────────────────────────────────────
//   const [dmsModelInput, setDmsModelInput] = useState('');
//   const [dmsColorInput, setDmsColorInput] = useState('');
//   const [selectedDmsModel, setSelectedDmsModel] = useState(null);
//   const [selectedDmsColor, setSelectedDmsColor] = useState(null);

//   // ── Our models & colors ──────────────────────────────────────────────────
//   const [ourModels, setOurModels] = useState([]);
//   const [ourModelsLoading, setOurModelsLoading] = useState(false);

//   // Our colors are now scoped to the selected "our model"
//   const [ourColorsForModel, setOurColorsForModel] = useState([]); // [{ name, id }]
//   const [ourColorsLoading, setOurColorsLoading] = useState(false);
//   const ourColorReqId = useRef(0);

//   // ── Delete ───────────────────────────────────────────────────────────────
//   const [deleteTarget, setDeleteTarget] = useState(null);
//   const [deleting, setDeleting] = useState(false);

//   const searchTimer = useRef(null);
//   const dmsSearchTimer = useRef(null);

//   // ── Fetch mapping list ───────────────────────────────────────────────────
//   const fetchList = useCallback(
//     async (targetPage = page, targetLimit = limit, targetSearch = search) => {
//       setLoading(true);
//       setError('');
//       try {
//         const params = { page: targetPage, limit: targetLimit };
//         if (targetSearch.trim()) params.search = targetSearch.trim();

//         const res = await axiosInstance.get('/dms-mapping', { params });
//         const data = res.data?.data || {};
//         const list = data.mappings || [];

//         setRows(list);
//         setTotal(res.data?.total ?? list.length);
//         setPage(res.data?.page ?? targetPage);
//         setPages(res.data?.pages ?? 1);
//       } catch (err) {
//         setError(
//           err.response?.data?.message ||
//             err.message ||
//             'Failed to load Harita mappings'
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

//   // ── Harita models fetch ──────────────────────────────────────────────────
//   const fetchDmsPage = useCallback(async (targetPage, query) => {
//     const isFirst = targetPage === 1;
//     const reqId = ++dmsReqId.current;
//     isFirst ? setDmsLoading(true) : setDmsLoadingMore(true);

//     try {
//       const params = { page: targetPage, limit: DMS_PAGE_SIZE };
//       if (query && query.trim()) params.search = query.trim();

//       const res = await axiosInstance.get('/dms-import', { params });
//       if (reqId !== dmsReqId.current) return;

//       const data = res.data?.data || {};
//       const items = data.items || data.dmsImports || data.records || [];
//       const arr = Array.isArray(items) ? items : [];

//       setDmsTotal(res.data?.total ?? res.data?.results ?? 0);
//       setDmsPage(targetPage);
//       dmsPageRef.current = targetPage;

//       if (isFirst) {
//         setDmsList(arr);
//       } else {
//         setDmsList((prev) => {
//           const seen = new Set(prev.map((p) => p.id));
//           return [...prev, ...arr.filter((r) => !seen.has(r.id))];
//         });
//       }
//     } catch (err) {
//       if (reqId !== dmsReqId.current) return;
//       console.error('Failed to load Harita models', err);
//       if (isFirst) setDmsList([]);
//     } finally {
//       if (reqId === dmsReqId.current) {
//         setDmsLoading(false);
//         setDmsLoadingMore(false);
//       }
//     }
//   }, []);

//   const handleDmsLoadMore = useCallback(() => {
//     if (dmsLoadingMore || dmsLoading) return;
//     if (dmsList.length >= dmsTotal) return;
//     fetchDmsPage(dmsPageRef.current + 1, dmsQueryRef.current);
//   }, [dmsLoadingMore, dmsLoading, dmsList.length, dmsTotal, fetchDmsPage]);

//   const handleDmsSearch = useCallback(
//     (input) => {
//       clearTimeout(dmsSearchTimer.current);
//       dmsSearchTimer.current = setTimeout(() => {
//         if (input === dmsQueryRef.current) return;
//         dmsQueryRef.current = input;
//         setDmsQuery(input);
//         fetchDmsPage(1, input);
//       }, 400);
//     },
//     [fetchDmsPage]
//   );

//   const makeInputHandler = (setInput) => (val, { action }) => {
//     if (action === 'input-change') {
//       setInput(val);
//       handleDmsSearch(val);
//     } else if (action === 'menu-close') {
//       setInput('');
//       if (dmsQueryRef.current !== '') {
//         clearTimeout(dmsSearchTimer.current);
//         dmsQueryRef.current = '';
//         setDmsQuery('');
//         fetchDmsPage(1, '');
//       }
//     }
//   };

//   // ── Harita colors fetch (scoped to selected Harita model) ────────────────
//   const fetchHaritaColors = useCallback(async (modelName) => {
//     if (!modelName) {
//       setHaritaColorList([]);
//       return;
//     }
//     const reqId = ++haritaColorReqId.current;
//     setHaritaColorsLoading(true);
//     try {
//       const res = await axiosInstance.get('/dms-import/colors', {
//         params: { model: modelName },
//       });
//       if (reqId !== haritaColorReqId.current) return;

//       const arr = res.data?.colors || res.data?.data?.colors || [];
//       setHaritaColorList(Array.isArray(arr) ? arr : []);
//     } catch (err) {
//       if (reqId !== haritaColorReqId.current) return;
//       console.error('Failed to load Harita colors', err);
//       setHaritaColorList([]);
//     } finally {
//       if (reqId === haritaColorReqId.current) {
//         setHaritaColorsLoading(false);
//       }
//     }
//   }, []);

//   // ── Our colors fetch (scoped to selected our model) ──────────────────────
//   const fetchOurColorsForModel = useCallback(async (modelId) => {
//     if (!modelId) {
//       setOurColorsForModel([]);
//       return;
//     }
//     const reqId = ++ourColorReqId.current;
//     setOurColorsLoading(true);
//     try {
//       const res = await axiosInstance.get(`/colors/model/${modelId}`);
//       if (reqId !== ourColorReqId.current) return;

//       const arr =
//         res.data?.data?.colors ||
//         res.data?.colors ||
//         [];
//       setOurColorsForModel(Array.isArray(arr) ? arr : []);
//     } catch (err) {
//       if (reqId !== ourColorReqId.current) return;
//       console.error('Failed to load colors for model', err);
//       setOurColorsForModel([]);
//     } finally {
//       if (reqId === ourColorReqId.current) {
//         setOurColorsLoading(false);
//       }
//     }
//   }, []);

//   // ── Lookups ──────────────────────────────────────────────────────────────
//   const fetchOurModels = useCallback(async () => {
//     try {
//       setOurModelsLoading(true);
//       const res = await axiosInstance.get('/models/all/status', {
//         params: { status: 'active' },
//       });
//       const raw =
//         res.data?.data?.models ||
//         res.data?.data?.items ||
//         res.data?.data ||
//         [];
//       setOurModels(Array.isArray(raw) ? raw : []);
//     } catch (err) {
//       console.error('Failed to load models', err);
//       setOurModels([]);
//     } finally {
//       setOurModelsLoading(false);
//     }
//   }, []);

//   // ── Options ──────────────────────────────────────────────────────────────
//   const dmsModelOptions = useMemo(() => {
//     const opts = dmsList.map((d) => ({
//       value: d.id,
//       label: d.dms_model_name || 'Unnamed',
//       modelName: d.dms_model_name || '',
//     }));
//     if (dmsList.length < dmsTotal) {
//       opts.push({
//         __loadMore: true,
//         __loading: dmsLoadingMore,
//         __remaining: dmsTotal - dmsList.length,
//         value: LOAD_MORE_VALUE,
//         label: 'Load more',
//         isDisabled: dmsLoadingMore,
//       });
//     }
//     return opts;
//   }, [dmsList, dmsTotal, dmsLoadingMore]);

//   const dmsColorOptions = useMemo(
//     () =>
//       haritaColorList.map((name) => ({
//         value: name,
//         label: name,
//       })),
//     [haritaColorList]
//   );

//   const ourModelOptions = useMemo(
//     () =>
//       ourModels.map((m) => ({
//         value: m._id || m.id,
//         label: m.display_name || m.model_name || m.name || 'Unnamed',
//       })),
//     [ourModels]
//   );

//   const ourColorOptions = useMemo(
//     () =>
//       ourColorsForModel.map((c) => ({
//         value: c.id,
//         label: c.name,
//       })),
//     [ourColorsForModel]
//   );

//   const handleDmsModelChange = (sel) => {
//     if (sel && sel.__loadMore) return;
//     setSelectedDmsModel(sel || null);
//     setForm((f) => ({
//       ...f,
//       dms_model_id: sel ? sel.value : '',
//       dms_color_id: '',
//     }));
//     setSelectedDmsColor(null);
//     setDmsColorInput('');
//     setHaritaColorList([]);
//     setFormErrors((e) => ({ ...e, dms_model_id: '', dms_color_id: '' }));

//     if (sel && sel.modelName) {
//       fetchHaritaColors(sel.modelName);
//     }
//   };

//   const handleDmsColorChange = (sel) => {
//     if (sel && sel.__loadMore) return;
//     setSelectedDmsColor(sel || null);
//     setForm((f) => ({ ...f, dms_color_id: sel ? sel.value : '' }));
//     setFormErrors((e) => ({ ...e, dms_color_id: '' }));
//   };

//   // Our Model change → refetch scoped colors
//   const handleOurModelChange = (sel) => {
//     const id = sel ? sel.value : '';
//     setForm((f) => ({
//       ...f,
//       our_model_id: id,
//       our_color_id: '',
//     }));
//     setOurColorsForModel([]);
//     setFormErrors((e) => ({ ...e, our_model_id: '', our_color_id: '' }));

//     if (id) fetchOurColorsForModel(id);
//   };

//   const handleOurColorChange = (sel) => {
//     setForm((f) => ({ ...f, our_color_id: sel ? sel.value : '' }));
//     setFormErrors((e) => ({ ...e, our_color_id: '' }));
//   };

//   // ── List search / pagination ─────────────────────────────────────────────
//   const handleSearchChange = (value) => {
//     setSearch(value);
//     clearTimeout(searchTimer.current);
//     searchTimer.current = setTimeout(() => {
//       fetchList(1, limit, value);
//     }, 500);
//   };

//   const handleLimitChange = (newLimit) => {
//     const l = parseInt(newLimit, 10);
//     setLimit(l);
//     fetchList(1, l, search);
//   };

//   const handlePageChange = (newPage) => {
//     if (newPage < 1 || newPage > pages) return;
//     fetchList(newPage, limit, search);
//   };

//   // ── Modal open/close ─────────────────────────────────────────────────────
//   const openCreate = () => {
//     setForm(emptyForm());
//     setFormErrors({});
//     setSelectedDmsModel(null);
//     setSelectedDmsColor(null);
//     setDmsModelInput('');
//     setDmsColorInput('');
//     setHaritaColorList([]);
//     setOurColorsForModel([]);
//     setShowModal(true);

//     if (dmsList.length === 0) {
//       dmsQueryRef.current = '';
//       setDmsQuery('');
//       fetchDmsPage(1, '');
//     }
//     if (ourModels.length === 0) fetchOurModels();
//   };

//   const closeModal = () => {
//     if (saving) return;
//     setShowModal(false);
//   };

//   // ── Validation ───────────────────────────────────────────────────────────
//   const validate = () => {
//     const errs = {};
//     if (!form.our_model_id) errs.our_model_id = 'Our model is required';
//     if (!form.dms_model_id) errs.dms_model_id = 'Harita model is required';
//     if (!form.our_color_id) errs.our_color_id = 'Our color is required';
//     if (!form.dms_color_id) errs.dms_color_id = 'Harita color is required';
//     if (!form.status) errs.status = 'Status is required';
//     setFormErrors(errs);
//     return Object.keys(errs).length === 0;
//   };

//   // ── Save ─────────────────────────────────────────────────────────────────
//   const handleSave = async () => {
//     if (!validate()) return;

//     const payload = {
//       dms_model_id: form.dms_model_id,
//       our_model_id: form.our_model_id,
//       dms_color_id: form.dms_color_id,
//       our_color_id: form.our_color_id,
//       status: form.status,
//     };

//     try {
//       setSaving(true);
//       setError('');
//       await axiosInstance.post('/dms-mapping', payload);
//       setSuccessMsg('Mapping created successfully');
//       setShowModal(false);
//       fetchList(1, limit, search);
//     } catch (err) {
//       const data = err.response?.data || {};
//       const msg =
//         data.message ||
//         data.error ||
//         (Array.isArray(data.errors) && data.errors[0]?.msg) ||
//         err.message ||
//         'Failed to save Harita mapping';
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
//       await axiosInstance.delete(`/dms-mapping/${deleteTarget.id}`);
//       setSuccessMsg('Harita mapping deleted successfully');
//       setDeleteTarget(null);
//       fetchList(page, limit, search);
//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//           err.message ||
//           'Failed to delete Harita mapping'
//       );
//     } finally {
//       setDeleting(false);
//     }
//   };

//   // ── Derived ──────────────────────────────────────────────────────────────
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

//   return (
//     <div>
//       <div className="title">Harita Model Mapping</div>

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
//               placeholder="Search by model or Harita name..."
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
//                       <CTableHeaderCell>Our Model</CTableHeaderCell>
//                       <CTableHeaderCell>Our Color</CTableHeaderCell>
//                       <CTableHeaderCell>Harita Model Name</CTableHeaderCell>
//                       <CTableHeaderCell>Harita Color Name</CTableHeaderCell>
//                       <CTableHeaderCell>Status</CTableHeaderCell>
//                       <CTableHeaderCell>Created At</CTableHeaderCell>
//                       <CTableHeaderCell>Actions</CTableHeaderCell>
//                     </CTableRow>
//                   </CTableHead>
//                   <CTableBody>
//                     {rows.length === 0 ? (
//                       <CTableRow>
//                         <CTableDataCell colSpan={8} className="text-center text-danger">
//                           {search
//                             ? `No results found for "${search}"`
//                             : 'No mappings available'}
//                         </CTableDataCell>
//                       </CTableRow>
//                     ) : (
//                       rows.map((row, i) => {
//                         const ourModelName =
//                           row.ourModelDetails?.model_name ||
//                           row.ourModelDetails?.display_name ||
//                           row.our_model_id ||
//                           '—';

//                         const ourColorName =
//                           row.ourColorDetails?.name ||
//                           row.our_color_id ||
//                           '—';

//                         const dmsModelName =
//                           row.dmsModelDetails?.dms_model_name ||
//                           row.dms_model_name ||
//                           '—';

//                         const dmsColorName =
//                           row.dmsColorDetails?.dms_color_name ||
//                           row.dms_color_name ||
//                           '—';

//                         return (
//                           <CTableRow key={row.id || i}>
//                             <CTableDataCell>{(page - 1) * limit + i + 1}</CTableDataCell>
//                             <CTableDataCell>{ourModelName}</CTableDataCell>
//                             <CTableDataCell>{ourColorName}</CTableDataCell>
//                             <CTableDataCell>{dmsModelName}</CTableDataCell>
//                             <CTableDataCell>{dmsColorName}</CTableDataCell>
//                             <CTableDataCell>
//                               <span
//                                 className="status-badge"
//                                 style={{
//                                   backgroundColor:
//                                     row.status === 'active' ? '#198754' : '#6c757d',
//                                   color: '#fff',
//                                   padding: '2px 8px',
//                                   borderRadius: '12px',
//                                   fontSize: '12px',
//                                   fontWeight: '500',
//                                 }}
//                               >
//                                 {row.status || '—'}
//                               </span>
//                             </CTableDataCell>
//                             <CTableDataCell>
//                               {row.created_at
//                                 ? new Date(row.created_at).toLocaleDateString('en-GB')
//                                 : 'N/A'}
//                             </CTableDataCell>
//                             <CTableDataCell>
//                               <CButton
//                                 size="sm"
//                                 color="danger"
//                                 className="icon-only"
//                                 onClick={() => setDeleteTarget(row)}
//                                 title="Delete"
//                               >
//                                 <CIcon icon={cilTrash} />
//                               </CButton>
//                             </CTableDataCell>
//                           </CTableRow>
//                         );
//                       })
//                     )}
//                   </CTableBody>
//                 </CTable>
//               </div>

//               <div className="mt-3 border-top pt-3">
//                 <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
//                   <div className="d-flex align-items-center gap-2">
//                     <CFormLabel className="mb-0 text-muted" style={{ fontSize: '13px' }}>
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

//       {/* ── Create Modal ─────────────────────────────────────────────────── */}
//       <CModal visible={showModal} onClose={closeModal} alignment="center" size="lg">
//         <CModalHeader>
//           <CModalTitle>Add Harita Mapping</CModalTitle>
//         </CModalHeader>

//         <CModalBody>
//           {/* Our Model */}
//           <div className="mb-3">
//             <CFormLabel>
//               Our Model <span className="required">*</span>
//             </CFormLabel>
//             <Select
//               placeholder={ourModelsLoading ? 'Loading models...' : 'Select our model'}
//               isDisabled={ourModelsLoading}
//               isClearable
//               isSearchable
//               options={ourModelOptions}
//               styles={selectStyles}
//               value={
//                 ourModelOptions.find((o) => o.value === form.our_model_id) || null
//               }
//               onChange={handleOurModelChange}
//             />
//             {formErrors.our_model_id && (
//               <small className="text-danger">{formErrors.our_model_id}</small>
//             )}
//           </div>

//           {/* Our Color — scoped to selected Our Model */}
//           <div className="mb-3">
//             <CFormLabel>
//               Our Color <span className="required">*</span>
//             </CFormLabel>
//             <Select
//               placeholder={
//                 !form.our_model_id
//                   ? 'Select our model first'
//                   : ourColorsLoading
//                   ? 'Loading colors...'
//                   : `Search among ${ourColorOptions.length} color(s) for this model...`
//               }
//               isDisabled={!form.our_model_id || ourColorsLoading}
//               isLoading={ourColorsLoading}
//               isClearable
//               isSearchable
//               options={ourColorOptions}
//               styles={selectStyles}
//               value={
//                 ourColorOptions.find((o) => o.value === form.our_color_id) || null
//               }
//               onChange={handleOurColorChange}
//               filterOption={(option, input) => {
//                 if (!input) return true;
//                 return option.label.toLowerCase().includes(input.toLowerCase());
//               }}
//               noOptionsMessage={() =>
//                 ourColorsLoading
//                   ? 'Loading…'
//                   : form.our_model_id
//                   ? 'No colors for this model'
//                   : 'Select our model first'
//               }
//             />
//             {formErrors.our_color_id && (
//               <small className="text-danger">{formErrors.our_color_id}</small>
//             )}
//             {form.our_model_id && !ourColorsLoading && (
//               <small className="text-muted d-block mt-1">
//                 {ourColorOptions.length} color(s) available for the selected model
//               </small>
//             )}
//           </div>

//           {/* Harita Model */}
//           <div className="mb-3">
//             <CFormLabel>
//               Harita Model <span className="required">*</span>
//             </CFormLabel>
//             <Select
//               placeholder={`Search among ${dmsTotal} Harita models...`}
//               isLoading={dmsLoading}
//               isClearable
//               isSearchable
//               options={dmsModelOptions}
//               styles={selectStyles}
//               components={{ Option: LoadMoreOption }}
//               value={selectedDmsModel}
//               inputValue={dmsModelInput}
//               onInputChange={makeInputHandler(setDmsModelInput)}
//               onChange={handleDmsModelChange}
//               __onLoadMore={handleDmsLoadMore}
//               filterOption={() => true}
//               noOptionsMessage={() =>
//                 dmsLoading ? 'Loading…' : 'No matching Harita models'
//               }
//             />
//             {formErrors.dms_model_id && (
//               <small className="text-danger">{formErrors.dms_model_id}</small>
//             )}
//             {!dmsLoading && (
//               <small className="text-muted d-block mt-1">
//                 Loaded {dmsList.length} of {dmsTotal} rows
//               </small>
//             )}
//           </div>

//           {/* Harita Color — scoped to selected Harita Model */}
//           <div className="mb-3">
//             <CFormLabel>
//               Harita Color <span className="required">*</span>
//             </CFormLabel>
//             <Select
//               placeholder={
//                 !form.dms_model_id
//                   ? 'Select a Harita model first'
//                   : haritaColorsLoading
//                   ? 'Loading Harita colors...'
//                   : `Search among ${dmsColorOptions.length} color(s) for this model...`
//               }
//               isDisabled={!form.dms_model_id || haritaColorsLoading}
//               isLoading={haritaColorsLoading}
//               isClearable
//               isSearchable
//               options={dmsColorOptions}
//               styles={selectStyles}
//               value={selectedDmsColor}
//               inputValue={dmsColorInput}
//               onInputChange={(val, { action }) => {
//                 if (action === 'input-change') setDmsColorInput(val);
//                 else if (action === 'menu-close') setDmsColorInput('');
//               }}
//               onChange={handleDmsColorChange}
//               filterOption={(option, input) => {
//                 if (!input) return true;
//                 return option.label.toLowerCase().includes(input.toLowerCase());
//               }}
//               noOptionsMessage={() =>
//                 haritaColorsLoading
//                   ? 'Loading…'
//                   : form.dms_model_id
//                   ? 'No colors for this model'
//                   : 'Select a Harita model first'
//               }
//             />
//             {formErrors.dms_color_id && (
//               <small className="text-danger">{formErrors.dms_color_id}</small>
//             )}
//             {form.dms_model_id && !haritaColorsLoading && (
//               <small className="text-muted d-block mt-1">
//                 {haritaColorList.length} color(s) available for the selected model
//               </small>
//             )}
//           </div>

//           {/* Status */}
//           <div className="mb-3">
//             <CFormLabel>
//               Status <span className="required">*</span>
//             </CFormLabel>
//             <CFormSelect
//               value={form.status}
//               onChange={(e) => setForm({ ...form, status: e.target.value })}
//             >
//               <option value="active">active</option>
//               <option value="inactive">inactive</option>
//             </CFormSelect>
//             {formErrors.status && (
//               <small className="text-danger">{formErrors.status}</small>
//             )}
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
//             ) : (
//               'Create Mapping'
//             )}
//           </CButton>
//         </CModalFooter>
//       </CModal>

//       {/* ── Delete Confirm ──────────────────────────────────────────────── */}
//       <CModal
//         visible={!!deleteTarget}
//         onClose={() => (deleting ? null : setDeleteTarget(null))}
//         alignment="center"
//       >
//         <CModalHeader>
//           <CModalTitle>Delete Harita Mapping</CModalTitle>
//         </CModalHeader>
//         <CModalBody>
//           Are you sure you want to delete mapping{' '}
//           <strong>
//             {deleteTarget?.ourModelDetails?.model_name ||
//               deleteTarget?.dmsModelDetails?.dms_model_name ||
//               deleteTarget?.dms_model_name ||
//               'this record'}
//           </strong>
//           ? This action cannot be undone.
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

// export default HaritaModelMapping;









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
  CFormSelect,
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
  cilTrash,
  cilChevronLeft,
  cilChevronRight,
} from '@coreui/icons';
import Select, { components } from 'react-select';
import axiosInstance from '../../axiosInstance';
import { showError } from '../../utils/sweetAlerts';
import {
  MODULES,
  PAGES,
  canViewPage,
  canCreateInPage,
  canDeleteInPage,
} from '../../utils/modulePermissions';
import { useAuth } from '../../context/AuthContext';
import '../../css/table.css';
import '../../css/form.css';

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];
const DEFAULT_LIMIT = 25;
const DMS_PAGE_SIZE = 100;

const selectStyles = {
  control: (provided, state) => ({
    ...provided,
    borderColor: state.isFocused ? '#80bdff' : '#ced4da',
    boxShadow: state.isFocused ? '0 0 0 0.2rem rgba(0,123,255,.25)' : null,
    '&:hover': { borderColor: '#80bdff' },
  }),
  menu: (provided) => ({ ...provided, zIndex: 9999 }),
};

const emptyForm = () => ({
  our_model_id: '',
  dms_model_id: '',
  our_color_id: '',
  dms_color_id: '',
  status: 'active',
});

const LOAD_MORE_VALUE = '__load_more__';

const LoadMoreOption = (props) => {
  if (props.data.__loadMore) {
    return (
      <div
        onMouseDown={(e) => {
          e.preventDefault();
          e.stopPropagation();
          props.selectProps.__onLoadMore?.();
        }}
        style={{
          padding: '8px 12px',
          textAlign: 'center',
          fontSize: '13px',
          color: '#2759a2',
          cursor: 'pointer',
          borderTop: '1px solid #e0e0e0',
        }}
      >
        {props.data.__loading ? (
          <>
            <CSpinner size="sm" className="me-2" /> Loading…
          </>
        ) : (
          <>▼ Load more ({props.data.__remaining} remaining)</>
        )}
      </div>
    );
  }
  return <components.Option {...props} />;
};

const HaritaModelMapping = () => {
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

  // ── Create modal ─────────────────────────────────────────────────────────
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm());
  const [formErrors, setFormErrors] = useState({});
  const [saving, setSaving] = useState(false);

  // ── Harita (DMS) models (paged & accumulated) ────────────────────────────
  const [dmsList, setDmsList] = useState([]);
  const [dmsPage, setDmsPage] = useState(1);
  const [dmsTotal, setDmsTotal] = useState(0);
  const [dmsLoading, setDmsLoading] = useState(false);
  const [dmsLoadingMore, setDmsLoadingMore] = useState(false);
  const [dmsQuery, setDmsQuery] = useState('');
  const dmsQueryRef = useRef('');
  const dmsPageRef = useRef(1);
  const dmsReqId = useRef(0);

  // ── Harita colors (scoped to selected Harita model) ──────────────────────
  const [haritaColorList, setHaritaColorList] = useState([]); // string[]
  const [haritaColorsLoading, setHaritaColorsLoading] = useState(false);
  const haritaColorReqId = useRef(0);

  // ── Harita select UI state ───────────────────────────────────────────────
  const [dmsModelInput, setDmsModelInput] = useState('');
  const [dmsColorInput, setDmsColorInput] = useState('');
  const [selectedDmsModel, setSelectedDmsModel] = useState(null);
  const [selectedDmsColor, setSelectedDmsColor] = useState(null);

  // ── Our models & colors ──────────────────────────────────────────────────
  const [ourModels, setOurModels] = useState([]);
  const [ourModelsLoading, setOurModelsLoading] = useState(false);

  // Our colors are now scoped to the selected "our model"
  const [ourColorsForModel, setOurColorsForModel] = useState([]); // [{ name, id }]
  const [ourColorsLoading, setOurColorsLoading] = useState(false);
  const ourColorReqId = useRef(0);

  // ── Delete ───────────────────────────────────────────────────────────────
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const searchTimer = useRef(null);
  const dmsSearchTimer = useRef(null);

  // ── Permissions ──────────────────────────────────────────────────────────
  const { permissions } = useAuth();

  const canViewHarita = canViewPage(
    permissions,
    MODULES.PURCHASE,
    PAGES.PURCHASE.HARITA_MODEL_MAPPING
  );

  const canCreateHarita = canCreateInPage(
    permissions,
    MODULES.PURCHASE,
    PAGES.PURCHASE.HARITA_MODEL_MAPPING
  );

  const canDeleteHarita = canDeleteInPage(
    permissions,
    MODULES.PURCHASE,
    PAGES.PURCHASE.HARITA_MODEL_MAPPING
  );

  // ── Fetch mapping list ───────────────────────────────────────────────────
  const fetchList = useCallback(
    async (targetPage = page, targetLimit = limit, targetSearch = search) => {
      setLoading(true);
      setError('');
      try {
        const params = { page: targetPage, limit: targetLimit };
        if (targetSearch.trim()) params.search = targetSearch.trim();

        const res = await axiosInstance.get('/dms-mapping', { params });
        const data = res.data?.data || {};
        const list = data.mappings || [];

        setRows(list);
        setTotal(res.data?.total ?? list.length);
        setPage(res.data?.page ?? targetPage);
        setPages(res.data?.pages ?? 1);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            err.message ||
            'Failed to load Harita mappings'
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

  // ── Harita models fetch ──────────────────────────────────────────────────
  const fetchDmsPage = useCallback(async (targetPage, query) => {
    const isFirst = targetPage === 1;
    const reqId = ++dmsReqId.current;
    isFirst ? setDmsLoading(true) : setDmsLoadingMore(true);

    try {
      const params = { page: targetPage, limit: DMS_PAGE_SIZE };
      if (query && query.trim()) params.search = query.trim();

      const res = await axiosInstance.get('/dms-import', { params });
      if (reqId !== dmsReqId.current) return;

      const data = res.data?.data || {};
      const items = data.items || data.dmsImports || data.records || [];
      const arr = Array.isArray(items) ? items : [];

      setDmsTotal(res.data?.total ?? res.data?.results ?? 0);
      setDmsPage(targetPage);
      dmsPageRef.current = targetPage;

      if (isFirst) {
        setDmsList(arr);
      } else {
        setDmsList((prev) => {
          const seen = new Set(prev.map((p) => p.id));
          return [...prev, ...arr.filter((r) => !seen.has(r.id))];
        });
      }
    } catch (err) {
      if (reqId !== dmsReqId.current) return;
      console.error('Failed to load Harita models', err);
      if (isFirst) setDmsList([]);
    } finally {
      if (reqId === dmsReqId.current) {
        setDmsLoading(false);
        setDmsLoadingMore(false);
      }
    }
  }, []);

  const handleDmsLoadMore = useCallback(() => {
    if (dmsLoadingMore || dmsLoading) return;
    if (dmsList.length >= dmsTotal) return;
    fetchDmsPage(dmsPageRef.current + 1, dmsQueryRef.current);
  }, [dmsLoadingMore, dmsLoading, dmsList.length, dmsTotal, fetchDmsPage]);

  const handleDmsSearch = useCallback(
    (input) => {
      clearTimeout(dmsSearchTimer.current);
      dmsSearchTimer.current = setTimeout(() => {
        if (input === dmsQueryRef.current) return;
        dmsQueryRef.current = input;
        setDmsQuery(input);
        fetchDmsPage(1, input);
      }, 400);
    },
    [fetchDmsPage]
  );

  const makeInputHandler = (setInput) => (val, { action }) => {
    if (action === 'input-change') {
      setInput(val);
      handleDmsSearch(val);
    } else if (action === 'menu-close') {
      setInput('');
      if (dmsQueryRef.current !== '') {
        clearTimeout(dmsSearchTimer.current);
        dmsQueryRef.current = '';
        setDmsQuery('');
        fetchDmsPage(1, '');
      }
    }
  };

  // ── Harita colors fetch (scoped to selected Harita model) ────────────────
  const fetchHaritaColors = useCallback(async (modelName) => {
    if (!modelName) {
      setHaritaColorList([]);
      return;
    }
    const reqId = ++haritaColorReqId.current;
    setHaritaColorsLoading(true);
    try {
      const res = await axiosInstance.get('/dms-import/colors', {
        params: { model: modelName },
      });
      if (reqId !== haritaColorReqId.current) return;

      const arr = res.data?.colors || res.data?.data?.colors || [];
      setHaritaColorList(Array.isArray(arr) ? arr : []);
    } catch (err) {
      if (reqId !== haritaColorReqId.current) return;
      console.error('Failed to load Harita colors', err);
      setHaritaColorList([]);
    } finally {
      if (reqId === haritaColorReqId.current) {
        setHaritaColorsLoading(false);
      }
    }
  }, []);

  // ── Our colors fetch (scoped to selected our model) ──────────────────────
  const fetchOurColorsForModel = useCallback(async (modelId) => {
    if (!modelId) {
      setOurColorsForModel([]);
      return;
    }
    const reqId = ++ourColorReqId.current;
    setOurColorsLoading(true);
    try {
      const res = await axiosInstance.get(`/colors/model/${modelId}`);
      if (reqId !== ourColorReqId.current) return;

      const arr =
        res.data?.data?.colors ||
        res.data?.colors ||
        [];
      setOurColorsForModel(Array.isArray(arr) ? arr : []);
    } catch (err) {
      if (reqId !== ourColorReqId.current) return;
      console.error('Failed to load colors for model', err);
      setOurColorsForModel([]);
    } finally {
      if (reqId === ourColorReqId.current) {
        setOurColorsLoading(false);
      }
    }
  }, []);

  // ── Lookups ──────────────────────────────────────────────────────────────
  const fetchOurModels = useCallback(async () => {
    try {
      setOurModelsLoading(true);
      const res = await axiosInstance.get('/models/all/status', {
        params: { status: 'active' },
      });
      const raw =
        res.data?.data?.models ||
        res.data?.data?.items ||
        res.data?.data ||
        [];
      setOurModels(Array.isArray(raw) ? raw : []);
    } catch (err) {
      console.error('Failed to load models', err);
      setOurModels([]);
    } finally {
      setOurModelsLoading(false);
    }
  }, []);

  // ── Options ──────────────────────────────────────────────────────────────
  const dmsModelOptions = useMemo(() => {
    const opts = dmsList.map((d) => ({
      value: d.id,
      label: d.dms_model_name || 'Unnamed',
      modelName: d.dms_model_name || '',
    }));
    if (dmsList.length < dmsTotal) {
      opts.push({
        __loadMore: true,
        __loading: dmsLoadingMore,
        __remaining: dmsTotal - dmsList.length,
        value: LOAD_MORE_VALUE,
        label: 'Load more',
        isDisabled: dmsLoadingMore,
      });
    }
    return opts;
  }, [dmsList, dmsTotal, dmsLoadingMore]);

  const dmsColorOptions = useMemo(
    () =>
      haritaColorList.map((name) => ({
        value: name,
        label: name,
      })),
    [haritaColorList]
  );

  const ourModelOptions = useMemo(
    () =>
      ourModels.map((m) => ({
        value: m._id || m.id,
        label: m.display_name || m.model_name || m.name || 'Unnamed',
      })),
    [ourModels]
  );

  const ourColorOptions = useMemo(
    () =>
      ourColorsForModel.map((c) => ({
        value: c.id,
        label: c.name,
      })),
    [ourColorsForModel]
  );

  const handleDmsModelChange = (sel) => {
    if (sel && sel.__loadMore) return;
    setSelectedDmsModel(sel || null);
    setForm((f) => ({
      ...f,
      dms_model_id: sel ? sel.value : '',
      dms_color_id: '',
    }));
    setSelectedDmsColor(null);
    setDmsColorInput('');
    setHaritaColorList([]);
    setFormErrors((e) => ({ ...e, dms_model_id: '', dms_color_id: '' }));

    if (sel && sel.modelName) {
      fetchHaritaColors(sel.modelName);
    }
  };

  const handleDmsColorChange = (sel) => {
    if (sel && sel.__loadMore) return;
    setSelectedDmsColor(sel || null);
    setForm((f) => ({ ...f, dms_color_id: sel ? sel.value : '' }));
    setFormErrors((e) => ({ ...e, dms_color_id: '' }));
  };

  // Our Model change → refetch scoped colors
  const handleOurModelChange = (sel) => {
    const id = sel ? sel.value : '';
    setForm((f) => ({
      ...f,
      our_model_id: id,
      our_color_id: '',
    }));
    setOurColorsForModel([]);
    setFormErrors((e) => ({ ...e, our_model_id: '', our_color_id: '' }));

    if (id) fetchOurColorsForModel(id);
  };

  const handleOurColorChange = (sel) => {
    setForm((f) => ({ ...f, our_color_id: sel ? sel.value : '' }));
    setFormErrors((e) => ({ ...e, our_color_id: '' }));
  };

  // ── List search / pagination ─────────────────────────────────────────────
  const handleSearchChange = (value) => {
    setSearch(value);
    clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => {
      fetchList(1, limit, value);
    }, 500);
  };

  const handleLimitChange = (newLimit) => {
    const l = parseInt(newLimit, 10);
    setLimit(l);
    fetchList(1, l, search);
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > pages) return;
    fetchList(newPage, limit, search);
  };

  // ── Modal open/close ─────────────────────────────────────────────────────
  const openCreate = () => {
    if (!canCreateHarita) {
      showError('You do not have permission to create a Harita mapping');
      return;
    }
    setForm(emptyForm());
    setFormErrors({});
    setSelectedDmsModel(null);
    setSelectedDmsColor(null);
    setDmsModelInput('');
    setDmsColorInput('');
    setHaritaColorList([]);
    setOurColorsForModel([]);
    setShowModal(true);

    if (dmsList.length === 0) {
      dmsQueryRef.current = '';
      setDmsQuery('');
      fetchDmsPage(1, '');
    }
    if (ourModels.length === 0) fetchOurModels();
  };

  const closeModal = () => {
    if (saving) return;
    setShowModal(false);
  };

  // ── Validation ───────────────────────────────────────────────────────────
  const validate = () => {
    const errs = {};
    if (!form.our_model_id) errs.our_model_id = 'Our model is required';
    if (!form.dms_model_id) errs.dms_model_id = 'Harita model is required';
    if (!form.our_color_id) errs.our_color_id = 'Our color is required';
    if (!form.dms_color_id) errs.dms_color_id = 'Harita color is required';
    if (!form.status) errs.status = 'Status is required';
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // ── Save ─────────────────────────────────────────────────────────────────
  const handleSave = async () => {
    if (!canCreateHarita) {
      showError('You do not have permission to create a Harita mapping');
      return;
    }
    if (!validate()) return;

    const payload = {
      dms_model_id: form.dms_model_id,
      our_model_id: form.our_model_id,
      dms_color_id: form.dms_color_id,
      our_color_id: form.our_color_id,
      status: form.status,
    };

    try {
      setSaving(true);
      setError('');
      await axiosInstance.post('/dms-mapping', payload);
      setSuccessMsg('Mapping created successfully');
      setShowModal(false);
      fetchList(1, limit, search);
    } catch (err) {
      const data = err.response?.data || {};
      const msg =
        data.message ||
        data.error ||
        (Array.isArray(data.errors) && data.errors[0]?.msg) ||
        err.message ||
        'Failed to save Harita mapping';
      setError(msg);
    } finally {
      setSaving(false);
    }
  };

  // ── Delete ───────────────────────────────────────────────────────────────
  const handleDelete = async () => {
    if (!canDeleteHarita) {
      showError('You do not have permission to delete a Harita mapping');
      return;
    }
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      setError('');
      await axiosInstance.delete(`/dms-mapping/${deleteTarget.id}`);
      setSuccessMsg('Harita mapping deleted successfully');
      setDeleteTarget(null);
      fetchList(page, limit, search);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          'Failed to delete Harita mapping'
      );
    } finally {
      setDeleting(false);
    }
  };

  // ── Derived ──────────────────────────────────────────────────────────────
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

  if (!canViewHarita) {
    return (
      <div className="alert alert-danger m-3" role="alert">
        You do not have permission to view Harita Model Mapping.
      </div>
    );
  }

  return (
    <div>
      <div className="title">Harita Model Mapping</div>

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
            {canCreateHarita && (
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
              placeholder="Search by model or Harita name..."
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
                      <CTableHeaderCell>Our Model</CTableHeaderCell>
                      <CTableHeaderCell>Our Color</CTableHeaderCell>
                      <CTableHeaderCell>Harita Model Name</CTableHeaderCell>
                      <CTableHeaderCell>Harita Color Name</CTableHeaderCell>
                      <CTableHeaderCell>Status</CTableHeaderCell>
                      <CTableHeaderCell>Created At</CTableHeaderCell>
                      <CTableHeaderCell>Actions</CTableHeaderCell>
                    </CTableRow>
                  </CTableHead>
                  <CTableBody>
                    {rows.length === 0 ? (
                      <CTableRow>
                        <CTableDataCell colSpan={8} className="text-center text-danger">
                          {search
                            ? `No results found for "${search}"`
                            : 'No mappings available'}
                        </CTableDataCell>
                      </CTableRow>
                    ) : (
                      rows.map((row, i) => {
                        const ourModelName =
                          row.ourModelDetails?.model_name ||
                          row.ourModelDetails?.display_name ||
                          row.our_model_id ||
                          '—';

                        const ourColorName =
                          row.ourColorDetails?.name ||
                          row.our_color_id ||
                          '—';

                        const dmsModelName =
                          row.dmsModelDetails?.dms_model_name ||
                          row.dms_model_name ||
                          '—';

                        const dmsColorName =
                          row.dmsColorDetails?.dms_color_name ||
                          row.dms_color_name ||
                          '—';

                        return (
                          <CTableRow key={row.id || i}>
                            <CTableDataCell>{(page - 1) * limit + i + 1}</CTableDataCell>
                            <CTableDataCell>{ourModelName}</CTableDataCell>
                            <CTableDataCell>{ourColorName}</CTableDataCell>
                            <CTableDataCell>{dmsModelName}</CTableDataCell>
                            <CTableDataCell>{dmsColorName}</CTableDataCell>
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
                                {row.status || '—'}
                              </span>
                            </CTableDataCell>
                            <CTableDataCell>
                              {row.created_at
                                ? new Date(row.created_at).toLocaleDateString('en-GB')
                                : 'N/A'}
                            </CTableDataCell>
                            <CTableDataCell>
                              {canDeleteHarita && (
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
                            </CTableDataCell>
                          </CTableRow>
                        );
                      })
                    )}
                  </CTableBody>
                </CTable>
              </div>

              <div className="mt-3 border-top pt-3">
                <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
                  <div className="d-flex align-items-center gap-2">
                    <CFormLabel className="mb-0 text-muted" style={{ fontSize: '13px' }}>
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

      {/* ── Create Modal ─────────────────────────────────────────────────── */}
      <CModal visible={showModal} onClose={closeModal} alignment="center" size="lg">
        <CModalHeader>
          <CModalTitle>Add Harita Mapping</CModalTitle>
        </CModalHeader>

        <CModalBody>
          {/* Our Model */}
          <div className="mb-3">
            <CFormLabel>
              Our Model <span className="required">*</span>
            </CFormLabel>
            <Select
              placeholder={ourModelsLoading ? 'Loading models...' : 'Select our model'}
              isDisabled={ourModelsLoading}
              isClearable
              isSearchable
              options={ourModelOptions}
              styles={selectStyles}
              value={
                ourModelOptions.find((o) => o.value === form.our_model_id) || null
              }
              onChange={handleOurModelChange}
            />
            {formErrors.our_model_id && (
              <small className="text-danger">{formErrors.our_model_id}</small>
            )}
          </div>

          {/* Our Color — scoped to selected Our Model */}
          <div className="mb-3">
            <CFormLabel>
              Our Color <span className="required">*</span>
            </CFormLabel>
            <Select
              placeholder={
                !form.our_model_id
                  ? 'Select our model first'
                  : ourColorsLoading
                  ? 'Loading colors...'
                  : `Search among ${ourColorOptions.length} color(s) for this model...`
              }
              isDisabled={!form.our_model_id || ourColorsLoading}
              isLoading={ourColorsLoading}
              isClearable
              isSearchable
              options={ourColorOptions}
              styles={selectStyles}
              value={
                ourColorOptions.find((o) => o.value === form.our_color_id) || null
              }
              onChange={handleOurColorChange}
              filterOption={(option, input) => {
                if (!input) return true;
                return option.label.toLowerCase().includes(input.toLowerCase());
              }}
              noOptionsMessage={() =>
                ourColorsLoading
                  ? 'Loading…'
                  : form.our_model_id
                  ? 'No colors for this model'
                  : 'Select our model first'
              }
            />
            {formErrors.our_color_id && (
              <small className="text-danger">{formErrors.our_color_id}</small>
            )}
            {form.our_model_id && !ourColorsLoading && (
              <small className="text-muted d-block mt-1">
                {ourColorOptions.length} color(s) available for the selected model
              </small>
            )}
          </div>

          {/* Harita Model */}
          <div className="mb-3">
            <CFormLabel>
              Harita Model <span className="required">*</span>
            </CFormLabel>
            <Select
              placeholder={`Search among ${dmsTotal} Harita models...`}
              isLoading={dmsLoading}
              isClearable
              isSearchable
              options={dmsModelOptions}
              styles={selectStyles}
              components={{ Option: LoadMoreOption }}
              value={selectedDmsModel}
              inputValue={dmsModelInput}
              onInputChange={makeInputHandler(setDmsModelInput)}
              onChange={handleDmsModelChange}
              __onLoadMore={handleDmsLoadMore}
              filterOption={() => true}
              noOptionsMessage={() =>
                dmsLoading ? 'Loading…' : 'No matching Harita models'
              }
            />
            {formErrors.dms_model_id && (
              <small className="text-danger">{formErrors.dms_model_id}</small>
            )}
            {!dmsLoading && (
              <small className="text-muted d-block mt-1">
                Loaded {dmsList.length} of {dmsTotal} rows
              </small>
            )}
          </div>

          {/* Harita Color — scoped to selected Harita Model */}
          <div className="mb-3">
            <CFormLabel>
              Harita Color <span className="required">*</span>
            </CFormLabel>
            <Select
              placeholder={
                !form.dms_model_id
                  ? 'Select a Harita model first'
                  : haritaColorsLoading
                  ? 'Loading Harita colors...'
                  : `Search among ${dmsColorOptions.length} color(s) for this model...`
              }
              isDisabled={!form.dms_model_id || haritaColorsLoading}
              isLoading={haritaColorsLoading}
              isClearable
              isSearchable
              options={dmsColorOptions}
              styles={selectStyles}
              value={selectedDmsColor}
              inputValue={dmsColorInput}
              onInputChange={(val, { action }) => {
                if (action === 'input-change') setDmsColorInput(val);
                else if (action === 'menu-close') setDmsColorInput('');
              }}
              onChange={handleDmsColorChange}
              filterOption={(option, input) => {
                if (!input) return true;
                return option.label.toLowerCase().includes(input.toLowerCase());
              }}
              noOptionsMessage={() =>
                haritaColorsLoading
                  ? 'Loading…'
                  : form.dms_model_id
                  ? 'No colors for this model'
                  : 'Select a Harita model first'
              }
            />
            {formErrors.dms_color_id && (
              <small className="text-danger">{formErrors.dms_color_id}</small>
            )}
            {form.dms_model_id && !haritaColorsLoading && (
              <small className="text-muted d-block mt-1">
                {haritaColorList.length} color(s) available for the selected model
              </small>
            )}
          </div>

          {/* Status */}
          <div className="mb-3">
            <CFormLabel>
              Status <span className="required">*</span>
            </CFormLabel>
            <CFormSelect
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option value="active">active</option>
              <option value="inactive">inactive</option>
            </CFormSelect>
            {formErrors.status && (
              <small className="text-danger">{formErrors.status}</small>
            )}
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
            ) : (
              'Create Mapping'
            )}
          </CButton>
        </CModalFooter>
      </CModal>

      {/* ── Delete Confirm ──────────────────────────────────────────────── */}
      <CModal
        visible={!!deleteTarget}
        onClose={() => (deleting ? null : setDeleteTarget(null))}
        alignment="center"
      >
        <CModalHeader>
          <CModalTitle>Delete Harita Mapping</CModalTitle>
        </CModalHeader>
        <CModalBody>
          Are you sure you want to delete mapping{' '}
          <strong>
            {deleteTarget?.ourModelDetails?.model_name ||
              deleteTarget?.dmsModelDetails?.dms_model_name ||
              deleteTarget?.dms_model_name ||
              'this record'}
          </strong>
          ? This action cannot be undone.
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

export default HaritaModelMapping;