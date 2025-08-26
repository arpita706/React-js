import { useState } from "react";

export default function LudoBoard(){
    let [moves , setMoves] = useState({ blue: 0, red: 0, yellow: 0, green: 0});

    let updateBlue = () => {
        setMoves((prevMove) =>{
            return {...prevMove , blue : moves.blue + 1 }
        });
    };

    let updateRed = () => {
        setMoves((prevMove) =>{
            return {...prevMove , red : moves.red + 1 }
        });
    };

    let updateYellow = () => {
        setMoves((prevMove) =>{
            return {...prevMove , yellow : moves.yellow + 1 }
        });
    };

    let updateGreen = () => {
        setMoves((prevMove) =>{
            return {...prevMove , green : moves.green + 1 }
        });
    };

    return (
        <div>
            <h2>LudoBoard Game!</h2>
            <h3>Game Begins!</h3>
            <p>Blue Moves : {moves.blue}</p>
            <button style = {{backgroundColor : "blue"}} onClick = {updateBlue}>+1</button>

            <p >Red Moves : {moves.red}</p>
            <button style = {{backgroundColor : "red"}} onClick = {updateRed}>+1</button>

            <p >Yellow Moves : {moves.yellow}</p>
            <button style = {{backgroundColor : "yellow"}} onClick = {updateYellow}>+1</button>

            <p >Green Moves : {moves.green}</p>
            <button style = {{backgroundColor : "green"}} onClick = {updateGreen}>+1</button>
        </div>
    )
}