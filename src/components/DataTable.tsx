import React, { Component } from 'react'

export default class DataTable extends Component {
  render() {
    return (
      <tbody>
      <tr>
        <td>1</td>
        <td>SV001</td>
        <td>Nguyễn Văn A</td>
        <td>21/12/2023</td>
        <td>nva@gmail.com</td>
        <td>
          <span className="status-active">Đang hoạt động</span>
        </td>
        <td>
          <button className="btn btn-block">Chặn</button>
          <button className="btn btn-edit">Sửa</button>
          <button className="btn btn-delete">Xóa</button>
        </td>
      </tr>
      <tr>
        <td>2</td>
        <td>SV002</td>
        <td>Nguyễn Thị B</td>
        <td>21/11/2022</td>
        <td>ntb@gmail.com</td>
        <td>
          <span className="status-inactive">Ngừng hoạt động</span>
        </td>
        <td>
          <button className="btn btn-block">Chặn</button>
          <button className="btn btn-edit">Sửa</button>
          <button className="btn btn-delete">Xóa</button>
        </td>
      </tr>
    </tbody>
    )
  }
}
