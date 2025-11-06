import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useNavigate } from 'react-router';

const Menu = () => {
    let navigate = useNavigate()
  return (
    <Navbar expand="lg" bg= "dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand href="#home">note-taking and organizational App</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link  onClick={() => navigate('/')}>Home</Nav.Link>
            <Nav.Link onClick={() => navigate("/Notebook")}>Notebook</Nav.Link>
             <Nav.Link onClick={()=> navigate("/Attachment")}>Attachment</Nav.Link>
             <Nav.Link onClick={()=> navigate("/User")} >User</Nav.Link>
             <Nav.Link onClick={()=> navigate("/Tag")}>Tag</Nav.Link>
             <Nav.Link onClick={()=> navigate("/NoteTag")}>NoteTag</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    
  );
}

export default Menu;