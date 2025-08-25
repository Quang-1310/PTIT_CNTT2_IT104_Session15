import React, { Component } from 'react'

export default class Pagination extends Component {
  render() {
    return (
        <div className="pagination">
            <button>&lt;</button>
            <button className="active">1</button>
            <button>2</button>
            <button>3</button>
            <button>4</button>
            <button>&gt;</button>
        </div>
    )
  }
}
