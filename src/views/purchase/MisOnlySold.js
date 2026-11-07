import React, { useState, useEffect } from 'react';
import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CFormInput,
  CFormLabel,
  CFormCheck,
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
  CModalBody,
  CModalTitle,
  CModalFooter,
  CPagination,
  CPaginationItem,
  CFormSelect,
  CRow,
  CCol,
  CTabContent,
  CTabPane,
  CNav,
  CNavItem,
  CNavLink
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import {
  cilSearch,
  cilChevronLeft,
  cilChevronRight,
  cilInfo,
  cilWarning,
  cilCheckCircle,
  cilXCircle,
  cilCloudDownload,
  cilCalendar,
  cilList,
  cilFile,
  cilQrCode,
  cilUser,
  cilPhone,
  cilMoney,
  cilTruck
} from '@coreui/icons';
import { showError, showSuccess, axiosInstance } from '../../utils/tableImports';
import { useAuth } from '../../context/AuthContext';
import {
  hasSafePagePermission,
  MODULES,
  PAGES,
  TABS,
  ACTIONS,
  canViewPage,
  canCreateInPage,
  canUpdateInPage,
  canDeleteInPage
} from '../../utils/modulePermissions';
import '../../css/table.css';

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];
const DEFAULT_LIMIT = 10;
const SYNC_STATUS_NOT_SYNCED = 'NOT_SYNCED';
const SYNC_STATUS_PROCESSING = 'PROCESSING';
const PUNCHING_STATUS_FAILED = 'FAILED';
const PUNCHING_STATUS_COMPLETED = 'COMPLETED';

