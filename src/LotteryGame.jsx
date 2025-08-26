import { useState } from "react";
import Ticket from "./Ticket";
import {genTicket , sum} from "./Helper"

export default function LotteryGame({n=3, winningSum= 15}){
    let [ticket , setTicket] = useState(genTicket(n));
    let isWinning = sum(ticket) === winningSum;

    let buyTicket = () =>{
        setTicket(genTicket(n));
    };

    return (
        <div>
            <h2>LOTTERY GAME!</h2>
            <Ticket ticket={ticket} />
            <button onClick ={buyTicket}>Buy New Ticket</button>
            <h3>{isWinning && "Congratulations, You won!"} </h3>

        </div>
    )
}