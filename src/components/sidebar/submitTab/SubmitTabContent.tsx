import { Form, Button } from 'react-bootstrap';
import { useState } from 'react';
import { LocationInput } from '../common/LocationInput';
import { InsulinTypeSelector } from '../common/InsulinTypeSelector';
import { InsulinFormatSelector } from '../common/InsulinFormatSelector';
import FreeText from './formComponents/FreeText';
import SuccessModal from '../common/SuccessModal';
import { setSearchCoords } from '../../../store/slices/searchSlice';
import { useDispatch } from 'react-redux';
import {CollectionDatePicker} from "./formComponents/collectionDate";
import {getTooltipText} from "../../../utils/helperFunctions";

export default function SubmitTabContent() {
    const dispatch = useDispatch();

    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [location, setLocation] = useState('');
    const [notes, setNotes] = useState('');
    const [selectedInsulinIds, setSelectedInsulinIds] = useState<string[]>([]);
    const [insulinFormats, setInsulinFormats] = useState({ vial: true, cartridge: true, prefill: true });
    const [collectionDate, setCollectionDate] = useState<string>(() => new Date().toISOString().split('T')[0]);
    const [dateError, setDateError] = useState<string | null>(null);
    const [coords, setCoords] = useState<{ lng: number; lat: number } | null>(null);
    const [geoJson, setGeoJson] = useState<GeoJSON.Point | null>(null);
    const todayStr = new Date().toISOString().split('T')[0];

    const handleToggleFormat = (name: string) => {
        setInsulinFormats(prev => ({ ...prev, [name]: !prev[name as keyof typeof insulinFormats] }));
    };

    const handleSelectAllFormats = (checked: boolean) => {
        setInsulinFormats({ vial: checked, cartridge: checked, prefill: checked });
    };

    const handleModalClose = () => setSubmitSuccess(false);

    const handleSubmit = () => {

        setDateError(null);

        if (!collectionDate) {
            setDateError("Please select the date you collected or verified this item.");
            return;
        }

        if (collectionDate > todayStr) {
            setDateError("Collection date cannot be in the future.");
            return;
        }

        const submitData = {
            location,
            insulinTypes: selectedInsulinIds,
            insulinFormats: insulinFormats,
            notes: notes,
            collectedAt: collectionDate,
        };
        console.log("Submit Data Object:", submitData);
        setSubmitSuccess(true);
    };

    return (
        <Form>

            {/*===========================================================================*/}
            {/*                            SUBMIT SUCCESS MODAL*/}
            {/*===========================================================================*/}
            <SuccessModal
                show={submitSuccess}
                handleClose={handleModalClose}
            />

            {/*===========================================================================*/}
            {/*                            COLLECTION LOCATION INPUT*/}
            {/*===========================================================================*/}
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

            {/*===========================================================================*/}
            {/*                           INSULIN TYPE DROPDOWNS*/}
            {/*===========================================================================*/}
            <InsulinTypeSelector
                selectedIds={selectedInsulinIds}
                onChange={setSelectedInsulinIds}
            />

            {/*===========================================================================*/}
            {/*                            INSULIN FORMAT SELECTOR*/}
            {/*===========================================================================*/}
            <InsulinFormatSelector
                insulinFormats={insulinFormats}
                onToggle={handleToggleFormat}
                onSelectAll={handleSelectAllFormats}
            />

            {/*===========================================================================*/}
            {/*                           COLLECTION DATE PICKER*/}
            {/*===========================================================================*/}
            <CollectionDatePicker
                value={collectionDate}
                error={dateError}
                tooltipText={getTooltipText('collectionDate')}
                onChange={(dateString) => {
                    setCollectionDate(dateString);
                    if (dateString <= todayStr) setDateError(null); // Clear errors instantly
                }}
            />

            {/*===========================================================================*/}
            {/*                            NOTES SECTION*/}
            {/*===========================================================================*/}
            <FreeText
                value={notes}
                onChange={setNotes}
            />

            {/*===========================================================================*/}
            {/*                            SUBMIT BUTTON*/}
            {/*===========================================================================*/}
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
