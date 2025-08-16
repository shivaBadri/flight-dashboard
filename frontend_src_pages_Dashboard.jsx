import React, { useEffect, useMemo, useState } from 'react'
import api from '../services/api'
import FlightTable from '../components/FlightTable.jsx'

export default function Dashboard() {
  const [flights, setFlights] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [minDuration, setMinDuration] = useState('')
  const [maxDuration, setMaxDuration] = useState('')

  const fetchFlights = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await api.get('/api/flights', {
        params: { search, location, startDate, endDate, minDuration, maxDuration }
      })
      setFlights(res.data)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load flights')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchFlights()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const uniqueLocations = useMemo(() => {
    const set = new Set(flights.map(f => f.location))
    return ['', ...Array.from(set)]
  }, [flights])

  const applyFilters = (e) => {
    e && e.preventDefault()
    fetchFlights()
  }

  return (
    <div>
      <h2>Flight Dashboard</h2>
      <form onSubmit={applyFilters} style={{ display:'grid', gap: 8, gridTemplateColumns: 'repeat(6, minmax(120px, 1fr))' }}>
        <input placeholder="Search pilot or location" value={search} onChange={e => setSearch(e.target.value)} />
        <select value={location} onChange={e => setLocation(e.target.value)}>
          {uniqueLocations.map((loc, i) => <option key={i} value={loc}>{loc || 'All Locations'}</option>)}
        </select>
        <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
        <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} />
        <input type="number" min="0" placeholder="Min duration (min)" value={minDuration} onChange={e => setMinDuration(e.target.value)} />
        <input type="number" min="0" placeholder="Max duration (min)" value={maxDuration} onChange={e => setMaxDuration(e.target.value)} />
        <button type="submit" style={{ gridColumn: 'span 6', justifySelf: 'start' }}>Apply</button>
      </form>

      {loading ? <p>Loading...</p> : error ? <p style={{color:'red'}}>{error}</p> : <FlightTable flights={flights} />}
    </div>
  )
}
