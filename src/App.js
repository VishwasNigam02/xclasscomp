import { Component } from "react";

class App extends Component {
  state = { count: 0 };

  // Arrow functions keep "this" pointing at the component when a button is clicked.
  // Using the previous state means that quick clicks are never lost.
  increment = () => {
    this.setState((prevState) => ({ count: prevState.count + 1 }));
  };

  decrement = () => {
    this.setState((prevState) => ({ count: prevState.count - 1 }));
  };

  render() {
    return (
      <div>
        <h1>Counter App</h1>
        <p>Count: {this.state.count}</p>
        <button type="button" onClick={this.increment}>
          Increment
        </button>
        <button type="button" onClick={this.decrement}>
          Decrement
        </button>
      </div>
    );
  }
}

export default App;
