import React, { Component } from 'react'

interface StateType{
    color: string;
    tempColor: string;
}

export default class Exercise02 extends Component<object, StateType> {
    constructor(props: object){
        super(props);
        this.state = {
            color: "",
            tempColor: "",
        }
    }

    handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({
            tempColor: event.target.value
        })
    }

    handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();        
        this.setState({
            color: this.state.tempColor
        })
    }

  render() {
    return (
      <div>
        <h1>Color: {this.state.color}</h1>
        <form onSubmit={this.handleSubmit} action="">
            <label htmlFor="">Form</label>
            <br />
            <label htmlFor="">Màu sắc</label>
            <br />
            <input type="color" onChange={this.handleInput}/>
            <br />
            <button type='submit'>Submit</button>
        </form>
      </div>
    )
  }
}
