import React, { Component } from 'react'

interface TimeState {
  time: Date; 
}

export default class Clock extends Component<object, TimeState> {
  private timerID?: number; 

  constructor(props: object) {
    super(props);
    this.state = {
      time: new Date()
    };
  }

  componentDidMount() {
    this.timerID = setInterval(() => {
      this.setState({
        time: new Date()
      });
    }, 1000);
  }

  componentWillUnmount() {
    if (this.timerID) {
      clearInterval(this.timerID);
    }
  }

  render() {
    const { time } = this.state;
    return (
      <div>
        <h2>Thời gian hiện tại: {time.toLocaleTimeString()}</h2>
      </div>
    )
  }
}
