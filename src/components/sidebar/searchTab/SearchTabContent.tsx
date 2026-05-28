import { Form, Button, Spinner } from 'react-bootstrap';
import { useState } from 'react';
import { DistanceRange } from './formComponents/DistanceRange';
import { LocationInput } from '../common/LocationInput';
import { InsulinTypeSelector } from '../common/InsulinTypeSelector';
import { InsulinFormatSelector } from '../common/InsulinFormatSelector';
import { getTooltipText } from '../../../utils/helperFunctions';
import { UseSelector, useDispatch, useSelector } from 'react-redux';
import { setFilters, setRawLocations, setSearchCoords } from '../../../store/slices/searchSlice';
import { RootState } from '../../../store';
import { fetchLocationsByRadius } from '../../../services/locations';

export default function SearchTabContent() {

    const dispatch = useDispatch();
    const filters = useSelector((state: RootState) => state.search.filters);

    const [searchLocation, setSearchLocation] = useState('');
    const [loading, setLoading] = useState(false);
    const [coords, setCoords] = useState<{ lng: number; lat: number } | null>(null);
    const [geoJson, setGeoJson] = useState<GeoJSON.Point | null>(null);

    const handleDistanceChange = (val: number) => {
        dispatch(setFilters({ distance: val }));
    };

    const handleToggleType = (name: string) => {
        const typeKey = name as keyof typeof filters.insulinTypes
        const newTypes = { ...filters.insulinTypes, [typeKey]: !filters.insulinTypes[typeKey] };
        dispatch(setFilters({ insulinTypes: newTypes }))
    };

    const handleSelectAllTypes = (checked: boolean) => {
        const newTypes = {
            longActing: checked,
            rapidActing: checked
        };
        dispatch(setFilters({ insulinTypes: newTypes }));
    };

    const handleToggleFormat = (name: string) => {
        const formatKey = name as keyof typeof filters.insulinFormats;
        const newFormats = {
            ...filters.insulinFormats,
            [formatKey]: !filters.insulinFormats[formatKey]
        };
        dispatch(setFilters({ insulinFormats: newFormats }));
    };

    const handleSelectAllFormats = (checked: boolean) => {
        const newFormats = {
            vial: checked,
            cartridge: checked,
            prefill: checked
        };
        dispatch(setFilters({ insulinFormats: newFormats }));
    };

    const handleSearch = async () => {
        if (!coords) {
            alert("Please select a location from the dropdown first.");
            return;
        }

        setLoading(true);

        const searchData = {
            location: searchLocation,
            distance: filters.distance,
            insulinTypes: filters.insulinTypes,
            insulinFormats: filters.insulinFormats,
            coords: coords,
            geoJson: geoJson,
        };
        console.log("Search Data Object:", searchData);

        dispatch(setSearchCoords(coords))
        dispatch(setFilters(
            {
                insulinTypes: searchData.insulinTypes,
                insulinFormats: searchData.insulinFormats,
                distance: filters.distance,
            }
        ))

        try {
            const data = await fetchLocationsByRadius(
                coords.lng,
                coords.lat,
                filters.distance * 1000
            );
            dispatch(setRawLocations(data));
            console.log("Results found:", data.length);
        } catch (err) {
            console.error("Search failed:", err);
        } finally {
            setLoading(false);
        }

    };

    return (
        <Form >
            <LocationInput
                value={searchLocation}
                onChange={setSearchLocation}
                onSelectLocation={(newCoords, geometry) => {
                    setCoords(newCoords);
                    console.log("New Coords Selected:", newCoords);
                    setGeoJson(geometry);
                    dispatch(setSearchCoords(newCoords));
                }}
            />
            <DistanceRange
                value={filters.distance}
                onChange={handleDistanceChange}
            />
            <InsulinTypeSelector
                insulinTypes={filters.insulinTypes}
                onToggle={handleToggleType}
                onSelectAll={handleSelectAllTypes}
                tooltipText={getTooltipText('insulinType')}
            />
            <InsulinFormatSelector
                insulinFormats={filters.insulinFormats}
                onToggle={handleToggleFormat}
                onSelectAll={handleSelectAllFormats}
                tooltipText={getTooltipText('insulinFormat')}
            />
            <Button
                variant="primary"
                className="w-100"
                onClick={handleSearch}
                disabled={loading}
            >
                {loading ? (
                    <>
                        <Spinner
                            as="span"
                            animation="border"
                            size="sm"
                            role="status"
                            aria-hidden="true"
                            className="me-2"
                        />
                        Searching...
                    </>
                ) : (
                    "Search"
                )}
            </Button>
        </Form>
    );
}