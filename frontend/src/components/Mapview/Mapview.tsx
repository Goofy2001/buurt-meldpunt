//imports
//functions
import { MapContainer, TileLayer, GeoJSON } from "react-leaflet";
import { useEffect, useState } from "react";
//types
import type { LatLngExpression } from "leaflet";
import type { FeatureCollection } from "geojson"
//css
import './Mapview.css'

//component
export function Mapview() {
  //useStates
  const [test_geojson, setTest_geojson] = useState<FeatureCollection | null>(null)
  //variables
  //centrum van kaart
  const CENTRUM: LatLngExpression = [50.8814, 4.7004]
  //functions


  //rendering
  useEffect(() => {
    fetch('/testdata.geojson')
      .then(res => res.json())
      .then(json => {
        setTest_geojson(json)
        console.log("Data successfully loaded")
      })
      .catch(error => {
        console.error('error loading data:', error)
      })
  }, [])

  //html returnen
  return (
    <MapContainer center={CENTRUM} zoom={13} className="map-container">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      ></TileLayer>
      {test_geojson && (<GeoJSON
        data={test_geojson}
        onEachFeature={function(feature, layer) {
          layer.bindPopup(feature.properties.categorie + " : " + feature.properties.beschrijving)
        }}
        ></GeoJSON>)}
    </MapContainer>
  )
}
