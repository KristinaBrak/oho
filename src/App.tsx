import React from "react";
// import "./App.css";

type Board = (number | null)[][];

type Position = [number, number];
type Positions = Record<number, Position[]>;

const originalPositions: Positions = {
  0: [
    [0, 6],
    [1, 5],
    [1, 7],
    [1, 8],
    [4, 5],
    [4, 6],
    [5, 5],
    [9, 5],
  ],
  1: [
    [0, 1],
    [1, 0],
    [1, 3],
    [2, 0],
    [3, 9],
    [4, 2],
    [5, 7],
    [5, 8],
    [6, 0],
    [6, 3],
    [7, 0],
    [7, 1],
    [7, 4],
    [7, 7],
    [8, 5],
    [8, 7],
    [9, 1],
    [9, 2],
  ],
};

const correctBoard: Positions = {
  0: [],
  1: [],
};

const prettyPrint = (board: Board) => {
  return (
    <table>
      {board.map((row) => (
        <tr>
          {row.map((el) => (
            <td
              style={{
                border: "1px solid gray",
                width: "20px",
                height: "20px",
              }}
            >
              {el}
            </td>
          ))}
        </tr>
      ))}
    </table>
  );
};

const buildBoard = (positions: Positions) => {
  const board = Array.from({ length: 10 }, () => Array(10).fill(null)) as Board;

  for (let [x, y] of positions[0]) {
    board[Number(x)][Number(y)] = 0;
  }
  for (let [x, y] of positions[1]) {
    board[Number(x)][Number(y)] = 1;
  }

  return board;
};

const App = () => {
  const emptyBoard = buildBoard(originalPositions);

  // const board = fillBoard(emptyBoard, [0, 0]);
  const board = null;
  if (!board) {
    return null;
  }
  return <>{prettyPrint(board)}</>;
};

const isOriginal = ([x, y]: Position, currentValue: number): boolean => {
  const positions = originalPositions[currentValue];
  return !!positions.find(([xx, yy]) => x === xx && y === yy);
};

const doesExeedCount = (board: Board, [x, y]: Position): boolean => {
  let o = 0;
  let i = 0;

  //check row
  for (let j = 0; j < board[x].length; j++) {
    const value = board[x][j];
    if (value === 0) {
      o++;
    }
    if (value === 1) {
      i++;
    }
  }
  if (o > 5 || i > 5) {
    return false;
  }

  o = 0;
  i = 0;

  //check column
  for (let j = 0; j < board.length; j++) {
    const value = board[j][y];
    if (value === 0) {
      o++;
    }
    if (value === 1) {
      i++;
    }
  }
  if (o > 5 || i > 5) {
    return false;
  }

  return true;
};
const passRulesIn = (board: Board, [x, y]: Position): boolean => {
  const exeedsCount = doesExeedCount(board, [x, y]);

  if (exeedsCount) {
    return false;
  }

  const value = board[x][y];
  //check rows
  if (y - 2 >= 0) {
    if (board[x][y - 2] === value && board[x][y - 1] === value) {
      return false;
    }
  }
  if (y + 2 <= board.length - 1) {
    if (board[x][y + 2] === value && board[x][y + 2] === value) {
      return false;
    }
  }

  //check columns
  if (x - 2 >= 0) {
    if (board[x - 2][y] === value && board[x - 1][y] === value) {
      return false;
    }
  }
  if (x + 2 <= board.length - 1) {
    if (board[x + 2][y] === value && board[x + 1][y] === value) {
      return false;
    }
  }

  return true;
};

const getNextPosition = (board: Board, [x, y]: Position): Position | null => {
  if (x === board.length - 1) {
    if (y === board[x].length) {
      return null;
    }
    return [0, y + 1];
  }
  return [x + 1, y];
};

const getPrevPosition = ([x,y]: Position): Position | null=> {
  if(y === 0 && x === 0){
    return null;
  }
  if(x !==0){
    return []
  }
};

const fillBoard = (board: Board, position: Position | null) => {
  if (position === null) {
    return board;
  }

  const [x, y] = position;
  const value = board[x][y];
  if (value === null) {
    board[x][y] = 1;
    if (passRulesIn(board, [x, y])) {
      const nextPosition = getNextPosition(board, [x, y]);
      return fillBoard(board, nextPosition);
    } else {
      //replace with 0 (its not 1)
      board[x][y] = 0;
      if (passRulesIn(board, [x, y])) {
        const nextPosition = getNextPosition(board, [x, y]);
        return fillBoard(board, nextPosition);
      } else {
        //reset to null and go back
        board[x][y] = null;
        const prevPosition = getPrevPosition([x, y]);
        return fillBoard(board, prevPosition);
      }
    }
  } else {
    if (isOriginal([x, y], value)) {
      const nextPosition = getNextPosition(board, [x, y]);
      return fillBoard(board, nextPosition);
    } else {
      if (value === 1) {
        board[x][y] = 0;
        if (passRulesIn(board, [x, y])) {
          const nextPosition = getNextPosition(board, [x, y]);
          return fillBoard(board, nextPosition);
        } else {
          //reset to null and go back
          board[x][y] = null;
          const prevPosition = getPrevPosition([x, y]);
          return fillBoard(board, prevPosition);
        }
      } else {
        // board is incorrect
        //reset to null and go back
        board[x][y] = null;
        const prevPosition = getPrevPosition([x, y]);
        return fillBoard(board, prevPosition);
      }
    }
  }
};

export default App;
// const fillBoardMantas = (board: Board, position: Position | null): Board | null => {
//   if (position === null) {
//     return board;
//   }

//   const res0: Board | null = place0(board, position);

//   if (res0 !== null) {
//     return fillBoardMantas(res0, getNextEmptyPosition(res0, position));
//   } else {
//     const res1 = place1(board, position);

//     if (res1 !== null) {
//       return fillBoardMantas(res1, getNextEmptyPosition(res1, position));
//     }
//     return null;
//   }
// };

// function place0(board: Board, [x, y]: Position): Board | null {
//   const copy: Board = structuredClone(board);
//   copy[x][y] = 0;
//   return copy;
// }

// function place1(board: Board, [x, y]: Position): Board | null {
//   const copy: Board = structuredClone(board);
//   copy[x][y] = 1;
//   return copy;
// }
