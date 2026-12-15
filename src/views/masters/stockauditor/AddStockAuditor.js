// import React, { useEffect, useState } from 'react';
// import '../../../css/form.css';
// import {
//   CInputGroup,
//   CInputGroupText,
//   CFormInput,
//   CFormSelect,
//   CFormSwitch,
//   CButton
// } from '@coreui/react';
// import CIcon from '@coreui/icons-react';
// import {
//   cilUser,
//   cilLockLocked,
//   cilBuilding,
//   cilXCircle,
//   cilPeople
// } from '@coreui/icons';
// import { useNavigate, useParams } from 'react-router-dom';
// import { showFormSubmitError, showFormSubmitToast } from '../../../utils/sweetAlerts';
// import axiosInstance from '../../../axiosInstance';
// import FormButtons from '../../../utils/FormButtons';

// function AddStockAuditor() {
//   const [formData, setFormData] = useState({
//     name: '',
//     userId: '',
//     password: '',
//     email: '',
//     mobile: '',
//     assignmentType: 'BRANCH',
//     branches: [],
//     subdealers: [],
//     status: 'ACTIVE'
//   });
//   const [errors, setErrors] = useState({});
//   const [branches, setBranches] = useState([]);
//   const [subdealers, setSubdealers] = useState([]);

//   const navigate = useNavigate();
//   const { id } = useParams();

//   useEffect(() => {
//     fetchBranches();
//     fetchSubdealers();
//     if (id) fetchAuditor(id);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [id]);

//   const fetchBranches = async () => {
//     try {
//       const res = await axiosInstance.get('/branches');
//       setBranches(res.data?.data || []);
//     } catch (err) {
//       console.error('Failed to fetch branches', err);
//     }
//   };

//   const fetchSubdealers = async () => {
//     try {
//       const res = await axiosInstance.get('/subdealers');
//       setSubdealers(res.data?.data?.subdealers || []);
//     } catch (err) {
//       console.error('Failed to fetch subdealers', err);
//     }
//   };

//   const fetchAuditor = async (auditorId) => {
//     try {
//       const res = await axiosInstance.get(`/stock-auditors/${auditorId}`);
//       const a = res.data?.data || {};
//       setFormData({
//         name: a.name || '',
//         userId: a.userId || '',
//         password: '',
//         email: a.email || '',
//         mobile: a.mobile || '',
//         assignmentType: a.assignmentType || 'BRANCH',
//         branches: (a.branches || []).map((b) => b._id || b),
//         subdealers: (a.subdealers || []).map((s) => s._id || s),
//         status: a.status || 'ACTIVE'
//       });
//     } catch (err) {
//       console.error('Failed to fetch stock auditor', err);
//       showFormSubmitError('Failed to fetch stock auditor data');
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//     setErrors((prev) => ({ ...prev, [name]: '' }));
//   };

//   // Custom handler for assignment type — clears selections that no longer apply
//   const handleAssignmentTypeChange = (e) => {
//     const value = e.target.value;
//     setFormData((prev) => ({
//       ...prev,
//       assignmentType: value,
//       // Clear irrelevant selections when switching type
//       branches: value === 'SUBDEALER' ? [] : prev.branches,
//       subdealers: value === 'BRANCH' ? [] : prev.subdealers
//     }));
//     setErrors((prev) => ({ ...prev, assignmentType: '', branches: '', subdealers: '' }));
//   };

//   // --- BRANCH HANDLERS ---
//   const handleBranchChange = (e) => {
//     const selectedId = e.target.value;
//     if (selectedId && !formData.branches.includes(selectedId)) {
//       setFormData((prev) => ({
//         ...prev,
//         branches: [...prev.branches, selectedId]
//       }));
//     }
//     setErrors((prev) => ({ ...prev, branches: '' }));
//   };

//   const removeBranch = (branchId) => {
//     setFormData((prev) => ({
//       ...prev,
//       branches: prev.branches.filter((id) => id !== branchId)
//     }));
//   };

//   // --- SUBDEALER HANDLERS ---
//   const handleSubdealerChange = (e) => {
//     const selectedId = e.target.value;
//     if (selectedId && !formData.subdealers.includes(selectedId)) {
//       setFormData((prev) => ({
//         ...prev,
//         subdealers: [...prev.subdealers, selectedId]
//       }));
//     }
//     setErrors((prev) => ({ ...prev, subdealers: '' }));
//   };

