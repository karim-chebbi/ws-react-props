import React from 'react'

const Welcome = (props) => {
  return (
    <div style={props.myStyle}>
      <h1>Hello {props.firstName}</h1>
      <h3>{props.year}</h3>
    </div>
  );
}

export default Welcome