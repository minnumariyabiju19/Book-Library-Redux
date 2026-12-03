
import React from 'react'
import Container from 'react-bootstrap/Container'
import Navbar from 'react-bootstrap/Navbar'
import Nav from 'react-bootstrap/Nav'
import { Link } from 'react-router-dom'

function Header() {
    return (
        <>
            <Navbar className="bg-dark">
                <Container>

                    <Navbar.Brand href="#home" className="text-light">
                        <img
                            alt=""
                            src="https://media.tenor.com/B-dneC0C6bUAAAAd/study-book.gif"
                            width="30"
                            height="30"
                            className="d-inline-block align-top"
                        />{' '}
                        Book Library
                    </Navbar.Brand>

                    <Nav>
                        <Nav.Link
                            as={Link}
                            to="/"
                            className="text-light"
                        >
                            Home
                        </Nav.Link>

                        <Nav.Link
                            as={Link}
                            to="/savedbook"
                            className="text-light mx-4"
                        >
                            Saved Reading
                        </Nav.Link>
                    </Nav>

                </Container>
            </Navbar>
        </>
    )
}

export default Header
