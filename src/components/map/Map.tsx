import React, { useEffect, useRef, useState } from 'react';
import * as maptiler from '@maptiler/sdk';
import "@maptiler/sdk/dist/maptiler-sdk.css";
import "./Map.css";
import configData from '../../config';
import { createBriteMarker } from './utils/markers';
import {
    // fetchLocations,
    fetchLocationsInView
} from '../../services/locations';
import { stubMapMarkers } from '../../stubData/stubMapMarkers';
import { Button } from 'react-bootstrap';

maptiler.config.apiKey = configData.MAPTILER_API_KEY;

export default function Map() {
    const mapContainer = useRef<HTMLDivElement>(null);
    const map = useRef<maptiler.Map | null>(null);

    const [showSearchBtn, setShowSearchBtn] = useState(false);

    const [locations, setLocations] = useState<any[]>([]);
    const center = { lng: -1.548756, lat: 53.794253 };
    const zoom = 15;

    const handleSearchArea = async () => {
        if (!map.current) return;
        const bounds = map.current.getBounds();
        const data = await fetchLocationsInView({
            minLat: bounds.getSouth(),
            minLng: bounds.getWest(),
            maxLat: bounds.getNorth(),
            maxLng: bounds.getEast()
        });
        setLocations(data);
        setShowSearchBtn(false);
    };

    useEffect(() => {
        if (map.current || !mapContainer.current) return;

        map.current = new maptiler.Map({
            container: mapContainer.current,
            style: maptiler.MapStyle.STREETS,
            center: [center.lng, center.lat],
            zoom: zoom
        });

        map.current.on('moveend', () => setShowSearchBtn(true));

        createBriteMarker({
            map: map.current,
            lng: center.lng,
            lat: center.lat,
            markerType: "map-current-location-pin"
        });

        handleSearchArea();

        return () => {
            if (map.current) {
                map.current.remove();
                map.current = null;
            }
        };
    }, []);

    useEffect(() => {
        if (!map.current) return;

        locations.forEach(loc => {
            const lng = loc.lng || loc.longitude;
            const lat = loc.lat || loc.latitude;
            if (typeof lng === 'number' && typeof lat === 'number' && !isNaN(lng)) {
                createBriteMarker({
                    map: map.current!,
                    lng: lng,
                    lat: lat,
                    markerType: "map-search-result-pin"
                });
            }
            console.log(loc)
        });

    }, [locations, map.current]);

    return (
        <div
            className="bg-secondary rounded border border-2 position-relative w-100 flex-grow-1"
            style={{
                minHeight: '400px',
                height: '100%'
            }}
        >
            {showSearchBtn && (
                <Button
                    className="position-absolute top-0 start-50 translate-middle-x mt-3 z-index-3 shadow"
                    variant="success"
                    style={{ zIndex: 3 }}
                    onClick={handleSearchArea}
                >
                    Search this area
                </Button>
            )}
            <div ref={mapContainer} className="map-view-container h-100 w-100 rounded" />
        </div>
    );
}