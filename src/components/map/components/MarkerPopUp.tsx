import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUsers, faThumbsUp, faThumbsDown } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import { Button, Card, CardHeader, CardLink, ListGroup, ListGroupItem, Modal, Table } from "react-bootstrap";
import IndividualLocationModal from "./IndividualLocationModal";

interface MarkerPopUpProps {
    location: any;
    onClose: () => void;
}

export default function MarkerPopUp({ location, onClose }: MarkerPopUpProps) {
    const [showModal, setShowModal] = useState(false);

    const toggleIndividualLocationModal = () => {
        setShowModal(!showModal);
    }

    return (
        <Card className="primary h-100 card" style={{ width: '18rem' }}>
            <Card.Body>
                <Card.Title>{location.name}</Card.Title>
                <ListGroup className="list-group list-group-flush">
                    <ListGroupItem className="list-group-item"></ListGroupItem>
                    <ListGroupItem className="list-group-item d-flex px-0 justify-content-between align-items-left">
                        <div>
                            <FontAwesomeIcon icon={faThumbsUp} />
                            {"8"}
                        </div>
                        <div>
                            <FontAwesomeIcon icon={faThumbsDown} />
                            {"2"}
                        </div>
                        <div>
                            <FontAwesomeIcon icon={faUsers} />
                            {"16"}
                        </div>
                        <div>
                            <span className="badge bg-light">7d</span>
                        </div>
                    </ListGroupItem>
                    <ListGroupItem className="list-group-item"></ListGroupItem>
                </ListGroup>
                <Table responsive size="sm" className="mb-2">
                    <thead>
                        <tr className="table-info">
                            <th>Type</th>
                            <th>V</th>
                            <th>PC</th>
                            <th>PP</th>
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
                <ListGroup className="list-group list-group-flush">
                    <ListGroupItem className="list-group-item d-flex px-0 justify-content-between align-items-left" >
                        <Button variant="primary" className="btn btn-primary"
                            onClick={() => toggleIndividualLocationModal()}
                        >
                            See Location
                        </Button>
                        <Button variant="secondary" className="btn btn-secondary"
                            onClick={onClose}
                        >
                            Close
                        </Button>
                    </ListGroupItem>
                </ListGroup>
                <IndividualLocationModal
                    location={location}
                    show={showModal}
                    onHide={() => setShowModal(false)}
                />
            </Card.Body>
        </Card>
    );
}
