import '../../../css/table.css';
import React, { useState, useEffect } from 'react';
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
  CBadge,
  CPagination,
  CPaginationItem,
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import {
  cilChevronLeft,
  cilChevronRight,
  cilWarning,
  cilReload,
} from '@coreui/icons';
import { axiosInstance, showError } from '../../../utils/tableImports';

// Constants
const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];
const DEFAULT_LIMIT = 10;

const InsuranceIssues = () => {
  // Data state
  const [failures, setFailures] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(DEFAULT_LIMIT);

  // UI state
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch failures from API
  const fetchFailures = async (page = 1, pageLimit = DEFAULT_LIMIT, search = '') => {
    try {
      setLoading(true);
      setError(null);

      const params = { page, limit: pageLimit };
      if (search) params.search = search;

      const response = await axiosInstance.get('/insurance-automation-failures', { params });

      const data = response.data || {};
      const docs = data.failures || [];
      const totalCount = data.total ?? docs.length;
      const totalPages = data.totalPages ?? Math.ceil(totalCount / pageLimit);

      setFailures(docs);
      setTotal(totalCount);
      setPages(totalPages || 1);
      setCurrentPage(data.page || page);
      setLimit(data.limit || pageLimit);
      setSearchQuery(search);
    } catch (err) {
      const message = showError(err);
      setError(message || 'Failed to fetch insurance automation failures');
      setFailures([]);
      setTotal(0);
      setPages(1);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFailures(1, limit, '');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Debounced search
  const handleSearch = (value) => {
    setSearchTerm(value);
    clearTimeout(window.insuranceIssuesSearchTimeout);
    window.insuranceIssuesSearchTimeout = setTimeout(() => {
      fetchFailures(1, limit, value);
    }, 400);
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > pages) return;
    fetchFailures(newPage, limit, searchQuery);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLimitChange = (newLimit) => {
    const newLimitValue = parseInt(newLimit, 10);
    fetchFailures(1, newLimitValue, searchQuery);
  };

  const handleRefresh = () => {
    fetchFailures(currentPage, limit, searchQuery);
  };

  // Format timestamp (ISO) → readable local string
  const formatDateTime = (isoString) => {
    if (!isoString) return 'N/A';
    try {
      const date = new Date(isoString);
      if (isNaN(date.getTime())) return 'N/A';
      return date.toLocaleString('en-IN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
    } catch (e) {
      return 'N/A';
    }
  };

  // Status badge color
  const getStatusColor = (status) => {
    switch ((status || '').toUpperCase()) {
      case 'OPEN':
        return 'danger';
      case 'RESOLVED':
        return 'success';
      case 'IN_PROGRESS':
      case 'IN PROGRESS':
        return 'warning';
      default:
        return 'secondary';
    }
  };

  // Attempt badge color (higher = more concerning)
  const getAttemptColor = (attempt) => {
    if (attempt >= 3) return 'danger';
    if (attempt === 2) return 'warning';
    return 'info';
  };

  // Pagination renderer (matching DownloadInsurance)
  const renderPagination = () => {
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
            {loading ? 'Loading…' : `Showing ${start}–${end} of ${total} entries`}
          </span>
        </div>
        {pages > 1 && (
          <CPagination align="center" size="sm">
            <CPaginationItem
              onClick={() => handlePageChange(1)}
              disabled={currentPage === 1 || loading}
            >
              «
            </CPaginationItem>
            <CPaginationItem
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1 || loading}
            >
              <CIcon icon={cilChevronLeft} />
            </CPaginationItem>

            {startPage > 1 && (
              <>
                <CPaginationItem onClick={() => handlePageChange(1)} disabled={loading}>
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
                disabled={loading}
              >
                {p}
              </CPaginationItem>
            ))}

            {endPage < pages && (
              <>
                {endPage < pages - 1 && <CPaginationItem disabled>…</CPaginationItem>}
                <CPaginationItem onClick={() => handlePageChange(pages)} disabled={loading}>
                  {pages}
                </CPaginationItem>
              </>
            )}

            <CPaginationItem
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === pages || loading}
            >
              <CIcon icon={cilChevronRight} />
            </CPaginationItem>
            <CPaginationItem
              onClick={() => handlePageChange(pages)}
              disabled={currentPage === pages || loading}
            >
              »
            </CPaginationItem>
          </CPagination>
        )}
      </div>
    );
  };

  if (loading && !failures.length) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
        <CSpinner color="primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger m-3" role="alert">
        {error}
        <CButton size="sm" color="danger" className="ms-3" onClick={handleRefresh}>
          <CIcon icon={cilReload} className="me-1" />
          Retry
        </CButton>
      </div>
    );
  }

  return (
    <div>
      <div className="title">Insurance Automation Failures</div>

      {/* Info banner */}
      <div
        className="alert alert-warning mt-3 mb-3"
        role="alert"
        style={{ borderLeft: '4px solid #ffc107' }}
      >
        <strong>Note:</strong> These are bookings where the insurance automation pipeline failed.
        Please review the <strong>Issue</strong>, <strong>Step</strong>, and <strong>Attempts</strong> columns
        to investigate and resolve them.
      </div>

      <CCard className="table-container mt-4">
        <CCardHeader className="card-header d-flex justify-content-between align-items-center">
          <div>
            <CBadge color="info" className="me-2">
              Total: {total || 0}
            </CBadge>
            {searchQuery && (
              <CBadge color="secondary" className="me-2">
                Filtered: {total}
              </CBadge>
            )}
            <CBadge color="danger" className="me-2">
              Failures
            </CBadge>
          </div>
          <CButton
            size="sm"
            color="secondary"
            onClick={handleRefresh}
            disabled={loading}
          >
            <CIcon icon={cilReload} className="me-1" />
            Refresh
          </CButton>
        </CCardHeader>

        <CCardBody>
          <div className="d-flex justify-content-between mb-3">
            <div></div>
            <div className="d-flex">
              <CFormLabel className="mt-1 m-1">Search:</CFormLabel>
              <CFormInput
                type="text"
                className="d-inline-block square-search"
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search by booking, issue, step..."
              />
            </div>
          </div>

          {loading && failures.length > 0 && (
            <div
              className="d-flex align-items-center py-2 text-muted"
              style={{ fontSize: '13px' }}
            >
              <CSpinner size="sm" color="primary" className="me-2" /> Loading records…
            </div>
          )}

          <div
            className="responsive-table-wrapper"
            style={{
              opacity: loading && failures.length > 0 ? 0.6 : 1,
              transition: 'opacity 0.2s',
            }}
          >
            <CTable striped bordered hover className="responsive-table">
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell>Sr.no</CTableHeaderCell>
                  <CTableHeaderCell>Booking #</CTableHeaderCell>
                  <CTableHeaderCell>Issue</CTableHeaderCell>
                  <CTableHeaderCell>Step</CTableHeaderCell>
                  <CTableHeaderCell>Latest Issue Details</CTableHeaderCell>
                  <CTableHeaderCell>Attempt</CTableHeaderCell>
                  <CTableHeaderCell>Status</CTableHeaderCell>
                  <CTableHeaderCell>First Seen</CTableHeaderCell>
                  <CTableHeaderCell>Last Seen</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {failures.length === 0 && !loading ? (
                  <CTableRow>
                    <CTableDataCell colSpan="9" className="text-center">
                      {searchQuery
                        ? `No results found for "${searchQuery}"`
                        : 'No insurance automation failures available 🎉'}
                    </CTableDataCell>
                  </CTableRow>
                ) : (
                  failures.map((item, index) => {
                    const startRecord = (currentPage - 1) * limit + 1;
                    return (
                      <CTableRow key={item.bookingNumber || index}>
                        <CTableDataCell>{startRecord + index}</CTableDataCell>
                        <CTableDataCell>
                          <CBadge color="primary">{item.bookingNumber || 'N/A'}</CBadge>
                        </CTableDataCell>
                        <CTableDataCell style={{ fontSize: '12px' }}>
                          <span className="d-inline-flex align-items-center">
                            <CIcon icon={cilWarning} className="me-1 text-warning" />
                            {item.issue || 'N/A'}
                          </span>
                        </CTableDataCell>
                        <CTableDataCell style={{ fontSize: '12px' }}>
                          {item.step || 'N/A'}
                        </CTableDataCell>
                        <CTableDataCell style={{ fontSize: '12px', maxWidth: '340px' }}>
                          {item.latestIssue || 'N/A'}
                        </CTableDataCell>
                        <CTableDataCell>
                          <CBadge color={getAttemptColor(item.attempt)}>
                            {item.attempt ?? 'N/A'}
                          </CBadge>
                        </CTableDataCell>
                        <CTableDataCell>
                          <CBadge color={getStatusColor(item.status)}>
                            {item.status || 'UNKNOWN'}
                          </CBadge>
                        </CTableDataCell>
                        <CTableDataCell style={{ fontSize: '11px' }}>
                          <div>
                            <span className="text-muted">First:</span>{' '}
                            {formatDateTime(item.firstSeenAt)}
                          </div>
                        </CTableDataCell>
                        <CTableDataCell style={{ fontSize: '11px' }}>
                          <div>
                            <span className="text-muted">Last:</span>{' '}
                            {formatDateTime(item.lastSeenAt)}
                          </div>
                        </CTableDataCell>
                      </CTableRow>
                    );
                  })
                )}
              </CTableBody>
            </CTable>
          </div>

          {/* Pagination */}
          {renderPagination()}
        </CCardBody>
      </CCard>
    </div>
  );
};

export default InsuranceIssues;