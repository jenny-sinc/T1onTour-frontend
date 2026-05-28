import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as maptiler from '@maptiler/sdk';
// import { GeocodingControl } from "@maptiler/geocoding-control/maptilersdk";
import "@maptiler/sdk/dist/maptiler-sdk.css";
import "./Map.css";
import configData from '../../config';
import { createBriteMarker } from './utils/markers';
import { fetchLocationsInView } from '../../services/locations';
import { selectVisibleMarkers } from '../../store/selectors';
import { setRawLocations } from '../../store/slices/searchSlice';
import { Button } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { useMapInitialization } from '../../hooks/useMapInitialization';
import { SearchAreaButton } from './components/SearchAreaButton';


maptiler.config.apiKey = configData.MAPTILER_API_KEY;
// maptilerClient.config.apiKey = configData.MAPTILER_CLIENT_API_KEY;

export default function Map() {
    const dispatch = useDispatch();
    const mapContainer = useRef<HTMLDivElement>(null);
    const markersRef = useRef<maptiler.Marker[]>([]);
    const [showSearchBtn, setShowSearchBtn] = useState(false);

    // Redux State
    const searchCoords = useSelector((state: RootState) => state.search.searchCoords);
    const rawLocations = useSelector((state: RootState) => state.search.rawLocations);
    const visibleMarkers = useSelector(selectVisibleMarkers);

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

    // 3. Render Green Pins (Only once map is loaded)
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

    // useEffect(() => {
    //     if (!map.current || !isLoaded) return;
    //     const gc = new GeocodingControl();
    //     map.current.addControl(gc);
    // });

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