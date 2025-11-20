import React, { Component } from 'react';
export default class Contact extends Component {
    render() {
        return(
            <h1>hiiii {this.props.lname} and age is {this.props.age}</h1>
        )
    }
}