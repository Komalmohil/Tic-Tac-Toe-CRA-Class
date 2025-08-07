import React from 'react';

class Board extends React.Component{
  constructor(props){
    super(props);
    this.state={
      squares: ["","","","","","","","",""],
      xIsNext: false,
    };
  }

// shouldComponentUpdate(){console.log("Re-render"); }


  render(){
    return(
      <div>
            <div style={{display:"flex"}}>
              {this.renderSquare(0)}   {this.renderSquare(1)}  {this.renderSquare(2)}
            </div>
            <div style={{display:"flex"}}>
              {this.renderSquare(3)}  {this.renderSquare(4)}  {this.renderSquare(5)}
            </div>
            <div style={{display:"flex"}}>
              {this.renderSquare(6)}  {this.renderSquare(7 )}  {this.renderSquare(8)}
            </div>
      </div>
    );
  }

   componentDidMount() {   alert("Board mounted"); 
     console.log("Board mounted"); }

  renderSquare(i){   return <Square value={this.state.squares[i]}  onClick={()=> this.handler(i)} /> }

  handler(i) {
    const sqs=[...this.state.squares];
    if(sqs[i]!==""||this.won(sqs)) return;

    sqs[i]= this.state.xIsNext?"X":"O";
     console.log("setting state")
    this.setState({squares:sqs,xIsNext:!this.state.xIsNext});
  }

  componentDidUpdate(){console.log("Component updated"); }

  won(squares) {
    const combo=[ [0,1,2],[3,4,5],[6,7,8],[0,4,8],[2,4,6],[0,3,6],[1,4,7],[2,5,8]];

    for(let [a,b,c] of combo){
      if(squares[a] !== "" && squares[a]===squares[b]&& squares[a]===squares[c]) {
        console.log("winner",this.state)
         return squares[a];
      }
    }
    return null;
  } 
  componentWillUnmount(){ console.log("Board will unmount");}
}

class Square extends React.Component{
  render(){
    return (
      <button onClick={this.props.onClick} style={{width:90,height:90,fontSize:20}} >
        {this.props.value}
      </button>
    ); }
}


function App() {
  return (
    <div className="App" style={{padding:"50px"}} >
          <h5>Tic Tac Toe - from app.js</h5>
           <Board/>
    </div>
  );
}

export default App;
