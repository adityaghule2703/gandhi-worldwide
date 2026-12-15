import React, { useState, useEffect, useRef } from 'react';
import {
  CNav,
  CNavItem,
  CNavLink,
  CTabContent,
  CTabPane,
  CTable,
  CTableHead,
  CTableRow,
  CTableHeaderCell,
  CTableBody,
  CTableDataCell,
  CCard,
  CCardBody,
  CButton,
  CFormInput,
  CFormSelect,
  CFormTextarea,
  CFormCheck,
  CSpinner,
  CFormLabel,
  CAlert,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CModalFooter,
  CRow,
  CCol,
  CPagination,
  CPaginationItem
} from '@coreui/react';
import { Menu, MenuItem } from '@mui/material';
import { axiosInstance, showError, showSuccess } from '../../utils/tableImports';
import '../../css/invoice.css';
import '../../css/table.css';
import CIcon from '@coreui/icons-react';
import {
  cilZoom,
  cilChevronLeft,
  cilChevronRight,
  cilSend,
  cilSettings
} from '@coreui/icons';

const PAGE_SIZE_OPTIONS = [25, 50, 100];
const DEFAULT_LIMIT = 10;

const initialPushForm = {
  isPunched: true,
  applicationNumber: '',
  note: '',
  policyNumber: '',
  insuranceFromDate: '',
  insuranceToDate: '',
  financerName: '',
  address: '',
  state: '',
  district: '',
  pincode: ''
};

