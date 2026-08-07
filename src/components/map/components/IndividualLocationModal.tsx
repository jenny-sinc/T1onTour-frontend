import React, { useState } from "react";
import { createPortal } from "react-dom";
import { Button, ButtonGroup, Modal, Table } from "react-bootstrap";
import { faThumbsDown, faThumbsUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface IndividualLocationModalProps {
    location: any;
    show: boolean;
    onHide: () => void;
}

export default function IndividualLocationModal({
    location,
    show,
    onHide
}: IndividualLocationModalProps) {

    const [upVoted, setUpVoted] = useState(false);
    const [downVoted, setDownVoted] = useState(false);

    const upVoteLocation = () => {
        console.log("Upvoted location:", location);
        const nextUpVoted = !upVoted;
        setUpVoted(nextUpVoted);
        if (nextUpVoted) {
            setDownVoted(false);
        }
    }

    const downVoteLocation = () => {
        console.log("Downvoted location:", location);
        const nextDownVoted = !downVoted;
        setDownVoted(nextDownVoted);
        if (nextDownVoted) {
            setUpVoted(false);
        }
    }

    return createPortal(
        <Modal
            size="lg"
            show={show}
            onHide={onHide}
        >
            <Modal.Header closeButton>
                <Modal.Title>Location Details</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <p><strong>Name:</strong> {location?.name}</p>
                <p><strong>Address:</strong> {location?.address || "30 Central Rd, Leeds LS1 6DE"}</p>
                <br />
                <Table responsive size="sm" className="mb-2">
                    <thead>
                        <tr className="table-info">
                            <th>Type</th>
                            <th>Vial</th>
                            <th>Penfill Cartridge</th>
                            <th>Pre-filled Pen</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>{location?.type ?? "Ljumjev"}</td>
                            <td>{location?.number ?? "3"}</td>
                            <td>{location?.number ?? "1"}</td>
                            <td>{location?.number ?? "0"}</td>
                        </tr>
                        <tr>
                            <td>{location?.type ?? "NovoRapid"}</td>
                            <td>{location?.number ?? "2"}</td>
                            <td>{location?.number ?? "1"}</td>
                            <td>{location?.number ?? "4"}</td>
                        </tr>
                    </tbody>
                </Table>
                <br />
                <p><strong>Last Submission:</strong> {location?.lastSubmit || "03-08-2026"}</p>
                <p><strong>Last Date of Collection:</strong> {location?.lastSubmit || "02-08-2026"}</p>
                <br />
                <Button className={upVoted ? "btn btn-success" : "btn btn-secondary"} onClick={upVoteLocation}>
                    <FontAwesomeIcon icon={faThumbsUp} />
                </Button>
                <Button className={downVoted ? "btn btn-danger" : "btn btn-secondary"} onClick={downVoteLocation}>
                    <FontAwesomeIcon icon={faThumbsDown} />
                </Button>
            </Modal.Body>
        </Modal >,
        document.body
    );
}
