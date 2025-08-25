import React, { Component } from 'react'

interface StateType{
    range:string
    tempRange: string
}

export default class Exercise04 extends Component<object, StateType> {

  constructor(props: object){
        super(props);
        this.state = {
            range: "",
            tempRange: "",
        }
    }

    handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({
            tempRange: event.target.value
        })
    }

    handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();        
        this.setState({
            range: this.state.tempRange
        })
    }


  render() {
    return (
      <div>
            <form onSubmit={this.handleSubmit} action="">
                <label htmlFor="">Tiến độ hoàn thành: {this.state.range}%</label>
                <br />
                <input type="range" onChange={this.handleInput}/>
                <br />
                <button type='submit'>Submit</button>
            </form>
            <br />

      </div>
    )
  }
}
