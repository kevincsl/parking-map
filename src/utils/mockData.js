// 台中市部分區域的模擬停車格資料
// 格式: { id, name, lat, lng, status: 'available' | 'occupied', type: '路邊' | '路外' }

export const mockParkingData = [
  // 西屯區 - 台灣大道沿線
  { id: 1, name: '台灣大道一段路邊停車格', lat: 24.1477, lng: 120.6736, status: 'available', type: '路邊' },
  { id: 2, name: '台灣大道二段路邊停車格', lat: 24.1500, lng: 120.6800, status: 'occupied', type: '路邊' },
  { id: 3, name: '精明一街停車格', lat: 24.1520, lng: 120.6780, status: 'available', type: '路邊' },
  { id: 4, name: '精明路停車格', lat: 24.1535, lng: 120.6765, status: 'occupied', type: '路邊' },

  // 北區 - 一中街商圈
  { id: 5, name: '一中街路邊停車格', lat: 24.1518, lng: 120.6835, status: 'available', type: '路邊' },
  { id: 6, name: '太平路停車格', lat: 24.1505, lng: 120.6850, status: 'occupied', type: '路邊' },
  { id: 7, name: '三民路停車格', lat: 24.1490, lng: 120.6870, status: 'available', type: '路邊' },

  // 西區 - 勤美草悟道
  { id: 8, name: '英才路停車格', lat: 24.1450, lng: 120.6650, status: 'available', type: '路邊' },
  { id: 9, name: '公益路停車格', lat: 24.1465, lng: 120.6635, status: 'occupied', type: '路邊' },
  { id: 10, name: '美村路停車格', lat: 24.1440, lng: 120.6670, status: 'available', type: '路邊' },

  // 南區 - 中興大學周邊
  { id: 11, name: '國光路停車格', lat: 24.1350, lng: 120.6850, status: 'occupied', type: '路邊' },
  { id: 12, name: '興大路停車格', lat: 24.1365, lng: 120.6830, status: 'available', type: '路邊' },

  // 北屯區 - 崇德路沿線
  { id: 13, name: '崇德路一段停車格', lat: 24.1650, lng: 120.6850, status: 'available', type: '路邊' },
  { id: 14, name: '崇德路二段停車格', lat: 24.1700, lng: 120.6830, status: 'occupied', type: '路邊' },
  { id: 15, name: '北屯路停車格', lat: 24.1680, lng: 120.6900, status: 'available', type: '路邊' },

  // 東區 - 台中火車站周邊
  { id: 16, name: '建國路停車格', lat: 24.1365, lng: 120.6835, status: 'occupied', type: '路邊' },
  { id: 17, name: '復興路停車格', lat: 24.1340, lng: 120.6850, status: 'available', type: '路邊' },
  { id: 18, name: '大智路停車格', lat: 24.1375, lng: 120.6810, status: 'occupied', type: '路邊' },

  // 南屯區 - 文心路沿線
  { id: 19, name: '文心路一段停車格', lat: 24.1550, lng: 120.6450, status: 'available', type: '路邊' },
  { id: 20, name: '文心路二段停車格', lat: 24.1580, lng: 120.6400, status: 'occupied', type: '路邊' },
  { id: 21, name: '公益路二段停車格', lat: 24.1520, lng: 120.6480, status: 'available', type: '路邊' },

  // 中區 - 火車站前
  { id: 22, name: '中山路停車格', lat: 24.1380, lng: 120.6830, status: 'available', type: '路邊' },
  { id: 23, name: '綠川東街停車格', lat: 24.1370, lng: 120.6845, status: 'occupied', type: '路邊' },
  { id: 24, name: '台灣大道一段停車格', lat: 24.1395, lng: 120.6815, status: 'available', type: '路邊' },
]

// 模擬 API 取得停車資料
export const fetchParkingData = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // 隨機更新部分停車格狀態
      const updatedData = mockParkingData.map((spot) => ({
        ...spot,
        status: Math.random() > 0.5 ? 'available' : 'occupied',
      }))
      resolve(updatedData)
    }, 500)
  })
}