const RTOPunching = () => {
  // ===== Menu state (one per row, same pattern as CustomersList) =====
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuId, setMenuId] = useState(null);

  const [activeTab, setActiveTab] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [error, setError] = useState(null);

  // ===== PENDING TAB state =====
  const [pendingLoading, setPendingLoading] = useState(true);
  const [pendingBookings, setPendingBookings] = useState([]);
  const [pendingPagination, setPendingPagination] = useState({
    page: 1,
    limit: DEFAULT_LIMIT,
    totalCount: 0,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false
  });
  const [pendingSearch, setPendingSearch] = useState('');
  const pendingSearchTimer = useRef(null);

  // ===== COMPLETED TAB state =====
  const [completedLoading, setCompletedLoading] = useState(true);
  const [completedBookings, setCompletedBookings] = useState([]);
  const [completedPagination, setCompletedPagination] = useState({
    page: 1,
    limit: DEFAULT_LIMIT,
    totalCount: 0,
    totalPages: 1,
    hasNextPage: false,
    hasPrevPage: false
  });
  const [completedSearch, setCompletedSearch] = useState('');
  const completedSearchTimer = useRef(null);

  // ===== Push modal state =====
  const [pushModalOpen, setPushModalOpen] = useState(false);
  const [pushBookingId, setPushBookingId] = useState(null);
  const [pushForm, setPushForm] = useState(initialPushForm);
  const [pushLoading, setPushLoading] = useState(false);
  const [pushError, setPushError] = useState('');

  // ================= FETCH: PENDING =================
  const fetchPendingData = async (
    page = pendingPagination.page,
    limit = pendingPagination.limit,
    search = pendingSearch
  ) => {
    try {
      setPendingLoading(true);

      const params = new URLSearchParams();
      params.append('page', page);
      params.append('limit', limit);
      if (search && search.trim()) params.append('search', search.trim());

      const response = await axiosInstance.get(
        `/rto-punching/pending?${params.toString()}`
      );

      const payload = response?.data || {};
      const rows = payload.data || [];
      const pg = payload.pagination || {};

      setPendingBookings(rows);
      setPendingPagination({
        page: pg.page || page,
        limit: pg.limit || limit,
        totalCount: pg.total || rows.length,
        totalPages: pg.totalPages || 1,
        hasNextPage: !!pg.hasNextPage,
        hasPrevPage: !!pg.hasPrevPage
      });
      setError(null);
    } catch (err) {
      const message = showError(err);
      if (message) setError(message);
    } finally {
      setPendingLoading(false);
    }
  };

  // ================= FETCH: COMPLETED =================
  const fetchCompletedData = async (
    page = completedPagination.page,
    limit = completedPagination.limit,
    search = completedSearch
  ) => {
    try {
      setCompletedLoading(true);

      const params = new URLSearchParams();
      params.append('page', page);
      params.append('limit', limit);
      if (search && search.trim()) params.append('search', search.trim());

      const response = await axiosInstance.get(
        `/rto-punching/completed?${params.toString()}`
      );

      const payload = response?.data || {};
      const rows = payload.data || [];
      const pg = payload.pagination || {};

      setCompletedBookings(rows);
      setCompletedPagination({
        page: pg.page || page,
        limit: pg.limit || limit,
        totalCount: pg.total || rows.length,
        totalPages: pg.totalPages || 1,
        hasNextPage: !!pg.hasNextPage,
        hasPrevPage: !!pg.hasPrevPage
      });
      setError(null);
    } catch (err) {
      const message = showError(err);
      if (message) setError(message);
    } finally {
      setCompletedLoading(false);
    }
  };

  // ================= EFFECTS =================
  useEffect(() => {
    fetchPendingData(pendingPagination.page, pendingPagination.limit, pendingSearch);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingPagination.page, pendingPagination.limit, refreshKey]);

  useEffect(() => {
    fetchCompletedData(completedPagination.page, completedPagination.limit, completedSearch);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [completedPagination.page, completedPagination.limit, refreshKey]);

  useEffect(() => {
    if (pendingSearchTimer.current) clearTimeout(pendingSearchTimer.current);
    pendingSearchTimer.current = setTimeout(() => {
      setPendingPagination((prev) => (prev.page === 1 ? prev : { ...prev, page: 1 }));
      fetchPendingData(1, pendingPagination.limit, pendingSearch);
    }, 500);
    return () => {
      if (pendingSearchTimer.current) clearTimeout(pendingSearchTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingSearch]);

  useEffect(() => {
    if (completedSearchTimer.current) clearTimeout(completedSearchTimer.current);
    completedSearchTimer.current = setTimeout(() => {
      setCompletedPagination((prev) => (prev.page === 1 ? prev : { ...prev, page: 1 }));
      fetchCompletedData(1, completedPagination.limit, completedSearch);
    }, 500);
    return () => {
      if (completedSearchTimer.current) clearTimeout(completedSearchTimer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [completedSearch]);

  // ================= HANDLERS =================
  const handleClick = (event, id) => {
    setAnchorEl(event.currentTarget);
    setMenuId(id);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setMenuId(null);
  };

  const handleViewClick = (booking) => {
    setSelectedBooking(booking);
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
    setSelectedBooking(null);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  // ===== Push handlers =====
  const handleOpenPushModal = (booking) => {
    setPushBookingId(booking._id);
    setPushForm(initialPushForm);
    setPushError('');
    setPushModalOpen(true);
  };

  const handleClosePushModal = () => {
    if (pushLoading) return;
    setPushModalOpen(false);
    setPushBookingId(null);
    setPushForm(initialPushForm);
    setPushError('');
  };

  const handlePushSubmit = async () => {
    setPushError('');

    if (!pushForm.applicationNumber.trim()) {
      setPushError('Application Number is required');
      return;
    }
    if (!pushBookingId) {
      setPushError('Missing booking id');
      return;
    }

    try {
      setPushLoading(true);
      await axiosInstance.put(`/rto-punching/${pushBookingId}`, {
        isPunched: pushForm.isPunched,
        applicationNumber: pushForm.applicationNumber.trim(),
        note: pushForm.note.trim(),
        policyNumber: pushForm.policyNumber.trim(),
        insuranceFromDate: pushForm.insuranceFromDate || null,
        insuranceToDate: pushForm.insuranceToDate || null,
        financerName: pushForm.financerName.trim(),
        address: pushForm.address.trim(),
        state: pushForm.state.trim(),
        district: pushForm.district.trim(),
        pincode: pushForm.pincode.trim()
      });
      showSuccess('RTO application pushed successfully!');
      setPushModalOpen(false);
      setPushBookingId(null);
      setPushForm(initialPushForm);
      setRefreshKey((prev) => prev + 1);
    } catch (err) {
      const message = showError(err);
      setPushError(message || 'Failed to push RTO application');
    } finally {
      setPushLoading(false);
    }
  };

  // ================= TABLE RENDERERS =================
  const renderPendingTable = () => (
    <div
      className="responsive-table-wrapper"
      style={{ opacity: pendingLoading ? 0.6 : 1, transition: 'opacity 0.2s' }}
    >
      <CTable striped bordered hover className="responsive-table">
        <CTableHead>
          <CTableRow>
            <CTableHeaderCell scope="col">Sr.no</CTableHeaderCell>
            <CTableHeaderCell scope="col">Booking ID</CTableHeaderCell>
            <CTableHeaderCell scope="col">Model Name</CTableHeaderCell>
            <CTableHeaderCell scope="col">Booking Date</CTableHeaderCell>
            <CTableHeaderCell scope="col">Customer Name</CTableHeaderCell>
            <CTableHeaderCell scope="col">Chassis Number</CTableHeaderCell>
            <CTableHeaderCell scope="col">RTO Code</CTableHeaderCell>
            <CTableHeaderCell scope="col">Status</CTableHeaderCell>
            <CTableHeaderCell scope="col" className="text-center">Action</CTableHeaderCell>
          </CTableRow>
        </CTableHead>
        <CTableBody>
          {pendingBookings.length === 0 && !pendingLoading ? (
            <CTableRow>
              <CTableDataCell colSpan="9" style={{ color: 'red', textAlign: 'center' }}>
                {pendingSearch ? `No results found for "${pendingSearch}"` : 'No data available'}
              </CTableDataCell>
            </CTableRow>
          ) : (
            pendingBookings.map((booking, index) => {
              const globalIndex =
                (pendingPagination.page - 1) * pendingPagination.limit + index + 1;
              return (
                <CTableRow key={booking._id || index}>
                  <CTableDataCell>{globalIndex}</CTableDataCell>
                  <CTableDataCell>{booking.bookingNumber}</CTableDataCell>
                  <CTableDataCell>
                    {booking.modelDetails?.model_name || booking.model?.model_name || ''}
                  </CTableDataCell>
                  <CTableDataCell>
                    {booking.createdAt
                      ? new Date(booking.createdAt).toLocaleDateString('en-GB')
                      : ' '}
                  </CTableDataCell>
                  <CTableDataCell>{booking.customerDetails?.name}</CTableDataCell>
                  <CTableDataCell>{booking.chassisNumber}</CTableDataCell>
                  <CTableDataCell>{booking.rtoCode}</CTableDataCell>
                  <CTableDataCell>{booking.status}</CTableDataCell>
                  <CTableDataCell>
                    <CButton
                      size="sm"
                      className="option-button btn-sm"
                      onClick={(event) => handleClick(event, booking._id)}
                    >
                      <CIcon icon={cilSettings} />
                      Options
                    </CButton>
                    <Menu
                      id={`action-menu-${booking._id}`}
                      anchorEl={anchorEl}
                      open={menuId === booking._id}
                      onClose={handleClose}
                    >
                      <MenuItem
                        onClick={() => {
                          handleViewClick(booking);
                          handleClose();
                        }}
                      >
                        <CIcon icon={cilZoom} className="me-2" />
                        View
                      </MenuItem>

                      <MenuItem
                        onClick={() => {
                          handleOpenPushModal(booking);
                          handleClose();
                        }}
                      >
                        <CIcon icon={cilSend} className="me-2" />
                        Push
                      </MenuItem>
                    </Menu>
                  </CTableDataCell>
                </CTableRow>
              );
            })
          )}
        </CTableBody>
      </CTable>
    </div>
  );

  const renderCompletedTable = () => (
    <div
      className="responsive-table-wrapper"
      style={{ opacity: completedLoading ? 0.6 : 1, transition: 'opacity 0.2s' }}
    >
      <CTable striped bordered hover className="responsive-table">
        <CTableHead>
          <CTableRow>
            <CTableHeaderCell scope="col">Sr.no</CTableHeaderCell>
            <CTableHeaderCell scope="col">Booking ID</CTableHeaderCell>
            <CTableHeaderCell scope="col">Model Name</CTableHeaderCell>
            <CTableHeaderCell scope="col">Customer Name</CTableHeaderCell>
            <CTableHeaderCell scope="col">Chassis Number</CTableHeaderCell>
            <CTableHeaderCell scope="col">RTO Code</CTableHeaderCell>
            <CTableHeaderCell scope="col">Application No</CTableHeaderCell>
            <CTableHeaderCell scope="col">Punched At</CTableHeaderCell>
            <CTableHeaderCell scope="col">Punched By</CTableHeaderCell>
            <CTableHeaderCell scope="col">Status</CTableHeaderCell>
            <CTableHeaderCell scope="col" className="text-center">Action</CTableHeaderCell>
          </CTableRow>
        </CTableHead>
        <CTableBody>
          {completedBookings.length === 0 && !completedLoading ? (
            <CTableRow>
              <CTableDataCell colSpan="11" style={{ color: 'red', textAlign: 'center' }}>
                {completedSearch
                  ? `No results found for "${completedSearch}"`
                  : 'No data available'}
              </CTableDataCell>
            </CTableRow>
          ) : (
            completedBookings.map((booking, index) => {
              const globalIndex =
                (completedPagination.page - 1) * completedPagination.limit + index + 1;
              const rp = booking.rtoPunching || {};
              return (
                <CTableRow key={booking._id || index}>
                  <CTableDataCell>{globalIndex}</CTableDataCell>
                  <CTableDataCell>{booking.bookingNumber}</CTableDataCell>
                  <CTableDataCell>
                    {booking.modelDetails?.model_name || booking.model?.model_name || ''}
                  </CTableDataCell>
                  <CTableDataCell>{booking.customerDetails?.name}</CTableDataCell>
                  <CTableDataCell>{booking.chassisNumber}</CTableDataCell>
                  <CTableDataCell>{booking.rtoCode}</CTableDataCell>
                  <CTableDataCell>{rp.applicationNumber || '-'}</CTableDataCell>
                  <CTableDataCell>
                    {rp.punchedAt
                      ? new Date(rp.punchedAt).toLocaleString('en-GB')
                      : '-'}
                  </CTableDataCell>
                  <CTableDataCell>{rp.punchedBy?.name || '-'}</CTableDataCell>
                  <CTableDataCell>{booking.status}</CTableDataCell>
                  <CTableDataCell>
                    <CButton
                      size="sm"
                      className="option-button btn-sm"
                      onClick={(event) => handleClick(event, booking._id)}
                    >
                      <CIcon icon={cilSettings} />
                      Options
                    </CButton>
                    <Menu
                      id={`action-menu-${booking._id}`}
                      anchorEl={anchorEl}
                      open={menuId === booking._id}
                      onClose={handleClose}
                    >
                      <MenuItem
                        onClick={() => {
                          handleViewClick(booking);
                          handleClose();
                        }}
                      >
                        <CIcon icon={cilZoom} className="me-2" />
                        View
                      </MenuItem>
                    </Menu>
                  </CTableDataCell>
                </CTableRow>
              );
            })
          )}
        </CTableBody>
      </CTable>
    </div>
  );

  // ================= DETAILS MODAL =================
  const renderDetailRow = (label, value) => (
    <CRow className="mb-2">
      <CCol xs={5} md={4}>
        <strong>{label}:</strong>
      </CCol>
      <CCol xs={7} md={8}>
        {value || '-'}
      </CCol>
    </CRow>
  );

  const renderBookingDetails = () => {
    if (!selectedBooking) return null;
    const c = selectedBooking.customerDetails || {};
    const rp = selectedBooking.rtoPunching || {};

    return (
      <>
        <h6 className="mb-3">Booking Details</h6>
        {renderDetailRow('Booking Number', selectedBooking.bookingNumber)}
        {renderDetailRow('Chassis Number', selectedBooking.chassisNumber)}
        {renderDetailRow(
          'Model',
          selectedBooking.modelDetails?.model_name || selectedBooking.model?.model_name
        )}
        {renderDetailRow('RTO', selectedBooking.rto)}
        {renderDetailRow('RTO Code', selectedBooking.rtoCode)}
        {renderDetailRow('Status', selectedBooking.status)}
        {renderDetailRow(
          'Booking Date',
          selectedBooking.createdAt
            ? new Date(selectedBooking.createdAt).toLocaleDateString('en-GB')
            : ''
        )}

        {rp.applicationNumber && (
          <>
            <hr />
            <h6 className="mb-3">RTO Punching</h6>
            {renderDetailRow('Application Number', rp.applicationNumber)}
            {renderDetailRow('Is Punched', rp.isPunched ? 'Yes' : 'No')}
            {renderDetailRow(
              'Punched At',
              rp.punchedAt ? new Date(rp.punchedAt).toLocaleString('en-GB') : ''
            )}
            {renderDetailRow('Punched By', rp.punchedBy?.name)}
            {renderDetailRow('Punched By Email', rp.punchedBy?.email)}
          </>
        )}

        <hr />
        <h6 className="mb-3">Customer Details</h6>
        {renderDetailRow('Customer ID', c.custId)}
        {renderDetailRow('Name', `${c.salutation || ''} ${c.name || ''}`.trim())}
        {renderDetailRow('PAN No', c.panNo)}
        {renderDetailRow('DOB', c.dob ? new Date(c.dob).toLocaleDateString('en-GB') : '')}
        {renderDetailRow('Occupation', c.occupation)}
        {renderDetailRow('Address', c.address)}
        {renderDetailRow('Taluka', c.taluka)}
        {renderDetailRow('District', c.district)}
        {renderDetailRow('Pincode', c.pincode)}
        {renderDetailRow('Mobile 1', c.mobile1)}
        {renderDetailRow('Mobile 2', c.mobile2)}
        {renderDetailRow('Aadhar Number', c.aadharNumber)}
        {renderDetailRow('Email', c.email)}

        <hr />
        <h6 className="mb-3">Nominee Details</h6>
        {renderDetailRow('Nominee Name', c.nomineeName)}
        {renderDetailRow('Nominee Relation', c.nomineeRelation)}
        {renderDetailRow('Nominee Age', c.nomineeAge)}
        {renderDetailRow('Nominee Salutation', c.nominiSalutation)}
      </>
    );
  };

  // ================= PAGINATION HELPER =================
  const buildPagination = (pagination, loading, onPageChange) => {
    if (pagination.totalCount === 0) return null;

    const startRecord = (pagination.page - 1) * pagination.limit + 1;
    const endRecord = Math.min(pagination.page * pagination.limit, pagination.totalCount);

    let startPage = Math.max(1, pagination.page - 2);
    let endPage = Math.min(pagination.totalPages, pagination.page + 2);
    if (pagination.page <= 3) endPage = Math.min(5, pagination.totalPages);
    if (pagination.page >= pagination.totalPages - 2)
      startPage = Math.max(1, pagination.totalPages - 4);

    const displayedPages = [];
    for (let i = startPage; i <= endPage; i++) displayedPages.push(i);

    return (
      <div className="mt-4">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className="text-muted" style={{ fontSize: '13px' }}>
            {loading
              ? 'Loading…'
              : `Showing ${startRecord}–${endRecord} of ${pagination.totalCount} records`}
          </span>
        </div>

        {pagination.totalPages > 1 && (
          <CPagination align="center" aria-label="Page navigation">
            <CPaginationItem
              aria-label="Previous"
              onClick={() => onPageChange(pagination.page - 1)}
              disabled={pagination.page === 1 || loading}
              className={pagination.page === 1 ? 'disabled' : ''}
            >
              <CIcon icon={cilChevronLeft} />
            </CPaginationItem>

            {pagination.page > 3 && pagination.totalPages > 5 && (
              <>
                <CPaginationItem
                  onClick={() => onPageChange(1)}
                  active={pagination.page === 1}
                  disabled={loading}
                >
                  1
                </CPaginationItem>
                {pagination.page > 4 && <CPaginationItem disabled>...</CPaginationItem>}
              </>
            )}

            {displayedPages.map((page) => (
              <CPaginationItem
                key={page}
                onClick={() => onPageChange(page)}
                active={pagination.page === page}
                disabled={loading}
              >
                {page}
              </CPaginationItem>
            ))}

            {pagination.page < pagination.totalPages - 2 && pagination.totalPages > 5 && (
              <>
                {pagination.page < pagination.totalPages - 3 && (
                  <CPaginationItem disabled>...</CPaginationItem>
                )}
                <CPaginationItem
                  onClick={() => onPageChange(pagination.totalPages)}
                  active={pagination.page === pagination.totalPages}
                  disabled={loading}
                >
                  {pagination.totalPages}
                </CPaginationItem>
              </>
            )}

            <CPaginationItem
              aria-label="Next"
              onClick={() => onPageChange(pagination.page + 1)}
              disabled={pagination.page === pagination.totalPages || loading}
              className={pagination.page === pagination.totalPages ? 'disabled' : ''}
            >
              <CIcon icon={cilChevronRight} />
            </CPaginationItem>
          </CPagination>
        )}
      </div>
    );
  };

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        {error}
      </div>
    );
  }

  return (
    <div>
      <div className="title">RTO Punching Management</div>

      <CCard className="table-container mt-4">
        <CCardBody>
          <CNav variant="tabs" className="mb-3 border-bottom">
            <CNavItem>
              <CNavLink
                active={activeTab === 0}
                onClick={() => handleTabChange(0)}
                style={{
                  cursor: 'pointer',
                  borderTop: activeTab === 0 ? '4px solid #2759a2' : '3px solid transparent',
                  color: 'black',
                  borderBottom: 'none'
                }}
              >
                RTO PENDING
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink
                active={activeTab === 1}
                onClick={() => handleTabChange(1)}
                style={{
                  cursor: 'pointer',
                  borderTop: activeTab === 1 ? '4px solid #2759a2' : '3px solid transparent',
                  borderBottom: 'none',
                  color: 'black'
                }}
              >
                COMPLETED
              </CNavLink>
            </CNavItem>
          </CNav>

          {/* PENDING CONTROLS */}
          {activeTab === 0 && (
            <>
              <div className="d-flex justify-content-between mb-3 align-items-center">
                <div className="d-flex align-items-center">
                  <CFormLabel className="mb-0 me-2">Rows per page:</CFormLabel>
                  <CFormSelect
                    value={pendingPagination.limit}
                    onChange={(e) =>
                      setPendingPagination((prev) => ({
                        ...prev,
                        limit: parseInt(e.target.value, 10),
                        page: 1
                      }))
                    }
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
                    value={pendingSearch}
                    onChange={(e) => setPendingSearch(e.target.value)}
                    placeholder="Search by booking, chassis, customer..."
                    style={{ width: '300px' }}
                  />
                </div>
              </div>

              {pendingLoading && (
                <div
                  className="d-flex align-items-center py-2 text-muted"
                  style={{ fontSize: '13px' }}
                >
                  <CSpinner size="sm" color="primary" className="me-2" /> Loading records…
                </div>
              )}

              <CTabContent>
                <CTabPane visible={activeTab === 0}>{renderPendingTable()}</CTabPane>
              </CTabContent>

              {buildPagination(pendingPagination, pendingLoading, (page) => {
                if (page < 1 || page > pendingPagination.totalPages) return;
                setPendingPagination((prev) => ({ ...prev, page }));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              })}
            </>
          )}

          {/* COMPLETED CONTROLS */}
          {activeTab === 1 && (
            <>
              <div className="d-flex justify-content-between mb-3 align-items-center">
                <div className="d-flex align-items-center">
                  <CFormLabel className="mb-0 me-2">Rows per page:</CFormLabel>
                  <CFormSelect
                    value={completedPagination.limit}
                    onChange={(e) =>
                      setCompletedPagination((prev) => ({
                        ...prev,
                        limit: parseInt(e.target.value, 10),
                        page: 1
                      }))
                    }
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
                    value={completedSearch}
                    onChange={(e) => setCompletedSearch(e.target.value)}
                    placeholder="Search by booking, chassis, customer..."
                    style={{ width: '300px' }}
                  />
                </div>
              </div>

              {completedLoading && (
                <div
                  className="d-flex align-items-center py-2 text-muted"
                  style={{ fontSize: '13px' }}
                >
                  <CSpinner size="sm" color="primary" className="me-2" /> Loading records…
                </div>
              )}

              <CTabContent>
                <CTabPane visible={activeTab === 1}>{renderCompletedTable()}</CTabPane>
              </CTabContent>

              {buildPagination(completedPagination, completedLoading, (page) => {
                if (page < 1 || page > completedPagination.totalPages) return;
                setCompletedPagination((prev) => ({ ...prev, page }));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              })}
            </>
          )}
        </CCardBody>
      </CCard>

      {/* Details View Modal */}
      <CModal visible={showModal} onClose={handleModalClose} size="lg" scrollable>
        <CModalHeader onClose={handleModalClose}>
          <CModalTitle>RTO Punching Details</CModalTitle>
        </CModalHeader>
        <CModalBody>{renderBookingDetails()}</CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={handleModalClose}>
            Close
          </CButton>
        </CModalFooter>
      </CModal>

      {/* Push (Punch) Modal */}
      <CModal visible={pushModalOpen} onClose={handleClosePushModal} backdrop="static" size="lg" scrollable>
        <CModalHeader>
          <CModalTitle>Push RTO Application</CModalTitle>
        </CModalHeader>
        <CModalBody>
          {pushError && (
            <CAlert color="danger" className="mb-3">
              {pushError}
            </CAlert>
          )}

          <div className="mb-3">
            <CFormCheck
              id="isPunchedCheck"
              label="Is Punched"
              checked={pushForm.isPunched}
              onChange={(e) =>
                setPushForm((prev) => ({ ...prev, isPunched: e.target.checked }))
              }
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Application Number<span className="required">*</span>
            </label>
            <CFormInput
              type="text"
              value={pushForm.applicationNumber}
              onChange={(e) =>
                setPushForm((prev) => ({ ...prev, applicationNumber: e.target.value }))
              }
              placeholder="e.g. MH0123456789"
              disabled={pushLoading}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Policy Number</label>
            <CFormInput
              type="text"
              value={pushForm.policyNumber}
              onChange={(e) =>
                setPushForm((prev) => ({ ...prev, policyNumber: e.target.value }))
              }
              placeholder="e.g. POL-2026-000123"
              disabled={pushLoading}
            />
          </div>

          <CRow className="mb-3">
            <CCol md={6}>
              <label className="form-label">Insurance From Date</label>
              <CFormInput
                type="date"
                value={pushForm.insuranceFromDate}
                onChange={(e) =>
                  setPushForm((prev) => ({ ...prev, insuranceFromDate: e.target.value }))
                }
                disabled={pushLoading}
              />
            </CCol>
            <CCol md={6}>
              <label className="form-label">Insurance To Date</label>
              <CFormInput
                type="date"
                value={pushForm.insuranceToDate}
                onChange={(e) =>
                  setPushForm((prev) => ({ ...prev, insuranceToDate: e.target.value }))
                }
                disabled={pushLoading}
              />
            </CCol>
          </CRow>

          <div className="mb-3">
            <label className="form-label">Financer Name</label>
            <CFormInput
              type="text"
              value={pushForm.financerName}
              onChange={(e) =>
                setPushForm((prev) => ({ ...prev, financerName: e.target.value }))
              }
              placeholder="e.g. HDFC Bank Ltd"
              disabled={pushLoading}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Address</label>
            <CFormTextarea
              rows={2}
              value={pushForm.address}
              onChange={(e) =>
                setPushForm((prev) => ({ ...prev, address: e.target.value }))
              }
              placeholder="Flat 12, Sunrise Apartments, FC Road"
              disabled={pushLoading}
            />
          </div>

          <CRow className="mb-3">
            <CCol md={4}>
              <label className="form-label">State</label>
              <CFormInput
                type="text"
                value={pushForm.state}
                onChange={(e) =>
                  setPushForm((prev) => ({ ...prev, state: e.target.value }))
                }
                placeholder="Maharashtra"
                disabled={pushLoading}
              />
            </CCol>
            <CCol md={4}>
              <label className="form-label">District</label>
              <CFormInput
                type="text"
                value={pushForm.district}
                onChange={(e) =>
                  setPushForm((prev) => ({ ...prev, district: e.target.value }))
                }
                placeholder="Pune"
                disabled={pushLoading}
              />
            </CCol>
            <CCol md={4}>
              <label className="form-label">Pincode</label>
              <CFormInput
                type="text"
                value={pushForm.pincode}
                onChange={(e) =>
                  setPushForm((prev) => ({ ...prev, pincode: e.target.value }))
                }
                placeholder="411005"
                maxLength={6}
                disabled={pushLoading}
              />
            </CCol>
          </CRow>

          <div className="mb-3">
            <label className="form-label">Note</label>
            <CFormTextarea
              rows={3}
              value={pushForm.note}
              onChange={(e) =>
                setPushForm((prev) => ({ ...prev, note: e.target.value }))
              }
              placeholder="Optional note"
              disabled={pushLoading}
            />
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={handleClosePushModal} disabled={pushLoading}>
            Cancel
          </CButton>
          <CButton className="submit-button" onClick={handlePushSubmit} disabled={pushLoading}>
            {pushLoading ? (
              <>
                <CSpinner size="sm" className="me-2" />
                Pushing...
              </>
            ) : (
              'Push'
            )}
          </CButton>
        </CModalFooter>
      </CModal>
    </div>
  );
};

export default RTOPunching;