//   const removeSubdealer = (subId) => {
//     setFormData((prev) => ({
//       ...prev,
//       subdealers: prev.subdealers.filter((id) => id !== subId)
//     }));
//   };

//   const validate = () => {
//     const formErrors = {};
//     if (!formData.name) formErrors.name = 'This field is required';
//     if (!formData.userId) formErrors.userId = 'User ID is required';
//     if (!id && !formData.password) formErrors.password = 'This field is required';

//     if (formData.assignmentType === 'BRANCH' && formData.branches.length === 0) {
//       formErrors.branches = 'Select at least one branch';
//     }
//     if (formData.assignmentType === 'SUBDEALER' && formData.subdealers.length === 0) {
//       formErrors.subdealers = 'Select at least one subdealer';
//     }
//     if (formData.assignmentType === 'BOTH') {
//       if (formData.branches.length === 0) {
//         formErrors.branches = 'Select at least one branch';
//       }
//       if (formData.subdealers.length === 0) {
//         formErrors.subdealers = 'Select at least one subdealer';
//       }
//     }
//     return formErrors;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setErrors({});

//     const formErrors = validate();
//     if (Object.keys(formErrors).length > 0) {
//       setErrors(formErrors);
//       return;
//     }

//     // Determine which arrays to send based on assignment type
//     const isBranch = formData.assignmentType === 'BRANCH' || formData.assignmentType === 'BOTH';
//     const isSubdealer =
//       formData.assignmentType === 'SUBDEALER' || formData.assignmentType === 'BOTH';

//     const payload = {
//       name: formData.name.trim(),
//       userId: formData.userId.trim(),
//       email: formData.email.trim(),
//       mobile: formData.mobile.trim(),
//       assignmentType: formData.assignmentType,
//       branches: isBranch ? formData.branches : [],
//       subdealers: isSubdealer ? formData.subdealers : [],
//       status: formData.status
//     };

//     if (formData.password) payload.password = formData.password;

//     try {
//       if (id) {
//         await axiosInstance.put(`/stock-auditors/${id}`, payload);
//         await showFormSubmitToast('Stock auditor updated successfully!', () =>
//           navigate('/stock-auditor/stock-auditor-list')
//         );
//       } else {
//         await axiosInstance.post('/stock-auditors', payload);
//         await showFormSubmitToast('Stock auditor added successfully!', () =>
//           navigate('/stock-auditor/stock-auditor-list')
//         );
//       }
//     } catch (err) {
//       const apiError = err.response?.data;
//       let errorMessage = '';
//       if (apiError?.error) errorMessage = apiError.error;
//       else if (apiError?.message) errorMessage = apiError.message;
//       else if (apiError?.errors) {
//         setErrors(apiError.errors);
//         return;
//       } else if (typeof apiError === 'string') errorMessage = apiError;
//       else if (err.message) errorMessage = err.message;

//       if (errorMessage) {
//         setErrors({ api: errorMessage });
//         showFormSubmitError(errorMessage);
//       }
//     }
//   };

//   const handleCancel = () => navigate('/stock-auditor/stock-auditor-list');

//   // Helper functions to get names for badges
//   const getSelectedBranchNames = () => {
//     return formData.branches.map((item) => {
//       const branchId = typeof item === 'object' ? item._id || item.id : item;
//       const branch = branches.find((b) => b._id === branchId || b.id === branchId);
//       return branch ? branch.name || String(branchId) : String(branchId);
//     });
//   };

//   const getSelectedSubdealerNames = () => {
//     return formData.subdealers.map((item) => {
//       const subId = typeof item === 'object' ? item._id || item.id : item;
//       const subdealer = subdealers.find((s) => s._id === subId || s.id === subId);
//       return subdealer ? subdealer.name || String(subId) : String(subId);
//     });
//   };

//   // Should we show the branches dropdown?
//   const showBranches =
//     formData.assignmentType === 'BRANCH' || formData.assignmentType === 'BOTH';
//   // Should we show the subdealers dropdown?
//   const showSubdealers =
//     formData.assignmentType === 'SUBDEALER' || formData.assignmentType === 'BOTH';

