import { useParkingData } from './hooks/useParkingData'
import Map from './components/Map'
import Legend from './components/Legend'

function App() {
  const { parkingData, loading, error, lastUpdated, refresh } = useParkingData()

  return (
    <div className="h-screen w-screen flex flex-col">
      {/* Header */}
      <header className="bg-blue-600 text-white px-4 py-3 shadow-md flex items-center justify-between z-[1000]">
        <div>
          <h1 className="text-lg font-bold">台中市路邊停車空位即時地圖</h1>
          <p className="text-blue-100 text-xs">
            即時顯示路邊停車格空位狀態
          </p>
        </div>
        <button
          onClick={refresh}
          disabled={loading}
          className="px-3 py-1.5 bg-white/20 hover:bg-white/30 disabled:opacity-50 rounded text-sm transition-colors"
        >
          {loading ? '更新中...' : '重新整理'}
        </button>
      </header>

      {/* Map Container */}
      <div className="flex-1 relative">
        {error ? (
          <div className="flex items-center justify-center h-full bg-gray-100">
            <div className="text-center">
              <p className="text-red-600 mb-2">{error}</p>
              <button
                onClick={refresh}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                重試
              </button>
            </div>
          </div>
        ) : (
          <Map parkingData={parkingData} />
        )}
        <Legend />

        {/* Status Bar */}
        {lastUpdated && !loading && (
          <div className="absolute top-4 right-4 z-[1000] bg-white/95 backdrop-blur-sm rounded-lg shadow px-3 py-1.5 text-xs text-gray-600">
            最後更新：{lastUpdated.toLocaleTimeString('zh-TW')}
            <span className="ml-2 text-green-600 font-medium">
              {parkingData.filter((s) => s.status === 'available').length} 格空位
            </span>
            <span className="ml-2 text-red-600 font-medium">
              {parkingData.filter((s) => s.status === 'occupied').length} 格已滿
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
