import { createRoot } from 'react-dom/client';
import * as maptiler from '@maptiler/sdk';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons';
import "../Map.css"

interface CreateBriteMarkerProps {
    map: maptiler.Map;
    lng: number;
    lat: number;
    markerType: string;
    // You can add custom data fields here later (e.g., locationId, name)
}

export const createBriteMarker = ({ map, lng, lat, markerType }: CreateBriteMarkerProps): maptiler.Marker => {
    const markerEl = document.createElement('div');
    const root = createRoot(markerEl);
    root.render(<FontAwesomeIcon icon={faMapMarkerAlt} className={markerType} />);

    // 3. Create the MapTiler marker using the element and bind it to the map
    const marker = new maptiler.Marker({ element: markerEl })
        .setLngLat([lng, lat])
        .addTo(map);

    return marker;
};