//   return (
//     <div className="form-container">
//       <div className="title">{id ? 'Edit' : 'Add'} Stock Auditor</div>
//       <div className="form-card">
//         <div className="form-body">
//           <form onSubmit={handleSubmit}>
//             {errors.api && <div className="alert alert-danger mb-3">{errors.api}</div>}

//             <div className="user-details">
              
//               {/* User ID (Text Input) */}
//               <div className="input-box">
//                 <div className="details-container">
//                   <span className="details">User ID</span>
//                   <span className="required">*</span>
//                 </div>
//                 <CInputGroup>
//                   <CInputGroupText className="input-icon">
//                     <CIcon icon={cilUser} />
//                   </CInputGroupText>
//                   <CFormInput
//                     type="text"
//                     name="userId"
//                     placeholder="Enter username"
//                     value={formData.userId}
//                     onChange={handleChange}
//                     className={errors.userId ? 'is-invalid' : ''}
//                     disabled={!!id}
//                   />
//                 </CInputGroup>
//                 {errors.userId && <p className="error">{errors.userId}</p>}
//               </div>

//               {/* Name */}
//               <div className="input-box">
//                 <div className="details-container">
//                   <span className="details">Name</span>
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
//                     className={errors.name ? 'is-invalid' : ''}
//                   />
//                 </CInputGroup>
//                 {errors.name && <p className="error">{errors.name}</p>}
//               </div>

//               {/* Password */}
//               <div className="input-box">
//                 <div className="details-container">
//                   <span className="details">Password{id ? ' (leave blank to keep)' : ''}</span>
//                   {!id && <span className="required">*</span>}
//                 </div>
//                 <CInputGroup>
//                   <CInputGroupText className="input-icon">
//                     <CIcon icon={cilLockLocked} />
//                   </CInputGroupText>
//                   <CFormInput
//                     type="password"
//                     name="password"
//                     value={formData.password}
//                     onChange={handleChange}
//                     className={errors.password ? 'is-invalid' : ''}
//                   />
//                 </CInputGroup>
//                 {errors.password && <p className="error">{errors.password}</p>}
//               </div>

//               {/* Assignment Type */}
//               <div className="input-box">
//                 <div className="details-container">
//                   <span className="details">Assignment Type</span>
//                   <span className="required">*</span>
//                 </div>
//                 <CInputGroup>
//                   <CInputGroupText className="input-icon">
//                     <CIcon icon={cilBuilding} />
//                   </CInputGroupText>
//                   <CFormSelect
//                     name="assignmentType"
//                     value={formData.assignmentType}
//                     onChange={handleAssignmentTypeChange}
//                   >
//                     <option value="BRANCH">BRANCH</option>
//                     <option value="SUBDEALER">SUBDEALER</option>
//                     <option value="BOTH">BOTH</option>
//                   </CFormSelect>
//                 </CInputGroup>
//               </div>

//               {/* Branches (shown for BRANCH and BOTH) */}
//               {showBranches && (
//                 <div className="input-box" style={{ gridColumn: '1 / -1' }}>
//                   <div className="details-container">
//                     <span className="details">Branches</span>
//                     <span className="required">*</span>
//                   </div>
                  
//                   <CInputGroup>
//                     <CInputGroupText className="input-icon">
//                       <CIcon icon={cilBuilding} />
//                     </CInputGroupText>
//                     <CFormSelect
//                       name="branches"
//                       value=""
//                       onChange={handleBranchChange}
//                       className={errors.branches ? 'is-invalid' : ''}
//                     >
//                       <option value="">Select a branch to add</option>
//                       {branches.map((b) => {
//                         const bid = b._id || b.id;
//                         const isSelected = formData.branches.includes(bid);
//                         return (
//                           <option key={bid} value={bid} disabled={isSelected}>
//                             {b.name} {b.city ? `— ${b.city}` : ''} {isSelected ? '(Added)' : ''}
//                           </option>
//                         );
//                       })}
//                     </CFormSelect>
//                   </CInputGroup>
//                   {errors.branches && <p className="error">{errors.branches}</p>}

