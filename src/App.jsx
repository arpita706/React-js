
import './App.css'
import LudoBoard from './LudoBoard'
import TodoList from './TodoList'
import LotteryGame from './LotteryGame'
import Ticket from './Ticket'

function App() {

  return (
    <>
      <LotteryGame n={3} winningSum={12}/>
      <hr></hr> <hr></hr>
      <br></br> <br></br>
      
      <LudoBoard/>
      <br></br>
       <hr></hr> <hr></hr>
       <br></br> <br></br> <br></br>
      
       
      <TodoList/>
       <hr></hr> <hr></hr>
       <br></br>
      
    </>
  )
}

export default App
