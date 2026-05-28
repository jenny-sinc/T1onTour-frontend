import React from 'react';
import { Alert, Card, Col, Row } from 'react-bootstrap';

export const CleanCodeSection = () => {
    return (
        <div>
            <h3 className="mt-4 text-primary-emphasis">
                Keeping things tidy
            </h3>
            <p>
                To maintain a clean codebase, ensure smooth deployments, and respect the time of project maintainers, we ask all open-source contributors to follow these workflows:
            </p>
            <Row className="g-3">
                <Col md={6}>
                    <Card className="h-100 border shadow-sm bg-white p-3">
                        <h5 className="text-primary-emphasis fw-bold">1. Check Issues First</h5>
                        <p className="small text-muted mb-0">
                            Before writing any code, look through our active Issue tracker. If you find a bug you want to fix or a feature you want to build, comment on the issue to request assignment so work is not duplicated.
                        </p>
                    </Card>
                </Col>
                <Col md={6}>
                    <Card className="h-100 border shadow-sm bg-white p-3">
                        <h5 className="text-primary-emphasis fw-bold">2. Feature Branching</h5>
                        <p className="small text-muted mb-0">
                            Never commit changes directly to the <code>main</code> branch. Always fork our repository and create a descriptive branch locally (e.g., <code>feature/add-radius-filter</code> or <code>bugfix/fix-dropdown-crash</code>).
                        </p>
                    </Card>
                </Col>
                <Col md={6}>
                    <Card className="h-100 border shadow-sm bg-white p-3">
                        <h5 className="text-primary-emphasis fw-bold">3. Keep Pull Requests Atomic</h5>
                        <p className="small text-muted mb-0">
                            Keep your Pull Requests (PRs) small and focused on solving exactly one problem. Massive PRs that change unrelated files take significantly longer to review and are harder to safely merge.
                        </p>
                    </Card>
                </Col>
                <Col md={6}>
                    <Card className="h-100 border shadow-sm bg-white p-3">
                        <h5 className="text-primary-emphasis fw-bold">4. Code Quality & Formatting</h5>
                        <p className="small text-muted mb-0">
                            Ensure your TypeScript configurations are strict, and run local linting commands before pushing code. Write clear, descriptive commit messages outlining exactly what your modifications achieve.
                        </p>
                    </Card>
                </Col>
            </Row>

            <Alert variant="info" className="mt-4 border-start border-4 border-info">
                <Alert.Heading>Non-Technical Contributions</Alert.Heading>
                <div>
                    <p className="mb-0">
                        You do not need to be a software developer to participate! We are always looking for help writing documentation, designing mockups, or refining the user experience. Open an issue on GitHub to propose your ideas!
                    </p>
                </div>
            </Alert>
        </div>
    );
}