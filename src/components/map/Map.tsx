import React, { useEffect, useRef, useState } from 'react';
import * as maptiler from '@maptiler/sdk';
import "@maptiler/sdk/dist/maptiler-sdk.css";
import "./Map.css";
import configData from '../../config';
import { createBriteMarker } from './utils/markers';
import { fetchLocations } from '../../services/locations';
import { stubMapMarkers } from '../../stubData/stubMapMarkers';

maptiler.config.apiKey = configData.MAPTILER_API_KEY;

// import { supabase } from '../../utils/supabase';

// export default function Map() {
//     const [locations, setLocations] = useState<Location[]>([])

//     type Location = {
//         id: number
//         name: string
//         insulin_type: string
//         brand?: string
//         format?: string
//         last_verified?: EpochTimeStamp
//         location: any
//     }

//     async function fetchLocations(): Promise<Location[]> {
//         const { data, error } = await supabase
//             .from('locations')
//             .select('*')

//         if (error) throw error
//         return data ?? []
//     }

//     useEffect(() => {
//         async function loadLocations() {
//             try {
//                 const locations = await fetchLocations();
//                 setLocations(locations);
//             } catch (error) {
//                 console.error('Error fetching locations:', error);
//             }
//         }

//         loadLocations();
//     }, []);

export default function Map() {

    const mapContainer = useRef<HTMLDivElement>(null);
    const map = useRef<maptiler.Map | null>(null);

    const [locations, setLocations] = useState<any[]>([]);

    const center = { lng: -1.548756, lat: 53.794253 };
    const zoom = 12;


    useEffect(() => {
        if (map.current || !mapContainer.current) return;

        map.current = new maptiler.Map({
            container: mapContainer.current,
            style: maptiler.MapStyle.STREETS,
            center: [center.lng, center.lat],
            zoom: zoom
        });

        createBriteMarker({
            map: map.current,
            lng: center.lng,
            lat: center.lat,
            markerType: "map-current-location-pin"
        });

        fetchLocations().then(setLocations).catch(console.error);

        return () => {
            if (map.current) {
                map.current.remove();
                map.current = null;
            }
        };
    }, []);

    useEffect(() => {
        if (!map.current) return;

        const dataToDisplay = stubMapMarkers
        // locations.length > 0 ? locations : stubMapMarkers;

        dataToDisplay.forEach(loc => {
            createBriteMarker({
                map: map.current!,
                lng: loc.longitude,
                lat: loc.latitude,
                markerType: "map-search-result-pin"
            });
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
            <div ref={mapContainer} className="map-view-container h-100 w-100 rounded" />
        </div>
    );
}