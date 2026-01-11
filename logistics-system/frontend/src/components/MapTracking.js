import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import './MapTracking.css';

const MapTracking = ({ shipments }) => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    mapboxgl.accessToken = process.env.REACT_APP_MAPBOX_TOKEN || 'pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycXBndHRqcmZ3N3gifQ.rJcFIG214AriISLbB6B5aw';

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/light-v10',
      center: [0, 20],
      zoom: 2
    });

    map.current.on('load', () => {
      setMapLoaded(true);
    });

    return () => {
      if (map.current) {
        map.current.remove();
      }
    };
  }, []);

  useEffect(() => {
    if (!map.current || !mapLoaded || !shipments.length) return;

    // Clear existing markers
    const markers = document.querySelectorAll('.mapboxgl-marker');
    markers.forEach(marker => marker.remove());

    // Remove existing sources and layers
    if (map.current.getSource('routes-normal')) {
      map.current.removeLayer('routes-normal');
      map.current.removeSource('routes-normal');
    }
    if (map.current.getSource('routes-exception')) {
      map.current.removeLayer('routes-exception');
      map.current.removeSource('routes-exception');
    }

    // Separate shipments by exception status
    const normalShipments = shipments.filter(s => !s.exception);
    const exceptionShipments = shipments.filter(s => s.exception);

    // Create GeoJSON features for routes
    const createRoutes = (shipmentList, sourceId, layerId, color) => {
      const features = shipmentList
        .filter(s => s.fromCoords && s.toCoords)
        .map(shipment => ({
          type: 'Feature',
          properties: { id: shipment.id },
          geometry: {
            type: 'LineString',
            coordinates: [shipment.fromCoords, shipment.toCoords]
          }
        }));

      if (features.length > 0) {
        map.current.addSource(sourceId, {
          type: 'geojson',
          data: {
            type: 'FeatureCollection',
            features: features
          }
        });

        map.current.addLayer({
          id: layerId,
          type: 'line',
          source: sourceId,
          layout: {
            'line-join': 'round',
            'line-cap': 'round'
          },
          paint: {
            'line-color': color,
            'line-width': 1.5,
            'line-opacity': 0.5,
            'line-dasharray': [2, 2]
          }
        });
      }
    };

    createRoutes(normalShipments, 'routes-normal', 'routes-normal', '#2563eb');
    createRoutes(exceptionShipments, 'routes-exception', 'routes-exception', '#dc2626');

    // Add markers at destinations
    shipments.slice(0, 100).forEach(shipment => {
      if (shipment.toCoords) {
        const markerEl = document.createElement('div');
        markerEl.className = `shipment-marker ${shipment.exception ? 'exception' : ''}`;
        markerEl.style.width = '20px';
        markerEl.style.height = '20px';
        markerEl.style.borderRadius = '50%';
        markerEl.style.backgroundColor = shipment.exception ? '#dc2626' : '#2563eb';
        markerEl.style.border = '2px solid white';
        markerEl.style.cursor = 'pointer';
        markerEl.title = `${shipment.id}: ${shipment.route}`;

        new mapboxgl.Marker(markerEl)
          .setLngLat(shipment.toCoords)
          .addTo(map.current);
      }
    });

  }, [mapLoaded, shipments]);

  return (
    <div className="map-container">
      <div className="map-header">
        <h2>Shipment Tracking</h2>
        <div className="map-search">
          <span>📍</span>
          <input type="text" placeholder="Locate a shipment" />
        </div>
      </div>
      <div ref={mapContainer} className="map-wrapper" />
      <div className="map-legend">
        <div className="legend-item">
          <span className="legend-line blue"></span>
          <span>Normal Shipments</span>
        </div>
        <div className="legend-item">
          <span className="legend-line red"></span>
          <span>Exceptions</span>
        </div>
      </div>
    </div>
  );
};

export default MapTracking;
