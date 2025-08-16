import React from 'react'

function formatDate(dt) {
  const d = new Date(dt)
  return d.toLocaleString()
}
function formatDuration(m) {
  const h = Math.floor(m / 60)
  const mm = m % 60
  return `${h}h ${mm}m`
}

export default function FlightTable({ flights }) {
  if (!flights.length) return <p>No flights found.</p>
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 12 }}>
      <thead>
        <tr>
          <th style={{ textAlign:'left', borderBottom: '1px solid #ddd', padding: 8 }}>Start Time</th>
          <th style={{ textAlign:'left', borderBottom: '1px solid #ddd', padding: 8 }}>Total Duration</th>
          <th style={{ textAlign:'left', borderBottom: '1px solid #ddd', padding: 8 }}>Pilot Name</th>
          <th style={{ textAlign:'left', borderBottom: '1px solid #ddd', padding: 8 }}>Location</th>
        </tr>
      </thead>
      <tbody>
        {flights.map((f) => (
          <tr key={f._id}>
            <td style={{ borderBottom: '1px solid #f0f0f0', padding: 8 }}>{formatDate(f.startTime)}</td>
            <td style={{ borderBottom: '1px solid #f0f0f0', padding: 8 }}>{formatDuration(f.durationMinutes)}</td>
            <td style={{ borderBottom: '1px solid #f0f0f0', padding: 8 }}>{f.pilotName}</td>
            <td style={{ borderBottom: '1px solid #f0f0f0', padding: 8 }}>{f.location}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
