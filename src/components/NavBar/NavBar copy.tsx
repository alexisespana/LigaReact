import { Slide, Fade } from "react-awesome-reveal";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";

export const NavBars = (menuResultado) => {

  return (
    <Fade>
      <Navbar
        fixed="top"
        collapseOnSelect
        expand="xxl"
        className="bg-body-tertiary"
      >
        <Navbar.Brand href="/">React-Bootstrap</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="/TablaPosiciones">Tabla de Posciones</Nav.Link>
            <NavDropdown title="Resultados" id="collapsible-nav-dropdown">
            <NavDropdown.Item href="/Resultados/Categoria/Sub-10">Categoría Sub-10</NavDropdown.Item>
                    <NavDropdown.Item href="/Resultados/Categoria/Sub-12">Categoría Sub-12</NavDropdown.Item>
                    <NavDropdown.Item href="/Resultados/Categoria/Sub-14">Categoría Sub-14</NavDropdown.Item>
                    <NavDropdown.Item href="/Resultados/Categoria/Sub-16">Categoría Sub-16</NavDropdown.Item>
                    <NavDropdown.Item href="/Resultados/Categoria/Libre">Categoría Libre</NavDropdown.Item>
                    <NavDropdown.Item href="/Resultados/Categoria/Veterano">Categoría Veterano</NavDropdown.Item>
              {/* {
                !menuResultado ? (
                  "no llega Resultados de la Jornada"
                ) : 
                  // <NavDropdown.Item href="/Resultados/Categoría Sub-8">
                  //   Categoría Sub-8
                  // </NavDropdown.Item>
                
                menuResultado.map((jornada, idss) => (
                    <NavDropdown.Item href="/Resultados/Categoría Sub-8">
                      {jornaada.id}
                    </NavDropdown.Item>
                 
                  ))
              } */}
            </NavDropdown>
          </Nav>
          <Nav>
            <Nav.Link href="#deets">More deets</Nav.Link>
            <Nav.Link eventKey={2} href="#memes">
              Dank memes
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Navbar>
    </Fade>
  );
};
