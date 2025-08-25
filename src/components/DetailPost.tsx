import React, { Component } from 'react'

interface Post{
    id: number,
    title: string,
    content: string,
    author: string,
}

interface PropsType{
    posts: Post[];
}

export default class DetailPost extends Component<PropsType> {
  render() {
    return (
        <>      
        <h1>Danh sách bài viết</h1>
        {this.props.posts.map((post) => {
            return(
                <div key={post.id} style={{borderBottom:"1px solid black"}}>
                    <p>ID: {post.id}</p>
                    <p>Title: {post.title}</p>
                    <p>Content: {post.content}</p>
                    <p>Author: {post.author}</p>
                </div>
            )
        })}
        </>

    )
  }
}
