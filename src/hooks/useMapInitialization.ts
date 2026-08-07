import { useEffect, useRef, useState } from 'react';
import * as maptiler from '@maptiler/sdk';
import { createBriteMarker } from '../components/map/utils/markers';

export const useMapInitialization = (mapContainer: React.RefObject<HTMLDivElement | null>, initialCoords: { lng: number, lat: number }) => {
    const map = useRef<maptiler.Map | null>(null);
    const userLocationMarkerRef = useRef<maptiler.Marker | null>(null);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        if (map.current || !mapContainer.current) return;

        map.current = new maptiler.Map({
            container: mapContainer.current,
            style: maptiler.MapStyle.STREETS,
            center: [initialCoords.lng, initialCoords.lat],
            zoom: 15
        });

        map.current.on('load', () => setIsLoaded(true));

        userLocationMarkerRef.current = createBriteMarker({
            map: map.current,
            lng: initialCoords.lng,
            lat: initialCoords.lat,
            markerType: "map-current-location-pin"
        });

        return () => {
            map.current?.remove();
            map.current = null;
        };
    }, [mapContainer, initialCoords.lng, initialCoords.lat]);

    return { map, userLocationMarkerRef, isLoaded };
};
