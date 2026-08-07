import { createRoot } from 'react-dom/client';
import * as maptiler from '@maptiler/sdk';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons';
import "../Map.css";

interface CreateBriteMarkerProps {
    map: maptiler.Map;
    lng: number;
    lat: number;
    markerType: string;
}

export const createBriteMarker = ({ map, lng, lat, markerType }: CreateBriteMarkerProps): maptiler.Marker => {
    const markerEl = document.createElement('div');

    const root = createRoot(markerEl);
    root.render(<FontAwesomeIcon icon={faMapMarkerAlt} className={markerType} />);

    return new maptiler.Marker({ element: markerEl })
        .setLngLat([lng, lat])
        .addTo(map);
};