//                   {formData.branches.length > 0 && (
//                     <div className="mt-2 d-flex flex-wrap gap-2">
//                       {getSelectedBranchNames().map((name, index) => {
//                         const branchId = formData.branches[index];
//                         return (
//                           <span
//                             key={branchId}
//                             className="badge bg-light text-dark border d-flex align-items-center py-2 px-3"
//                             style={{ fontSize: '13px', borderRadius: '4px' }}
//                           >
//                             {name}
//                             <CButton
//                               color="link"
//                               size="sm"
//                               className="p-0 ms-2 text-danger shadow-none"
//                               onClick={() => removeBranch(branchId)}
//                               title="Remove branch"
//                             >
//                               <CIcon icon={cilXCircle} size="sm" />
//                             </CButton>
//                           </span>
//                         );
//                       })}
//                     </div>
//                   )}
//                 </div>
//               )}

//               {/* Subdealers (shown for SUBDEALER and BOTH) */}
//               {showSubdealers && (
//                 <div className="input-box" style={{ gridColumn: '1 / -1' }}>
//                   <div className="details-container">
//                     <span className="details">Subdealers</span>
//                     <span className="required">*</span>
//                   </div>
                  
//                   <CInputGroup>
//                     <CInputGroupText className="input-icon">
//                       <CIcon icon={cilPeople} />
//                     </CInputGroupText>
//                     <CFormSelect
//                       name="subdealers"
//                       value=""
//                       onChange={handleSubdealerChange}
//                       className={errors.subdealers ? 'is-invalid' : ''}
//                     >
//                       <option value="">Select a subdealer to add</option>
//                       {subdealers.map((s) => {
//                         const sid = s._id || s.id;
//                         const isSelected = formData.subdealers.includes(sid);
//                         return (
//                           <option key={sid} value={sid} disabled={isSelected}>
//                             {s.name} {isSelected ? '(Added)' : ''}
//                           </option>
//                         );
//                       })}
//                     </CFormSelect>
//                   </CInputGroup>
//                   {errors.subdealers && <p className="error">{errors.subdealers}</p>}

//                   {formData.subdealers.length > 0 && (
//                     <div className="mt-2 d-flex flex-wrap gap-2">
//                       {getSelectedSubdealerNames().map((name, index) => {
//                         const subId = formData.subdealers[index];
//                         return (
//                           <span
//                             key={subId}
//                             className="badge bg-light text-dark border d-flex align-items-center py-2 px-3"
//                             style={{ fontSize: '13px', borderRadius: '4px' }}
//                           >
//                             {name}
//                             <CButton
//                               color="link"
//                               size="sm"
//                               className="p-0 ms-2 text-danger shadow-none"
//                               onClick={() => removeSubdealer(subId)}
//                               title="Remove subdealer"
//                             >
//                               <CIcon icon={cilXCircle} size="sm" />
//                             </CButton>
//                           </span>
//                         );
//                       })}
//                     </div>
//                   )}
//                 </div>
//               )}

//               {/* Status */}
//               <div className="input-box">
//                 <span className="details">Is active?</span>
//                 <CFormSwitch
//                   className="custom-switch-toggle"
//                   name="status"
//                   label={formData.status === 'ACTIVE' ? 'true' : 'false'}
//                   checked={formData.status === 'ACTIVE'}
//                   onChange={(e) =>
//                     setFormData((prev) => ({
//                       ...prev,
//                       status: e.target.checked ? 'ACTIVE' : 'INACTIVE'
//                     }))
//                   }
//                 />
//               </div>
//             </div>

//             <FormButtons onCancel={handleCancel} />
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default AddStockAuditor;







