import React, { useState } from 'react';
import { Alert, Button, Modal } from 'react-bootstrap';

interface ErrorModalProps {
    show: boolean;
    handleClose: () => void;
    title?: string;
    text?: string;
}

export default function ErrorModal({ show, handleClose, title, text }: ErrorModalProps) {
    if (!show) return null;

    return (
        <Alert className="alert alert-dismissible alert-danger" role="alert">
            <button type="button" className="btn-close" data-bs-dismiss="alert" onClick={handleClose}></button>
            <strong>
                {title || "Oops!"}
            </strong>
            <p>
                {text || "An error occurred while processing your request. Please try again."}
            </p>
        </Alert>
    );
}