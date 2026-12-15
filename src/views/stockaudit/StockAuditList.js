import '../../css/table.css';
import {
  React,
  useState,
  useEffect,
  Link,
  Menu,
  MenuItem,
  showError,
  showSuccess,
  axiosInstance
} from '../../utils/tableImports';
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
  CAlert,
  CNav,
  CNavItem,
  CNavLink
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import {
  cilCheck,
  cilX,
  cilImage,
  cilWarning,
  cilCloudDownload,
  cilPlus,
  cilHistory,
  cilMediaRecord
} from '@coreui/icons';
import { useRef } from 'react';

const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];
const DEFAULT_LIMIT = 20;

const AUDIT_STATUSES = ['QUERY', 'MATCHED_APPROVED', 'MANUALLY_APPROVED', 'REJECTED'];

// Helper: secure image with Auth token
const AuthImage = ({ src, alt, style, onClick, className }) => {
  const [blobUrl, setBlobUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    let objectUrl = null;

    const fetchImage = async () => {
      if (!src) return;
      setLoading(true);
      try {
        const response = await axiosInstance.get(src, { responseType: 'blob' });
        if (isMounted) {
          objectUrl = URL.createObjectURL(response.data);
          setBlobUrl(objectUrl);
        }
      } catch (err) {
        console.error('Failed to load secure image', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchImage();

    return () => {
      isMounted = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [src]);

  if (loading)
    return (
      <div
        className="bg-light d-flex align-items-center justify-content-center text-muted small"
        style={{ ...style, border: '1px solid #ddd' }}
      >
        Loading...
      </div>
    );
  if (!blobUrl)
    return (
      <div
        className="bg-light d-flex align-items-center justify-content-center text-muted"
        style={{ ...style, border: '1px solid #ddd' }}
      >
        <CIcon icon={cilImage} />
      </div>
    );

  return <img src={blobUrl} alt={alt} style={style} onClick={onClick} className={className} />;
};

// Helper: session label
const sessionLabel = (s) => {
  if (!s) return '—';
  const start = s.startedAt ? new Date(s.startedAt).toLocaleDateString() : '';
  const end = s.completedAt ? new Date(s.completedAt).toLocaleDateString() : 'Active';
  return `Audit #${s.auditNumber} – ${start} to ${end}`;
};

const StockAuditList = () => {
  const [activeTab, setActiveTab] = useState('aud'); // 'aud', 'q', 'all'
  const [activeStatusTab, setActiveStatusTab] = useState('all');

  const [loading, setLoading] = useState(false);

  // Summary
  const [summaryData, setSummaryData] = useState(null);

  // Auditors
  const [auditorsData, setAuditorsData] = useState([]);
  const [auditorPagination, setAuditorPagination] = useState({ page: 1, limit: 10, totalCount: 0, totalPages: 1 });

  // Scans
  const [scansData, setScansData] = useState([]);
  const [scanPagination, setScanPagination] = useState({ page: 1, limit: 10, totalCount: 0, totalPages: 1 });

  // Remaining
  const [remainingData, setRemainingData] = useState([]);
  const [remainingPagination, setRemainingPagination] = useState({ page: 1, limit: 10, totalCount: 0, totalPages: 1 });
  const [remainingSummary, setRemainingSummary] = useState(null);
  const [remainingSearch, setRemainingSearch] = useState('');
  const [remainingAuditorInfo, setRemainingAuditorInfo] = useState(null);

  // Export (remaining)
  const [exporting, setExporting] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportEntityType, setExportEntityType] = useState('branch');
  const [exportBranchId, setExportBranchId] = useState('');
  const [exportSubdealerId, setExportSubdealerId] = useState('');
  const [exportError, setExportError] = useState(null);

  // Export (scans)
  const [showScanExportModal, setShowScanExportModal] = useState(false);
  const [scanExportStatus, setScanExportStatus] = useState('QUERY');
  const [scanExporting, setScanExporting] = useState(false);
  const [scanExportError, setScanExportError] = useState(null);

  // Search
  const [searchTerm, setSearchTerm] = useState('');
  const searchTimer = useRef(null);

  // Drill-down
  const [selectedAuditor, setSelectedAuditor] = useState(null);

  // Review modal
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewData, setReviewData] = useState(null);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [manualChassis, setManualChassis] = useState('');
  const [remarks, setRemarks] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');
  const [selectedCandidate, setSelectedCandidate] = useState('');
  const [reviewAction, setReviewAction] = useState('APPROVE');
  const [actionError, setActionError] = useState(null);

  // ===== SESSION STATE =====
  const [currentSession, setCurrentSession] = useState(null); // session object or null
  const [sessionSelectorValue, setSessionSelectorValue] = useState('current'); // 'current' | batchId | 'all'
  const [sessionOptions, setSessionOptions] = useState([]); // [{_id, batchId, auditNumber, startedAt, completedAt, status, summary}]
  const [sessionsLoading, setSessionsLoading] = useState(false);

  // Start/Complete session
  const [showStartSessionModal, setShowStartSessionModal] = useState(false);
  const [startSessionTargets, setStartSessionTargets] = useState([]); // auditor objects
  const [startSessionLoading, setStartSessionLoading] = useState(false);
  const [startSessionResult, setStartSessionResult] = useState(null);
  const [startSessionError, setStartSessionError] = useState(null);

  const [completeSessionLoadingId, setCompleteSessionLoadingId] = useState(null);

  // Bulk selection
  const [selectedAuditorIds, setSelectedAuditorIds] = useState([]);

  // Session history modal
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [historyAuditor, setHistoryAuditor] = useState(null);
  const [historySessions, setHistorySessions] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);

  // ===== HELPERS =====
  const getSessionIdParam = () => {
    if (sessionSelectorValue === 'current') return undefined;
    if (sessionSelectorValue === 'all') return 'all';
    return sessionSelectorValue;
  };

  // ===== INITIAL LOAD =====
  useEffect(() => {
    setSearchTerm('');
    setRemainingSearch('');
    if (activeTab === 'aud') {
      setAuditorPagination(p => ({ ...p, page: 1 }));
      fetchSummary();
      fetchAuditors(1, auditorPagination.limit, '');
    } else {
      setScanPagination(p => ({ ...p, page: 1 }));
      setRemainingPagination(p => ({ ...p, page: 1 }));
      if (activeStatusTab === 'not_submitted') {
        fetchRemainingVehicles(1, remainingPagination.limit, '', selectedAuditor?.auditorId);
      } else {
        fetchScans(1, scanPagination.limit, '', selectedAuditor?.auditorId);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, activeStatusTab]);

  // Fetch session list when auditor selected
  useEffect(() => {
    if (selectedAuditor) {
      fetchSessionsForAuditor(selectedAuditor.auditorId);
    } else {
      setSessionOptions([]);
      setCurrentSession(null);
      setSessionSelectorValue('current');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedAuditor]);

  // Debounced search
  useEffect(() => {
    if (searchTimer.current) clearTimeout(searchTimer.current);

    searchTimer.current = setTimeout(() => {
      if (activeTab === 'aud') {
        setAuditorPagination(p => ({ ...p, page: 1 }));
        fetchAuditors(1, auditorPagination.limit, searchTerm);
      } else if (activeStatusTab === 'not_submitted') {
        setRemainingPagination(p => ({ ...p, page: 1 }));
        fetchRemainingVehicles(1, remainingPagination.limit, searchTerm, selectedAuditor?.auditorId);
      } else {
        setScanPagination(p => ({ ...p, page: 1 }));
        fetchScans(1, scanPagination.limit, searchTerm, selectedAuditor?.auditorId);
      }
    }, 500);

    return () => clearTimeout(searchTimer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm]);

  // Refetch when session selector changes
  useEffect(() => {
    if (!selectedAuditor) return;
    if (activeStatusTab === 'not_submitted') {
      setRemainingPagination(p => ({ ...p, page: 1 }));
      fetchRemainingVehicles(1, remainingPagination.limit, searchTerm, selectedAuditor?.auditorId);
    } else {
      setScanPagination(p => ({ ...p, page: 1 }));
      fetchScans(1, scanPagination.limit, searchTerm, selectedAuditor?.auditorId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionSelectorValue]);

  // ===== PAGINATION HANDLERS =====
  const handleAuditorPageChange = (newPage) => {
    if (newPage < 1 || newPage > auditorPagination.totalPages) return;
    setAuditorPagination(p => ({ ...p, page: newPage }));
    fetchAuditors(newPage, auditorPagination.limit, searchTerm);
  };

  const handleScanPageChange = (newPage) => {
    if (newPage < 1 || newPage > scanPagination.totalPages) return;
    setScanPagination(p => ({ ...p, page: newPage }));
    fetchScans(newPage, scanPagination.limit, searchTerm, selectedAuditor?.auditorId);
  };

  const handleRemainingPageChange = (newPage) => {
    if (newPage < 1 || newPage > remainingPagination.totalPages) return;
    setRemainingPagination(p => ({ ...p, page: newPage }));
    fetchRemainingVehicles(newPage, remainingPagination.limit, searchTerm, selectedAuditor?.auditorId);
  };

  const handleAuditorLimitChange = (e) => {
    const limit = parseInt(e.target.value, 10);
    setAuditorPagination(p => ({ ...p, limit, page: 1 }));
    fetchAuditors(1, limit, searchTerm);
  };

  const handleScanLimitChange = (e) => {
    const limit = parseInt(e.target.value, 10);
    setScanPagination(p => ({ ...p, limit, page: 1 }));
    fetchScans(1, limit, searchTerm, selectedAuditor?.auditorId);
  };

  const handleRemainingLimitChange = (e) => {
    const limit = parseInt(e.target.value, 10);
    setRemainingPagination(p => ({ ...p, limit, page: 1 }));
    fetchRemainingVehicles(1, limit, searchTerm, selectedAuditor?.auditorId);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSelectedAuditor(null);
    setSelectedCandidate('');
    setActiveStatusTab('all');
    setSessionSelectorValue('current');
    setSelectedAuditorIds([]);
  };

  const handleStatusTabChange = (status) => {
    setActiveStatusTab(status);
    setScanPagination(p => ({ ...p, page: 1 }));
    setRemainingPagination(p => ({ ...p, page: 1 }));
    setSearchTerm('');
  };

  // ===== API CALLS =====
  const fetchSummary = async () => {
    try {
      const res = await axiosInstance.get('/chassis-audit/summary');
      setSummaryData(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchAuditors = async (page, limit, search) => {
    try {
      setLoading(true);
      const res = await axiosInstance.get('/chassis-audit/by-stock-auditor', {
        params: { page, limit, search }
      });
      setAuditorsData(res.data.data || []);
      setAuditorPagination({
        page: res.data.pagination?.page || 1,
        limit: res.data.pagination?.limit || limit,
        totalCount: res.data.pagination?.total || 0,
        totalPages: res.data.pagination?.totalPages || 1
      });
    } catch (err) {
      showError('Failed to fetch auditors');
    } finally {
      setLoading(false);
    }
  };

  const fetchScans = async (page, limit, search, overrideAuditorId = null) => {
    try {
      setLoading(true);
      let url = '/chassis-audit/scans';

      const params = { page, limit, search };

      if (activeTab === 'q') {
        params.auditStatus = 'QUERY';
      } else if (activeStatusTab !== 'all' && activeStatusTab !== 'not_submitted') {
        params.auditStatus = activeStatusTab;
      }

      const targetAuditorId = overrideAuditorId || selectedAuditor?.auditorId;
      if (targetAuditorId) {
        params.auditorId = targetAuditorId;
      }

      const sid = getSessionIdParam();
      if (sid !== undefined) {
        params.sessionId = sid;
      }

      const res = await axiosInstance.get(url, { params });
      setScansData(res.data.data || []);
      setScanPagination({
        page: res.data.pagination?.page || 1,
        limit: res.data.pagination?.limit || limit,
        totalCount: res.data.pagination?.total || 0,
        totalPages: res.data.pagination?.totalPages || 1
      });
    } catch (err) {
      showError('Failed to fetch scans');
    } finally {
      setLoading(false);
    }
  };

  const fetchRemainingVehicles = async (page, limit, search, overrideAuditorId = null) => {
    try {
      setLoading(true);
      const params = { page, limit, search };

      const targetAuditorId = overrideAuditorId || selectedAuditor?.auditorId;
      if (targetAuditorId) {
        params.auditorId = targetAuditorId;
      }

      const sid = getSessionIdParam();
      if (sid !== undefined) {
        params.sessionId = sid;
      }

      const res = await axiosInstance.get('/chassis-audit/scans/remaining-vehicles', { params });

      const responseData = res.data.data || [];
      const responsePagination = res.data.pagination || {};

      setRemainingData(responseData);
      setRemainingSummary(res.data.summary || null);
      setRemainingAuditorInfo(res.data.auditor || null);
      setRemainingPagination({
        page: responsePagination.page || 1,
        limit: responsePagination.limit || limit,
        totalCount: responsePagination.total || 0,
        totalPages: responsePagination.totalPages || 1
      });
    } catch (err) {
      showError('Failed to fetch remaining vehicles');
      setRemainingData([]);
      setRemainingAuditorInfo(null);
    } finally {
      setLoading(false);
    }
  };

  // Fetch sessions for an auditor
  const fetchSessionsForAuditor = async (auditorId, forHistory = false) => {
    try {
      if (forHistory) setHistoryLoading(true);
      else setSessionsLoading(true);

      const res = await axiosInstance.get('/chassis-audit/sessions', {
        params: { auditorId }
      });
      const sessions = res.data.data || [];

      if (forHistory) {
        setHistorySessions(sessions);
      } else {
        setSessionOptions(sessions);
        const active = sessions.find(s => s.status === 'ACTIVE') || null;
        setCurrentSession(active);
        // If active exists and selector is 'current', we're good.
        // If no active and selector is 'current', switch to 'all' automatically? Keep 'current' to show zeros.
      }
    } catch (err) {
      // 404/400 may occur for auditors with no sessions – treat as empty
      const status = err.response?.status;
      if (status !== 400 && status !== 404) {
        showError(forHistory ? 'Failed to load session history' : 'Failed to load sessions');
      }
      if (forHistory) setHistorySessions([]);
      else {
        setSessionOptions([]);
        setCurrentSession(null);
      }
    } finally {
      if (forHistory) setHistoryLoading(false);
      else setSessionsLoading(false);
    }
  };

  // Start session (single or bulk)
  const openStartSessionModal = (auditors) => {
    setStartSessionTargets(auditors);
    setStartSessionResult(null);
    setStartSessionError(null);
    setShowStartSessionModal(true);
  };

  const handleStartSession = async () => {
    try {
      setStartSessionLoading(true);
      setStartSessionError(null);
      setStartSessionResult(null);

      const ids = startSessionTargets.map(a => a.auditorId);
      const payload = ids.length === 1 ? { auditorId: ids[0] } : { auditorIds: ids };

      const res = await axiosInstance.post('/chassis-audit/sessions/start', payload);
      setStartSessionResult(res.data);

      showSuccess(res.data.message || 'Session started');

      // Refresh auditors list and current sessions
      fetchAuditors(auditorPagination.page, auditorPagination.limit, searchTerm);
      if (selectedAuditor) {
        fetchSessionsForAuditor(selectedAuditor.auditorId);
      }
      // Clear bulk selection
      setSelectedAuditorIds([]);
    } catch (err) {
      const data = err.response?.data;
      setStartSessionError({
        message: data?.message || err.message || 'Failed to start session',
        detail: data?.error || data?.detail || null,
        code: data?.code || null
      });
    } finally {
      setStartSessionLoading(false);
    }
  };

  const handleCompleteSession = async (auditor) => {
    if (!auditor?.activeSessionId) {
      showError('This auditor has no active session to complete.');
      return;
    }
    try {
      setCompleteSessionLoadingId(auditor.auditorId);
      const res = await axiosInstance.post('/chassis-audit/sessions/complete', {
        auditorId: auditor.auditorId
      });
      showSuccess(res.data.message || 'Session completed');
      fetchAuditors(auditorPagination.page, auditorPagination.limit, searchTerm);
      if (selectedAuditor) fetchSessionsForAuditor(selectedAuditor.auditorId);
    } catch (err) {
      const data = err.response?.data;
      showError(data?.message || 'Failed to complete session');
    } finally {
      setCompleteSessionLoadingId(null);
    }
  };

  // Export (remaining)
  const handleOpenExportModal = () => {
    const branchesList = remainingAuditorInfo?.branches || [];
    const subdealersList = remainingAuditorInfo?.subdealers || [];

    let defaultType = 'branch';
    if (branchesList.length === 0 && subdealersList.length > 0) {
      defaultType = 'subdealer';
    }

    setExportEntityType(defaultType);
    setExportBranchId(branchesList[0]?._id || branchesList[0]?.id || '');
    setExportSubdealerId(subdealersList[0]?._id || subdealersList[0]?.id || '');
    setExportError(null);
    setShowExportModal(true);
  };

  const handleExportRemaining = async () => {
    try {
      setExporting(true);
      setExportError(null);

      const params = {};
      const targetAuditorId = selectedAuditor?.auditorId;
      if (targetAuditorId) params.auditorId = targetAuditorId;

      const sid = getSessionIdParam();
      if (sid !== undefined) params.sessionId = sid;

      if (exportEntityType === 'branch') {
        if (!exportBranchId) {
          setExportError({ message: 'Please select a branch' });
          setExporting(false);
          return;
        }
        params.branchId = exportBranchId;
      } else {
        if (!exportSubdealerId) {
          setExportError({ message: 'Please select a subdealer' });
          setExporting(false);
          return;
        }
        params.subdealerId = exportSubdealerId;
      }

      const res = await axiosInstance.get('/chassis-audit/remaining-vehicles/export', {
        params,
        responseType: 'blob'
      });

      const disposition = res.headers?.['content-disposition'];
      let filename = `remaining-vehicles-${new Date().toISOString().slice(0, 10)}.xlsx`;
      if (disposition) {
        const match = disposition.match(/filename\*?=(?:UTF-8'')?"?([^";]+)"?/i);
        if (match?.[1]) filename = decodeURIComponent(match[1]);
      }

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      showSuccess('Export downloaded successfully');
      setShowExportModal(false);
    } catch (err) {
      const errorData = err.response?.data;

      if (errorData instanceof Blob) {
        try {
          const text = await errorData.text();
          const parsed = JSON.parse(text);
          setExportError({
            message: parsed.message || 'Export failed',
            detail: parsed.error || parsed.detail || null,
            code: parsed.code || null
          });
        } catch (parseErr) {
          setExportError({ message: 'Export failed. Please try again.' });
        }
      } else if (errorData && typeof errorData === 'object') {
        setExportError({
          message: errorData.message || 'Export failed',
          detail: errorData.error || errorData.detail || null,
          code: errorData.code || null
        });
      } else {
        setExportError({ message: err.message || 'Export failed' });
      }
    } finally {
      setExporting(false);
    }
  };

  // Export (scans)
  const handleOpenScanExportModal = () => {
    if (AUDIT_STATUSES.includes(activeStatusTab)) {
      setScanExportStatus(activeStatusTab);
    } else {
      setScanExportStatus('QUERY');
    }
    setScanExportError(null);
    setShowScanExportModal(true);
  };

  const handleExportScans = async () => {
    try {
      setScanExporting(true);
      setScanExportError(null);

      if (!scanExportStatus) {
        setScanExportError({ message: 'Please select an audit status' });
        setScanExporting(false);
        return;
      }

      const params = { auditStatus: scanExportStatus };

      const targetAuditorId = selectedAuditor?.auditorId;
      if (targetAuditorId) params.auditorId = targetAuditorId;

      const sid = getSessionIdParam();
      if (sid !== undefined) params.sessionId = sid;

      const res = await axiosInstance.get('/chassis-audit/scans/auditor-export', {
        params,
        responseType: 'blob'
      });

      const disposition = res.headers?.['content-disposition'];
      let filename = `scans-${scanExportStatus.toLowerCase()}-${new Date().toISOString().slice(0, 10)}.xlsx`;
      if (disposition) {
        const match = disposition.match(/filename\*?=(?:UTF-8'')?"?([^";]+)"?/i);
        if (match?.[1]) filename = decodeURIComponent(match[1]);
      }

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      showSuccess('Export downloaded successfully');
      setShowScanExportModal(false);
    } catch (err) {
      const errorData = err.response?.data;
      if (errorData instanceof Blob) {
        try {
          const text = await errorData.text();
          const parsed = JSON.parse(text);
          setScanExportError({
            message: parsed.message || 'Export failed',
            detail: parsed.error || parsed.detail || null,
            code: parsed.code || null
          });
        } catch (parseErr) {
          setScanExportError({ message: 'Export failed. Please try again.' });
        }
      } else if (errorData && typeof errorData === 'object') {
        setScanExportError({
          message: errorData.message || 'Export failed',
          detail: errorData.error || errorData.detail || null,
          code: errorData.code || null
        });
      } else {
        setScanExportError({ message: err.message || 'Export failed' });
      }
    } finally {
      setScanExporting(false);
    }
  };

  // Drill-down
  const handleDrillDown = async (auditor) => {
    setSelectedAuditor(auditor);
    setActiveTab('all');
    setActiveStatusTab('all');
    setSearchTerm('');
    setSessionSelectorValue('current');
    setScanPagination(p => ({ ...p, page: 1 }));
    setRemainingPagination(p => ({ ...p, page: 1 }));

    fetchScans(1, scanPagination.limit, '', auditor.auditorId);
  };

  // Review
  const openReview = async (scanId) => {
    setShowReviewModal(true);
    setReviewLoading(true);
    setReviewData(null);
    setManualChassis('');
    setRemarks('');
    setRejectionReason('');
    setSelectedCandidate('');
    setReviewAction('APPROVE');
    setActionError(null);

    try {
      const res = await axiosInstance.get(`/chassis-audit/scans/${scanId}`);
      setReviewData(res.data.data);
      if (res.data.data.candidateVehicles?.length === 1) {
        setSelectedCandidate(res.data.data.candidateVehicles[0].vehicle);
      }
    } catch (err) {
      showError('Failed to load scan details');
      setShowReviewModal(false);
    } finally {
      setReviewLoading(false);
    }
  };

  const handleActionSubmit = async () => {
    setActionError(null);

    try {
      const payload = { action: reviewAction };

      if (reviewAction === 'APPROVE') {
        payload.remarks = remarks;
        if (selectedCandidate) payload.vehicleId = selectedCandidate;
        if (manualChassis) payload.chassisNumber = manualChassis;
      } else {
        if (!rejectionReason || rejectionReason.length < 3) {
          setActionError({ message: 'Rejection reason is required and must be at least 3 characters.' });
          return;
        }
        payload.reason = rejectionReason;
      }

      await axiosInstance.put(`/chassis-audit/scans/${reviewData._id}/manual-match`, payload);
      showSuccess(`Scan ${reviewAction === 'APPROVE' ? 'approved' : 'rejected'} successfully`);
      setShowReviewModal(false);

      if (activeStatusTab === 'not_submitted') {
        fetchRemainingVehicles(remainingPagination.page, remainingPagination.limit, searchTerm, selectedAuditor?.auditorId);
      } else if (activeTab === 'q' || activeTab === 'all') {
        fetchScans(scanPagination.page, scanPagination.limit, searchTerm, selectedAuditor?.auditorId);
      } else {
        fetchAuditors(auditorPagination.page, auditorPagination.limit, searchTerm);
      }
    } catch (err) {
      const errorResponse = err.response?.data;
      if (errorResponse) setActionError(errorResponse);
      else setActionError({ message: err.message || 'Action failed' });
    }
  };

  // Bulk selection
  const toggleAuditorSelection = (auditorId) => {
    setSelectedAuditorIds(prev =>
      prev.includes(auditorId) ? prev.filter(id => id !== auditorId) : [...prev, auditorId]
    );
  };

  const toggleSelectAll = () => {
    if (selectedAuditorIds.length === auditorsData.length) {
      setSelectedAuditorIds([]);
    } else {
      setSelectedAuditorIds(auditorsData.map(a => a.auditorId));
    }
  };

  const openBulkStartSession = () => {
    const targets = auditorsData.filter(a => selectedAuditorIds.includes(a.auditorId));
    if (targets.length === 0) return;
    openStartSessionModal(targets);
  };

  // History modal
  const openHistoryModal = (auditor) => {
    setHistoryAuditor(auditor);
    setShowHistoryModal(true);
    fetchSessionsForAuditor(auditor.auditorId, true);
  };

  // ===== UI COMPONENTS =====
  const StatusBadge = ({ status }) => {
    const color =
      status === 'MATCHED_APPROVED'
        ? 'success'
        : status === 'MANUALLY_APPROVED'
        ? 'info'
        : status === 'REJECTED'
        ? 'danger'
        : 'warning';
    return <CBadge color={color}>{status?.replace(/_/g, ' ')}</CBadge>;
  };

  const SessionStatusBadge = ({ auditor }) => {
    if (!auditor.activeSessionId) {
      return <CBadge color="secondary">No active session</CBadge>;
    }
    return <CBadge color="success">Active session</CBadge>;
  };

  const StatCard = ({ label, value }) => (
    <div className="col-md-3 mb-3">
      <CCard className="text-center shadow-sm">
        <CCardBody className="p-3">
          <div className="text-muted small">{label}</div>
          <h3 className="mb-0 fw-bold">{value ?? 0}</h3>
        </CCardBody>
      </CCard>
    </div>
  );

  // ===== RENDER VIEWS =====
  const renderDashboard = () => (
    <div className="row mb-4">
      {summaryData && (
        <>
          <StatCard label="Total Photos" value={summaryData.total} />
          <StatCard label="Matched Approved" value={summaryData.matchedApproved} />
          <StatCard label="Manually Approved" value={summaryData.manuallyApproved} />
          <StatCard label="QUERY" value={summaryData.query} />
        </>
      )}
    </div>
  );

  const renderAuditorsTable = () => (
    <CTable striped bordered hover responsive>
      <CTableHead>
        <CTableRow>
          <CTableHeaderCell style={{ width: 40 }}>
            <input
              type="checkbox"
              checked={auditorsData.length > 0 && selectedAuditorIds.length === auditorsData.length}
              onChange={toggleSelectAll}
            />
          </CTableHeaderCell>
          <CTableHeaderCell>Auditor</CTableHeaderCell>
          <CTableHeaderCell>Type</CTableHeaderCell>
          <CTableHeaderCell>Session</CTableHeaderCell>
          <CTableHeaderCell>Assigned Locations</CTableHeaderCell>
          <CTableHeaderCell>Stock</CTableHeaderCell>
          <CTableHeaderCell>Photos</CTableHeaderCell>
          <CTableHeaderCell>Matched</CTableHeaderCell>
          <CTableHeaderCell>Manual</CTableHeaderCell>
          <CTableHeaderCell>QUERY</CTableHeaderCell>
          <CTableHeaderCell>Rejected</CTableHeaderCell>
          <CTableHeaderCell>Completion %</CTableHeaderCell>
          <CTableHeaderCell>Actions</CTableHeaderCell>
        </CTableRow>
      </CTableHead>
      <CTableBody>
        {auditorsData.length === 0 && (
          <CTableRow>
            <CTableDataCell colSpan="13" className="text-center">
              No auditors found
            </CTableDataCell>
          </CTableRow>
        )}
        {auditorsData.map((aud) => (
          <CTableRow key={aud.auditorId}>
            <CTableDataCell>
              <input
                type="checkbox"
                checked={selectedAuditorIds.includes(aud.auditorId)}
                onChange={() => toggleAuditorSelection(aud.auditorId)}
              />
            </CTableDataCell>
            <CTableDataCell style={{ cursor: 'pointer' }} onClick={() => handleDrillDown(aud)}>
              <div className="fw-bold">{aud.name}</div>
              <small className="text-muted">{aud.userId}</small>
            </CTableDataCell>
            <CTableDataCell>{aud.assignmentType}</CTableDataCell>
            <CTableDataCell>
              <SessionStatusBadge auditor={aud} />
            </CTableDataCell>
            <CTableDataCell>{aud.assignedLocationNames?.join(', ')}</CTableDataCell>
            <CTableDataCell>{aud.summary?.totalStock ?? 0}</CTableDataCell>
            <CTableDataCell>{aud.summary?.photographsSubmitted ?? 0}</CTableDataCell>
            <CTableDataCell>{aud.summary?.matchedApproved ?? 0}</CTableDataCell>
            <CTableDataCell>{aud.summary?.manuallyApproved ?? 0}</CTableDataCell>
            <CTableDataCell>{aud.summary?.query ?? 0}</CTableDataCell>
            <CTableDataCell>{aud.summary?.rejected ?? 0}</CTableDataCell>
            <CTableDataCell>{aud.summary?.completionPercentage ?? 0}%</CTableDataCell>
            <CTableDataCell>
              <div className="d-flex gap-1 flex-wrap">
                <CButton
                  size="sm"
                  color="primary"
                  onClick={(e) => {
                    e.stopPropagation();
                    openStartSessionModal([aud]);
                  }}
                >
                  <CIcon icon={cilPlus} className="me-1" />
                  Start
                </CButton>
                {aud.activeSessionId && (
                  <CButton
                    size="sm"
                    color="warning"
                    disabled={completeSessionLoadingId === aud.auditorId}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCompleteSession(aud);
                    }}
                  >
                    {completeSessionLoadingId === aud.auditorId ? (
                      <CSpinner size="sm" />
                    ) : (
                      'Complete'
                    )}
                  </CButton>
                )}
                <CButton
                  size="sm"
                  color="secondary"
                  onClick={(e) => {
                    e.stopPropagation();
                    openHistoryModal(aud);
                  }}
                >
                  <CIcon icon={cilHistory} className="me-1" />
                  History
                </CButton>
              </div>
            </CTableDataCell>
          </CTableRow>
        ))}
      </CTableBody>
    </CTable>
  );

  const renderScansTable = () => (
    <CTable striped bordered hover responsive>
      <CTableHead>
        <CTableRow>
          <CTableHeaderCell>Photo</CTableHeaderCell>
          <CTableHeaderCell>Status</CTableHeaderCell>
          <CTableHeaderCell>Uploaded</CTableHeaderCell>
          <CTableHeaderCell>Chassis</CTableHeaderCell>
          <CTableHeaderCell>Match</CTableHeaderCell>
          <CTableHeaderCell>Vehicle</CTableHeaderCell>
          <CTableHeaderCell>Auditor</CTableHeaderCell>
          <CTableHeaderCell>Remarks</CTableHeaderCell>
          <CTableHeaderCell>Action</CTableHeaderCell>
        </CTableRow>
      </CTableHead>
      <CTableBody>
        {scansData.length === 0 && (
          <CTableRow>
            <CTableDataCell colSpan="9" className="text-center">
              No scans found
            </CTableDataCell>
          </CTableRow>
        )}
        {scansData.map((scan) => (
          <CTableRow key={scan._id}>
            <CTableDataCell>
              <AuthImage
                src={`/chassis-audit/scans/${scan._id}/image`}
                alt="Chassis"
                style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 6, cursor: 'pointer' }}
                onClick={() => openReview(scan._id)}
              />
            </CTableDataCell>
            <CTableDataCell>
              <StatusBadge status={scan.auditStatus} />
            </CTableDataCell>
            <CTableDataCell>
              {new Date(scan.uploadedAt).toLocaleDateString()}
              <div className="small text-muted">#{scan.auditNumber}</div>
            </CTableDataCell>
            <CTableDataCell>
              <code>{scan.ocrChassisNumber || '—'}</code>
            </CTableDataCell>
            <CTableDataCell>
              {scan.matchType || 'NONE'}
              <div className="small text-muted">{scan.matchedDigits || 0} chars</div>
            </CTableDataCell>
            <CTableDataCell>
              {scan.matchedVehicle ? (
                <>
                  <div>{scan.matchedVehicle.chassisNumber}</div>
                  <small className="text-muted">{scan.matchedVehicle.modelName}</small>
                </>
              ) : (
                '—'
              )}
            </CTableDataCell>
            <CTableDataCell>{scan.uploadedBy?.name || '—'}</CTableDataCell>
            <CTableDataCell>
              {scan.queryRemarks?.length > 0 ? (
                <ul className="mb-0 ps-3 text-warning small">
                  {scan.queryRemarks.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              ) : scan.rejectionReason ? (
                <span className="text-danger small">{scan.rejectionReason}</span>
              ) : (
                '—'
              )}
            </CTableDataCell>
            <CTableDataCell>
              <CButton
                size="sm"
                color={scan.auditStatus === 'QUERY' ? 'primary' : 'secondary'}
                onClick={() => openReview(scan._id)}
              >
                {scan.auditStatus === 'QUERY' ? 'Review' : 'View'}
              </CButton>
            </CTableDataCell>
          </CTableRow>
        ))}
      </CTableBody>
    </CTable>
  );

  const renderRemainingTable = () => (
    <CTable striped bordered hover responsive>
      <CTableHead>
        <CTableRow>
          <CTableHeaderCell>Chassis</CTableHeaderCell>
          <CTableHeaderCell>Model</CTableHeaderCell>
          <CTableHeaderCell>Type</CTableHeaderCell>
          <CTableHeaderCell>Color</CTableHeaderCell>
          <CTableHeaderCell>Status</CTableHeaderCell>
          <CTableHeaderCell>Location</CTableHeaderCell>
          <CTableHeaderCell>Inward Date</CTableHeaderCell>
          <CTableHeaderCell>Age (Days)</CTableHeaderCell>
          <CTableHeaderCell>Engine</CTableHeaderCell>
        </CTableRow>
      </CTableHead>
      <CTableBody>
        {remainingData.length === 0 && (
          <CTableRow>
            <CTableDataCell colSpan="9" className="text-center">
              {remainingSummary
                ? 'No un-audited vehicles found'
                : 'Select an auditor or load data to view remaining vehicles'}
            </CTableDataCell>
          </CTableRow>
        )}
        {remainingData.map((vehicle) => (
          <CTableRow key={vehicle.vehicleId}>
            <CTableDataCell>
              <code>{vehicle.chassisNumber}</code>
            </CTableDataCell>
            <CTableDataCell>{vehicle.modelName}</CTableDataCell>
            <CTableDataCell>{vehicle.type}</CTableDataCell>
            <CTableDataCell>{vehicle.color}</CTableDataCell>
            <CTableDataCell>
              <CBadge
                color={
                  vehicle.status === 'in_stock'
                    ? 'success'
                    : vehicle.status === 'booked'
                    ? 'warning'
                    : 'secondary'
                }
              >
                {vehicle.status}
              </CBadge>
            </CTableDataCell>
            <CTableDataCell>{vehicle.locationName}</CTableDataCell>
            <CTableDataCell>{new Date(vehicle.inwardDate).toLocaleDateString()}</CTableDataCell>
            <CTableDataCell>{vehicle.ageInDays}</CTableDataCell>
            <CTableDataCell>{vehicle.engineNumber || '—'}</CTableDataCell>
          </CTableRow>
        ))}
      </CTableBody>
    </CTable>
  );

  const isNotSubmittedTab = activeStatusTab === 'not_submitted';

  // Derived lists for export modal
  const exportBranches = remainingAuditorInfo?.branches || [];
  const exportSubdealers = remainingAuditorInfo?.subdealers || [];
  const hasBranches = exportBranches.length > 0;
  const hasSubdealers = exportSubdealers.length > 0;
  const onlySubdealers = !hasBranches && hasSubdealers;
  const onlyBranches = hasBranches && !hasSubdealers;

  // Session selector options
  const sessionSelectorOptions = [
    { value: 'current', label: currentSession ? `Current – Audit #${currentSession.auditNumber}` : 'Current session' },
    ...sessionOptions
      .filter(s => s.status === 'COMPLETED')
      .map(s => ({
        value: s.batchId,
        label: sessionLabel(s)
      })),
    { value: 'all', label: 'All sessions' }
  ];

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="title mb-0">Chassis Audit</h2>
        {selectedAuditor && (
          <CButton
            color="secondary"
            onClick={() => {
              setSelectedAuditor(null);
              setActiveTab('aud');
              setSessionSelectorValue('current');
            }}
          >
            ← Back to All Auditors
          </CButton>
        )}
      </div>

      <CNav variant="tabs" className="mb-4">
        <CNavItem>
          <CNavLink
            active={activeTab === 'aud'}
            onClick={() => handleTabChange('aud')}
            style={{ cursor: 'pointer' }}
          >
            Auditors
          </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink
            active={activeTab === 'q'}
            onClick={() => handleTabChange('q')}
            style={{ cursor: 'pointer' }}
          >
            QUERY Review
          </CNavLink>
        </CNavItem>
        <CNavItem>
          <CNavLink
            active={activeTab === 'all'}
            onClick={() => handleTabChange('all')}
            style={{ cursor: 'pointer' }}
          >
            All Scans
          </CNavLink>
        </CNavItem>
      </CNav>

      {activeTab === 'aud' && !selectedAuditor && (
        <>
          {renderDashboard()}

          {selectedAuditorIds.length > 0 && (
            <div className="d-flex align-items-center gap-2 mb-2 p-2 bg-light border rounded">
              <span className="small fw-bold">{selectedAuditorIds.length} selected</span>
              <CButton size="sm" color="primary" onClick={openBulkStartSession}>
                <CIcon icon={cilPlus} className="me-1" />
                Start new session (bulk)
              </CButton>
              <CButton size="sm" color="secondary" onClick={() => setSelectedAuditorIds([])}>
                Clear
              </CButton>
            </div>
          )}

          <CCard className="table-container">
            <CCardBody>
              <div className="d-flex justify-content-between mb-3">
                <div className="d-flex align-items-center">
                  <CFormLabel className="mb-0 me-2">Rows per page:</CFormLabel>
                  <CFormSelect
                    value={auditorPagination.limit}
                    onChange={handleAuditorLimitChange}
                    style={{ width: '80px' }}
                    size="sm"
                  >
                    {PAGE_SIZE_OPTIONS.map(option => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </CFormSelect>
                </div>
                <div className="d-flex align-items-center">
                  <CFormLabel className="mt-1 m-1">Search:</CFormLabel>
                  <CFormInput
                    type="text"
                    className="d-inline-block square-search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by name, ID..."
                    style={{ width: '250px' }}
                  />
                </div>
              </div>

              {loading ? (
                <div className="text-center py-4">
                  <CSpinner color="primary" />
                </div>
              ) : (
                renderAuditorsTable()
              )}

              {auditorPagination.totalPages > 1 && (
                <div className="d-flex justify-content-center mt-3 gap-2">
                  <CButton
                    disabled={auditorPagination.page === 1}
                    onClick={() => handleAuditorPageChange(auditorPagination.page - 1)}
                  >
                    Prev
                  </CButton>
                  <span className="mt-1">
                    Page {auditorPagination.page} of {auditorPagination.totalPages}
                  </span>
                  <CButton
                    disabled={auditorPagination.page === auditorPagination.totalPages}
                    onClick={() => handleAuditorPageChange(auditorPagination.page + 1)}
                  >
                    Next
                  </CButton>
                </div>
              )}
            </CCardBody>
          </CCard>
        </>
      )}

      {selectedAuditor && (
        <CCard className="mb-3 shadow-sm">
          <CCardBody>
            <div className="d-flex justify-content-between align-items-start flex-wrap gap-2">
              <div>
                <h4 className="mb-1">
                  {selectedAuditor.name}{' '}
                  <small className="text-muted">({selectedAuditor.userId})</small>
                </h4>
                <p className="mb-0 text-muted">Assigned to: {selectedAuditor.assignmentType}</p>
              </div>
              <div className="d-flex align-items-center gap-2">
                <SessionStatusBadge auditor={selectedAuditor} />
                <CButton size="sm" color="primary" onClick={() => openStartSessionModal([selectedAuditor])}>
                  <CIcon icon={cilPlus} className="me-1" />
                  Start new session
                </CButton>
                {selectedAuditor.activeSessionId && (
                  <CButton
                    size="sm"
                    color="warning"
                    disabled={completeSessionLoadingId === selectedAuditor.auditorId}
                    onClick={() => handleCompleteSession(selectedAuditor)}
                  >
                    {completeSessionLoadingId === selectedAuditor.auditorId ? (
                      <CSpinner size="sm" />
                    ) : (
                      'Complete session'
                    )}
                  </CButton>
                )}
                <CButton size="sm" color="secondary" onClick={() => openHistoryModal(selectedAuditor)}>
                  <CIcon icon={cilHistory} className="me-1" />
                  History
                </CButton>
              </div>
            </div>
          </CCardBody>
        </CCard>
      )}

      {(activeTab === 'q' || activeTab === 'all' || selectedAuditor) && (
        <CCard className="table-container">
          <CCardBody>
            {activeTab === 'all' && (
              <CNav variant="pills" className="mb-4 flex-wrap">
                <CNavItem>
                  <CNavLink
                    active={activeStatusTab === 'all'}
                    onClick={() => handleStatusTabChange('all')}
                    style={{ cursor: 'pointer' }}
                  >
                    All
                  </CNavLink>
                </CNavItem>
                {AUDIT_STATUSES.map((status) => (
                  <CNavItem key={status}>
                    <CNavLink
                      active={activeStatusTab === status}
                      onClick={() => handleStatusTabChange(status)}
                      style={{ cursor: 'pointer' }}
                    >
                      {status.replace(/_/g, ' ')}
                    </CNavLink>
                  </CNavItem>
                ))}
                <CNavItem>
                  <CNavLink
                    active={activeStatusTab === 'not_submitted'}
                    onClick={() => handleStatusTabChange('not_submitted')}
                    style={{ cursor: 'pointer' }}
                  >
                    Not Submitted
                  </CNavLink>
                </CNavItem>
              </CNav>
            )}

            {/* Session selector - shown when drilled in */}
            {selectedAuditor && (
              <div className="d-flex align-items-center mb-3 gap-2 flex-wrap">
                <CFormLabel className="mb-0">Session:</CFormLabel>
                <CFormSelect
                  value={sessionSelectorValue}
                  onChange={(e) => setSessionSelectorValue(e.target.value)}
                  style={{ maxWidth: 360 }}
                  disabled={sessionsLoading}
                >
                  {sessionSelectorOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </CFormSelect>
                {sessionsLoading && <CSpinner size="sm" />}
                {currentSession && (
                  <CBadge color="success">Audit #{currentSession.auditNumber} Active</CBadge>
                )}
                {!currentSession && (
                  <CBadge color="secondary">No active session</CBadge>
                )}
              </div>
            )}

            <div className="d-flex justify-content-between mb-3">
              <div className="d-flex align-items-center">
                <CFormLabel className="mb-0 me-2">Rows per page:</CFormLabel>
                <CFormSelect
                  value={isNotSubmittedTab ? remainingPagination.limit : scanPagination.limit}
                  onChange={isNotSubmittedTab ? handleRemainingLimitChange : handleScanLimitChange}
                  style={{ width: '80px' }}
                  size="sm"
                >
                  {PAGE_SIZE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </CFormSelect>
              </div>
              <div className="d-flex align-items-center">
                <CFormLabel className="mt-1 m-1">Search:</CFormLabel>
                <CFormInput
                  type="text"
                  className="d-inline-block square-search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={isNotSubmittedTab ? 'Search by chassis, model...' : 'Search by chassis no...'}
                  style={{ width: '250px' }}
                />
                {isNotSubmittedTab && (
                  <CButton
                    color="success"
                    className="ms-2 text-white"
                    onClick={handleOpenExportModal}
                    disabled={exporting}
                  >
                    {exporting ? (
                      <CSpinner size="sm" className="me-1" />
                    ) : (
                      <CIcon icon={cilCloudDownload} className="me-1" />
                    )}
                    Export
                  </CButton>
                )}
                {!isNotSubmittedTab && selectedAuditor && (
                  <CButton
                    color="success"
                    className="ms-2 text-white"
                    onClick={handleOpenScanExportModal}
                    disabled={scanExporting}
                  >
                    {scanExporting ? (
                      <CSpinner size="sm" className="me-1" />
                    ) : (
                      <CIcon icon={cilCloudDownload} className="me-1" />
                    )}
                    Export
                  </CButton>
                )}
              </div>
            </div>

            {loading ? (
              <div className="text-center py-4">
                <CSpinner color="primary" />
              </div>
            ) : isNotSubmittedTab ? (
              renderRemainingTable()
            ) : (
              renderScansTable()
            )}

            {isNotSubmittedTab
              ? remainingPagination.totalPages > 1 && (
                  <div className="d-flex justify-content-center mt-3 gap-2">
                    <CButton
                      disabled={remainingPagination.page === 1}
                      onClick={() => handleRemainingPageChange(remainingPagination.page - 1)}
                    >
                      Prev
                    </CButton>
                    <span className="mt-1">
                      Page {remainingPagination.page} of {remainingPagination.totalPages}
                    </span>
                    <CButton
                      disabled={remainingPagination.page === remainingPagination.totalPages}
                      onClick={() => handleRemainingPageChange(remainingPagination.page + 1)}
                    >
                      Next
                    </CButton>
                  </div>
                )
              : scanPagination.totalPages > 1 && (
                  <div className="d-flex justify-content-center mt-3 gap-2">
                    <CButton
                      disabled={scanPagination.page === 1}
                      onClick={() => handleScanPageChange(scanPagination.page - 1)}
                    >
                      Prev
                    </CButton>
                    <span className="mt-1">
                      Page {scanPagination.page} of {scanPagination.totalPages}
                    </span>
                    <CButton
                      disabled={scanPagination.page === scanPagination.totalPages}
                      onClick={() => handleScanPageChange(scanPagination.page + 1)}
                    >
                      Next
                    </CButton>
                  </div>
                )}
          </CCardBody>
        </CCard>
      )}

      {/* ===== Start Session Modal ===== */}
      <CModal visible={showStartSessionModal} onClose={() => setShowStartSessionModal(false)} size="lg">
        <CModalHeader>
          <CModalTitle>
            <CIcon icon={cilMediaRecord} className="me-1" />
            Start new audit session
          </CModalTitle>
        </CModalHeader>
        <CModalBody>
          <CAlert color="warning" className="mb-3">
            <CIcon icon={cilWarning} className="me-1" />
            <strong>Confirmation:</strong> The current session will be completed and the
            auditor's dashboard will start from zero. Continue?
          </CAlert>

          <p className="mb-2">
            Auditor(s):{' '}
            <strong>
              {startSessionTargets.map(a => `${a.name} (${a.userId})`).join(', ')}
            </strong>
          </p>

          {startSessionError && (
            <CAlert color="danger">
              <strong>{startSessionError.message}</strong>
              {startSessionError.detail && <div className="small mt-1">{startSessionError.detail}</div>}
              {startSessionError.code && <div className="small text-muted">Code: {startSessionError.code}</div>}
            </CAlert>
          )}

          {startSessionResult && (
            <div className="mt-3">
              <CAlert color="success">
                <strong>{startSessionResult.message}</strong>
              </CAlert>
              <h6>Previous session summary</h6>
              <CTable bordered small>
                <CTableHead>
                  <CTableRow>
                    <CTableHeaderCell>Auditor</CTableHeaderCell>
                    <CTableHeaderCell>Audit #</CTableHeaderCell>
                    <CTableHeaderCell>Started</CTableHeaderCell>
                    <CTableHeaderCell>Completed</CTableHeaderCell>
                    <CTableHeaderCell>Summary</CTableHeaderCell>
                    <CTableHeaderCell>Reused?</CTableHeaderCell>
                  </CTableRow>
                </CTableHead>
                <CTableBody>
                  {(startSessionResult.data || []).map((r, idx) => (
                    <CTableRow key={idx}>
                      <CTableDataCell>
                        {r.name} ({r.userId})
                      </CTableDataCell>
                      <CTableDataCell>{r.session?.auditNumber ?? '—'}</CTableDataCell>
                      <CTableDataCell>
                        {r.session?.startedAt
                          ? new Date(r.session.startedAt).toLocaleDateString()
                          : '—'}
                      </CTableDataCell>
                      <CTableDataCell>
                        {r.previousSession?.completedAt
                          ? new Date(r.previousSession.completedAt).toLocaleDateString()
                          : '—'}
                      </CTableDataCell>
                      <CTableDataCell>
                        {r.previousSession?.summary ? (
                          <span className="small">
                            Total {r.previousSession.summary.total} / Approved{' '}
                            {r.previousSession.summary.approved} / Query{' '}
                            {r.previousSession.summary.query} / Rejected{' '}
                            {r.previousSession.summary.rejected}
                          </span>
                        ) : (
                          '—'
                        )}
                      </CTableDataCell>
                      <CTableDataCell>
                        {r.reused ? (
                          <CBadge color="info">Reused (no scans)</CBadge>
                        ) : (
                          <CBadge color="success">New</CBadge>
                        )}
                      </CTableDataCell>
                    </CTableRow>
                  ))}
                </CTableBody>
              </CTable>
            </div>
          )}
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setShowStartSessionModal(false)}>
            {startSessionResult ? 'Close' : 'Cancel'}
          </CButton>
          {!startSessionResult && (
            <CButton color="primary" onClick={handleStartSession} disabled={startSessionLoading}>
              {startSessionLoading ? <CSpinner size="sm" className="me-1" /> : null}
              Confirm Start
            </CButton>
          )}
        </CModalFooter>
      </CModal>

      {/* ===== Session History Modal ===== */}
      <CModal visible={showHistoryModal} onClose={() => setShowHistoryModal(false)} size="xl">
        <CModalHeader>
          <CModalTitle>
            <CIcon icon={cilHistory} className="me-1" />
            Session History – {historyAuditor?.name} ({historyAuditor?.userId})
          </CModalTitle>
        </CModalHeader>
        <CModalBody>
          {historyLoading ? (
            <div className="text-center py-4">
              <CSpinner color="primary" />
            </div>
          ) : historySessions.length === 0 ? (
            <CAlert color="info">No sessions found for this auditor.</CAlert>
          ) : (
            <CTable bordered small responsive>
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell>Audit #</CTableHeaderCell>
                  <CTableHeaderCell>Status</CTableHeaderCell>
                  <CTableHeaderCell>Started</CTableHeaderCell>
                  <CTableHeaderCell>Completed</CTableHeaderCell>
                  <CTableHeaderCell>Completed By</CTableHeaderCell>
                  <CTableHeaderCell>Summary</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {historySessions.map((s) => (
                  <CTableRow key={s._id}>
                    <CTableDataCell>#{s.auditNumber}</CTableDataCell>
                    <CTableDataCell>
                      <CBadge color={s.status === 'ACTIVE' ? 'success' : 'secondary'}>{s.status}</CBadge>
                    </CTableDataCell>
                    <CTableDataCell>
                      {s.startedAt ? new Date(s.startedAt).toLocaleString() : '—'}
                    </CTableDataCell>
                    <CTableDataCell>
                      {s.completedAt ? new Date(s.completedAt).toLocaleString() : '—'}
                    </CTableDataCell>
                    <CTableDataCell>{s.completedBy || '—'}</CTableDataCell>
                    <CTableDataCell>
                      {s.summary ? (
                        <span className="small">
                          Total {s.summary.total} / Approved {s.summary.approved} / Query{' '}
                          {s.summary.query} / Rejected {s.summary.rejected} / Unique{' '}
                          {s.summary.uniqueVehicles}
                        </span>
                      ) : (
                        '—'
                      )}
                    </CTableDataCell>
                  </CTableRow>
                ))}
              </CTableBody>
            </CTable>
          )}
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setShowHistoryModal(false)}>
            Close
          </CButton>
        </CModalFooter>
      </CModal>

      {/* ===== Export Modal (Remaining) ===== */}
      <CModal visible={showExportModal} onClose={() => setShowExportModal(false)}>
        <CModalHeader>
          <CModalTitle>Export Remaining Vehicles</CModalTitle>
        </CModalHeader>
        <CModalBody>
          {exportError && (
            <CAlert color="danger" className="mb-3">
              <div className="d-flex align-items-start">
                <CIcon icon={cilWarning} className="me-2 mt-1" size="lg" />
                <div>
                  <h6 className="alert-heading fw-bold mb-1">
                    {exportError.message || 'Export Failed'}
                  </h6>
                  {exportError.detail && <p className="mb-1 small">{exportError.detail}</p>}
                  {exportError.code && (
                    <div className="small text-muted">Error Code: {exportError.code}</div>
                  )}
                </div>
              </div>
            </CAlert>
          )}

          {remainingAuditorInfo && (
            <p className="text-muted small mb-3">
              Exporting for auditor: <strong>{remainingAuditorInfo.name}</strong> (
              {remainingAuditorInfo.userId})
              {remainingAuditorInfo.assignmentType ? ` — ${remainingAuditorInfo.assignmentType}` : ''}
            </p>
          )}

          <p className="small text-muted mb-3">
            Session filter: <strong>{sessionSelectorValue === 'current' ? 'Current session' : sessionSelectorValue === 'all' ? 'All sessions' : sessionSelectorValue}</strong>
          </p>

          {hasBranches && hasSubdealers && (
            <div className="mb-3">
              <CFormLabel>Export By</CFormLabel>
              <div className="d-flex gap-3">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="exportEntityType"
                    id="exportBranch"
                    value="branch"
                    checked={exportEntityType === 'branch'}
                    onChange={(e) => {
                      setExportEntityType(e.target.value);
                      setExportError(null);
                    }}
                  />
                  <label className="form-check-label" htmlFor="exportBranch">
                    Branch
                  </label>
                </div>
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="exportEntityType"
                    id="exportSubdealer"
                    value="subdealer"
                    checked={exportEntityType === 'subdealer'}
                    onChange={(e) => {
                      setExportEntityType(e.target.value);
                      setExportError(null);
                    }}
                  />
                  <label className="form-check-label" htmlFor="exportSubdealer">
                    Subdealer
                  </label>
                </div>
              </div>
            </div>
          )}

          {hasBranches && (onlyBranches || exportEntityType === 'branch') && (
            <div className="mb-3">
              <CFormLabel>Select Branch</CFormLabel>
              <CFormSelect
                value={exportBranchId}
                onChange={(e) => {
                  setExportBranchId(e.target.value);
                  setExportError(null);
                }}
              >
                <option value="">Select a branch</option>
                {exportBranches.map((b) => (
                  <option key={b._id || b.id} value={b._id || b.id}>
                    {b.name} {b.city ? `(${b.city})` : ''}
                  </option>
                ))}
              </CFormSelect>
            </div>
          )}

          {hasSubdealers && (onlySubdealers || exportEntityType === 'subdealer') && (
            <div className="mb-3">
              <CFormLabel>Select Subdealer</CFormLabel>
              <CFormSelect
                value={exportSubdealerId}
                onChange={(e) => {
                  setExportSubdealerId(e.target.value);
                  setExportError(null);
                }}
              >
                <option value="">Select a subdealer</option>
                {exportSubdealers.map((s) => (
                  <option key={s._id || s.id} value={s._id || s.id}>
                    {s.name}
                  </option>
                ))}
              </CFormSelect>
            </div>
          )}

          {!hasBranches && !hasSubdealers && (
            <CAlert color="warning" className="mb-0">
              This auditor has no branches or subdealers assigned.
            </CAlert>
          )}
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setShowExportModal(false)}>
            Cancel
          </CButton>
          <CButton
            color="success"
            className="text-white"
            onClick={handleExportRemaining}
            disabled={exporting || (!hasBranches && !hasSubdealers)}
          >
            {exporting ? (
              <CSpinner size="sm" className="me-1" />
            ) : (
              <CIcon icon={cilCloudDownload} className="me-1" />
            )}
            Export
          </CButton>
        </CModalFooter>
      </CModal>

      {/* ===== Scans Export Modal ===== */}
      <CModal visible={showScanExportModal} onClose={() => setShowScanExportModal(false)}>
        <CModalHeader>
          <CModalTitle>Export Scans</CModalTitle>
        </CModalHeader>
        <CModalBody>
          {scanExportError && (
            <CAlert color="danger" className="mb-3">
              <div className="d-flex align-items-start">
                <CIcon icon={cilWarning} className="me-2 mt-1" size="lg" />
                <div>
                  <h6 className="alert-heading fw-bold mb-1">
                    {scanExportError.message || 'Export Failed'}
                  </h6>
                  {scanExportError.detail && <p className="mb-1 small">{scanExportError.detail}</p>}
                  {scanExportError.code && (
                    <div className="small text-muted">Error Code: {scanExportError.code}</div>
                  )}
                </div>
              </div>
            </CAlert>
          )}

          {selectedAuditor && (
            <p className="text-muted small mb-3">
              Exporting for auditor: <strong>{selectedAuditor.name}</strong> (
              {selectedAuditor.userId})
            </p>
          )}

          <p className="small text-muted mb-3">
            Session filter: <strong>{sessionSelectorValue === 'current' ? 'Current session' : sessionSelectorValue === 'all' ? 'All sessions' : sessionSelectorValue}</strong>
          </p>

          <div className="mb-3">
            <CFormLabel>Audit Status</CFormLabel>
            <CFormSelect
              value={scanExportStatus}
              onChange={(e) => {
                setScanExportStatus(e.target.value);
                setScanExportError(null);
              }}
            >
              {AUDIT_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status.replace(/_/g, ' ')}
                </option>
              ))}
            </CFormSelect>
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setShowScanExportModal(false)}>
            Cancel
          </CButton>
          <CButton color="success" className="text-white" onClick={handleExportScans} disabled={scanExporting}>
            {scanExporting ? (
              <CSpinner size="sm" className="me-1" />
            ) : (
              <CIcon icon={cilCloudDownload} className="me-1" />
            )}
            Export
          </CButton>
        </CModalFooter>
      </CModal>

      {/* ===== Review Modal ===== */}
      <CModal visible={showReviewModal} onClose={() => setShowReviewModal(false)} size="xl">
        <CModalHeader>
          <CModalTitle>
            Review Scan {reviewData?.auditNumber ? `#${reviewData.auditNumber}` : ''}
          </CModalTitle>
        </CModalHeader>
        <CModalBody>
          {reviewLoading ? (
            <div className="text-center py-5">
              <CSpinner color="primary" />
            </div>
          ) : reviewData ? (
            <div className="row">
              <div className="col-md-5 mb-3">
                <AuthImage
                  src={`/chassis-audit/scans/${reviewData._id}/image`}
                  alt="Chassis"
                  className="img-fluid rounded border mb-2"
                  style={{ width: '100%', maxHeight: '400px', objectFit: 'contain' }}
                />
              </div>

              <div className="col-md-7">
                <CTable bordered small>
                  <CTableBody>
                    <CTableRow>
                      <CTableHeaderCell>Extracted Chassis</CTableHeaderCell>
                      <CTableDataCell>
                        <code>{reviewData.ocrChassisNumber || '—'}</code>
                      </CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell>Original OCR Text</CTableHeaderCell>
                      <CTableDataCell>{reviewData.ocrOriginalText || '—'}</CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell>Match Type</CTableHeaderCell>
                      <CTableDataCell>
                        {reviewData.matchType} ({reviewData.matchedDigits} chars)
                      </CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell>Confidence</CTableHeaderCell>
                      <CTableDataCell>
                        {reviewData.ocrConfidence
                          ? Math.round(reviewData.ocrConfidence * 100) + '%'
                          : '—'}
                      </CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell>Uploaded By</CTableHeaderCell>
                      <CTableDataCell>{reviewData.uploadedBy?.name}</CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell>Session</CTableHeaderCell>
                      <CTableDataCell>
                        {reviewData.batchId ? (
                          <span className="small">
                            {reviewData.auditNumber
                              ? `Audit #${reviewData.auditNumber}`
                              : 'Session'}{' '}
                            <code className="ms-1">{reviewData.batchId}</code>
                          </span>
                        ) : (
                          '—'
                        )}
                      </CTableDataCell>
                    </CTableRow>
                    <CTableRow>
                      <CTableHeaderCell>QUERY Reasons</CTableHeaderCell>
                      <CTableDataCell>
                        {reviewData.queryRemarks?.length > 0 ? (
                          <ul className="mb-0 text-danger ps-3">
                            {reviewData.queryRemarks.map((r, i) => (
                              <li key={i}>{r}</li>
                            ))}
                          </ul>
                        ) : (
                          'None'
                        )}
                      </CTableDataCell>
                    </CTableRow>
                  </CTableBody>
                </CTable>
              </div>
            </div>
          ) : null}

          {reviewData?.candidateVehicles?.length > 0 && (
            <div className="mt-4">
              <h5>Candidate Vehicles</h5>
              <CTable bordered small>
                <CTableHead>
                  <CTableRow>
                    <CTableHeaderCell style={{ width: 40 }}></CTableHeaderCell>
                    <CTableHeaderCell>Chassis</CTableHeaderCell>
                    <CTableHeaderCell>Model</CTableHeaderCell>
                    <CTableHeaderCell>Status</CTableHeaderCell>
                    <CTableHeaderCell>Location</CTableHeaderCell>
                  </CTableRow>
                </CTableHead>
                <CTableBody>
                  {reviewData.candidateVehicles.map((c) => (
                    <CTableRow key={c.vehicle}>
                      <CTableDataCell>
                        {reviewData.auditStatus === 'QUERY' && (
                          <input
                            type="radio"
                            name="candidate"
                            value={c.vehicle}
                            checked={selectedCandidate === c.vehicle}
                            onChange={(e) => setSelectedCandidate(e.target.value)}
                          />
                        )}
                      </CTableDataCell>
                      <CTableDataCell>{c.chassisNumber}</CTableDataCell>
                      <CTableDataCell>{c.modelName}</CTableDataCell>
                      <CTableDataCell>{c.status}</CTableDataCell>
                      <CTableDataCell>{c.locationName || '—'}</CTableDataCell>
                    </CTableRow>
                  ))}
                </CTableBody>
              </CTable>
            </div>
          )}

          {reviewData?.auditStatus === 'QUERY' && (
            <div className="mt-4 p-3 bg-light rounded border">
              <h5>Manual Review</h5>

              {actionError && (
                <CAlert color="danger" className="mb-3">
                  <div className="d-flex align-items-center">
                    <CIcon icon={cilWarning} className="me-2" size="lg" />
                    <div>
                      <h6 className="alert-heading fw-bold mb-1">
                        {actionError.message || 'Action Failed'}
                      </h6>
                      {actionError.detail && <p className="mb-1 small">{actionError.detail}</p>}
                      {actionError.code && (
                        <div className="small text-muted">Error Code: {actionError.code}</div>
                      )}

                      {actionError.locationCheck && (
                        <div className="mt-2 text-sm">
                          <strong>Location Check Info:</strong>
                          <ul className="mb-0 ps-3 mt-1 small">
                            <li>Status: {actionError.locationCheck.status}</li>
                            <li>
                              Vehicle at: {actionError.locationCheck.vehicleLocationName} (
                              {actionError.locationCheck.vehicleLocationType})
                            </li>
                            <li>
                              Auditor assigned to:{' '}
                              {actionError.locationCheck.auditorLocations
                                ?.map((l) => l.name)
                                .join(', ')}
                            </li>
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </CAlert>
              )}

              <div className="d-flex gap-3 mb-3">
                <CButton
                  color={reviewAction === 'APPROVE' ? 'success' : 'outline-success'}
                  onClick={() => {
                    setReviewAction('APPROVE');
                    setActionError(null);
                  }}
                >
                  <CIcon icon={cilCheck} className="me-1" /> Approve Mode
                </CButton>
                <CButton
                  color={reviewAction === 'REJECT' ? 'danger' : 'outline-danger'}
                  onClick={() => {
                    setReviewAction('REJECT');
                    setActionError(null);
                  }}
                >
                  <CIcon icon={cilX} className="me-1" /> Reject Mode
                </CButton>
              </div>

              {reviewAction === 'APPROVE' ? (
                <div className="row mb-3">
                  <div className="col-md-6">
                    <CFormLabel>Full 17-char chassis (optional)</CFormLabel>
                    <CFormInput
                      value={manualChassis}
                      onChange={(e) => setManualChassis(e.target.value)}
                      placeholder="Enter manual chassis"
                    />
                  </div>
                  <div className="col-md-6">
                    <CFormLabel>Remarks</CFormLabel>
                    <CFormInput
                      value={remarks}
                      onChange={(e) => setRemarks(e.target.value)}
                      placeholder="Optional approval remarks"
                    />
                  </div>
                </div>
              ) : (
                <div className="row mb-3">
                  <div className="col-md-12">
                    <CFormLabel>Rejection Reason (required)</CFormLabel>
                    <CFormInput
                      value={rejectionReason}
                      onChange={(e) => setRejectionReason(e.target.value)}
                      placeholder="Why is this scan rejected?"
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setShowReviewModal(false)}>
            Close
          </CButton>
          {reviewData?.auditStatus === 'QUERY' && (
            <CButton
              color={reviewAction === 'APPROVE' ? 'success' : 'danger'}
              onClick={handleActionSubmit}
            >
              {reviewAction === 'APPROVE' ? 'Submit Approval' : 'Submit Rejection'}
            </CButton>
          )}
        </CModalFooter>
      </CModal>
    </div>
  );
};

export default StockAuditList;