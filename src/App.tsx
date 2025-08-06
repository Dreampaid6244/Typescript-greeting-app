import React from 'react';
import logo from './logo.svg';
import './App.css';
import Greeting from './Greeting';
import Counter from './Counter';

function App() {
  return (
    <div className="App">
      <Greeting name="Alise" />
      <Counter />
    </div>
  );
}

export default App;

// 1.Type the props: The Greeting component receives a name prop,
// and we need to specify its type. In TypeScript, we define types
// for props using an interface or type alias. Since name is a string,
// we will type it accordingly.

// 2.Return type for the component: We should explicitly define the
// return type of the component to be JSX.Element because React components
// return JSX, which is the type for React elements.
