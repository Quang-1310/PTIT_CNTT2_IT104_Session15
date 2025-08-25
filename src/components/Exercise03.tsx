import React, { Component } from 'react'

interface StateType{
    date:string
    tempDate: string
}

export default class Exercise03 extends Component<object, StateType> {
    constructor(props: object){
        super(props);
        this.state = {
            date: "",
            tempDate: "",
        }
    }

    handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({
            tempDate: event.target.value
        })
    }

    handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();        
        this.setState({
            date: this.state.tempDate
        })
    }

  render() {
    return (
      <div>
        <form onSubmit={this.handleSubmit} action="">
            <label htmlFor="">Ngày sinh: {this.state.date}</label>  
            <br />
            <input type="date" onChange={this.handleInput}/>
            <br />
            <button type='submit'>Submit</button>
        </form>
      </div>
    )
  }
}
