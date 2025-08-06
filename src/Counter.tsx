import React, { Component } from 'react';

// Define the state interface for the Counter component
interface CounterState {
  count: number;
}

// Class component with typed state
class Counter extends Component<{}, CounterState> {
  // Initializing the state with count as a number
  state: CounterState = {
    count: 0,
  };

  // Increment method to update the count
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
