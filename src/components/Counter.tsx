import React, { Component } from 'react'

interface TimeState {
  count: number;
}

export default class Counter extends Component<object, TimeState> {
  private timerID?: number; 

  constructor(props: object) {
    super(props);
    this.state = {
      count: 0
    };
  }

  componentDidMount() {
    this.timerID = setInterval(() => {
      this.setState(prevState => ({
        count: prevState.count >= 10 ? 0 : prevState.count + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    if (this.timerID) {
      clearInterval(this.timerID);
    }
  }

  render() {
    return (
      <div>
        <h1>Count: {this.state.count}</h1>
      </div>
    );
  }
}
