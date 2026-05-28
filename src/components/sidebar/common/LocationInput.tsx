import { useState, useEffect, useRef } from 'react';
import { Form, ListGroup } from 'react-bootstrap';
import * as maptiler from '@maptiler/sdk';

interface LocationInputProps {
    value: string;
    onChange: (val: string) => void;
    onSelectLocation: (coords: { lng: number; lat: number }, geometry: GeoJSON.Point) => void;
}

export const LocationInput = ({ value, onChange, onSelectLocation }: LocationInputProps) => {
    const [suggestions, setSuggestions] = useState<any[]>([]);

    const isSelectionRef = useRef(false);

    useEffect(() => {
        const fetchSuggestions = async () => {
            if (isSelectionRef.current) {
                setSuggestions([]);
                isSelectionRef.current = false;
                return;
            }

            if (value.length < 3) {
                setSuggestions([]);
                return;
            }

            try {
                const results = await maptiler.geocoding.forward(value, { limit: 5 });
                setSuggestions(results.features || []);
            } catch (err) {
                console.log("Geocoding error: ", err);
            }
        };

        const timeoutId = setTimeout(fetchSuggestions, 300);
        return () => clearTimeout(timeoutId);
    }, [value]);

    const handleSelect = (item: any) => {
        isSelectionRef.current = true;
        setSuggestions([]);
        onChange(item.place_name);
        onSelectLocation({
            lng: item.center[0],
            lat: item.center[1]
        }, item.geometry);
    };

    return (
        <Form.Group className="mb-3">
            <Form.Label>Location</Form.Label>
            <Form.Control
                type="text"
                placeholder="Enter city or postcode..."
                value={value}
                onChange={(e) => {
                    isSelectionRef.current = false;
                    onChange(e.target.value);
                }}
                autoComplete='off'
            />
            {suggestions.length > 0 && (
                <ListGroup className="form-label mt-0 z-index-10">
                    {suggestions.map((item) => (
                        <ListGroup.Item
                            key={item.id}
                            action
                            onClick={() => handleSelect(item)}
                            className="small py-2"
                        >
                            {item.place_name}
                        </ListGroup.Item>
                    ))}
                </ListGroup>
            )}
        </Form.Group>
    )
};