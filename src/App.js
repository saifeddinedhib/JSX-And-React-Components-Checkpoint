
import React from 'react';
import Card from 'react-bootstrap/Card';
import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './Image.js';
import { Button, CardBody, CardTitle } from 'react-bootstrap';

function App() {
  let name = "seif"
  return (
    <div classname="App"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "99vh",
        backgroundColor: "#f8f9fa",
        padding: "20px"
      }}>
      
      <Card style={{ width: "22rem", textAlign: "center", boxShadow: "0 4px 8px rgba(0,0,0,0.1)" }}>
        <Image />
        <CardBody>
          <CardTitle style={{ fontWeight: "bold", fontSize: "1.2rem", marginBottom: "10px" }}>
            <Name />
          </CardTitle>
          <CardTitle style={{ color: "#28a745", fontWeight: "bold", marginBottom: "10px" }}>
            <Price />
          </CardTitle>
          <CardTitle style={{ fontSize: "0.95rem", color: "#555", marginBottom: "15px" }}>
            <Description />
          </CardTitle>
          <Button variant="primary">Buy now 1</Button>
          <h1 style={{ fontSize: "1rem", marginTop: "15px", color: "#333" }}> Hello  {name ? name : "there"}</h1>
        </CardBody>
      </Card>
    </div>
  );
}

export default App;
