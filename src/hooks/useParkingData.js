import { useState, useEffect } from 'react'
import { fetchParkingData } from '../utils/mockData'

const POLLING_INTERVAL = 30000 // 30秒刷新一次

export const useParkingData = () => {
  const [parkingData, setParkingData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)

  const loadData = async () => {
    try {
      const data = await fetchParkingData()
      setParkingData(data)
      setLastUpdated(new Date())
      setError(null)
    } catch (err) {
      setError('載入停車資料失敗')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()

    const intervalId = setInterval(loadData, POLLING_INTERVAL)

    return () => clearInterval(intervalId)
  }, [])

  const refresh = () => {
    setLoading(true)
    loadData()
  }

  return { parkingData, loading, error, lastUpdated, refresh }
}
