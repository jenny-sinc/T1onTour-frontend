import React from 'react';
import { Form } from 'react-bootstrap';
import ToolTip from "../../common/ToolTip";

interface CollectionDatePickerProps {
    value: string;
    onChange: (date: string) => void;
    error: string | null;
    label?: string;
    tooltipText?: string;
}

export const CollectionDatePicker = ({
     value,
     onChange,
     error,
     tooltipText,
     label = "Collection date",
     }: CollectionDatePickerProps) => {

    const todayStr = new Date().toISOString().split('T')[0];

    return (
        <Form.Group className="mb-3" controlId="formCollectionDate">
            <Form.Label>
                {label}
                {tooltipText && <ToolTip text={tooltipText} />}
            </Form.Label>

            <Form.Control
                type="date"
                value={value}
                max={todayStr}
                onChange={(e) => onChange(e.target.value)}
                isInvalid={!!error}
            />

            <Form.Control.Feedback type="invalid" className="small fw-semibold">
                {error}
            </Form.Control.Feedback>
        </Form.Group>
    );
};
