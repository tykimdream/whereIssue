'use client';

import dynamic from 'next/dynamic';
import type { ComponentProps } from 'react';

interface StoreMapProps {
  latitude: number;
  longitude: number;
  storeName: string;
  className?: string;
}

function StoreMapInner({ latitude, longitude, storeName, className }: StoreMapProps) {
  const { MapContainer, TileLayer, Marker, Popup } = require('react-leaflet');
  const L = require('leaflet');

  const icon = L.icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });

  return (
    <>
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
        crossOrigin=""
      />
      <MapContainer
        center={[latitude, longitude]}
        zoom={16}
        className={className}
        style={{ height: '200px', width: '100%', borderRadius: '0.5rem' }}
        scrollWheelZoom={false}
        dragging={false}
        doubleClickZoom={false}
        zoomControl={false}
        attributionControl={false}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={[latitude, longitude]} icon={icon}>
          <Popup>{storeName}</Popup>
        </Marker>
      </MapContainer>
    </>
  );
}

const StoreMap = dynamic(() => Promise.resolve(StoreMapInner), {
  ssr: false,
  loading: () => (
    <div className="flex h-[200px] w-full items-center justify-center rounded-lg bg-muted">
      <span className="text-sm text-muted-foreground">지도 로딩 중...</span>
    </div>
  ),
});

export { StoreMap };
export type { StoreMapProps };
