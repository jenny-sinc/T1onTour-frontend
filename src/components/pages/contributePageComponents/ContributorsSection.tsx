import React, { useEffect, useState } from 'react';
import { Card, Col, Row, Spinner } from 'react-bootstrap';

interface GitHubContributor {
    id: number;
    login: string;       // Username
    avatar_url: string;  // Profile Picture
    html_url: string;    // Profile Link
    contributions: number;
}

export const ContributorsSection = () => {

    const REPO_OWNER = "jenny-sinc";
    const REPO_NAME = "t1ot-frontend";

    const [contributors, setContributors] = useState<GitHubContributor[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<boolean>(false);

    useEffect(() => {
        const fetchContributors = async () => {
            try {
                const res = await fetch(`https://github.com/${REPO_OWNER}/${REPO_NAME}/contributors`);
                if (!res.ok) throw new Error();
                const data = await res.json();
                setContributors(data);
            } catch (err) {
                console.error("Could not fetch repo contributors:", err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };
        fetchContributors();
    }, []);

    return (
        <div>
            <h3 className="mt-3 text-primary-emphasis">Code Contributors</h3>
            <p className="mb-3">A huge thank you to the developers who have committed their expertise and time to our repository:</p>

            {
                loading && (
                    <div className="d-flex align-items-center mb-4">
                        <Spinner animation="border" variant="primary" size="sm" className="me-2" />
                        <span className="small text-muted">Fetching project heroes...</span>
                    </div>
                )
            }

            {
                error && (
                    <p className="text-muted small mb-4">
                        Unable to display live contributor cards right now. You can check out our core dev team layout explicitly on GitHub.
                    </p>
                )
            }

            {
                !loading && !error && contributors.length === 0 && (
                    <p className="text-muted small mb-4">No code modifications have been pushed yet. Be the first to appear on our project roster!</p>
                )
            }

            {
                !loading && !error && contributors.length > 0 && (
                    <Row className="g-3 mb-4">
                        {contributors.map((user) => (
                            <Col key={user.id} xs={12} sm={6} md={4} lg={3}>
                                <a
                                    href={user.html_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-decoration-none text-reset"
                                >
                                    <Card className="h-100 border-0 shadow-sm bg-white p-3 d-flex flex-row align-items-center">
                                        <img
                                            src={user.avatar_url}
                                            alt={`${user.login} avatar`}
                                            className="rounded-circle me-3 border"
                                            style={{ width: '48px', height: '48px', objectFit: 'cover' }}
                                        />
                                        <div className="overflow-hidden">
                                            <strong className="text-primary-emphasis small d-block text-truncate" title={user.login}>
                                                @{user.login}
                                            </strong>
                                            <span className="text-muted extra-small" style={{ fontSize: '0.75rem' }}>
                                                {user.contributions} {user.contributions === 1 ? 'commit' : 'commits'}
                                            </span>
                                        </div>
                                    </Card>
                                </a>
                            </Col>
                        ))}
                    </  Row>
                )
            }
        </div>
    );
}