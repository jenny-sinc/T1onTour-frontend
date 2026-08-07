import React, { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';

interface SuccessModalProps {
    show: boolean;
    handleClose: () => void;
    title?: string;
    text?: string;
    buttonText?: string;
}

export default function SuccessModal({ show, handleClose, title, text, buttonText }: SuccessModalProps) {
    return (
        <Modal show={show} onHide={handleClose} centered className="border-3">
            <Modal.Body className="text-center py-4">
                <h4 className="mb-2">{title || "Thanks!"}</h4>
                <p className="mb-0">{text || "Your submission has been added successfully."}</p>
            </Modal.Body>
            <Modal.Footer className="border-top-0">
                <Button variant="primary" className="w-100" onClick={handleClose}>
                    {buttonText || "Yay"}
                </Button>
            </Modal.Footer>
        </Modal>
    );
}