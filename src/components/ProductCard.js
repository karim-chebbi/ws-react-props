import React from 'react'
import { Button, Card } from 'react-bootstrap';

const ProductCard = (props) => {
  return (
    <Card style={{ width: "18rem" }}>
      {props.children}
      <Card.Body>
        <Card.Title>{props.name}</Card.Title>
        <Card.Text>{props.description}</Card.Text>
        <Card.Text>
          Price: <strong>{props.price}</strong> DT
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
  );
}

export default ProductCard