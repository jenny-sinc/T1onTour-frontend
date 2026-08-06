import React from 'react';
import { Badge, Button, Card, Col, Row } from 'react-bootstrap';

interface Supporter {
    id: string | number;
    username: string;
    amount?: string | number;
    message?: string;
}

export const SupportPage = () => {
    // FUTURE TASK: Replace this mock array with a useEffect fetch call to your DB or API
    const existingSupporters: Supporter[] = [
        {
            id: 1,
            username: "user_1",
            amount: 50,
            message: "message_1"
        },
        {
            id: 2,
            username: "user_2",
            amount: 25,
            message: "message_2"
        },
        {
            id: 3,
            username: "anon",
            amount: 10,
            message: "message_3"
        }
    ];

    return (
        <div
            className="p-3 border rounded bg-light d-flex flex-column h-100 text-start"
            style={{ minHeight: '400px', height: '100%' }}
        >
            <h1 className="mb-4 text-primary-emphasis">
                Your Support Matters
            </h1>
            <p className="lead">
                T1 on Tour is not-for-profit and entirely free to use, and intended to always be available, ad-free, and accessible to everyone.
                As such, your donations directly fund infrastructure & hosting costs - Thank you for your generosity and support!
                <br />
                Every single contribution helps cover our infrastructure expenses, including MapTiler tile queries, server hosting, and secure database maintenance. Whether big or small, your financial backing directly sustains this global safety net.
            </p>
            <Row className="g-3 mb-4">
                <Col md={4}>
                    <Button variant="primary" className="fw-bold px-4 py-2 shadow-sm">
                        Donate Now
                    </Button>
                </Col>
            </Row>

            <h3 className="mt-3 text-primary-emphasis">
                Thank You to Our Existing Supporters
            </h3>

            {/* Fallback layout wrapper for when your array context is empty */}
            {existingSupporters.length === 0 ? (
                <p className="text-muted small">No public financial contributions have been logged yet. Be the first to fuel our growth!</p>
            ) : (
                <Row className="g-3">
                    {/* Map engine dynamically loops and builds cards */}
                    {existingSupporters.map((supporter) => (
                        <Col key={supporter.id} xs={12} sm={6} md={4} lg={3}>
                            <Card className="h-100 border-0 shadow-sm bg-white p-3">
                                <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-2">
                                    <strong className="text-primary-emphasis small">
                                        @{supporter.username}
                                    </strong>
                                    {supporter.amount && (
                                        <Badge className="badge bg-success">
                                            £{supporter.amount}
                                        </Badge>
                                    )}
                                </div>
                                {supporter.message ? (
                                    <p className="small text-muted mb-0 italic" style={{ fontStyle: 'italic' }}>
                                        "{supporter.message}"
                                    </p>
                                ) : (
                                    <p className="small text-muted mb-0 opacity-50">
                                        Generously supported our mission.
                                    </p>
                                )}
                            </Card>
                        </Col>
                    ))}
                </Row>
            )}
        </div>
    );
};