import React, { useEffect, useState } from 'react';
import '../../../css/form.css';
import {
  CInputGroup,
  CInputGroupText,
  CFormInput,
  CFormSelect,
  CFormSwitch,
  CButton
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import {
  cilUser,
  cilLockLocked,
  cilBuilding,
  cilXCircle,
  cilPeople
} from '@coreui/icons';
import { useNavigate, useParams } from 'react-router-dom';
import { showFormSubmitError, showFormSubmitToast } from '../../../utils/sweetAlerts';
import axiosInstance from '../../../axiosInstance';
import FormButtons from '../../../utils/FormButtons';

function AddStockAuditor() {
  const [formData, setFormData] = useState({
    name: '',
    userId: '',
    password: '',
    email: '',
    mobile: '',
    assignmentType: 'BRANCH',
    branches: [],
    subdealers: [],
    godowns: [],
    status: 'ACTIVE'
  });
  const [errors, setErrors] = useState({});
  const [branches, setBranches] = useState([]);
  const [subdealers, setSubdealers] = useState([]);
  const [godowns, setGodowns] = useState([]);

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    fetchBranches();
    fetchSubdealers();
    fetchGodowns();
    if (id) fetchAuditor(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchBranches = async () => {
    try {
      const res = await axiosInstance.get('/branches');
      setBranches(res.data?.data || []);
    } catch (err) {
      console.error('Failed to fetch branches', err);
    }
  };

  const fetchSubdealers = async () => {
    try {
      const res = await axiosInstance.get('/subdealers');
      setSubdealers(res.data?.data?.subdealers || []);
    } catch (err) {
      console.error('Failed to fetch subdealers', err);
    }
  };

  const fetchGodowns = async () => {
    try {
      const res = await axiosInstance.get('/godowns');
      setGodowns(res.data?.data || []);
    } catch (err) {
      console.error('Failed to fetch godowns', err);
    }
  };

  const fetchAuditor = async (auditorId) => {
    try {
      const res = await axiosInstance.get(`/stock-auditors/${auditorId}`);
      const a = res.data?.data || {};
      setFormData({
        name: a.name || '',
        userId: a.userId || '',
        password: '',
        email: a.email || '',
        mobile: a.mobile || '',
        assignmentType: a.assignmentType || 'BRANCH',
        branches: (a.branches || []).map((b) => b._id || b),
        subdealers: (a.subdealers || []).map((s) => s._id || s),
        godowns: (a.godowns || []).map((g) => g._id || g),
        status: a.status || 'ACTIVE'
      });
    } catch (err) {
      console.error('Failed to fetch stock auditor', err);
      showFormSubmitError('Failed to fetch stock auditor data');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  // Custom handler for assignment type — clears selections that no longer apply
  // UI label "ALL" maps to backend value "BOTH"
  const handleAssignmentTypeChange = (e) => {
    const value = e.target.value;
    setFormData((prev) => ({
      ...prev,
      assignmentType: value,
      // Clear irrelevant selections when switching type
      branches: value === 'SUBDEALER' || value === 'GODOWN' ? [] : prev.branches,
      subdealers: value === 'BRANCH' || value === 'GODOWN' ? [] : prev.subdealers,
      godowns: value === 'BRANCH' || value === 'SUBDEALER' ? [] : prev.godowns
    }));
    setErrors((prev) => ({
      ...prev,
      assignmentType: '',
      branches: '',
      subdealers: '',
      godowns: ''
    }));
  };

  // --- BRANCH HANDLERS ---
  const handleBranchChange = (e) => {
    const selectedId = e.target.value;
    if (selectedId && !formData.branches.includes(selectedId)) {
      setFormData((prev) => ({
        ...prev,
        branches: [...prev.branches, selectedId]
      }));
    }
    setErrors((prev) => ({ ...prev, branches: '' }));
  };

  const removeBranch = (branchId) => {
    setFormData((prev) => ({
      ...prev,
      branches: prev.branches.filter((id) => id !== branchId)
    }));
  };

  // --- SUBDEALER HANDLERS ---
  const handleSubdealerChange = (e) => {
    const selectedId = e.target.value;
    if (selectedId && !formData.subdealers.includes(selectedId)) {
      setFormData((prev) => ({
        ...prev,
        subdealers: [...prev.subdealers, selectedId]
      }));
    }
    setErrors((prev) => ({ ...prev, subdealers: '' }));
  };

  const removeSubdealer = (subId) => {
    setFormData((prev) => ({
      ...prev,
      subdealers: prev.subdealers.filter((id) => id !== subId)
    }));
  };

  // --- GODOWN HANDLERS ---
  const handleGodownChange = (e) => {
    const selectedId = e.target.value;
    if (selectedId && !formData.godowns.includes(selectedId)) {
      setFormData((prev) => ({
        ...prev,
        godowns: [...prev.godowns, selectedId]
      }));
    }
    setErrors((prev) => ({ ...prev, godowns: '' }));
  };

  const removeGodown = (godownId) => {
    setFormData((prev) => ({
      ...prev,
      godowns: prev.godowns.filter((id) => id !== godownId)
    }));
  };

  const validate = () => {
    const formErrors = {};
    if (!formData.name) formErrors.name = 'This field is required';
    if (!formData.userId) formErrors.userId = 'User ID is required';
    if (!id && !formData.password) formErrors.password = 'This field is required';

    if (formData.assignmentType === 'BRANCH' && formData.branches.length === 0) {
      formErrors.branches = 'Select at least one branch';
    }
    if (formData.assignmentType === 'SUBDEALER' && formData.subdealers.length === 0) {
      formErrors.subdealers = 'Select at least one subdealer';
    }
    if (formData.assignmentType === 'GODOWN' && formData.godowns.length === 0) {
      formErrors.godowns = 'Select at least one godown';
    }
    if (formData.assignmentType === 'BOTH') {
      if (formData.branches.length === 0) {
        formErrors.branches = 'Select at least one branch';
      }
      if (formData.subdealers.length === 0) {
        formErrors.subdealers = 'Select at least one subdealer';
      }
      if (formData.godowns.length === 0) {
        formErrors.godowns = 'Select at least one godown';
      }
    }
    return formErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    const formErrors = validate();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    // Determine which arrays to send based on assignment type
    const isBranch = formData.assignmentType === 'BRANCH' || formData.assignmentType === 'BOTH';
    const isSubdealer =
      formData.assignmentType === 'SUBDEALER' || formData.assignmentType === 'BOTH';
    const isGodown =
      formData.assignmentType === 'GODOWN' || formData.assignmentType === 'BOTH';

    const payload = {
      name: formData.name.trim(),
      userId: formData.userId.trim(),
      email: formData.email.trim(),
      mobile: formData.mobile.trim(),
      assignmentType: formData.assignmentType, // "BOTH" is sent as-is
      branches: isBranch ? formData.branches : [],
      subdealers: isSubdealer ? formData.subdealers : [],
      godowns: isGodown ? formData.godowns : [],
      status: formData.status
    };

    if (formData.password) payload.password = formData.password;

    try {
      if (id) {
        await axiosInstance.put(`/stock-auditors/${id}`, payload);
        await showFormSubmitToast('Stock auditor updated successfully!', () =>
          navigate('/stock-auditor/stock-auditor-list')
        );
      } else {
        await axiosInstance.post('/stock-auditors', payload);
        await showFormSubmitToast('Stock auditor added successfully!', () =>
          navigate('/stock-auditor/stock-auditor-list')
        );
      }
    } catch (err) {
      const apiError = err.response?.data;
      let errorMessage = '';
      if (apiError?.error) errorMessage = apiError.error;
      else if (apiError?.message) errorMessage = apiError.message;
      else if (apiError?.errors) {
        setErrors(apiError.errors);
        return;
      } else if (typeof apiError === 'string') errorMessage = apiError;
      else if (err.message) errorMessage = err.message;

      if (errorMessage) {
        setErrors({ api: errorMessage });
        showFormSubmitError(errorMessage);
      }
    }
  };

  const handleCancel = () => navigate('/stock-auditor/stock-auditor-list');

  // Helper functions to get names for badges
  const getSelectedBranchNames = () => {
    return formData.branches.map((item) => {
      const branchId = typeof item === 'object' ? item._id || item.id : item;
      const branch = branches.find((b) => b._id === branchId || b.id === branchId);
      return branch ? branch.name || String(branchId) : String(branchId);
    });
  };

  const getSelectedSubdealerNames = () => {
    return formData.subdealers.map((item) => {
      const subId = typeof item === 'object' ? item._id || item.id : item;
      const subdealer = subdealers.find((s) => s._id === subId || s.id === subId);
      return subdealer ? subdealer.name || String(subId) : String(subId);
    });
  };

  const getSelectedGodownNames = () => {
    return formData.godowns.map((item) => {
      const godownId = typeof item === 'object' ? item._id || item.id : item;
      const godown = godowns.find((g) => g._id === godownId || g.id === godownId);
      return godown ? godown.name || String(godownId) : String(godownId);
    });
  };

  // Should we show the branches dropdown?
  const showBranches =
    formData.assignmentType === 'BRANCH' || formData.assignmentType === 'BOTH';
  // Should we show the subdealers dropdown?
  const showSubdealers =
    formData.assignmentType === 'SUBDEALER' || formData.assignmentType === 'BOTH';
  // Should we show the godowns dropdown? (GODOWN and BOTH/ALL)
  const showGodowns =
    formData.assignmentType === 'GODOWN' || formData.assignmentType === 'BOTH';

  return (
    <div className="form-container">
      <div className="title">{id ? 'Edit' : 'Add'} Stock Auditor</div>
      <div className="form-card">
        <div className="form-body">
          <form onSubmit={handleSubmit}>
            {errors.api && <div className="alert alert-danger mb-3">{errors.api}</div>}

            <div className="user-details">
              
              {/* User ID (Text Input) */}
              <div className="input-box">
                <div className="details-container">
                  <span className="details">User ID</span>
                  <span className="required">*</span>
                </div>
                <CInputGroup>
                  <CInputGroupText className="input-icon">
                    <CIcon icon={cilUser} />
                  </CInputGroupText>
                  <CFormInput
                    type="text"
                    name="userId"
                    placeholder="Enter username"
                    value={formData.userId}
                    onChange={handleChange}
                    className={errors.userId ? 'is-invalid' : ''}
                    disabled={!!id}
                  />
                </CInputGroup>
                {errors.userId && <p className="error">{errors.userId}</p>}
              </div>

              {/* Name */}
              <div className="input-box">
                <div className="details-container">
                  <span className="details">Name</span>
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
                    className={errors.name ? 'is-invalid' : ''}
                  />
                </CInputGroup>
                {errors.name && <p className="error">{errors.name}</p>}
              </div>

              {/* Password */}
              <div className="input-box">
                <div className="details-container">
                  <span className="details">Password{id ? ' (leave blank to keep)' : ''}</span>
                  {!id && <span className="required">*</span>}
                </div>
                <CInputGroup>
                  <CInputGroupText className="input-icon">
                    <CIcon icon={cilLockLocked} />
                  </CInputGroupText>
                  <CFormInput
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className={errors.password ? 'is-invalid' : ''}
                  />
                </CInputGroup>
                {errors.password && <p className="error">{errors.password}</p>}
              </div>

              {/* Assignment Type */}
              <div className="input-box">
                <div className="details-container">
                  <span className="details">Assignment Type</span>
                  <span className="required">*</span>
                </div>
                <CInputGroup>
                  <CInputGroupText className="input-icon">
                    <CIcon icon={cilBuilding} />
                  </CInputGroupText>
                  <CFormSelect
                    name="assignmentType"
                    value={formData.assignmentType}
                    onChange={handleAssignmentTypeChange}
                  >
                    <option value="BRANCH">BRANCH</option>
                    <option value="SUBDEALER">SUBDEALER</option>
                    <option value="GODOWN">GODOWN</option>
                    <option value="BOTH">ALL</option>
                  </CFormSelect>
                </CInputGroup>
              </div>

              {/* Branches (shown for BRANCH and ALL/BOTH) */}
              {showBranches && (
                <div className="input-box" style={{ gridColumn: '1 / -1' }}>
                  <div className="details-container">
                    <span className="details">Branches</span>
                    <span className="required">*</span>
                  </div>
                  
                  <CInputGroup>
                    <CInputGroupText className="input-icon">
                      <CIcon icon={cilBuilding} />
                    </CInputGroupText>
                    <CFormSelect
                      name="branches"
                      value=""
                      onChange={handleBranchChange}
                      className={errors.branches ? 'is-invalid' : ''}
                    >
                      <option value="">Select a branch to add</option>
                      {branches.map((b) => {
                        const bid = b._id || b.id;
                        const isSelected = formData.branches.includes(bid);
                        return (
                          <option key={bid} value={bid} disabled={isSelected}>
                            {b.name} {b.city ? `— ${b.city}` : ''} {isSelected ? '(Added)' : ''}
                          </option>
                        );
                      })}
                    </CFormSelect>
                  </CInputGroup>
                  {errors.branches && <p className="error">{errors.branches}</p>}

                  {formData.branches.length > 0 && (
                    <div className="mt-2 d-flex flex-wrap gap-2">
                      {getSelectedBranchNames().map((name, index) => {
                        const branchId = formData.branches[index];
                        return (
                          <span
                            key={branchId}
                            className="badge bg-light text-dark border d-flex align-items-center py-2 px-3"
                            style={{ fontSize: '13px', borderRadius: '4px' }}
                          >
                            {name}
                            <CButton
                              color="link"
                              size="sm"
                              className="p-0 ms-2 text-danger shadow-none"
                              onClick={() => removeBranch(branchId)}
                              title="Remove branch"
                            >
                              <CIcon icon={cilXCircle} size="sm" />
                            </CButton>
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* Subdealers (shown for SUBDEALER and ALL/BOTH) */}
              {showSubdealers && (
                <div className="input-box" style={{ gridColumn: '1 / -1' }}>
                  <div className="details-container">
                    <span className="details">Subdealers</span>
                    <span className="required">*</span>
                  </div>
                  
                  <CInputGroup>
                    <CInputGroupText className="input-icon">
                      <CIcon icon={cilPeople} />
                    </CInputGroupText>
                    <CFormSelect
                      name="subdealers"
                      value=""
                      onChange={handleSubdealerChange}
                      className={errors.subdealers ? 'is-invalid' : ''}
                    >
                      <option value="">Select a subdealer to add</option>
                      {subdealers.map((s) => {
                        const sid = s._id || s.id;
                        const isSelected = formData.subdealers.includes(sid);
                        return (
                          <option key={sid} value={sid} disabled={isSelected}>
                            {s.name} {isSelected ? '(Added)' : ''}
                          </option>
                        );
                      })}
                    </CFormSelect>
                  </CInputGroup>
                  {errors.subdealers && <p className="error">{errors.subdealers}</p>}

                  {formData.subdealers.length > 0 && (
                    <div className="mt-2 d-flex flex-wrap gap-2">
                      {getSelectedSubdealerNames().map((name, index) => {
                        const subId = formData.subdealers[index];
                        return (
                          <span
                            key={subId}
                            className="badge bg-light text-dark border d-flex align-items-center py-2 px-3"
                            style={{ fontSize: '13px', borderRadius: '4px' }}
                          >
                            {name}
                            <CButton
                              color="link"
                              size="sm"
                              className="p-0 ms-2 text-danger shadow-none"
                              onClick={() => removeSubdealer(subId)}
                              title="Remove subdealer"
                            >
                              <CIcon icon={cilXCircle} size="sm" />
                            </CButton>
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* Godowns (shown for GODOWN and ALL/BOTH) */}
              {showGodowns && (
                <div className="input-box" style={{ gridColumn: '1 / -1' }}>
                  <div className="details-container">
                    <span className="details">Godowns</span>
                    <span className="required">*</span>
                  </div>
                  
                  <CInputGroup>
                    <CInputGroupText className="input-icon">
                      <CIcon icon={cilBuilding} />
                    </CInputGroupText>
                    <CFormSelect
                      name="godowns"
                      value=""
                      onChange={handleGodownChange}
                      className={errors.godowns ? 'is-invalid' : ''}
                    >
                      <option value="">Select a godown to add</option>
                      {godowns.map((g) => {
                        const gid = g._id || g.id;
                        const isSelected = formData.godowns.includes(gid);
                        return (
                          <option key={gid} value={gid} disabled={isSelected}>
                            {g.name} {isSelected ? '(Added)' : ''}
                          </option>
                        );
                      })}
                    </CFormSelect>
                  </CInputGroup>
                  {errors.godowns && <p className="error">{errors.godowns}</p>}

                  {formData.godowns.length > 0 && (
                    <div className="mt-2 d-flex flex-wrap gap-2">
                      {getSelectedGodownNames().map((name, index) => {
                        const godownId = formData.godowns[index];
                        return (
                          <span
                            key={godownId}
                            className="badge bg-light text-dark border d-flex align-items-center py-2 px-3"
                            style={{ fontSize: '13px', borderRadius: '4px' }}
                          >
                            {name}
                            <CButton
                              color="link"
                              size="sm"
                              className="p-0 ms-2 text-danger shadow-none"
                              onClick={() => removeGodown(godownId)}
                              title="Remove godown"
                            >
                              <CIcon icon={cilXCircle} size="sm" />
                            </CButton>
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* Status */}
              <div className="input-box">
                <span className="details">Is active?</span>
                <CFormSwitch
                  className="custom-switch-toggle"
                  name="status"
                  label={formData.status === 'ACTIVE' ? 'true' : 'false'}
                  checked={formData.status === 'ACTIVE'}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      status: e.target.checked ? 'ACTIVE' : 'INACTIVE'
                    }))
                  }
                />
              </div>
            </div>

            <FormButtons onCancel={handleCancel} />
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddStockAuditor;