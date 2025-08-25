import React, { Component } from 'react'

interface StateType{
    email: string;
}

export default class Exercise01 extends Component<object, StateType> {
    constructor(props: object){
        super(props);
        this.state = {
            email: "",
        }
    }

    handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = event.target;
        this.setState({
            ...this.state, 
            [name]: value
        })
    }

    handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();        
        console.log(this.state);
        
    }

  render() {
    return (
      <div>
        <form onSubmit={this.handleSubmit} action="">
            <h1>Form</h1>
            <label htmlFor="">Email</label>
            <br />
            <input name='email' value={this.state.email} type="email" onChange={this.handleInput}/>
            <button type='submit'>Submit</button>
        </form>
      </div>
    )
  }
}
