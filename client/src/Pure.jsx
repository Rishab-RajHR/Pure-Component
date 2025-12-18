import React, { PureComponent } from 'react'

export class Pure extends PureComponent {
  // constructor(){
  //     super();
  //     this.state = {
  //        count : 0
  //     }
  // }
  render() {
    console.log("Rendering")
    return (
      <>
        <h2>Pure Component In React</h2>
        {/* <h3>Count: {this.state.count}</h3> */}
        <h3>Count: {this.props.count}</h3>
        {/* <button onClick={() => this.setState({count: 1})}>Counter</button> */}
      </>
    )
  }
}

export default Pure