const MisOnlySold = () => {
  const { permissions = [] } = useAuth();

  // ==================== PAGE-LEVEL PERMISSIONS ====================
  const hasMisOnlySoldView = hasSafePagePermission(
    permissions,
    MODULES.PURCHASE,
    PAGES.PURCHASE.MIS_ONLY_SOLD,
    ACTIONS.VIEW
  );

  const hasMisOnlySoldCreate = hasSafePagePermission(
    permissions,
    MODULES.PURCHASE,
    PAGES.PURCHASE.MIS_ONLY_SOLD,
    ACTIONS.CREATE
  );

  const hasMisOnlySoldUpdate = hasSafePagePermission(
    permissions,
    MODULES.PURCHASE,
    PAGES.PURCHASE.MIS_ONLY_SOLD,
    ACTIONS.UPDATE
  );

  const hasMisOnlySoldDelete = hasSafePagePermission(
    permissions,
    MODULES.PURCHASE,
    PAGES.PURCHASE.MIS_ONLY_SOLD,
    ACTIONS.DELETE
  );

  const canViewMisOnly = canViewPage(
    permissions,
    MODULES.PURCHASE,
    PAGES.PURCHASE.MIS_ONLY_SOLD
  );
  const canCreateMisOnly = canCreateInPage(
    permissions,
    MODULES.PURCHASE,
    PAGES.PURCHASE.MIS_ONLY_SOLD
  );
  const canUpdateMisOnly = canUpdateInPage(
    permissions,
    MODULES.PURCHASE,
    PAGES.PURCHASE.MIS_ONLY_SOLD
  );
  const canDeleteMisOnly = canDeleteInPage(
    permissions,
    MODULES.PURCHASE,
    PAGES.PURCHASE.MIS_ONLY_SOLD
  );

  // ==================== TAB-LEVEL PERMISSIONS ====================
  const canViewAllTab = hasSafePagePermission(
    permissions,
    MODULES.PURCHASE,
    PAGES.PURCHASE.MIS_ONLY_SOLD,
    ACTIONS.VIEW,
    TABS.MIS_ONLY_SOLD.ALL
  );

  const canViewApprovedTab = hasSafePagePermission(
    permissions,
    MODULES.PURCHASE,
    PAGES.PURCHASE.MIS_ONLY_SOLD,
    ACTIONS.VIEW,
    TABS.MIS_ONLY_SOLD.APPROVED
  );

  // ✅ NEW: Failed / Completed tab permissions
  const canViewFailedTab = hasSafePagePermission(
    permissions,
    MODULES.PURCHASE,
    PAGES.PURCHASE.MIS_ONLY_SOLD,
    ACTIONS.VIEW,
    TABS.MIS_ONLY_SOLD.FAILED
  );

  const canViewCompletedTab = hasSafePagePermission(
    permissions,
    MODULES.PURCHASE,
    PAGES.PURCHASE.MIS_ONLY_SOLD,
    ACTIONS.VIEW,
    TABS.MIS_ONLY_SOLD.COMPLETED
  );

  const canExportMisOnly =
    hasMisOnlySoldView ||
    canViewMisOnly ||
    hasSafePagePermission(
      permissions,
      MODULES.PURCHASE,
      PAGES.PURCHASE.MIS_ONLY_SOLD,
      ACTIONS.VIEW,
      TABS.MIS_ONLY_SOLD.ALL
    );

  const canSyncMisOnly =
    hasMisOnlySoldCreate ||
    canCreateMisOnly ||
    hasSafePagePermission(
      permissions,
      MODULES.PURCHASE,
      PAGES.PURCHASE.MIS_ONLY_SOLD,
      ACTIONS.CREATE,
      TABS.MIS_ONLY_SOLD.ALL
    );

  const getDefaultTab = () => {
    if (canViewAllTab) return 'all';
    if (canViewApprovedTab) return 'approved';
    if (canViewFailedTab) return 'failed';
    if (canViewCompletedTab) return 'completed';
    return 'all';
  };

  // ==================== TAB STATE ====================
  const [activeTab, setActiveTab] = useState(getDefaultTab);

  // ==================== ALL TAB STATE ====================
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [vehicleData, setVehicleData] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(DEFAULT_LIMIT);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredCount, setFilteredCount] = useState(0);
  const [exportLoading, setExportLoading] = useState(false);

  const [statistics, setStatistics] = useState({
    total: 0,
    byType: {},
    byLocation: {},
    byModel: {},
    withBooking: 0,
    totalRevenue: 0
  });

  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [viewLoading, setViewLoading] = useState(false);

  // ==================== SELECTION STATE (All tab only) ====================
  const [selectedChassis, setSelectedChassis] = useState([]);
  const [syncLoading, setSyncLoading] = useState(false);

  // ==================== APPROVED TAB STATE (PROCESSING sync status) ====================
  const [approvedLoading, setApprovedLoading] = useState(false);
  const [approvedError, setApprovedError] = useState(null);
  const [approvedVehicleData, setApprovedVehicleData] = useState([]);
  const [approvedTotal, setApprovedTotal] = useState(0);
  const [approvedPages, setApprovedPages] = useState(1);
  const [approvedCurrentPage, setApprovedCurrentPage] = useState(1);
  const [approvedLimit, setApprovedLimit] = useState(DEFAULT_LIMIT);
  const [approvedFetched, setApprovedFetched] = useState(false);
  const [approvedSearchTerm, setApprovedSearchTerm] = useState('');
  const [approvedSearchQuery, setApprovedSearchQuery] = useState('');

  // ==================== FAILED TAB STATE (punching status) ====================
  const [failedLoading, setFailedLoading] = useState(false);
  const [failedError, setFailedError] = useState(null);
  const [failedData, setFailedData] = useState([]);
  const [failedTotal, setFailedTotal] = useState(0);
  const [failedPages, setFailedPages] = useState(1);
  const [failedCurrentPage, setFailedCurrentPage] = useState(1);
  const [failedLimit, setFailedLimit] = useState(DEFAULT_LIMIT);
  const [failedFetched, setFailedFetched] = useState(false);
  const [failedSearchTerm, setFailedSearchTerm] = useState('');
  const [failedSearchQuery, setFailedSearchQuery] = useState('');

  // ==================== COMPLETED TAB STATE (punching status) ====================
  const [completedLoading, setCompletedLoading] = useState(false);
  const [completedError, setCompletedError] = useState(null);
  const [completedData, setCompletedData] = useState([]);
  const [completedTotal, setCompletedTotal] = useState(0);
  const [completedPages, setCompletedPages] = useState(1);
  const [completedCurrentPage, setCompletedCurrentPage] = useState(1);
  const [completedLimit, setCompletedLimit] = useState(DEFAULT_LIMIT);
  const [completedFetched, setCompletedFetched] = useState(false);
  const [completedSearchTerm, setCompletedSearchTerm] = useState('');
  const [completedSearchQuery, setCompletedSearchQuery] = useState('');

  // ==================== HELPERS ====================
  const getBaseUrl = () => {
    if (axiosInstance.defaults?.baseURL) {
      return axiosInstance.defaults.baseURL;
    }
    const { protocol, hostname, port } = window.location;
    return `${protocol}//${hostname}${port ? `:${port}` : ''}`;
  };

  // ==================== ALL TAB FETCH (NOT_SYNCED) ====================
  const fetchData = async (page = 1, pageLimit = DEFAULT_LIMIT, search = '') => {
    if (!canViewAllTab) {
      showError('You do not have permission to view the All tab');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const params = { page, limit: pageLimit, syncStatus: SYNC_STATUS_NOT_SYNCED };
      if (search) params.search = search;

      const response = await axiosInstance.get('/advantage-approval/mis-onlysold', { params });

      if (response.data && response.data.status === 'success') {
        const data = response.data.data || {};
        const vehicles = data.vehicles || [];
        const stats = data.statistics || {};

        const totalCount = response.data.total || 0;
        const totalPages = response.data.totalPages || 1;

        setVehicleData(vehicles);
        setTotal(totalCount);
        setPages(totalPages);
        setCurrentPage(page);
        setLimit(pageLimit);
        setSearchQuery(search);
        setFilteredCount(vehicles.length);
        setSelectedChassis([]);

        const localRevenue = vehicles.reduce((sum, item) => {
          const amt =
            item?.allocationInfo?.allocatedBooking?.receivedAmount
            || item?.fullBookingDetails?.pricing?.receivedAmount
            || item?.allocationInfo?.bookingReceivedAmount
            || 0;
          return sum + amt;
        }, 0);

        setStatistics({
          total: stats.total || totalCount,
          byType: stats.byType || {},
          byLocation: stats.byLocation || {},
          byModel: stats.byModel || {},
          withBooking: stats.withBooking || vehicles.filter(v => v?.summary?.hasBooking).length,
          totalRevenue: stats.totalRevenue || localRevenue
        });
      } else {
        setVehicleData([]);
        setTotal(0);
        setPages(1);
        setSelectedChassis([]);
        if (response.data?.message) console.warn(response.data.message);
      }
    } catch (err) {
      console.error('Error fetching NOT_SYNCED vehicles:', err);
      const errorMsg = err.response?.data?.message || 'Failed to load MIS Only sold vehicles';
      setError(errorMsg);
      showError(errorMsg);
      setVehicleData([]);
      setTotal(0);
      setPages(1);
      setSelectedChassis([]);
    } finally {
      setLoading(false);
    }
  };

  // ==================== APPROVED TAB FETCH (PROCESSING) ====================
  const fetchApprovedVehicles = async (page = 1, pageLimit = DEFAULT_LIMIT, search = '') => {
    if (!canViewApprovedTab) {
      showError('You do not have permission to view the Approved tab');
      return;
    }

    try {
      setApprovedLoading(true);
      setApprovedError(null);

      const params = {
        page,
        limit: pageLimit,
        syncStatus: SYNC_STATUS_PROCESSING
      };
      if (search) params.search = search;

      const response = await axiosInstance.get('/advantage-approval/mis-onlysold', { params });

      if (response.data && response.data.status === 'success') {
        const data = response.data.data || {};
        const vehicles = data.vehicles || [];

        setApprovedVehicleData(vehicles);
        setApprovedTotal(response.data.total || 0);
        setApprovedPages(response.data.totalPages || 1);
        setApprovedCurrentPage(response.data.page || page);
        setApprovedLimit(response.data.limit || pageLimit);
        setApprovedSearchQuery(search);
        setApprovedFetched(true);
      } else {
        setApprovedVehicleData([]);
        setApprovedTotal(0);
        setApprovedPages(1);
        if (response.data?.message) console.warn(response.data.message);
      }
    } catch (err) {
      console.error('Error fetching PROCESSING vehicles:', err);
      const errorMsg = err.response?.data?.message || 'Failed to load approved vehicles';
      setApprovedError(errorMsg);
      showError(errorMsg);
      setApprovedVehicleData([]);
      setApprovedTotal(0);
      setApprovedPages(1);
    } finally {
      setApprovedLoading(false);
    }
  };

  // ==================== PUNCHING STATUS FETCH (FAILED / COMPLETED) ====================
  /**
   * Fetches /bookings/punching-status?status=FAILED|COMPLETED
   * Shape:
   *   { data: { summary, completed, failed, items, pagination, filters } }
   * Falls back to `completed`/`failed` arrays if `items` is empty
   * (as seen in the COMPLETED sample response).
   */
  const fetchPunchingStatus = async ({
    status,
    page = 1,
    pageLimit = DEFAULT_LIMIT,
    search = '',
    setLoadingFn,
    setErrorFn,
    setDataFn,
    setTotalFn,
    setPagesFn,
    setCurrentPageFn,
    setLimitFn,
    setSearchQueryFn,
    setFetchedFn
  }) => {
    try {
      setLoadingFn(true);
      setErrorFn(null);

      const params = { status, page, limit: pageLimit };
      if (search) params.search = search;

      const response = await axiosInstance.get('/bookings/punching-status', { params });

      if (response.data && response.data.success) {
        const data = response.data.data || {};
        const items = Array.isArray(data.items) ? data.items : [];
        const fallback = status === PUNCHING_STATUS_FAILED
          ? (Array.isArray(data.failed) ? data.failed : [])
          : (Array.isArray(data.completed) ? data.completed : []);

        const rows = items.length > 0 ? items : fallback;
        const pagination = data.pagination || {};

        setDataFn(rows);
        setTotalFn(pagination.total ?? rows.length);
        setPagesFn(pagination.totalPages || 1);
        setCurrentPageFn(pagination.page || page);
        setLimitFn(pagination.limit || pageLimit);
        setSearchQueryFn(search);
        if (setFetchedFn) setFetchedFn(true);
      } else {
        setDataFn([]);
        setTotalFn(0);
        setPagesFn(1);
        if (response.data?.message) console.warn(response.data.message);
      }
    } catch (err) {
      console.error(`Error fetching punching status (${status}):`, err);
      const errorMsg = err.response?.data?.message || `Failed to load ${status.toLowerCase()} punching records`;
      setErrorFn(errorMsg);
      showError(errorMsg);
      setDataFn([]);
      setTotalFn(0);
      setPagesFn(1);
    } finally {
      setLoadingFn(false);
    }
  };

  const fetchFailed = (page = 1, pageLimit = DEFAULT_LIMIT, search = '') => {
    if (!canViewFailedTab) {
      showError('You do not have permission to view the Failed tab');
      return;
    }
    return fetchPunchingStatus({
      status: PUNCHING_STATUS_FAILED,
      page,
      pageLimit,
      search,
      setLoadingFn: setFailedLoading,
      setErrorFn: setFailedError,
      setDataFn: setFailedData,
      setTotalFn: setFailedTotal,
      setPagesFn: setFailedPages,
      setCurrentPageFn: setFailedCurrentPage,
      setLimitFn: setFailedLimit,
      setSearchQueryFn: setFailedSearchQuery,
      setFetchedFn: setFailedFetched
    });
  };

  const fetchCompleted = (page = 1, pageLimit = DEFAULT_LIMIT, search = '') => {
    if (!canViewCompletedTab) {
      showError('You do not have permission to view the Completed tab');
      return;
    }
    return fetchPunchingStatus({
      status: PUNCHING_STATUS_COMPLETED,
      page,
      pageLimit,
      search,
      setLoadingFn: setCompletedLoading,
      setErrorFn: setCompletedError,
      setDataFn: setCompletedData,
      setTotalFn: setCompletedTotal,
      setPagesFn: setCompletedPages,
      setCurrentPageFn: setCompletedCurrentPage,
      setLimitFn: setCompletedLimit,
      setSearchQueryFn: setCompletedSearchQuery,
      setFetchedFn: setCompletedFetched
    });
  };

  // ==================== ALL TAB EXPORT ====================
  const handleExport = async () => {
    if (!canExportMisOnly) {
      showError('You do not have permission to export MIS Only sold vehicles');
      return;
    }

    try {
      setExportLoading(true);
      const params = { syncStatus: SYNC_STATUS_NOT_SYNCED };
      if (searchQuery) params.search = searchQuery;

      const response = await axiosInstance.get('/advantage-approval/mis-onlysold/export', {
        params,
        responseType: 'blob'
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;

      const contentDisposition = response.headers['content-disposition'];
      let filename = 'MIS_Only_Sold_Vehicles_NotSynced.xlsx';
      if (contentDisposition) {
        const match = contentDisposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
        if (match && match[1]) filename = match[1].replace(/['"]/g, '');
      }
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      showSuccess('Export completed successfully');
    } catch (err) {
      console.error('Error exporting:', err);
      showError(err.response?.data?.message || 'Failed to export MIS Only sold vehicles');
    } finally {
      setExportLoading(false);
    }
  };

  // ==================== SELECTION HANDLERS ====================
  const getChassisOfItem = (item) => {
    const vehicle = item.vehicle || item;
    return vehicle.chassisNumber || null;
  };

  const currentPageChassis = vehicleData.map(getChassisOfItem).filter(Boolean);

  const allOnPageSelected =
    currentPageChassis.length > 0 &&
    currentPageChassis.every(c => selectedChassis.includes(c));

  const someOnPageSelected =
    currentPageChassis.some(c => selectedChassis.includes(c)) && !allOnPageSelected;

  const toggleRow = (chassis) => {
    if (!chassis) return;
    setSelectedChassis(prev =>
      prev.includes(chassis)
        ? prev.filter(c => c !== chassis)
        : [...prev, chassis]
    );
  };

  const toggleSelectAllOnPage = () => {
    if (allOnPageSelected) {
      setSelectedChassis(prev => prev.filter(c => !currentPageChassis.includes(c)));
    } else {
      setSelectedChassis(prev => {
        const set = new Set(prev);
        currentPageChassis.forEach(c => set.add(c));
        return Array.from(set);
      });
    }
  };

  const clearSelection = () => setSelectedChassis([]);

  // ==================== BULK SYNC TO DMS (bulk-action) ====================
  const handleBulkSync = async () => {
    if (!canSyncMisOnly) {
      showError('You do not have permission to sync vehicles. CREATE permission is required.');
      return;
    }
    if (selectedChassis.length === 0) {
      showError('Please select at least one vehicle');
      return;
    }

    try {
      setSyncLoading(true);

      const payload = {
        action: 'SYNC_TO_DMS',
        ids: selectedChassis
      };

      const response = await axiosInstance.post(
        '/advantage-approval/mis-only/bulk-action',
        payload
      );

      if (response.data && response.data.status === 'success') {
        showSuccess(
          response.data.message ||
          `Sync job created for ${selectedChassis.length} vehicle(s)`
        );
        clearSelection();

        setApprovedFetched(false);
        if (canViewAllTab) {
          await fetchData(currentPage, limit, searchQuery);
        }
        if (canViewApprovedTab) {
          await fetchApprovedVehicles(1, approvedLimit, approvedSearchQuery);
        }
      } else {
        showError(response.data?.message || 'Failed to create sync job');
      }
    } catch (err) {
      console.error('Error syncing vehicles:', err);
      showError(
        err.response?.data?.message || 'Failed to create SYNC_TO_DMS job'
      );
    } finally {
      setSyncLoading(false);
    }
  };

  // ==================== ALL TAB SEARCH / PAGINATION ====================
  const handleSearch = (value) => {
    setSearchTerm(value);
    clearTimeout(window.searchTimeout);
    window.searchTimeout = setTimeout(() => {
      fetchData(1, limit, value);
    }, 400);
  };

  const handlePageChange = (newPage) => {
    if (!canViewAllTab) return;
    if (newPage < 1 || newPage > pages) return;
    fetchData(newPage, limit, searchQuery);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLimitChange = (newLimit) => {
    if (!canViewAllTab) return;
    fetchData(1, parseInt(newLimit, 10), searchQuery);
  };

  // ==================== APPROVED TAB SEARCH / PAGINATION ====================
  const handleApprovedSearch = (value) => {
    setApprovedSearchTerm(value);
    clearTimeout(window.approvedSearchTimeout);
    window.approvedSearchTimeout = setTimeout(() => {
      fetchApprovedVehicles(1, approvedLimit, value);
    }, 400);
  };

  const handleApprovedPageChange = (newPage) => {
    if (!canViewApprovedTab) return;
    if (newPage < 1 || newPage > approvedPages) return;
    fetchApprovedVehicles(newPage, approvedLimit, approvedSearchQuery);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApprovedLimitChange = (newLimit) => {
    if (!canViewApprovedTab) return;
    fetchApprovedVehicles(1, parseInt(newLimit, 10), approvedSearchQuery);
  };

  // ==================== FAILED TAB SEARCH / PAGINATION ====================
  const handleFailedSearch = (value) => {
    setFailedSearchTerm(value);
    clearTimeout(window.failedSearchTimeout);
    window.failedSearchTimeout = setTimeout(() => {
      fetchFailed(1, failedLimit, value);
    }, 400);
  };

  const handleFailedPageChange = (newPage) => {
    if (!canViewFailedTab) return;
    if (newPage < 1 || newPage > failedPages) return;
    fetchFailed(newPage, failedLimit, failedSearchQuery);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFailedLimitChange = (newLimit) => {
    if (!canViewFailedTab) return;
    fetchFailed(1, parseInt(newLimit, 10), failedSearchQuery);
  };

  // ==================== COMPLETED TAB SEARCH / PAGINATION ====================
  const handleCompletedSearch = (value) => {
    setCompletedSearchTerm(value);
    clearTimeout(window.completedSearchTimeout);
    window.completedSearchTimeout = setTimeout(() => {
      fetchCompleted(1, completedLimit, value);
    }, 400);
  };

  const handleCompletedPageChange = (newPage) => {
    if (!canViewCompletedTab) return;
    if (newPage < 1 || newPage > completedPages) return;
    fetchCompleted(newPage, completedLimit, completedSearchQuery);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompletedLimitChange = (newLimit) => {
    if (!canViewCompletedTab) return;
    fetchCompleted(1, parseInt(newLimit, 10), completedSearchQuery);
  };

  // ==================== FORMATTERS ====================
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return isNaN(date.getTime())
      ? 'N/A'
      : date.toLocaleDateString('en-IN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return isNaN(date.getTime())
      ? 'N/A'
      : date.toLocaleDateString('en-IN', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });
  };

  const formatCurrency = (amount) => {
    if (amount == null || isNaN(amount)) return '₹0';
    return `₹${Number(amount).toLocaleString('en-IN')}`;
  };

  const getQrCodeUrl = (qrPath) => {
    if (!qrPath) return null;
    if (qrPath.startsWith('data:')) return qrPath;
    const cleanPath = qrPath.startsWith('/') ? qrPath : `/${qrPath}`;
    return `${getBaseUrl()}${cleanPath}`;
  };

  // ==================== VIEWS ====================
  const handleViewVehicle = (vehicle, event) => {
    if (event) event.stopPropagation();
    if (!canViewMisOnly && !hasMisOnlySoldView) {
      showError('You do not have permission to view vehicle details');
      return;
    }
    setViewLoading(true);
    setSelectedVehicle(vehicle);
    setViewModalVisible(true);
    setTimeout(() => setViewLoading(false), 300);
  };

  // ✅ NEW: open punching record in the same modal — we tag it so the body renders differently
  const handleViewPunching = (row, event) => {
    if (event) event.stopPropagation();
    setViewLoading(true);
    setSelectedVehicle({ __punching: true, ...row });
    setViewModalVisible(true);
    setTimeout(() => setViewLoading(false), 300);
  };

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'sold': return 'info';
      case 'booked': return 'warning';
      case 'in_stock': return 'success';
      case 'damaged': return 'danger';
      default: return 'secondary';
    }
  };

  const getLocationBadge = (locationType) => {
    switch (locationType) {
      case 'branch': return <CBadge color="primary">Branch</CBadge>;
      case 'subdealer': return <CBadge color="info">Subdealer</CBadge>;
      case 'warehouse': return <CBadge color="secondary">Warehouse</CBadge>;
      default: return <CBadge color="secondary">{locationType || 'N/A'}</CBadge>;
    }
  };

  const getSyncStatusColor = (status) => {
    switch ((status || '').toUpperCase()) {
      case 'PROCESSING': return 'info';
      case 'SYNCED': return 'success';
      case 'FAILED': return 'danger';
      case 'NOT_SYNCED': return 'secondary';
      case 'COMPLETED': return 'success';
      default: return 'secondary';
    }
  };

  const getPunchingStatusColor = (status) => {
    switch ((status || '').toUpperCase()) {
      case 'FAILED': return 'danger';
      case 'COMPLETED': return 'success';
      case 'PENDING': return 'warning';
      default: return 'secondary';
    }
  };

  // ==================== EFFECTS ====================
  useEffect(() => {
    if (activeTab === 'all' && !canViewAllTab && canViewApprovedTab) {
      setActiveTab('approved');
    } else if (activeTab === 'approved' && !canViewApprovedTab && canViewAllTab) {
      setActiveTab('all');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canViewAllTab, canViewApprovedTab]);

  useEffect(() => {
    if (!canViewMisOnly && !hasMisOnlySoldView) {
      setLoading(false);
      return;
    }
    if (!canViewAllTab) {
      setLoading(false);
      return;
    }
    fetchData(1, DEFAULT_LIMIT, '');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canViewMisOnly, hasMisOnlySoldView, canViewAllTab]);

  // Lazy-load approved tab
  useEffect(() => {
    if (
      activeTab === 'approved' &&
      canViewApprovedTab &&
      !approvedFetched &&
      !approvedLoading
    ) {
      fetchApprovedVehicles(1, DEFAULT_LIMIT, approvedSearchQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, canViewApprovedTab]);

  // ✅ NEW: Lazy-load failed tab
  useEffect(() => {
    if (
      activeTab === 'failed' &&
      canViewFailedTab &&
      !failedFetched &&
      !failedLoading
    ) {
      fetchFailed(1, DEFAULT_LIMIT, failedSearchQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, canViewFailedTab]);

  // ✅ NEW: Lazy-load completed tab
  useEffect(() => {
    if (
      activeTab === 'completed' &&
      canViewCompletedTab &&
      !completedFetched &&
      !completedLoading
    ) {
      fetchCompleted(1, DEFAULT_LIMIT, completedSearchQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, canViewCompletedTab]);

  // ==================== PERMISSION GUARDS ====================
  if (!canViewMisOnly && !hasMisOnlySoldView) {
    return (
      <div className="alert alert-danger m-3" role="alert">
        <CIcon icon={cilWarning} className="me-2" />
        You do not have permission to view MIS Only sold vehicles.
      </div>
    );
  }

  if (!canViewAllTab && !canViewApprovedTab && !canViewFailedTab && !canViewCompletedTab) {
    return (
      <div className="alert alert-danger m-3" role="alert">
        <CIcon icon={cilWarning} className="me-2" />
        You do not have permission to view any tab on this page.
      </div>
    );
  }

  // ==================== ALL TAB PAGINATION MATH ====================
  const start = total === 0 ? 0 : (currentPage - 1) * limit + 1;
  const end = Math.min(currentPage * limit, total);

  let startPage = Math.max(1, currentPage - 2);
  let endPage = Math.min(pages, currentPage + 2);
  if (currentPage <= 3) endPage = Math.min(5, pages);
  if (currentPage >= pages - 2) startPage = Math.max(1, pages - 4);

  const pageNums = [];
  for (let i = startPage; i <= endPage; i++) pageNums.push(i);

  // ==================== APPROVED TAB PAGINATION MATH ====================
  const approvedStart = approvedTotal === 0 ? 0 : (approvedCurrentPage - 1) * approvedLimit + 1;
  const approvedEnd = Math.min(approvedCurrentPage * approvedLimit, approvedTotal);

  let approvedStartPage = Math.max(1, approvedCurrentPage - 2);
  let approvedEndPage = Math.min(approvedPages, approvedCurrentPage + 2);
  if (approvedCurrentPage <= 3) approvedEndPage = Math.min(5, approvedPages);
  if (approvedCurrentPage >= approvedPages - 2) approvedStartPage = Math.max(1, approvedPages - 4);

  const approvedPageNums = [];
  for (let i = approvedStartPage; i <= approvedEndPage; i++) approvedPageNums.push(i);

  // ==================== FAILED TAB PAGINATION MATH ====================
  const failedStart = failedTotal === 0 ? 0 : (failedCurrentPage - 1) * failedLimit + 1;
  const failedEnd = Math.min(failedCurrentPage * failedLimit, failedTotal);

  let failedStartPage = Math.max(1, failedCurrentPage - 2);
  let failedEndPage = Math.min(failedPages, failedCurrentPage + 2);
  if (failedCurrentPage <= 3) failedEndPage = Math.min(5, failedPages);
  if (failedCurrentPage >= failedPages - 2) failedStartPage = Math.max(1, failedPages - 4);

  const failedPageNums = [];
  for (let i = failedStartPage; i <= failedEndPage; i++) failedPageNums.push(i);

  // ==================== COMPLETED TAB PAGINATION MATH ====================
  const completedStart = completedTotal === 0 ? 0 : (completedCurrentPage - 1) * completedLimit + 1;
  const completedEnd = Math.min(completedCurrentPage * completedLimit, completedTotal);

  let completedStartPage = Math.max(1, completedCurrentPage - 2);
  let completedEndPage = Math.min(completedPages, completedCurrentPage + 2);
  if (completedCurrentPage <= 3) completedEndPage = Math.min(5, completedPages);
  if (completedCurrentPage >= completedPages - 2) completedStartPage = Math.max(1, completedPages - 4);

  const completedPageNums = [];
  for (let i = completedStartPage; i <= completedEndPage; i++) completedPageNums.push(i);

  // ==================== REUSABLE VEHICLE ROW ====================
  const renderVehicleRow = (item, index, opts) => {
    const { withSelection = false, startRecord, readOnly = false } = opts;
    const vehicle = item.vehicle || item;
    const chassisNumber = vehicle.chassisNumber || 'N/A';
    const modelName = vehicle.modelName || vehicle.model?.model_name || 'N/A';
    const colorName = vehicle.color?.name || 'N/A';
    const locationType = vehicle.locationType || 'N/A';
    const status = vehicle.status || 'sold';
    const syncInfo = item.syncInfo || {};

    const allocation = item.allocationInfo?.allocatedBooking || {};
    const booking = item.fullBookingDetails || {};

    const customerName =
      allocation.customerName
      || item.allocationInfo?.customerName
      || booking.customer?.name
      || 'N/A';

    const customerPhone =
      allocation.customerPhone
      || item.allocationInfo?.customerPhone
      || booking.customer?.mobile1
      || '';

    const bookingNumber =
      allocation.bookingNumber
      || item.allocationInfo?.bookingNumber
      || booking.bookingNumber
      || '';

    const bookingDate =
      allocation.bookingDate
      || booking.createdAt
      || booking.deliveredAt
      || '';

    const receivedAmount =
      allocation.receivedAmount
      || booking.pricing?.receivedAmount
      || item.allocationInfo?.bookingReceivedAmount
      || 0;

    let locationName = 'N/A';
    if (locationType === 'branch' && vehicle.unloadLocation) {
      locationName = vehicle.unloadLocation.name || 'Branch';
    } else if (locationType === 'subdealer' && vehicle.subdealerLocation) {
      locationName = vehicle.subdealerLocation.name || 'Subdealer';
    }

    const chassisValue = vehicle.chassisNumber;
    const isSelected = chassisValue ? selectedChassis.includes(chassisValue) : false;

    return (
      <CTableRow
        key={chassisNumber || index}
        style={{
          backgroundColor: withSelection && isSelected ? 'rgba(50, 31, 219, 0.06)' : undefined,
          transition: 'background-color 0.15s'
        }}
      >
        {withSelection && (
          <CTableDataCell onClick={(e) => e.stopPropagation()}>
            <CFormCheck
              checked={isSelected}
              onChange={() => toggleRow(chassisValue)}
              disabled={!chassisValue || syncLoading || readOnly || !canSyncMisOnly}
              aria-label={`Select ${chassisNumber}`}
            />
          </CTableDataCell>
        )}
        <CTableDataCell>{startRecord + index}</CTableDataCell>
        <CTableDataCell>
          <CBadge color="primary" className="fw-normal" style={{ fontSize: '12px' }}>
            {chassisNumber}
          </CBadge>
        </CTableDataCell>
        <CTableDataCell style={{ fontSize: '12px' }}>{modelName}</CTableDataCell>
        <CTableDataCell style={{ fontSize: '12px' }}>{colorName}</CTableDataCell>
        <CTableDataCell>
          <div className="d-flex flex-column">
            <span style={{ fontSize: '12px' }}>
              <CIcon icon={cilUser} size="sm" className="me-1 text-muted" />
              {customerName}
            </span>
            {customerPhone && (
              <small className="text-muted" style={{ fontSize: '10px' }}>
                <CIcon icon={cilPhone} size="sm" className="me-1" />
                {customerPhone}
              </small>
            )}
          </div>
        </CTableDataCell>
        <CTableDataCell>
          <div className="d-flex flex-column">
            {getLocationBadge(locationType)}
            <small className="text-muted" style={{ fontSize: '10px' }}>{locationName}</small>
          </div>
        </CTableDataCell>
        <CTableDataCell>
          <CBadge color={getStatusBadgeColor(status)}>
            {status ? status.replace('_', ' ').toUpperCase() : 'N/A'}
          </CBadge>
          {readOnly && (
            <div className="mt-1">
              <CBadge color={getSyncStatusColor(syncInfo.status)} style={{ fontSize: '10px' }}>
                {syncInfo.status || 'N/A'}
              </CBadge>
            </div>
          )}
        </CTableDataCell>
        <CTableDataCell>
          <div className="d-flex flex-column">
            <span style={{ fontSize: '11px' }}>
              <CIcon icon={cilMoney} size="sm" className="me-1 text-success" />
              {formatCurrency(receivedAmount)}
            </span>
            {bookingNumber && (
              <small className="text-muted" style={{ fontSize: '10px' }}>
                {bookingNumber}
              </small>
            )}
            {bookingDate && (
              <small className="text-muted" style={{ fontSize: '10px' }}>
                <CIcon icon={cilCalendar} size="sm" className="me-1" />
                {formatDate(bookingDate)}
              </small>
            )}
          </div>
        </CTableDataCell>
        <CTableDataCell>
          <CButton
            color="info"
            size="sm"
            variant="outline"
            onClick={(e) => handleViewVehicle(item, e)}
            className="px-2 py-1"
            title="View Details"
          >
            <CIcon icon={cilSearch} size="sm" />
          </CButton>
        </CTableDataCell>
      </CTableRow>
    );
  };

  // ==================== REUSABLE PUNCHING ROW (FAILED / COMPLETED) ====================
  const renderPunchingRow = (row, index, startRecord) => {
    const id = row._id || row.chassisNumber || index;
    return (
      <CTableRow key={id}>
        <CTableDataCell>{startRecord + index}</CTableDataCell>
        <CTableDataCell>
          <CBadge color="primary" className="fw-normal" style={{ fontSize: '12px' }}>
            {row.chassisNumber || 'N/A'}
          </CBadge>
        </CTableDataCell>
        <CTableDataCell style={{ fontSize: '12px' }}>
          {row.bookingNumber || 'N/A'}
        </CTableDataCell>
        <CTableDataCell style={{ fontSize: '12px' }}>{row.model || 'N/A'}</CTableDataCell>
        <CTableDataCell style={{ fontSize: '12px' }}>{row.color || 'N/A'}</CTableDataCell>
        <CTableDataCell>
          <div className="d-flex flex-column">
            <span style={{ fontSize: '12px' }}>
              <CIcon icon={cilUser} size="sm" className="me-1 text-muted" />
              {row.customerName || 'N/A'}
            </span>
            {row.customerMobile && (
              <small className="text-muted" style={{ fontSize: '10px' }}>
                <CIcon icon={cilPhone} size="sm" className="me-1" />
                {row.customerMobile}
              </small>
            )}
          </div>
        </CTableDataCell>
        <CTableDataCell style={{ fontSize: '12px' }}>
          {row.branch || 'N/A'}
          {row.bookingType && (
            <div>
              <CBadge color="secondary" style={{ fontSize: '10px' }}>
                {row.bookingType}
              </CBadge>
            </div>
          )}
        </CTableDataCell>
        <CTableDataCell>
          <CBadge color={getPunchingStatusColor(row.punchingStatus)}>
            {row.punchingStatus || 'N/A'}
          </CBadge>
          {row.failedStep && (
            <div>
              <small className="text-danger" style={{ fontSize: '10px' }}>
                Step: {row.failedStep}
              </small>
            </div>
          )}
        </CTableDataCell>
        <CTableDataCell>
          <div className="d-flex flex-column">
            {row.failureReason && (
              <small className="text-danger" style={{ fontSize: '10px' }} title={row.failureReason}>
                {row.failureReason.length > 60
                  ? `${row.failureReason.slice(0, 60)}…`
                  : row.failureReason}
              </small>
            )}
            {row.failedAt && (
              <small className="text-muted" style={{ fontSize: '10px' }}>
                <CIcon icon={cilCalendar} size="sm" className="me-1" />
                {formatDateTime(row.failedAt)}
              </small>
            )}
            {row.punchedAt && (
              <small className="text-muted" style={{ fontSize: '10px' }}>
                <CIcon icon={cilCheckCircle} size="sm" className="me-1 text-success" />
                Punched: {formatDateTime(row.punchedAt)}
              </small>
            )}
          </div>
        </CTableDataCell>
        <CTableDataCell>
          <CButton
            color="info"
            size="sm"
            variant="outline"
            onClick={(e) => handleViewPunching(row, e)}
            className="px-2 py-1"
            title="View Details"
          >
            <CIcon icon={cilSearch} size="sm" />
          </CButton>
        </CTableDataCell>
      </CTableRow>
    );
  };

  // ==================== RENDER ====================
  return (
    <div>
      <div className="title d-flex align-items-center gap-2">
        <CIcon icon={cilList} className="text-primary" />
        MIS Only Sold Vehicles (Not in DMS)
      </div>

      <CCard className="table-container mt-4">
        <CCardHeader className="card-header">
          <CNav variant="tabs" role="tablist">
            {canViewAllTab && (
              <CNavItem role="presentation">
                <CNavLink
                  active={activeTab === 'all'}
                  onClick={() => setActiveTab('all')}
                  role="tab"
                  style={{ cursor: 'pointer' }}
                >
                  <CIcon icon={cilList} className="me-1" />
                  All
                  <CBadge color="secondary" className="ms-2">
                    {total || 0}
                  </CBadge>
                  <small className="ms-1 text-muted" style={{ fontSize: '10px' }}>
                    NOT_SYNCED
                  </small>
                </CNavLink>
              </CNavItem>
            )}
            {canViewApprovedTab && (
              <CNavItem role="presentation">
                <CNavLink
                  active={activeTab === 'approved'}
                  onClick={() => setActiveTab('approved')}
                  role="tab"
                  style={{ cursor: 'pointer' }}
                >
                  <CIcon icon={cilCheckCircle} className="me-1" />
                  Approved
                  {approvedFetched && (
                    <CBadge color="info" className="ms-2">{approvedTotal || 0}</CBadge>
                  )}
                  <small className="ms-1 text-muted" style={{ fontSize: '10px' }}>
                    PROCESSING
                  </small>
                </CNavLink>
              </CNavItem>
            )}
            {/* ✅ NEW: Failed tab */}
            {canViewFailedTab && (
              <CNavItem role="presentation">
                <CNavLink
                  active={activeTab === 'failed'}
                  onClick={() => setActiveTab('failed')}
                  role="tab"
                  style={{ cursor: 'pointer' }}
                >
                  <CIcon icon={cilXCircle} className="me-1 text-danger" />
                  Failed
                  {failedFetched && (
                    <CBadge color="danger" className="ms-2">{failedTotal || 0}</CBadge>
                  )}
                  <small className="ms-1 text-muted" style={{ fontSize: '10px' }}>
                    PUNCHING
                  </small>
                </CNavLink>
              </CNavItem>
            )}
            {/* ✅ NEW: Completed tab */}
            {canViewCompletedTab && (
              <CNavItem role="presentation">
                <CNavLink
                  active={activeTab === 'completed'}
                  onClick={() => setActiveTab('completed')}
                  role="tab"
                  style={{ cursor: 'pointer' }}
                >
                  <CIcon icon={cilCheckCircle} className="me-1 text-success" />
                  Completed
                  {completedFetched && (
                    <CBadge color="success" className="ms-2">{completedTotal || 0}</CBadge>
                  )}
                  <small className="ms-1 text-muted" style={{ fontSize: '10px' }}>
                    PUNCHING
                  </small>
                </CNavLink>
              </CNavItem>
            )}
          </CNav>
        </CCardHeader>

        <CTabContent>
          {/* ==================== ALL TAB (NOT_SYNCED) ==================== */}
          {canViewAllTab && (
            <CTabPane visible={activeTab === 'all'} role="tabpanel">
              {loading && !vehicleData.length ? (
                <div className="d-flex justify-content-center align-items-center py-5">
                  <CSpinner color="primary" />
                  <span className="ms-3 text-muted">Loading not-synced vehicles...</span>
                </div>
              ) : error && !vehicleData.length ? (
                <div className="alert alert-danger m-3" role="alert">
                  <CIcon icon={cilWarning} className="me-2" />
                  {error}
                </div>
              ) : (
                <CCardBody>
                  <div className="d-flex justify-content-between mb-3 flex-wrap gap-2">
                    <div className="d-flex align-items-center gap-2 flex-wrap">
                      <div className="text-muted small">
                        <CIcon icon={cilFile} className="me-1" />
                        {statistics.total} sold vehicles not yet synced to DMS
                      </div>
                      {selectedChassis.length > 0 && (
                        <>
                          <CBadge color="dark">
                            {selectedChassis.length} selected
                          </CBadge>
                          <CButton
                            color="link"
                            size="sm"
                            className="p-0 text-muted"
                            onClick={clearSelection}
                            disabled={syncLoading}
                          >
                            Clear
                          </CButton>
                          {canSyncMisOnly && (
                            <CButton
                              color="primary"
                              size="sm"
                              onClick={handleBulkSync}
                              disabled={syncLoading}
                            >
                              {syncLoading ? (
                                <>
                                  <CSpinner size="sm" className="me-1" /> Syncing…
                                </>
                              ) : (
                                <>
                                  <CIcon icon={cilCloudDownload} className="me-1" />
                                  Sync to DMS ({selectedChassis.length})
                                </>
                              )}
                            </CButton>
                          )}
                        </>
                      )}
                    </div>
                    <div className="d-flex align-items-center gap-2">
                      <CFormLabel className="mb-0 text-muted" style={{ fontSize: '13px' }}>Search:</CFormLabel>
                      <CFormInput
                        type="text"
                        className="d-inline-block square-search"
                        value={searchTerm}
                        onChange={(e) => handleSearch(e.target.value)}
                        placeholder="Search by chassis, customer, model..."
                        style={{ width: '260px' }}
                      />
                    </div>
                  </div>

                  {loading && vehicleData.length > 0 && (
                    <div className="d-flex align-items-center py-2 text-muted" style={{ fontSize: '13px' }}>
                      <CSpinner size="sm" color="primary" className="me-2" /> Loading records…
                    </div>
                  )}

                  <div
                    className="responsive-table-wrapper"
                    style={{ opacity: loading && vehicleData.length > 0 ? 0.6 : 1, transition: 'opacity 0.2s' }}
                  >
                    <CTable striped bordered hover className="responsive-table">
                      <CTableHead>
                        <CTableRow>
                          <CTableHeaderCell style={{ width: '40px' }}>
                            <CFormCheck
                              checked={allOnPageSelected}
                              indeterminate={someOnPageSelected}
                              onChange={toggleSelectAllOnPage}
                              disabled={loading || currentPageChassis.length === 0 || syncLoading || !canSyncMisOnly}
                              aria-label="Select all on page"
                            />
                          </CTableHeaderCell>
                          <CTableHeaderCell style={{ width: '50px' }}>#</CTableHeaderCell>
                          <CTableHeaderCell>Chassis Number</CTableHeaderCell>
                          <CTableHeaderCell>Model</CTableHeaderCell>
                          <CTableHeaderCell>Color</CTableHeaderCell>
                          <CTableHeaderCell>Customer</CTableHeaderCell>
                          <CTableHeaderCell>Location</CTableHeaderCell>
                          <CTableHeaderCell>Status</CTableHeaderCell>
                          <CTableHeaderCell>Sale Info</CTableHeaderCell>
                          <CTableHeaderCell style={{ width: '100px' }}>Actions</CTableHeaderCell>
                        </CTableRow>
                      </CTableHead>
                      <CTableBody>
                        {vehicleData.length === 0 && !loading ? (
                          <CTableRow>
                            <CTableDataCell colSpan="10" className="text-center py-4">
                              <CIcon icon={cilWarning} className="me-2 text-muted" />
                              {searchQuery
                                ? `No results found for "${searchQuery}"`
                                : 'No not-synced vehicles available'}
                            </CTableDataCell>
                          </CTableRow>
                        ) : (
                          vehicleData.map((item, index) => {
                            const startRecord = (currentPage - 1) * limit + 1;
                            return renderVehicleRow(item, index, {
                              withSelection: true,
                              startRecord
                            });
                          })
                        )}
                      </CTableBody>
                    </CTable>
                  </div>

                  <div className="mt-3 border-top pt-3">
                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
                      <div className="d-flex align-items-center gap-2">
                        <CFormLabel className="mb-0 text-muted" style={{ fontSize: '13px' }}>Records per page:</CFormLabel>
                        <CFormSelect
                          value={limit}
                          onChange={(e) => handleLimitChange(e.target.value)}
                          style={{ width: '80px', height: '32px', fontSize: '13px' }}
                          size="sm"
                          disabled={loading || syncLoading}
                        >
                          {PAGE_SIZE_OPTIONS.map(n => <option key={n} value={n}>{n}</option>)}
                        </CFormSelect>
                      </div>
                      <span className="text-muted" style={{ fontSize: '13px' }}>
                        {loading ? 'Loading…' : `Showing ${start}–${end} of ${total} entries`}
                      </span>
                    </div>
                    {pages > 1 && (
                      <CPagination align="center" size="sm">
                        <CPaginationItem onClick={() => handlePageChange(1)} disabled={currentPage === 1 || loading || syncLoading}>«</CPaginationItem>
                        <CPaginationItem onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1 || loading || syncLoading}>
                          <CIcon icon={cilChevronLeft} />
                        </CPaginationItem>

                        {startPage > 1 && (
                          <>
                            <CPaginationItem onClick={() => handlePageChange(1)} disabled={loading || syncLoading}>1</CPaginationItem>
                            {startPage > 2 && <CPaginationItem disabled>…</CPaginationItem>}
                          </>
                        )}

                        {pageNums.map(p => (
                          <CPaginationItem key={p} active={p === currentPage} onClick={() => handlePageChange(p)} disabled={loading || syncLoading}>
                            {p}
                          </CPaginationItem>
                        ))}

                        {endPage < pages && (
                          <>
                            {endPage < pages - 1 && <CPaginationItem disabled>…</CPaginationItem>}
                            <CPaginationItem onClick={() => handlePageChange(pages)} disabled={loading || syncLoading}>{pages}</CPaginationItem>
                          </>
                        )}

                        <CPaginationItem onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === pages || loading || syncLoading}>
                          <CIcon icon={cilChevronRight} />
                        </CPaginationItem>
                        <CPaginationItem onClick={() => handlePageChange(pages)} disabled={currentPage === pages || loading || syncLoading}>»</CPaginationItem>
                      </CPagination>
                    )}
                  </div>
                </CCardBody>
              )}
            </CTabPane>
          )}

          {/* ==================== APPROVED TAB (PROCESSING) ==================== */}
          {canViewApprovedTab && (
            <CTabPane visible={activeTab === 'approved'} role="tabpanel">
              <CCardBody>
                <div className="d-flex justify-content-between mb-3 flex-wrap gap-2">
                  <div className="text-muted small">
                    <CIcon icon={cilCheckCircle} className="me-1 text-info" />
                    {approvedTotal} vehicle{approvedTotal !== 1 ? 's' : ''} currently in sync queue (PROCESSING)
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <CFormLabel className="mb-0 text-muted" style={{ fontSize: '13px' }}>
                      Search:
                    </CFormLabel>
                    <CFormInput
                      type="text"
                      className="d-inline-block square-search"
                      value={approvedSearchTerm}
                      onChange={(e) => handleApprovedSearch(e.target.value)}
                      placeholder="Search by chassis, customer, model..."
                      style={{ width: '260px' }}
                    />
                    <CButton
                      color="outline-secondary"
                      size="sm"
                      onClick={() =>
                        fetchApprovedVehicles(approvedCurrentPage, approvedLimit, approvedSearchQuery)
                      }
                      disabled={approvedLoading}
                    >
                      {approvedLoading ? <CSpinner size="sm" /> : 'Refresh'}
                    </CButton>
                  </div>
                </div>

                {approvedLoading && !approvedVehicleData.length ? (
                  <div className="d-flex justify-content-center align-items-center py-5">
                    <CSpinner color="primary" />
                    <span className="ms-3 text-muted">Loading approved vehicles...</span>
                  </div>
                ) : approvedError && !approvedVehicleData.length ? (
                  <div className="alert alert-danger m-3" role="alert">
                    <CIcon icon={cilWarning} className="me-2" />
                    {approvedError}
                  </div>
                ) : (
                  <>
                    <div
                      className="responsive-table-wrapper"
                      style={{ opacity: approvedLoading && approvedVehicleData.length > 0 ? 0.6 : 1, transition: 'opacity 0.2s' }}
                    >
                      <CTable striped bordered hover className="responsive-table">
                        <CTableHead>
                          <CTableRow>
                            <CTableHeaderCell style={{ width: '50px' }}>#</CTableHeaderCell>
                            <CTableHeaderCell>Chassis Number</CTableHeaderCell>
                            <CTableHeaderCell>Model</CTableHeaderCell>
                            <CTableHeaderCell>Color</CTableHeaderCell>
                            <CTableHeaderCell>Customer</CTableHeaderCell>
                            <CTableHeaderCell>Location</CTableHeaderCell>
                            <CTableHeaderCell>Status / Sync</CTableHeaderCell>
                            <CTableHeaderCell>Sale Info</CTableHeaderCell>
                            <CTableHeaderCell style={{ width: '100px' }}>Actions</CTableHeaderCell>
                          </CTableRow>
                        </CTableHead>
                        <CTableBody>
                          {approvedVehicleData.length === 0 ? (
                            <CTableRow>
                              <CTableDataCell colSpan="9" className="text-center py-4">
                                <CIcon icon={cilWarning} className="me-2 text-muted" />
                                {approvedSearchQuery
                                  ? `No results found for "${approvedSearchQuery}"`
                                  : 'No approved (PROCESSING) vehicles available'}
                              </CTableDataCell>
                            </CTableRow>
                          ) : (
                            approvedVehicleData.map((item, index) => {
                              const startRecord = (approvedCurrentPage - 1) * approvedLimit + 1;
                              return renderVehicleRow(item, index, {
                                withSelection: false,
                                readOnly: true,
                                startRecord
                              });
                            })
                          )}
                        </CTableBody>
                      </CTable>
                    </div>

                    <div className="mt-3 border-top pt-3">
                      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
                        <div className="d-flex align-items-center gap-2">
                          <CFormLabel className="mb-0 text-muted" style={{ fontSize: '13px' }}>Records per page:</CFormLabel>
                          <CFormSelect
                            value={approvedLimit}
                            onChange={(e) => handleApprovedLimitChange(e.target.value)}
                            style={{ width: '80px', height: '32px', fontSize: '13px' }}
                            size="sm"
                            disabled={approvedLoading}
                          >
                            {PAGE_SIZE_OPTIONS.map(n => <option key={n} value={n}>{n}</option>)}
                          </CFormSelect>
                        </div>
                        <span className="text-muted" style={{ fontSize: '13px' }}>
                          {approvedLoading ? 'Loading…' : `Showing ${approvedStart}–${approvedEnd} of ${approvedTotal} entries`}
                        </span>
                      </div>
                      {approvedPages > 1 && (
                        <CPagination align="center" size="sm">
                          <CPaginationItem onClick={() => handleApprovedPageChange(1)} disabled={approvedCurrentPage === 1 || approvedLoading}>«</CPaginationItem>
                          <CPaginationItem onClick={() => handleApprovedPageChange(approvedCurrentPage - 1)} disabled={approvedCurrentPage === 1 || approvedLoading}>
                            <CIcon icon={cilChevronLeft} />
                          </CPaginationItem>

                          {approvedStartPage > 1 && (
                            <>
                              <CPaginationItem onClick={() => handleApprovedPageChange(1)} disabled={approvedLoading}>1</CPaginationItem>
                              {approvedStartPage > 2 && <CPaginationItem disabled>…</CPaginationItem>}
                            </>
                          )}

                          {approvedPageNums.map(p => (
                            <CPaginationItem key={p} active={p === approvedCurrentPage} onClick={() => handleApprovedPageChange(p)} disabled={approvedLoading}>
                              {p}
                            </CPaginationItem>
                          ))}

                          {approvedEndPage < approvedPages && (
                            <>
                              {approvedEndPage < approvedPages - 1 && <CPaginationItem disabled>…</CPaginationItem>}
                              <CPaginationItem onClick={() => handleApprovedPageChange(approvedPages)} disabled={approvedLoading}>{approvedPages}</CPaginationItem>
                            </>
                          )}

                          <CPaginationItem onClick={() => handleApprovedPageChange(approvedCurrentPage + 1)} disabled={approvedCurrentPage === approvedPages || approvedLoading}>
                            <CIcon icon={cilChevronRight} />
                          </CPaginationItem>
                          <CPaginationItem onClick={() => handleApprovedPageChange(approvedPages)} disabled={approvedCurrentPage === approvedPages || approvedLoading}>»</CPaginationItem>
                        </CPagination>
                      )}
                    </div>
                  </>
                )}
              </CCardBody>
            </CTabPane>
          )}

          {/* ==================== FAILED TAB (PUNCHING) ==================== */}
          {canViewFailedTab && (
            <CTabPane visible={activeTab === 'failed'} role="tabpanel">
              <CCardBody>
                <div className="d-flex justify-content-between mb-3 flex-wrap gap-2">
                  <div className="text-muted small">
                    <CIcon icon={cilXCircle} className="me-1 text-danger" />
                    {failedTotal} punching record{failedTotal !== 1 ? 's' : ''} failed
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <CFormLabel className="mb-0 text-muted" style={{ fontSize: '13px' }}>
                      Search:
                    </CFormLabel>
                    <CFormInput
                      type="text"
                      className="d-inline-block square-search"
                      value={failedSearchTerm}
                      onChange={(e) => handleFailedSearch(e.target.value)}
                      placeholder="Search by chassis, customer, booking..."
                      style={{ width: '260px' }}
                    />
                    <CButton
                      color="outline-secondary"
                      size="sm"
                      onClick={() => fetchFailed(failedCurrentPage, failedLimit, failedSearchQuery)}
                      disabled={failedLoading}
                    >
                      {failedLoading ? <CSpinner size="sm" /> : 'Refresh'}
                    </CButton>
                  </div>
                </div>

                {failedLoading && !failedData.length ? (
                  <div className="d-flex justify-content-center align-items-center py-5">
                    <CSpinner color="primary" />
                    <span className="ms-3 text-muted">Loading failed punching records...</span>
                  </div>
                ) : failedError && !failedData.length ? (
                  <div className="alert alert-danger m-3" role="alert">
                    <CIcon icon={cilWarning} className="me-2" />
                    {failedError}
                  </div>
                ) : (
                  <>
                    <div
                      className="responsive-table-wrapper"
                      style={{ opacity: failedLoading && failedData.length > 0 ? 0.6 : 1, transition: 'opacity 0.2s' }}
                    >
                      <CTable striped bordered hover className="responsive-table">
                        <CTableHead>
                          <CTableRow>
                            <CTableHeaderCell style={{ width: '50px' }}>#</CTableHeaderCell>
                            <CTableHeaderCell>Chassis Number</CTableHeaderCell>
                            <CTableHeaderCell>Booking No.</CTableHeaderCell>
                            <CTableHeaderCell>Model</CTableHeaderCell>
                            <CTableHeaderCell>Color</CTableHeaderCell>
                            <CTableHeaderCell>Customer</CTableHeaderCell>
                            <CTableHeaderCell>Branch</CTableHeaderCell>
                            <CTableHeaderCell>Punching Status</CTableHeaderCell>
                            <CTableHeaderCell>Failure Info</CTableHeaderCell>
                            <CTableHeaderCell style={{ width: '100px' }}>Actions</CTableHeaderCell>
                          </CTableRow>
                        </CTableHead>
                        <CTableBody>
                          {failedData.length === 0 ? (
                            <CTableRow>
                              <CTableDataCell colSpan="10" className="text-center py-4">
                                <CIcon icon={cilWarning} className="me-2 text-muted" />
                                {failedSearchQuery
                                  ? `No results found for "${failedSearchQuery}"`
                                  : 'No failed punching records available'}
                              </CTableDataCell>
                            </CTableRow>
                          ) : (
                            failedData.map((row, index) => {
                              const startRecord = (failedCurrentPage - 1) * failedLimit + 1;
                              return renderPunchingRow(row, index, startRecord);
                            })
                          )}
                        </CTableBody>
                      </CTable>
                    </div>

                    <div className="mt-3 border-top pt-3">
                      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
                        <div className="d-flex align-items-center gap-2">
                          <CFormLabel className="mb-0 text-muted" style={{ fontSize: '13px' }}>Records per page:</CFormLabel>
                          <CFormSelect
                            value={failedLimit}
                            onChange={(e) => handleFailedLimitChange(e.target.value)}
                            style={{ width: '80px', height: '32px', fontSize: '13px' }}
                            size="sm"
                            disabled={failedLoading}
                          >
                            {PAGE_SIZE_OPTIONS.map(n => <option key={n} value={n}>{n}</option>)}
                          </CFormSelect>
                        </div>
                        <span className="text-muted" style={{ fontSize: '13px' }}>
                          {failedLoading ? 'Loading…' : `Showing ${failedStart}–${failedEnd} of ${failedTotal} entries`}
                        </span>
                      </div>
                      {failedPages > 1 && (
                        <CPagination align="center" size="sm">
                          <CPaginationItem onClick={() => handleFailedPageChange(1)} disabled={failedCurrentPage === 1 || failedLoading}>«</CPaginationItem>
                          <CPaginationItem onClick={() => handleFailedPageChange(failedCurrentPage - 1)} disabled={failedCurrentPage === 1 || failedLoading}>
                            <CIcon icon={cilChevronLeft} />
                          </CPaginationItem>

                          {failedStartPage > 1 && (
                            <>
                              <CPaginationItem onClick={() => handleFailedPageChange(1)} disabled={failedLoading}>1</CPaginationItem>
                              {failedStartPage > 2 && <CPaginationItem disabled>…</CPaginationItem>}
                            </>
                          )}

                          {failedPageNums.map(p => (
                            <CPaginationItem key={p} active={p === failedCurrentPage} onClick={() => handleFailedPageChange(p)} disabled={failedLoading}>
                              {p}
                            </CPaginationItem>
                          ))}

                          {failedEndPage < failedPages && (
                            <>
                              {failedEndPage < failedPages - 1 && <CPaginationItem disabled>…</CPaginationItem>}
                              <CPaginationItem onClick={() => handleFailedPageChange(failedPages)} disabled={failedLoading}>{failedPages}</CPaginationItem>
                            </>
                          )}

                          <CPaginationItem onClick={() => handleFailedPageChange(failedCurrentPage + 1)} disabled={failedCurrentPage === failedPages || failedLoading}>
                            <CIcon icon={cilChevronRight} />
                          </CPaginationItem>
                          <CPaginationItem onClick={() => handleFailedPageChange(failedPages)} disabled={failedCurrentPage === failedPages || failedLoading}>»</CPaginationItem>
                        </CPagination>
                      )}
                    </div>
                  </>
                )}
              </CCardBody>
            </CTabPane>
          )}

          {/* ==================== COMPLETED TAB (PUNCHING) ==================== */}
          {canViewCompletedTab && (
            <CTabPane visible={activeTab === 'completed'} role="tabpanel">
              <CCardBody>
                <div className="d-flex justify-content-between mb-3 flex-wrap gap-2">
                  <div className="text-muted small">
                    <CIcon icon={cilCheckCircle} className="me-1 text-success" />
                    {completedTotal} punching record{completedTotal !== 1 ? 's' : ''} completed
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <CFormLabel className="mb-0 text-muted" style={{ fontSize: '13px' }}>
                      Search:
                    </CFormLabel>
                    <CFormInput
                      type="text"
                      className="d-inline-block square-search"
                      value={completedSearchTerm}
                      onChange={(e) => handleCompletedSearch(e.target.value)}
                      placeholder="Search by chassis, customer, booking..."
                      style={{ width: '260px' }}
                    />
                    <CButton
                      color="outline-secondary"
                      size="sm"
                      onClick={() => fetchCompleted(completedCurrentPage, completedLimit, completedSearchQuery)}
                      disabled={completedLoading}
                    >
                      {completedLoading ? <CSpinner size="sm" /> : 'Refresh'}
                    </CButton>
                  </div>
                </div>

                {completedLoading && !completedData.length ? (
                  <div className="d-flex justify-content-center align-items-center py-5">
                    <CSpinner color="primary" />
                    <span className="ms-3 text-muted">Loading completed punching records...</span>
                  </div>
                ) : completedError && !completedData.length ? (
                  <div className="alert alert-danger m-3" role="alert">
                    <CIcon icon={cilWarning} className="me-2" />
                    {completedError}
                  </div>
                ) : (
                  <>
                    <div
                      className="responsive-table-wrapper"
                      style={{ opacity: completedLoading && completedData.length > 0 ? 0.6 : 1, transition: 'opacity 0.2s' }}
                    >
                      <CTable striped bordered hover className="responsive-table">
                        <CTableHead>
                          <CTableRow>
                            <CTableHeaderCell style={{ width: '50px' }}>#</CTableHeaderCell>
                            <CTableHeaderCell>Chassis Number</CTableHeaderCell>
                            <CTableHeaderCell>Booking No.</CTableHeaderCell>
                            <CTableHeaderCell>Model</CTableHeaderCell>
                            <CTableHeaderCell>Color</CTableHeaderCell>
                            <CTableHeaderCell>Customer</CTableHeaderCell>
                            <CTableHeaderCell>Branch</CTableHeaderCell>
                            <CTableHeaderCell>Punching Status</CTableHeaderCell>
                            <CTableHeaderCell>Failure Info</CTableHeaderCell>
                            <CTableHeaderCell style={{ width: '100px' }}>Actions</CTableHeaderCell>
                          </CTableRow>
                        </CTableHead>
                        <CTableBody>
                          {completedData.length === 0 ? (
                            <CTableRow>
                              <CTableDataCell colSpan="10" className="text-center py-4">
                                <CIcon icon={cilWarning} className="me-2 text-muted" />
                                {completedSearchQuery
                                  ? `No results found for "${completedSearchQuery}"`
                                  : 'No completed punching records available'}
                              </CTableDataCell>
                            </CTableRow>
                          ) : (
                            completedData.map((row, index) => {
                              const startRecord = (completedCurrentPage - 1) * completedLimit + 1;
                              return renderPunchingRow(row, index, startRecord);
                            })
                          )}
                        </CTableBody>
                      </CTable>
                    </div>

                    <div className="mt-3 border-top pt-3">
                      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
                        <div className="d-flex align-items-center gap-2">
                          <CFormLabel className="mb-0 text-muted" style={{ fontSize: '13px' }}>Records per page:</CFormLabel>
                          <CFormSelect
                            value={completedLimit}
                            onChange={(e) => handleCompletedLimitChange(e.target.value)}
                            style={{ width: '80px', height: '32px', fontSize: '13px' }}
                            size="sm"
                            disabled={completedLoading}
                          >
                            {PAGE_SIZE_OPTIONS.map(n => <option key={n} value={n}>{n}</option>)}
                          </CFormSelect>
                        </div>
                        <span className="text-muted" style={{ fontSize: '13px' }}>
                          {completedLoading ? 'Loading…' : `Showing ${completedStart}–${completedEnd} of ${completedTotal} entries`}
                        </span>
                      </div>
                      {completedPages > 1 && (
                        <CPagination align="center" size="sm">
                          <CPaginationItem onClick={() => handleCompletedPageChange(1)} disabled={completedCurrentPage === 1 || completedLoading}>«</CPaginationItem>
                          <CPaginationItem onClick={() => handleCompletedPageChange(completedCurrentPage - 1)} disabled={completedCurrentPage === 1 || completedLoading}>
                            <CIcon icon={cilChevronLeft} />
                          </CPaginationItem>

                          {completedStartPage > 1 && (
                            <>
                              <CPaginationItem onClick={() => handleCompletedPageChange(1)} disabled={completedLoading}>1</CPaginationItem>
                              {completedStartPage > 2 && <CPaginationItem disabled>…</CPaginationItem>}
                            </>
                          )}

                          {completedPageNums.map(p => (
                            <CPaginationItem key={p} active={p === completedCurrentPage} onClick={() => handleCompletedPageChange(p)} disabled={completedLoading}>
                              {p}
                            </CPaginationItem>
                          ))}

                          {completedEndPage < completedPages && (
                            <>
                              {completedEndPage < completedPages - 1 && <CPaginationItem disabled>…</CPaginationItem>}
                              <CPaginationItem onClick={() => handleCompletedPageChange(completedPages)} disabled={completedLoading}>{completedPages}</CPaginationItem>
                            </>
                          )}

                          <CPaginationItem onClick={() => handleCompletedPageChange(completedCurrentPage + 1)} disabled={completedCurrentPage === completedPages || completedLoading}>
                            <CIcon icon={cilChevronRight} />
                          </CPaginationItem>
                          <CPaginationItem onClick={() => handleCompletedPageChange(completedPages)} disabled={completedCurrentPage === completedPages || completedLoading}>»</CPaginationItem>
                        </CPagination>
                      )}
                    </div>
                  </>
                )}
              </CCardBody>
            </CTabPane>
          )}
        </CTabContent>
      </CCard>

      {/* ==================== VEHICLE / PUNCHING VIEW MODAL (shared) ==================== */}
      <CModal
        visible={viewModalVisible}
        onClose={() => { setViewModalVisible(false); setSelectedVehicle(null); }}
        size="lg"
        scrollable
      >
        <CModalHeader className="border-bottom">
          <CModalTitle className="d-flex align-items-center">
            <CIcon icon={cilInfo} className="me-2 text-primary" />
            {selectedVehicle?.__punching
              ? 'Punching Status Details'
              : 'Sold Vehicle Details - MIS Only'}
          </CModalTitle>
        </CModalHeader>
        <CModalBody>
          {viewLoading ? (
            <div className="d-flex justify-content-center py-4"><CSpinner color="primary" /></div>
          ) : selectedVehicle && selectedVehicle.__punching ? (() => {
            // ✅ NEW: Punching record rendering
            const row = selectedVehicle;
            return (
              <div className="vehicle-details">
                <div className={`alert ${row.punchingStatus === 'FAILED' ? 'alert-danger' : 'alert-success'} d-flex align-items-center mb-4`}>
                  <CIcon icon={row.punchingStatus === 'FAILED' ? cilXCircle : cilCheckCircle} className="me-2" />
                  <span>
                    <strong>Punching Status:</strong>{' '}
                    <CBadge color={getPunchingStatusColor(row.punchingStatus)}>
                      {row.punchingStatus || 'N/A'}
                    </CBadge>{' '}
                    {row.punchingNote ? `— ${row.punchingNote}` : ''}
                  </span>
                </div>

                <div className="card border-0 shadow-sm mb-4">
                  <div className="card-header bg-light">
                    <h6 className="mb-0">
                      <CIcon icon={cilFile} className="me-2 text-primary" />
                      Booking Information
                    </h6>
                  </div>
                  <div className="card-body">
                    <CRow>
                      <CCol md={6}>
                        <div className="mb-3">
                          <label className="text-muted small fw-bold">Booking Number</label>
                          <p className="mb-0">
                            {row.bookingNumber
                              ? <CBadge color="primary">{row.bookingNumber}</CBadge>
                              : 'N/A'}
                          </p>
                        </div>
                        <div className="mb-3">
                          <label className="text-muted small fw-bold">Chassis Number</label>
                          <p className="fw-bold mb-0">{row.chassisNumber || 'N/A'}</p>
                        </div>
                        <div className="mb-3">
                          <label className="text-muted small fw-bold">Model</label>
                          <p className="mb-0">{row.model || 'N/A'}</p>
                        </div>
                        <div className="mb-3">
                          <label className="text-muted small fw-bold">Color</label>
                          <p className="mb-0">{row.color || 'N/A'}</p>
                        </div>
                      </CCol>
                      <CCol md={6}>
                        <div className="mb-3">
                          <label className="text-muted small fw-bold">Customer Name</label>
                          <p className="fw-bold mb-0">{row.customerName || 'N/A'}</p>
                        </div>
                        <div className="mb-3">
                          <label className="text-muted small fw-bold">Customer Mobile</label>
                          <p className="mb-0">{row.customerMobile || 'N/A'}</p>
                        </div>
                        <div className="mb-3">
                          <label className="text-muted small fw-bold">Branch</label>
                          <p className="mb-0">{row.branch || 'N/A'}</p>
                        </div>
                        <div className="mb-3">
                          <label className="text-muted small fw-bold">Booking Type</label>
                          <p className="mb-0">
                            <CBadge color="secondary">{row.bookingType || 'N/A'}</CBadge>
                          </p>
                        </div>
                      </CCol>
                    </CRow>
                  </div>
                </div>

                {row.punchingStatus === 'FAILED' && (
                  <div className="card border-0 shadow-sm mb-4">
                    <div className="card-header bg-danger text-white">
                      <h6 className="mb-0">
                        <CIcon icon={cilXCircle} className="me-2" />
                        Failure Information
                      </h6>
                    </div>
                    <div className="card-body">
                      <CRow>
                        <CCol md={6}>
                          <label className="text-muted small fw-bold">Failed Step</label>
                          <p className="mb-2">{row.failedStep || 'N/A'}</p>
                        </CCol>
                        <CCol md={6}>
                          <label className="text-muted small fw-bold">Failed At</label>
                          <p className="mb-2">{formatDateTime(row.failedAt)}</p>
                        </CCol>
                      </CRow>
                      <CRow>
                        <CCol xs={12}>
                          <label className="text-muted small fw-bold">Failure Reason</label>
                          <p className="mb-0 text-danger">{row.failureReason || 'N/A'}</p>
                        </CCol>
                      </CRow>
                    </div>
                  </div>
                )}

                {Array.isArray(row.history) && row.history.length > 0 && (
                  <div className="card border-0 shadow-sm mb-4">
                    <div className="card-header bg-light">
                      <h6 className="mb-0">
                        <CIcon icon={cilCalendar} className="me-2 text-secondary" />
                        History
                      </h6>
                    </div>
                    <div className="card-body">
                      {row.history.map((h, i) => (
                        <div key={i} className="border-bottom pb-2 mb-2">
                          <div className="d-flex justify-content-between">
                            <CBadge color={getPunchingStatusColor(h.status)}>
                              {h.status || 'N/A'}
                            </CBadge>
                            <small className="text-muted">{formatDateTime(h.at)}</small>
                          </div>
                          {h.note && <p className="mb-1 small">{h.note}</p>}
                          {h.failureReason && (
                            <p className="mb-1 small text-danger">{h.failureReason}</p>
                          )}
                          {h.failedStep && (
                            <small className="text-muted d-block">
                              Step: {h.failedStep}
                            </small>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="card border-0 shadow-sm">
                  <div className="card-header bg-light">
                    <h6 className="mb-0">
                      <CIcon icon={cilInfo} className="me-2 text-muted" />
                      Additional Information
                    </h6>
                  </div>
                  <div className="card-body">
                    <CRow>
                      <CCol md={6}>
                        <label className="text-muted small fw-bold">Punched At</label>
                        <p className="mb-2">{formatDateTime(row.punchedAt)}</p>
                      </CCol>
                      <CCol md={6}>
                        <label className="text-muted small fw-bold">Last Updated</label>
                        <p className="mb-2">{formatDateTime(row.updatedAt)}</p>
                      </CCol>
                    </CRow>
                    <CRow>
                      <CCol md={6}>
                        <label className="text-muted small fw-bold">Created At</label>
                        <p className="mb-2">{formatDateTime(row.createdAt)}</p>
                      </CCol>
                      <CCol md={6}>
                        <label className="text-muted small fw-bold">Record ID</label>
                        <p className="mb-2" style={{ fontSize: '12px' }}>
                          {row._id ? <CBadge color="secondary">{row._id}</CBadge> : 'N/A'}
                        </p>
                      </CCol>
                    </CRow>
                  </div>
                </div>

                <div className="mt-4 d-flex gap-2 justify-content-end border-top pt-3">
                  <CButton
                    color="secondary"
                    onClick={() => {
                      setViewModalVisible(false);
                      setSelectedVehicle(null);
                    }}
                  >
                    Close
                  </CButton>
                </div>
              </div>
            );
          })() : selectedVehicle ? (() => {
            const vehicle = selectedVehicle.vehicle || selectedVehicle;
            const summary = selectedVehicle.summary || {};
            const allocationInfo = selectedVehicle.allocationInfo || {};
            const approvalStatus = selectedVehicle.approvalStatus || {};
            const syncInfo = selectedVehicle.syncInfo || {};
            const ageDescription = selectedVehicle.ageDescription || 'N/A';

            const allocatedBooking = allocationInfo.allocatedBooking || {};
            const booking = selectedVehicle.fullBookingDetails || {};
            const customer = booking.customer || {};
            const dmsInfo = selectedVehicle.dmsInfo || {};

            const customerName =
              allocatedBooking.customerName
              || allocationInfo.customerName
              || customer.name
              || 'N/A';

            const customerPhone =
              allocatedBooking.customerPhone
              || allocationInfo.customerPhone
              || customer.mobile1
              || 'N/A';

            const customerAadhaar =
              allocationInfo.customerAadhaar
              || customer.aadharNumber
              || 'N/A';

            const bookingNumber =
              allocatedBooking.bookingNumber
              || allocationInfo.bookingNumber
              || booking.bookingNumber
              || '';

            const bookingDate =
              allocatedBooking.bookingDate
              || booking.createdAt
              || booking.deliveredAt
              || '';

            const receivedAmount =
              allocatedBooking.receivedAmount
              || booking.pricing?.receivedAmount
              || allocationInfo.bookingReceivedAmount
              || 0;

            const qrCodeUrl = getQrCodeUrl(vehicle.qrCode);

            return (
              <div className="vehicle-details">
                <div className="alert alert-info d-flex align-items-center mb-4">
                  <CIcon icon={cilCheckCircle} className="me-2" />
                  <span>
                    <strong>MIS Only Sold Vehicle:</strong> This vehicle exists in MIS as <strong>sold</strong> but is not
                    present in DMS stock records.
                  </span>
                </div>

                {Object.keys(syncInfo).length > 0 && (
                  <div className="card border-0 shadow-sm mb-4">
                    <div className="card-header bg-light">
                      <h6 className="mb-0">
                        <CIcon icon={cilCloudDownload} className="me-2 text-info" />
                        Sync Status
                      </h6>
                    </div>
                    <div className="card-body">
                      <CRow>
                        <CCol md={4}>
                          <label className="text-muted small fw-bold">Status</label>
                          <p className="mb-0">
                            <CBadge color={getSyncStatusColor(syncInfo.status)}>
                              {syncInfo.status || 'NOT_SYNCED'}
                            </CBadge>
                          </p>
                        </CCol>
                        <CCol md={4}>
                          <label className="text-muted small fw-bold">Action</label>
                          <p className="mb-0">{syncInfo.action || 'N/A'}</p>
                        </CCol>
                        <CCol md={4}>
                          <label className="text-muted small fw-bold">Job ID</label>
                          <p className="mb-0" style={{ fontSize: '12px' }}>
                            {syncInfo.jobId ? (
                              <CBadge color="secondary">{syncInfo.jobId}</CBadge>
                            ) : 'N/A'}
                          </p>
                        </CCol>
                      </CRow>
                      <CRow className="mt-2">
                        <CCol md={4}>
                          <label className="text-muted small fw-bold">Started At</label>
                          <p className="mb-0">{formatDateTime(syncInfo.startedAt)}</p>
                        </CCol>
                        <CCol md={4}>
                          <label className="text-muted small fw-bold">Finished At</label>
                          <p className="mb-0">{formatDateTime(syncInfo.finishedAt)}</p>
                        </CCol>
                        <CCol md={4}>
                          <label className="text-muted small fw-bold">Last Updated</label>
                          <p className="mb-0">{formatDateTime(syncInfo.lastUpdated)}</p>
                        </CCol>
                      </CRow>
                    </div>
                  </div>
                )}

                {Object.keys(dmsInfo).length > 0 && (
                  <div className="card border-0 shadow-sm mb-4">
                    <div className="card-header bg-light">
                      <h6 className="mb-0">
                        <CIcon icon={cilTruck} className="me-2 text-secondary" />
                        DMS Info
                      </h6>
                    </div>
                    <div className="card-body">
                      <CRow>
                        <CCol md={4}>
                          <label className="text-muted small fw-bold">Branch</label>
                          <p className="mb-2">{dmsInfo.branch || 'N/A'}</p>
                        </CCol>
                        <CCol md={4}>
                          <label className="text-muted small fw-bold">Plant</label>
                          <p className="mb-2">{dmsInfo.plant || 'N/A'}</p>
                        </CCol>
                        <CCol md={4}>
                          <label className="text-muted small fw-bold">TVS Invoice No</label>
                          <p className="mb-2">{dmsInfo.tvsInvoiceNo || 'N/A'}</p>
                        </CCol>
                      </CRow>
                      <CRow>
                        <CCol md={4}>
                          <label className="text-muted small fw-bold">Days in Stock (DLR)</label>
                          <p className="mb-2">{dmsInfo.daysInStockDLR ?? 'N/A'}</p>
                        </CCol>
                        <CCol md={4}>
                          <label className="text-muted small fw-bold">Vehicle Value</label>
                          <p className="mb-2">{formatCurrency(dmsInfo.vehValue)}</p>
                        </CCol>
                        <CCol md={4}>
                          <label className="text-muted small fw-bold">Presence</label>
                          <p className="mb-2">
                            <CBadge color="info">{dmsInfo.presence || 'N/A'}</CBadge>
                          </p>
                        </CCol>
                      </CRow>
                    </div>
                  </div>
                )}

                <div className="card border-0 shadow-sm mb-4">
                  <div className="card-header bg-warning text-dark">
                    <h5 className="mb-0">
                      <CIcon icon={cilUser} className="me-2" />
                      Sale &amp; Customer Information
                    </h5>
                  </div>
                  <div className="card-body">
                    <CRow>
                      <CCol md={6}>
                        <div className="mb-3">
                          <label className="text-muted small fw-bold">Customer Name</label>
                          <p className="fw-bold mb-0">{customerName}</p>
                        </div>
                        <div className="mb-3">
                          <label className="text-muted small fw-bold">Customer Phone</label>
                          <p className="mb-0">{customerPhone}</p>
                        </div>
                        <div className="mb-3">
                          <label className="text-muted small fw-bold">Customer Aadhaar</label>
                          <p className="mb-0">{customerAadhaar}</p>
                        </div>
                      </CCol>
                      <CCol md={6}>
                        <div className="mb-3">
                          <label className="text-muted small fw-bold">Booking Number</label>
                          <p className="mb-0">
                            {bookingNumber
                              ? <CBadge color="primary">{bookingNumber}</CBadge>
                              : 'N/A'}
                          </p>
                        </div>
                        <div className="mb-3">
                          <label className="text-muted small fw-bold">Booking Date</label>
                          <p className="mb-0">{formatDateTime(bookingDate)}</p>
                        </div>
                        <div className="mb-3">
                          <label className="text-muted small fw-bold">Received Amount</label>
                          <p className="fw-bold text-success mb-0">
                            {formatCurrency(receivedAmount)}
                          </p>
                        </div>
                      </CCol>
                    </CRow>
                  </div>
                </div>

                <div className="card border-0 shadow-sm mb-4">
                  <div className="card-header bg-primary text-white">
                    <h5 className="mb-0">
                      <CIcon icon={cilCheckCircle} className="me-2" />
                      Vehicle Information
                    </h5>
                  </div>
                  <div className="card-body">
                    <CRow>
                      <CCol md={6}>
                        <div className="mb-3">
                          <label className="text-muted small fw-bold">Chassis Number</label>
                          <p className="fw-bold mb-0">{vehicle.chassisNumber || 'N/A'}</p>
                        </div>
                        <div className="mb-3">
                          <label className="text-muted small fw-bold">Engine Number</label>
                          <p className="mb-0">{vehicle.engineNumber || 'N/A'}</p>
                        </div>
                        <div className="mb-3">
                          <label className="text-muted small fw-bold">Model</label>
                          <p className="mb-0">{vehicle.modelName || vehicle.model?.model_name || 'N/A'}</p>
                        </div>
                        <div className="mb-3">
                          <label className="text-muted small fw-bold">Type</label>
                          <p className="mb-0">
                            <CBadge color={vehicle.type === 'EV' ? 'success' : 'primary'}>
                              {vehicle.type || 'N/A'}
                            </CBadge>
                          </p>
                        </div>
                      </CCol>
                      <CCol md={6}>
                        <div className="mb-3">
                          <label className="text-muted small fw-bold">Color</label>
                          <p className="mb-0">{vehicle.color?.name || 'N/A'}</p>
                        </div>
                        <div className="mb-3">
                          <label className="text-muted small fw-bold">Location Type</label>
                          <p className="mb-0">{getLocationBadge(vehicle.locationType)}</p>
                        </div>
                        <div className="mb-3">
                          <label className="text-muted small fw-bold">Location</label>
                          <p className="mb-0">
                            {vehicle.locationType === 'branch' && vehicle.unloadLocation?.name}
                            {vehicle.locationType === 'subdealer' && vehicle.subdealerLocation?.name}
                            {!vehicle.locationType && 'N/A'}
                          </p>
                        </div>
                        <div className="mb-3">
                          <label className="text-muted small fw-bold">Status</label>
                          <p className="mb-0">
                            <CBadge color={getStatusBadgeColor(vehicle.status)}>
                              {vehicle.status ? vehicle.status.replace('_', ' ').toUpperCase() : 'N/A'}
                            </CBadge>
                          </p>
                        </div>
                      </CCol>
                    </CRow>
                  </div>
                </div>

                <div className="row g-3 mb-4">
                  <div className="col-md-4">
                    <div className="card border-0 shadow-sm h-100">
                      <div className="card-body text-center">
                        <CIcon icon={cilCalendar} size="2xl" className="text-primary mb-2" />
                        <h6 className="fw-bold">Vehicle Age</h6>
                        <CBadge color={vehicle.isUnder10DaysCluster ? 'success' : 'warning'}>
                          {vehicle.ageInDays || 0} days
                        </CBadge>
                        <small className="text-muted d-block mt-1">{ageDescription}</small>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="card border-0 shadow-sm h-100">
                      <div className="card-body text-center">
                        <CIcon
                          icon={summary.hasBooking ? cilCheckCircle : cilXCircle}
                          size="2xl"
                          className={summary.hasBooking ? 'text-warning mb-2' : 'text-secondary mb-2'}
                        />
                        <h6 className="fw-bold">Booking Status</h6>
                        <CBadge color={summary.hasBooking ? 'warning' : 'secondary'}>
                          {summary.hasBooking ? 'Booked' : 'Available'}
                        </CBadge>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="card border-0 shadow-sm h-100">
                      <div className="card-body text-center">
                        <CIcon icon={cilTruck} size="2xl" className="text-info mb-2" />
                        <h6 className="fw-bold">Sold In MIS</h6>
                        <CBadge color="info">SOLD</CBadge>
                        <small className="text-muted d-block mt-1">
                          Not present in DMS
                        </small>
                      </div>
                    </div>
                  </div>
                </div>

                {approvalStatus && Object.keys(approvalStatus).length > 0 && (
                  <div className="card border-0 shadow-sm mb-4">
                    <div className="card-header bg-light">
                      <h6 className="mb-0">
                        <CIcon icon={cilInfo} className="me-2 text-primary" />
                        Approval Status
                      </h6>
                    </div>
                    <div className="card-body">
                      <CRow>
                        <CCol md={4}>
                          <label className="text-muted small fw-bold">Source</label>
                          <p className="mb-0">
                            <CBadge color="info">{approvalStatus.source || 'N/A'}</CBadge>
                          </p>
                        </CCol>
                        <CCol md={4}>
                          <label className="text-muted small fw-bold">In DMS</label>
                          <p className="mb-0">
                            <CBadge color={approvalStatus.isInDms ? 'success' : 'danger'}>
                              {approvalStatus.isInDms ? 'Yes' : 'No'}
                            </CBadge>
                          </p>
                        </CCol>
                        <CCol md={4}>
                          <label className="text-muted small fw-bold">Has Pending Approval</label>
                          <p className="mb-0">
                            <CBadge color={approvalStatus.hasPendingApproval ? 'warning' : 'success'}>
                              {approvalStatus.hasPendingApproval ? 'Yes' : 'No'}
                            </CBadge>
                          </p>
                        </CCol>
                      </CRow>
                    </div>
                  </div>
                )}

                {summary && Object.keys(summary).length > 0 && (
                  <div className="card border-0 shadow-sm mb-4">
                    <div className="card-header bg-light">
                      <h6 className="mb-0">
                        <CIcon icon={cilCloudDownload} className="me-2 text-secondary" />
                        Vehicle Summary
                      </h6>
                    </div>
                    <div className="card-body">
                      <CRow>
                        <CCol md={6}>
                          <label className="text-muted small fw-bold">Has Booking</label>
                          <p className="mb-2">
                            <CBadge color={summary.hasBooking ? 'warning' : 'secondary'}>
                              {summary.hasBooking ? 'Yes' : 'No'}
                            </CBadge>
                          </p>
                        </CCol>
                        <CCol md={6}>
                          <label className="text-muted small fw-bold">Is Frozen</label>
                          <p className="mb-2">
                            <CBadge color={summary.isFrozen ? 'danger' : 'success'}>
                              {summary.isFrozen ? 'Yes' : 'No'}
                            </CBadge>
                          </p>
                        </CCol>
                      </CRow>
                      <CRow>
                        <CCol md={6}>
                          <label className="text-muted small fw-bold">Is In Stock</label>
                          <p className="mb-2">
                            <CBadge color={summary.isInStock ? 'success' : 'danger'}>
                              {summary.isInStock ? 'Yes' : 'No'}
                            </CBadge>
                          </p>
                        </CCol>
                        <CCol md={6}>
                          <label className="text-muted small fw-bold">Sync Status</label>
                          <p className="mb-2">
                            <CBadge color={getSyncStatusColor(summary.syncStatus)}>
                              {summary.syncStatus || 'NOT_SYNCED'}
                            </CBadge>
                          </p>
                        </CCol>
                      </CRow>
                    </div>
                  </div>
                )}

                <div className="card border-0 shadow-sm">
                  <div className="card-header bg-light">
                    <h6 className="mb-0">
                      <CIcon icon={cilInfo} className="me-2 text-muted" />
                      Additional Information
                    </h6>
                  </div>
                  <div className="card-body">
                    <CRow>
                      <CCol md={6}>
                        <label className="text-muted small fw-bold">Battery Number</label>
                        <p className="mb-2">{vehicle.batteryNumber || 'N/A'}</p>
                      </CCol>
                      <CCol md={6}>
                        <label className="text-muted small fw-bold">Key Number</label>
                        <p className="mb-2">{vehicle.keyNumber || 'N/A'}</p>
                      </CCol>
                    </CRow>
                    <CRow>
                      <CCol md={6}>
                        <label className="text-muted small fw-bold">Inward Date</label>
                        <p className="mb-2">{formatDateTime(vehicle.inwardDate)}</p>
                      </CCol>
                      <CCol md={6}>
                        <label className="text-muted small fw-bold">Created At</label>
                        <p className="mb-2">{formatDateTime(vehicle.createdAt)}</p>
                      </CCol>
                    </CRow>
                    <CRow>
                      <CCol md={6}>
                        <label className="text-muted small fw-bold">Allocated At</label>
                        <p className="mb-2">
                          {formatDateTime(
                            selectedVehicle.history?.recentAllocation?.allocatedAt
                            || bookingDate
                          )}
                        </p>
                      </CCol>
                      <CCol md={6}>
                        <label className="text-muted small fw-bold">Total Allocations</label>
                        <p className="mb-2">
                          {selectedVehicle.history?.totalAllocations ?? 0}
                        </p>
                      </CCol>
                    </CRow>
                    <CRow className="mt-2">
                      <CCol xs={12}>
                        <label className="text-muted small fw-bold">QR Code</label>
                        <p className="mb-0">
                          {qrCodeUrl ? (
                            <a
                              href={qrCodeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary"
                            >
                              <CIcon icon={cilQrCode} className="me-1" />
                              View QR Code
                            </a>
                          ) : 'N/A'}
                        </p>
                      </CCol>
                    </CRow>
                  </div>
                </div>

                <div className="mt-4 d-flex gap-2 justify-content-end border-top pt-3">
                  <CButton
                    color="secondary"
                    onClick={() => {
                      setViewModalVisible(false);
                      setSelectedVehicle(null);
                    }}
                  >
                    Close
                  </CButton>
                </div>
              </div>
            );
          })() : (
            <div className="text-center py-4 text-muted">No vehicle data available</div>
          )}
        </CModalBody>
        <CModalFooter className="border-top-0">
          <CButton
            color="secondary"
            onClick={() => {
              setViewModalVisible(false);
              setSelectedVehicle(null);
            }}
          >
            Close
          </CButton>
        </CModalFooter>
      </CModal>
    </div>
  );
};

export default MisOnlySold;