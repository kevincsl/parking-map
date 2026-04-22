import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import ParkingMarker from './ParkingMarker'

const TaichungCenter = [24.1477, 120.6736] // 台中市市中心

const Map = ({ parkingData }) => {
  return (
    <MapContainer
      center={TaichungCenter}
      zoom={14}
      className="h-full w-full"
      attributionControl={false}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />
      {parkingData.map((spot) => (
        <Marker key={spot.id} position={[spot.lat, spot.lng]}>
          <Popup>
            <div className="text-sm">
              <p className="font-semibold">{spot.name}</p>
              <p className="mt-1">
                狀態：
                <span
                  className={`font-medium ${
                    spot.status === 'available' ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {spot.status === 'available' ? '空位' : '已滿'}
                </span>
              </p>
              <p>類型：{spot.type}</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}

export default Map
