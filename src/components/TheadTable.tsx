import React, { Component } from 'react'

export default class TheadTable extends Component {
  render() {
    return (
        <thead>
              <tr>
                <th>STT</th>
                <th>Mã sinh viên</th>
                <th>Tên sinh viên</th>
                <th>Ngày sinh</th>
                <th>Email</th>
                <th>Trạng thái</th>
                <th>Chức năng</th>
              </tr>
        </thead>
    )
  }
}
