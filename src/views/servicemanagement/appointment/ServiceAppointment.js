import React, { useState } from 'react'
import {
  CAlert, CButton, CCard, CCardBody, CCardHeader, CFormInput, CFormSelect,
  CTable, CTableBody, CTableDataCell, CTableHead, CTableHeaderCell, CTableRow,
} from '@coreui/react'

// Sample data. Replace with API data once the backend is ready.
const RAMPS = ['Ramp 1', 'Ramp 2', 'Ramp 3', 'Ramp 4']
const TECHNICIANS = ['Technician 1', 'Technician 2', 'Technician 3']
const SLOTS = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00']

const ServiceAppointment = () => {
  const [view, setView] = useState('ramp')
  const [date, setDate] = useState('')
  const [bookings, setBookings] = useState([])
  const [selected, setSelected] = useState(null)
  const [form, setForm] = useState({ customer: '', vehicle: '', other: '' })
  const [error, setError] = useState('')

  const columns = view === 'ramp' ? RAMPS : TECHNICIANS
  const others = view === 'ramp' ? TECHNICIANS : RAMPS
  const otherKey = view === 'ramp' ? 'technician' : 'ramp'

  const find = (slot, key, value) =>
    bookings.find((b) => b.date === date && b.slot === slot && b[key] === value)

  const book = () => {
    if (!form.customer || !form.vehicle || !form.other)
      return setError('Fill in all the fields.')
    if (find(selected.slot, otherKey, form.other))
      return setError(form.other + ' is already booked for this slot.')
    setBookings([
      ...bookings,
      {
        date,
        slot: selected.slot,
        customer: form.customer,
        vehicle: form.vehicle,
        [view]: selected.column,
        [otherKey]: form.other,
      },
    ])
    setSelected(null)
    setForm({ customer: '', vehicle: '', other: '' })
    setError('')
  }

  return (
    <CCard>
      <CCardHeader>Service Appointment Booking</CCardHeader>
      <CCardBody>
        <div className="d-flex gap-2 mb-3">
          <CFormInput type="date" value={date} onChange={(e) => { setDate(e.target.value); setSelected(null) }} />
          <CFormSelect value={view} onChange={(e) => { setView(e.target.value); setSelected(null); setForm({ ...form, other: '' }) }}>
            <option value="ramp">Ramp wise</option>
            <option value="technician">Technician wise</option>
          </CFormSelect>
        </div>

        {!date && <CAlert color="info">Select a date to book a slot.</CAlert>}

        {selected && (
          <div className="mb-3">
            <strong>{selected.column} at {selected.slot}</strong>
            {error && <CAlert color="danger">{error}</CAlert>}
            <div className="d-flex gap-2 mt-2">
              <CFormInput placeholder="Customer name" value={form.customer} onChange={(e) => setForm({ ...form, customer: e.target.value })} />
              <CFormInput placeholder="Vehicle number" value={form.vehicle} onChange={(e) => setForm({ ...form, vehicle: e.target.value })} />
              <CFormSelect value={form.other} onChange={(e) => setForm({ ...form, other: e.target.value })}>
                <option value="">Select {otherKey}</option>
                {others.map((o) => <option key={o}>{o}</option>)}
              </CFormSelect>
              <CButton color="primary" onClick={book}>Book</CButton>
            </div>
          </div>
        )}

        <CTable bordered responsive>
          <CTableHead>
            <CTableRow>
              <CTableHeaderCell>Time</CTableHeaderCell>
              {columns.map((c) => <CTableHeaderCell key={c}>{c}</CTableHeaderCell>)}
            </CTableRow>
          </CTableHead>
          <CTableBody>
            {SLOTS.map((slot) => (
              <CTableRow key={slot}>
                <CTableHeaderCell>{slot}</CTableHeaderCell>
                {columns.map((column) => {
                  const b = find(slot, view, column)
                  return (
                    <CTableDataCell key={column}>
                      {b ? (
                        b.vehicle + ' (' + b.customer + ', ' + b[otherKey] + ')'
                      ) : (
                        <CButton size="sm" variant="outline" disabled={!date} onClick={() => { setSelected({ slot, column }); setError('') }}>
                          Book
                        </CButton>
                      )}
                    </CTableDataCell>
                  )
                })}
              </CTableRow>
            ))}
          </CTableBody>
        </CTable>
      </CCardBody>
    </CCard>
  )
}

export default ServiceAppointment
