import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

let nextId = 1;
let initialTable = [];
let idCounter = 0;
for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    initialTable.push({
      id: idCounter++,
      row: i,
      col: j,
      value: null,
      marked: false
    });
  }
}

export default function App() {
  const [playGame, setPlayGame] = useState(false);
  const [player, setPlayer] = useState('');
  const [info, setInfo] = useState([]);
  const [table, setTable] = useState(initialTable);

  function getRandomInt(maxx) {
    return Math.floor(Math.random() * maxx);
  }

  function startGame(e) {
    e.preventDefault();
    setPlayGame(true);
    let value = getRandomInt(2);
    const char = value === 0 ? '0' : 'X';
    setPlayer(char);
    setTable(initialTable);
    nextId = 0;
    setInfo([
      { id: nextId++, name: char + ' starts!' }
    ]);
  }

  function checkWin(newTable) {
    for (let i = 0; i < 9; i+=3) {
      if (
        newTable[i].value !== null &&
        newTable[i].value === newTable[i + 1].value &&
        newTable[i].value === newTable[i + 2].value &&
        newTable[i + 1].value === newTable[i + 2].value
      ) {
        return true;
      }
    }
    for (let i = 0; i < 3; i++) {
      if (
        newTable[i].value !== null &&
        newTable[i].value === newTable[i + 3].value &&
        newTable[i].value === newTable[i + 6].value &&
        newTable[i + 3].value === newTable[i + 6].value
      ) {
        return true;
      }
    }
    if (
      newTable[0].value !== null &&
      newTable[0].value === newTable[4].value &&
      newTable[0].value === newTable[8].value &&
      newTable[4].value === newTable[8].value
    ) {
      return true;
    }
    if (
      newTable[2].value !== null &&
      newTable[2].value === newTable[4].value &&
      newTable[2].value === newTable[6].value &&
      newTable[4].value === newTable[6].value
    ) {
      return true;
    }
  }

  function handleCell(cellId) {
    const newTable = table.map(cell => {
      if (cell.id === cellId) {
        return { ...cell, marked: true, value: player }
      } else {
        return cell;
      }
    });
    setTable(newTable);
    if (checkWin(newTable) === true) {
      setInfo([
        ...info,
        { id: nextId++, name: player + ' wins!'}
      ])
      setPlayGame(false);
    } else if (nextId === 10) {
      setInfo([
        ...info,
        { id: nextId++, name: 'DRAW!!!'}
      ])
      setPlayGame(false);
    } else {
      const char = player === 'X' ? '0' : 'X';
      setPlayer(char);
      setInfo([
        ...info,
        { id: nextId++, name: char + ' moves!'}
      ]);
    }
  }

  return (
    <>
      <section>
        <h1>TIC-TAC-TOE</h1>
      </section>
      <section>
        <div className='generate-character'>
          <h3>Generate starting character:</h3>
          <label className='character-label'>{ playGame ? player : '...' }</label>
          <button onClick={startGame} disabled={playGame}>Start game!</button>
        </div>
      </section>
      <section>
        <div className='two-column-layout'>
          <div className='table'>
            {Array(9).fill(null).map((_, i) => (
                <button key={i} className='cell' disabled={!playGame || table[i].marked} onClick={e => {handleCell(i)}}>{table[i].value}</button>
              ))}
          </div>
          <div className='info' readOnly={true}>
            <ul>
              {info.map(i => (
                <li key={i.id}>{i.id} : {i.name}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
