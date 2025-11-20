import React, { Component } from 'react';

import Home from './Home';
import Contact from './Contact';
import About from './About';

export default class App extends Component {
  render() {
    return(
      <div>
        <h1>DESTINY</h1>
        <Home />
        <Contact />
        <About />
        <h1>thank you!....</h1>
      </div>
    )
  }
}
