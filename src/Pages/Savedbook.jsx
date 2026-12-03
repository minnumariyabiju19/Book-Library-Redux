
import React, { useState } from 'react'
import Header from '../Components/Header'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromReadingList } from '../Redux/bookslice'

import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card'

function Savedbook() {

  const dispatch = useDispatch()

  const savedBooks = useSelector(
    state => state.bookreducer.savedBooks
  )

  const [search, setSearch] = useState('')

  const filteredBooks = savedBooks.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <Header />

      <Container className="mt-5">

        <h2 className="text-center mb-4">
          My Reading List
        </h2>

        <Form.Control
          type="text"
          placeholder="Search saved books"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="mb-4"
          style={{ maxWidth: '400px', margin: 'auto' }}
        />

        <Row>
          {filteredBooks.map((book) => (
            <Col md={4} className="mb-3" key={book.key}>

              <Card>
                <Card.Body>

                  <Card.Title>
                    {book.title}
                  </Card.Title>

                  <Card.Text>
                    Author: {book.author_name}
                  </Card.Text>

                  <Button
                    variant="danger"
                    onClick={() => dispatch(removeFromReadingList(book.key))}
                  >
                    Remove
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

export default Savedbook
