import React, {Component} from 'react'
import Pure from './Pure'

class App extends Component {
    constructor(){
      super();
      this.state = {
         count : 0
      }
  }
    render() {
       return (
          <div>
             <h1>This is my App.jsx File</h1>
             <Pure count={this.state.count} />
             <button onClick={() => this.setState({count: 1})}>Counter</button>
          </div>
       )
    }
}

export default App
