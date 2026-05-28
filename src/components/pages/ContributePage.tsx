import React, { useEffect, useState } from 'react';
import { Alert, Card, Row, Col, CardHeader, CardBody, CardTitle, CardText, CardLink, Spinner } from 'react-bootstrap';
import { ContributorsSection } from './contributePageComponents/ContributorsSection';
import { TechStackSection } from './contributePageComponents/TechStackSection';
import { CleanCodeSection } from './contributePageComponents/CleanCodeSection';



export const ContributePage = () => {

    return (
        <div
            className="p-3 border rounded bg-light d-flex flex-column h-100 text-start"
            style={{ minHeight: '400px', height: '100%' }}
        >
            <h1 className="mb-4 text-primary-emphasis">
                Contribute to T1 on Tour
            </h1>
            <p className="lead">
                This platform is completely open-source and built to support the global Type 1 Diabetes community. If you have skills in software engineering, UI/UX design, translation, or technical writing, we welcome your collaboration in making travel safer and less stressful for diabetics.
            </p>

            <TechStackSection />
            <ContributorsSection />

            <h3 className="mt-3 text-primary-emphasis">
                Getting Started on GitHub
            </h3>
            <p>
                Our core codebase is public and hosted entirely on GitHub. Whether you are fixing a small bug or proposing a major feature upgrade, you can view our repository and track current project tasks here:
                <a
                    href="https://github.com/jenny-sinc/t1ot-frontend"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ms-1 text-decoration-underline fw-bold"
                >
                    Visit our GitHub Repository
                </a>.
            </p>

            <CleanCodeSection />

            <h3 className="mt-3 text-primary-emphasis">Code of Conduct</h3>
            <p className="mb-0">
                We aim to foster an inclusive, empathetic, and collaborative community. We expect all participants and contributors to engage respectfully, communicate clearly, and maintain a welcoming environment for developers of all skill levels.
            </p>
        </div>
    );
};
