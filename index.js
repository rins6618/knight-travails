/** @typedef {[number, number]} Position */

/** @typedef {Object} BoardCell
 * @property {Position} pos
 * @property {Position[]} knightMoves
 * @property {boolean} visited
 * @property {BoardCell?} parent
*/

const BOARD_SIZE = 8;

/** @type {Position[]} */
const KNIGHT_OFFSET = [
    [1, 2],
    [2, 1],
    [2, -1],
    [1, -2],
    [-1, -2],
    [-2, -1],
    [-2, 1],
    [-1, 2],
];


/*** @type {BoardCell[][]} */
let gameBoard = [[[]]];

const checkBounds = (val) => Math.min(Math.max(val, 0), BOARD_SIZE - 1) === val;

/** @param {number} v */
const toLetters = (v) => (10 + v).toString(36);
/** @param {Position} 
 * @returns {[number, string]}
*/
const prettyPrint = ([x, y]) => [x + 1, toLetters(y)];

/** @param {Position} pos */
const chessNotation = (pos) => {
    const [x, y] = prettyPrint(pos);
    return `N${y}${x}`;
}

/** @param {Position} pos 
 *  @returns {Position[]} 
*/
function getKnightMoves(pos) {
    /** @type {Position[]} */
    const moves = [];

    let [x, y] = pos;

    for (const offset of KNIGHT_OFFSET) {
        let [newX, newY] = offset;
        newX += x;
        newY += y;
        if (!checkBounds(newX) || !checkBounds(newY)) continue;
        moves.push([newX, newY])
    }

    return moves;
}

const initBoard = () => {
    gameBoard = Array(BOARD_SIZE).fill().map((_, line) => 
    Array(BOARD_SIZE).fill().map((_, col) => ({
            pos: [col, line],
            knightMoves: [],
            visited: false,
            parent: null
        }))
    );

    for (const line of gameBoard) {
        for (const cell of line) {
            cell.knightMoves = getKnightMoves(cell.pos);
        }
    }
};

initBoard();

/*** @param {Position} source
 * @param {Position} target
*/
function bfs(source) {
    const queue = [source];
    gameBoard[source[1]][source[0]].visited = true;

    while (queue.length > 0) {
        /** @type {Position} */
        const [col, row] = queue.shift();
        const cell = gameBoard[row][col];

        let moves = getKnightMoves([col, row]);
        moves = moves
            .filter(([x, y]) => !gameBoard[y][x].visited);

        moves.forEach(([x, y]) => {
            gameBoard[y][x].parent = cell;
            gameBoard[y][x].visited = true;
        });

        queue.push(...moves);
    }
}

/**
 * 
 * @param {Position} pos1 
 * @param {Position} pos2 
 */
function knightMoves(pos1, [x, y]) {
    if (!(checkBounds(pos1[0]) && checkBounds(pos1[1]) 
        && checkBounds(x) && checkBounds(y))
    ) {
        return -1;
    }

    initBoard();
    bfs(pos1);
    let cell = gameBoard[x][y];
    let path = [cell.pos];
    while (cell.parent != null) {
        cell = cell.parent;
        path.push(cell.pos);
    }

    let moves = path.length - 1;
    const str = path
        .map((pos) => chessNotation(pos))
        .reverse()
        .join("\n => ");
    console.log(`In ${moves} moves:\n >> ${str}`)

    return moves;
}

console.log(knightMoves([0, 0], [7, 7]));
console.log(knightMoves([3, 3], [3, 4]));
console.log(knightMoves([0, 0], [3, 3]));
console.log(knightMoves([3, 3], [0, 0]));