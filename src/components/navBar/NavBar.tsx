import { Navbar, Nav, Container } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import Logo from '../logo/Logo';
import { RootState } from '../../store';
import { AboutPage } from '../pages/AboutPage';

export default function NavBar() {

    const screenSize = useSelector((state: RootState) => state.ui.screenSize);
    return (

        <Navbar expand="md" bg='primary' data-bs-theme="light" className="navbar navbar-expand-md">
            <Container fluid>
                <Navbar.Brand href="#home">
                    <Logo />
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="navbarColor01" className="no-border" />
                <Navbar.Collapse id="navbarColor01">
                    <Nav
                        className='nav nav-underline ms-auto'
                    // activeKey="#home"
                    >
                        <Nav.Item>
                            <Nav.Link href="/">Home</Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                            <Nav.Link href="/about">About</Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                            <Nav.Link href="/contribute">Contribute</Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                            <Nav.Link href="/support">Support</Nav.Link>
                        </Nav.Item>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}