
import React, { useState } from 'react'
import Header from '../Components/Header'
import { useDispatch, useSelector } from 'react-redux'
import { fetchBooks, addToReadingList } from '../Redux/bookslice'

import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card'

function Home() {

  const dispatch = useDispatch()

  const books = useSelector(
    state => state.bookreducer.searchedBooks
  )

  const [search, setSearch] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()

    if (search) {
      dispatch(fetchBooks(search))
    } else {
      alert('Please enter a book name')
    }
  }

  return (
    <>
      <Header />

      <Container className="mt-5">

        <h2 className="text-center mb-4">
          Book Library
        </h2>

        <Form
          onSubmit={handleSearch}
          className="d-flex justify-content-center mb-5"
        >
          <Form.Control
            type="text"
            placeholder="Search book by name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ maxWidth: '400px' }}
          />

          <Button type="submit" className="ms-2">
            Search
          </Button>
        </Form>

        <Row>
          {books.map((book) => (
            <Col md={4} className="mb-3" key={book.key}>

              <Card>
                <Card.Body>

                  <Card.Title>
                    {book.title}
                  </Card.Title>

                  <Card.Text>
                    Author: {book.author_name}
                    <br />
                    First Published: {book.first_publish_year}
                  </Card.Text>

                  <Button
                    onClick={() => {
                      dispatch(addToReadingList(book))
                      alert('Book added to Reading List!')
                    }}
                  >
                    Add to Reading List
                  </Button>

                </Card.Body>
              </Card>

            </Col>
          ))}
        </Row>

      </Container>
    </>
  )
}

export default Home
