import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import { divIcon } from 'leaflet';

const MapClickHandler = ({ onLocationClick }) => {
  useMapEvents({
    click(e) {
      onLocationClick(e.latlng);
    },
  });
  return null;
};

const createCustomIcon = (status) => {
  return divIcon({
    className: `custom-marker-${status}`,
    html: `<div class="marker-pin marker-${status}"></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
};

const WorldMap = ({ places, onAddPlace, onDelete, onEdit }) => {
  return (
    <div style={{ width: '100%', height: '100vh', position: 'absolute', top: 0, left: 0, zIndex: 0 }}>
      <MapContainer
        center={[20, 0]}
        zoom={3}
        style={{ width: '100%', height: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <MapClickHandler onLocationClick={onAddPlace} />

        {places.map((place) => (
          <Marker
            key={place.id}
            position={[place.lat, place.lng]}
            icon={createCustomIcon(place.status)}
          >
            <Popup className="custom-popup">
              <div style={{ padding: '5px', minWidth: '150px' }}>
                <h3 style={{ margin: '0 0 5px 0', color: '#0f172a' }}>{place.name}</h3>
                <p style={{ margin: 0, color: '#64748b' }}>
                  {place.status === 'visited' ? '已访问' : '计划中'}
                  {place.date && ` • ${place.date}`}
                </p>
                {place.notes && (
                  <p style={{ margin: '5px 0 0 0', fontStyle: 'italic', color: '#475569' }}>
                    "{place.notes}"
                  </p>
                )}
                <div style={{ display: 'flex', gap: '8px', marginTop: '12px', borderTop: '1px solid #e2e8f0', paddingTop: '8px' }}>
                  <button 
                    style={{ flex: 1, padding: '4px', background: '#f1f5f9', color: '#0f172a', borderRadius: '4px', fontSize: '0.8rem', border: 'none', cursor: 'pointer' }}
                    onClick={() => onEdit(place)}
                  >
                    编辑
                  </button>
                  <button 
                    style={{ flex: 1, padding: '4px', background: '#fee2e2', color: '#ef4444', borderRadius: '4px', fontSize: '0.8rem', border: 'none', cursor: 'pointer' }}
                    onClick={() => onDelete(place.id)}
                  >
                    删除
                  </button>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default WorldMap;
