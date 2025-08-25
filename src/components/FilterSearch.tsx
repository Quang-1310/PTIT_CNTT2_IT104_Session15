import React, { Component } from 'react'

export default class Funtion extends Component {
  render() {
    return (
    <div className="top-bar">
        <button>Thêm mới sinh viên</button>
        <div>
        <select>
            <option>Sắp xếp theo tuổi</option>
            <option>Sắp xếp theo tên</option>
            <option>Sắp xếp theo trạng thái</option>
        </select>
        <input className="inputSearch" type="text" placeholder="Tìm kiếm từ khóa theo tên hoặc email" />
        </div>
  </div>
    )
  }
}
