import { Marker } from 'react-leaflet'
import L from 'leaflet'

// 創建自定義停車格圖標
const createParkingIcon = (status) => {
  const color = status === 'available' ? '#22c55e' : '#ef4444'
  const svgIcon = `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="${color}" stroke="white" stroke-width="2">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <text x="12" y="16" font-size="10" fill="white" text-anchor="middle" font-family="Arial">P</text>
    </svg>
  `

  return L.divIcon({
    html: svgIcon,
    className: 'parking-marker',
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12],
  })
}

const ParkingMarker = ({ spot }) => {
  return <Marker position={[spot.lat, spot.lng]} icon={createParkingIcon(spot.status)} />
}

export default ParkingMarker
