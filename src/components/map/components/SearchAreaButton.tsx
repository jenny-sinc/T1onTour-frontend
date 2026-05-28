import { Button } from 'react-bootstrap';

export const SearchAreaButton = ({ onClick }: { onClick: () => void }) => (
    <Button
        className="position-absolute top-0 start-50 translate-middle-x mt-3 shadow"
        variant="success"
        style={{ zIndex: 3 }}
        onClick={onClick}
    >
        Search this area
    </Button>
);
