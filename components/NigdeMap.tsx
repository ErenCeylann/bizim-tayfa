"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Leaflet marker fix (Next + webpack bug)
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "/leaflet/marker-icon-2x.png",
  iconUrl: "/leaflet/marker-icon.png",
  shadowUrl: "/leaflet/marker-shadow.png",
});

export default function NigdeMap() {
  return (
    <MapContainer
      center={[37.9667, 34.6833]} // 📍 NİĞDE
      zoom={13}
      scrollWheelZoom={false}
      className="w-full h-full rounded-xl"
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />

      <Marker position={[37.9667, 34.6833]}>
        <Popup>📍 Niğde Merkez</Popup>
      </Marker>
    </MapContainer>
  );
}
