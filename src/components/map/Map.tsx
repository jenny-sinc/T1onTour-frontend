import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as maptiler from '@maptiler/sdk';
// import { GeocodingControl } from "@maptiler/geocoding-control/maptilersdk";
import "@maptiler/sdk/dist/maptiler-sdk.css";
import "./Map.css";
import configData from '../../config';
import { createBriteMarker } from './utils/markers';
import { fetchLocationsInView } from '../../services/locations';
import { selectVisibleMarkers } from '../../store/selectors';
import { setRawLocations, setSearchCoords } from '../../store/slices/searchSlice';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { useMapInitialization } from '../../hooks/useMapInitialization';
import { SearchAreaButton } from './components/SearchAreaButton';


maptiler.config.apiKey = configData.MAPTILER_API_KEY;

export default function Map() {
    const dispatch = useDispatch();
    const mapContainer = useRef<HTMLDivElement>(null);
    const markersRef = useRef<maptiler.Marker[]>([]);
    const [showSearchBtn, setShowSearchBtn] = useState(false);

    // Fallback co-ords if location not shared: Sugarloaf Mountain 
    const FALLBACK_CENTER: [number, number] = [-43.1559, -22.9492];
    const DEFAULT_ZOOM = 14;

    // Redux State
    const searchCoords = useSelector((state: RootState) => state.search.searchCoords);
    const rawLocations = useSelector((state: RootState) => state.search.rawLocations);
    const visibleMarkers = useSelector(selectVisibleMarkers);

    // ------------------------------------ NEW: Handle Geolocation on Mount
    useEffect(() => {
        // Helper function to dispatch coordinates to Redux safely
        const updateStartingPosition = (lng: number, lat: number) => {
            dispatch(setSearchCoords({ lng, lat }));
        };

        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    // Success: Browser granted permission and found hardware location
                    updateStartingPosition(position.coords.longitude, position.coords.latitude);
                },
                (error) => {
                    // Error: User denied access or GPS timed out. Fallback to Rio.
                    console.warn("Geolocation denied/failed. Defaulting to Sugarloaf Mountain:", error.message);
                    updateStartingPosition(FALLBACK_CENTER[0], FALLBACK_CENTER[1]);
                },
                { enableHighAccuracy: true, timeout: 6000 } // Give it 6 seconds max to get a lock
            );
        } else {
            // Browser doesn't support Geolocation at all
            updateStartingPosition(FALLBACK_CENTER[0], FALLBACK_CENTER[1]);
        }
    }, [dispatch]); // Runs exactly once when the Map page opens

    // ----------------------------------- inisitialize map
    const { map, userLocationMarkerRef, isLoaded } = useMapInitialization(mapContainer, searchCoords);

    const handleSearchArea = useCallback(async () => {
        if (!map.current) return;
        const bounds = map.current.getBounds();
        const data = await fetchLocationsInView({
            minLat: bounds.getSouth(),
            minLng: bounds.getWest(),
            maxLat: bounds.getNorth(),
            maxLng: bounds.getEast()
        });
        dispatch(setRawLocations(data));
        setShowSearchBtn(false);
    }, [dispatch, map]);


    useEffect(() => {
        if (!map.current || !isLoaded) return;

        map.current.on('moveend', () => setShowSearchBtn(true));
        handleSearchArea();
    }, [isLoaded, handleSearchArea]);

    // ------------------------------------ pan on location change
    useEffect(() => {
        if (!map.current || !userLocationMarkerRef.current) return;

        const newPoint: [number, number] = [searchCoords.lng, searchCoords.lat];
        userLocationMarkerRef.current.setLngLat(newPoint);

        // if (rawLocations.length > 0) {
        //     const bounds = new maptiler.LngLatBounds();
        //     bounds.extend(newPoint);
        //     rawLocations.forEach(loc => bounds.extend([loc.lng, loc.lat]));
        //     map.current.fitBounds(bounds, { padding: 50, maxZoom: 15 });
        // } else {
        map.current.flyTo({ center: newPoint, zoom: 14 });
        // }

        setShowSearchBtn(false);
    }, [searchCoords, rawLocations]);

    //-------------------------------------- rrender Green Pins (Only once map is loaded)
    useEffect(() => {
        if (!map.current || !isLoaded) return;

        console.log("Visible Markers count:", visibleMarkers.length);

        markersRef.current.forEach(m => m.remove());
        markersRef.current = [];

        visibleMarkers.forEach(loc => {
            const m = createBriteMarker({
                map: map.current!,
                lng: loc.lng,
                lat: loc.lat,
                markerType: "map-search-result-pin"
            });
            markersRef.current.push(m);
        });
    }, [visibleMarkers, isLoaded]);

    return (
        <div
            className="bg-secondary rounded border border-2 position-relative w-100 flex-grow-1"
            style={{ minHeight: '400px', height: '100%' }}
        >
            {showSearchBtn && <SearchAreaButton onClick={handleSearchArea} />}
            <div ref={mapContainer} className="map-view-container h-100 w-100 rounded" />
        </div>
    );
}