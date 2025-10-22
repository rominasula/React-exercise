// Greeting.jsx
import React from 'react';
import styled from 'styled-components';

// Define a styled h1 element
const StyledHeading = styled.h1`
  color: #007acc;
  font-size: 2rem;
  font-family: 'Arial', sans-serif;
  text-align: center;
`;

function Greeting() {
  return (
    <StyledHeading>Hello! I am Romina.</StyledHeading>
  );
}

export default Greeting;
