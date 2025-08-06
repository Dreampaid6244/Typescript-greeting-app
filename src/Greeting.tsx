import React from 'react';

// Define the type for the props (name prop in this case)
interface GreetingProps {
  name: string;
}

// Function component with typed props
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
