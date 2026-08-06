import react from 'react';
import { Alert } from 'react-bootstrap';
import { Link } from 'react-router';

export const AboutPage = () => {
    return (
        <div
            className="p-3 border rounded bg-light d-flex flex-column h-100"
            style={{ minHeight: '400px', height: '100%' }}
        >
            <h1 className="mb-4 text-primary-emphasis">
                About
            </h1>
            <p className="lead">
                Unfortunately, managing Type 1 Diabetes doesn’t stop when you travel. Whether you are exploring a new country or relaxing on holiday, our platform is built to provide an extra layer of security when you are away from home.
            </p>
            <h3 className="mt-3 text-primary-emphasis">
                Sourcing Insulin When You Need It Most
            </h3>
            <p>Every traveller with Type 1 Diabetes knows the stress of an unexpected emergency.
                Bags get lost, flights get delayed, and insulin can easily become lost, stolen, or denatured in hot transit climates.
                When your supply drops unexpectedly early, finding the exact medical match in an unfamiliar area is incredibly difficult.
                This web app was created to solve that exact problem. By mapping crowd-sourced information, we help you locate where to find
                insulin globally, filtering directly by insulin type (long-acting or rapid-acting) and format (vials, cartridges, or
                pre-filled pens).
            </p>
            <Alert variant="warning" className="mt-2 border-start border-4 border-warning">
                <Alert.Heading className="h5 fw-bold text-dark">Important Safety Disclaimer</Alert.Heading>
                <p className="text-dark">
                    This application is <strong>not</strong> a replacement for any medical advice, professional healthcare systems, or common sense.
                    It is intended to be a helpful tool for travellers with Type 1 Diabetes, but it should always be used with caution and in conjunction
                    with proper medical guidance.
                    Travellers should always prioritize safety and preparedness. This platform is designed to provide information,
                    but it cannot guarantee the accuracy or availability of insulin at any given location.
                    <ul className="mt-2">
                        <li>
                            <strong>Pack Smart:</strong> All travellers should always plan ahead and pack more than enough baseline supplies to last the full duration of their trip.
                        </li>
                        <li>
                            <strong>Data Honesty:</strong> Because this platform relies entirely on crowd-sourced information, its data depends heavily on the accuracy and honesty of user submissions.
                            Always verify the information locally with qualified pharmaceutical or medical professionals upon arrival.
                        </li>
                    </ul>
                </p>
            </Alert>
            <h3 className="mt-3 text-primary-emphasis">Powered by the Community</h3>
            <p>This platform operates entirely on community solidarity. It is a crowd-sourced database built by
                people who want to make travelling with diabetes easier & less stressful.
                <ul>
                    <li><strong>Search:</strong> Pinpoint nearby locations where fellow travellers successfully obtained insulin.</li>
                    <li><strong>Submit:</strong> Drop a pin and submit your own local discoveries to expand our global database.</li>
                </ul>
            </p>
            <h3 className="mt-2 text-primary-emphasis">How you can help</h3>
            <p>Whether you are a frequent traveller with Type 1 Diabetes or just want to support our mission, there are a few ways you can get involved:</p>
            <ul>
                <li>
                    <strong>
                        Submit:
                    </strong>
                    If you have successfully found insulin while travelling - or your local hospital/pharmacy is not yet added - please share this by{' '}
                    <Link
                        to="/"
                        state={{ activeTab: 'submit' }}
                        className="text-decoration-underline"
                    >
                        submitting a new location
                    </Link>{' '}
                    to our database.
                </li>
                <li>
                    <strong>Verify:</strong> If you have local knowledge of a location already in our database, please verify its accuracy to help us maintain a reliable resource for all users.
                </li>
                <li>
                    <strong>Contribute:</strong> If you have skills in web development/software engineering in general, we would love your help in improving this platform.
                    Please check out our GitHub if you are interested in contributing your time and expertise.
                </li>
                <li>
                    <strong>Donate:</strong> If you would like to support our mission financially, please consider donating to help us cover hosting costs and future development.
                </li>
                <li>
                    <strong>Provide Feedback:</strong> We are always looking to improve our platform. If you have suggestions, ideas, or want to get involved in development, please reach out to us.
                </li>
                <li>
                    <strong>Spread the Word:</strong> Share this platform with your friends, family, and social media networks to help us grow our community and database.
                </li>
            </ul>
        </div>
    );
}