//imports
import { MapContainer, TileLayer } from "react-leaflet";
import type { LatLngExpression } from "leaflet";
import './Mapview.css'

//variables and constants
const CENTRUM: LatLngExpression = [51.0543, 3.7174]

export function Mapview() {
  return (
    <MapContainer center={CENTRUM} zoom={13} className="map-container">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      ></TileLayer>
    </MapContainer>
  )
}
