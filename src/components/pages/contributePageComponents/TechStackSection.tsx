import React from 'react';
import { Card, CardBody, CardTitle, CardLink, Col, Row, CardText, CardHeader } from 'react-bootstrap';

export const TechStackSection = () => {
    return (
        <div>
            <h3 className="mt-3 text-primary-emphasis">
                Tech Stack
            </h3>
            <p>
                The platform is built on modern, secure, and developer-friendly tools. Familiarity with these core systems will help you hit the ground running:
            </p>
            <Row className="g-3 mb-4">
                <Col md={4}>
                    <Card className="primary mb-3 h-100">
                        <CardHeader className="bg-primary ">
                            <strong>
                                Frontend
                            </strong>
                        </CardHeader>
                        <CardBody>
                            <CardTitle>
                                React with TypeScript
                            </CardTitle>
                            <CardText>
                                Strict type safety, hooks, and clean component structures drive our user interface layer.
                            </CardText>
                            <CardLink href="https://reactjs.org" target="_blank" rel="noopener noreferrer">Learn about React</CardLink>
                            <br></br>
                            <CardLink href="https://www.typescriptlang.org" target="_blank" rel="noopener noreferrer">Learn about TypeScript</CardLink>
                        </CardBody>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="primary mb-3 h-100">
                        <CardHeader className="bg-primary">
                            <strong>
                                Backend
                            </strong>
                        </CardHeader>
                        <CardBody>
                            <CardTitle>
                                Supabase
                            </CardTitle>
                            <CardText>
                                Handles data storage, user authentication, and geographical queries using native PostGIS integration via the Supabase client API.
                            </CardText>
                            <CardLink href="https://supabase.com" target="_blank" rel="noopener noreferrer">Learn about Supabase</CardLink>
                        </CardBody>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card className="primary mb-3 h-100">
                        <CardHeader className="bg-primary">
                            <strong>
                                UI & Styling
                            </strong>
                        </CardHeader>
                        <CardBody>
                            <CardTitle>
                                Bootstrap & Bootswatch
                            </CardTitle>
                            <CardText>
                                Provides a consistent, responsive design system with a focus on accessibility and usability.
                            </CardText>
                            <CardLink href="https://getbootstrap.com" target="_blank" rel="noopener noreferrer">Learn about Bootstrap</CardLink>
                            <br></br>
                            <CardLink href="https://bootswatch.com/brite/" target="_blank" rel="noopener noreferrer">Learn about Bootswatch (Brite Theme)</CardLink>
                        </CardBody>
                    </Card>
                </Col>
            </Row>
        </div>
    );
}