import { useState } from "react"
import './App.css'

const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]
]

let nbX = 0
let nbO = 0
let coup = 0


function getWinner(board){
  //la faut parcourir chaque lignes gagnante possible, chaque ligne est un tableau 3 indices. 
  for(const[a, b, c] of WINNING_LINES){
    //on vérifie si les 3 conditions :
    //board[a] non null
    //board[a] === board[b]
    //board[a] === board[c]
    if(board[a] && board[a] === board[b] && board[a]===board[c]){
      // on retourne X ou O comme gagnant
      return board[a]
    }
  }
  //si aucune ligne gagnante retourne null
  return null
}

export default function App(){
  //useState pour le plateau pour déclencher de rendu à chaque changement
  const [board, setBoard] = useState(Array(9).fill(null))
  const [isX, setIsX] = useState(true)
  const winner = getWinner(board)
  const isDraw = !winner && board.every(Boolean)
  const [isBlocked, setIsBlocked] = useState(false)

  const score = getScore()
  const score2 = afficherScore(score)

  //correction affichage de score
  const [correctionScore, setCorrectionScore] = useState([0, 0])



  function getScore(){
  if (winner){
    if (winner === 'X'){
      nbX = nbX+1
      console.log("?")
      return nbX 
    }

    if (winner === 'O'){
      nbO = nbO+1 
      console.log("!")
      return nbO
    }
  }
  }

  function afficherScore(score){
    return `${nbX/2} - ${nbO/2}`
  }



  function handleClick(i){
    //est-ce que la case est deja pleine? 
    if (board[i] || winner) return
  
    let hasOrdiPlayed = false
    
    coup = coup+1
    console.log(coup)

    //copie du tableau (constante state) pour pouvoir le modifier
    const newBoard = [...board]
    newBoard[i] = isX ? 'X' : 'O'
    setBoard(newBoard)
    
    let newWinner = getWinner(newBoard)
    if (newWinner) {
    hasOrdiPlayed=true
  }

    function getRandomInt(max) {
    return Math.floor(Math.random() * max);
    }

  
    function ordi(newBoard){
      
      setIsBlocked(true)
      setTimeout(() => {

      let co = getRandomInt(9)
      
      while (newBoard[co] !== null && coup <5){
        hasOrdiPlayed = false
        co = getRandomInt(9)
      }
      if (hasOrdiPlayed === false && coup <5){
      hasOrdiPlayed = true
      newBoard[co] = 'O'  
      setIsBlocked(false)
      
      setBoard([...newBoard])
    //correction affichage score :  
    newWinner = getWinner(newBoard)
  
  if (newWinner === "X") {
    setCorrectionScore(s => [s[0] + 1, s[1]])
  } else if (newWinner === "O") {
    setCorrectionScore(s => [s[0], s[1] + 1])
  }

      }
      }, 500)
      
    }


  newWinner = getWinner(newBoard)
  
  if (newWinner === "X") {
    setCorrectionScore(s => [s[0] + 1, s[1]])
  } else if (newWinner === "O") {
    setCorrectionScore(s => [s[0], s[1] + 1])
  }


    if (newWinner){
      coup = 0
      return}

    ordi(newBoard)

    if (coup===5 || newWinner==='X' || newWinner ==='O'){
    coup = 0}

  }

  
function reset(board){
  setBoard(Array(9).fill(null))
  setIsX(true)
}


  return(
    <div className="game">
    <h1>tictac</h1>
    {/* partie correction affichage score :  */}
    <p className="score">
      Score X : {correctionScore[0]}<br/>
      Score O : {correctionScore[1]}
    </p>
    <p className="status">
      {winner ? 
      <span>Gagnant : <img className="status-img" src={winner === 'X' ? '/cross.png' : '/circle.png'}></img></span>
      : isDraw ? "match nul !"
      : <span>Tour du joueur : <img className="status-img" src={isX ? '/cross.png' : '/circle.png'}></img></span>}
    </p>
    <span>Joueur X  </span><span>{score2}</span><span>  Joueur O </span>

      <div className="board">
      {board.map((cell, i) =>
        <button disabled={isBlocked} key={i} className="cell" onClick={() => handleClick(i)}>
          {cell && <img src={cell === 'X' ? '/cross.png' : '/circle.png'} />}
        </button>
      )}
      </div>
      <button className="reset" onClick={reset}>Rejouer</button>
    </div>
  )
}