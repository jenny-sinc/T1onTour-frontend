import { Form, Button, Tooltip, OverlayTrigger } from 'react-bootstrap';
import { useState } from 'react';
import { LocationInput } from '../common/LocationInput';
import { InsulinTypeSelector } from '../common/InsulinTypeSelector';
import { InsulinFormatSelector } from '../common/InsulinFormatSelector';
import FreeText from './formComponents/FreeText';
import SuccessModal from '../common/SuccessModal';
import { setSearchCoords } from '../../../store/slices/searchSlice';
import { useDispatch } from 'react-redux';

export default function SubmitTabContent() {

    const dispatch = useDispatch();

    const [submitSuccess, setSubmitSuccess] = useState(false)
    const [location, setLocation] = useState('');
    const [notes, setNotes] = useState('');
    const [types, setTypes] = useState({ longActing: true, rapidActing: true });
    const [insulinFormats, setInsulinFormats] = useState({ vial: true, cartridge: true, prefill: true });
    const [coords, setCoords] = useState<{ lng: number; lat: number } | null>(null);
    const [geoJson, setGeoJson] = useState<GeoJSON.Point | null>(null);

    const handleToggleType = (name: string) => {
        setTypes(prev => ({ ...prev, [name]: !prev[name as keyof typeof types] }));
    };

    const handleSelectAllTypes = (checked: boolean) => {
        setTypes({ longActing: checked, rapidActing: checked });
    };

    const handleToggleFormat = (name: string) => {
        setInsulinFormats(prev => ({ ...prev, [name]: !prev[name as keyof typeof insulinFormats] }));
    };

    const handleSelectAllFormats = (checked: boolean) => {
        setInsulinFormats({ vial: checked, cartridge: checked, prefill: checked });
    };

    const handleModalClose = () => setSubmitSuccess(false);

    const handleSubmit = () => {
        const submitData = {
            location,
            insulinTypes: types,
            insulinFormats: insulinFormats,
            notes: notes,
        };
        console.log("Submit Data Object:", submitData);
        setSubmitSuccess(true)
    };

    return (
        <Form >
            <SuccessModal
                show={submitSuccess}
                handleClose={handleModalClose}
            />
            <LocationInput
                value={location}
                onChange={setLocation}
                onSelectLocation={(newCoords, geometry) => {
                    setCoords(newCoords);
                    console.log("New Coords Selected:", newCoords);
                    setGeoJson(geometry);
                    dispatch(setSearchCoords(newCoords));
                }}
            />
            <InsulinTypeSelector
                insulinTypes={types}
                onToggle={handleToggleType}
                onSelectAll={handleSelectAllTypes}
            />
            <InsulinFormatSelector
                insulinFormats={insulinFormats}
                onToggle={handleToggleFormat}
                onSelectAll={handleSelectAllFormats}
            />
            <FreeText
                value={notes}
                onChange={setNotes}
            />
            <Button
                variant="primary"
                className="w-100"
                onClick={handleSubmit}
            >
                Submit Location
            </Button>
        </Form>
    );
}