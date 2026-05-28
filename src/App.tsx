import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Sidebar from './components/sidebar/Sidebar';
import Footer from './components/footer/Footer';
import NavBar from './components/navBar/NavBar';
import Map from './components/map/Map';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AboutPage } from './components/pages/AboutPage';
import { ContributePage } from './components/pages/ContributePage';
import { SupportPage } from './components/pages/SupportPage';

function App() {

  return (
    <BrowserRouter>
      <div className="App d-flex flex-column min-vh-100 bg-light">
        <NavBar />
        <Container fluid className="flex-grow-1 d-flex flex-column my-3">
          <Routes>
            <Route
              path="/"
              element={
                <Row className="flex-grow-1">
                  <Col md={4} lg={3} className="order-2 order-md-1 mb-4 mb-md-0">
                    <Sidebar />
                  </Col>
                  <Col md={8} lg={9} className="order-1 order-md-2 mb-4 mb-md-0">
                    <Map />
                  </Col>
                </Row>
              } />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contribute" element={<ContributePage />} />
            <Route path="/support" element={<SupportPage />} />
          </Routes>
        </Container>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
