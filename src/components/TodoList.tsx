import React, { Component } from 'react'
import FilterSearch from './FilterSearch'
import DataTable from './DataTable'
import Pagination from './Pagination'
import TheadTable from './TheadTable'

export default class 
 extends Component {
  render() {
    return (
        <>
          <h2>Quản lý sinh viên</h2>
          <FilterSearch />
          <table>
            <TheadTable/>
            <DataTable/>
          </table>
          <Pagination/>

</>
    )
  }
}
