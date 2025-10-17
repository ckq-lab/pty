class Minesweeper {
    constructor() {
        this.board = [];
        this.gameBoard = null;
        this.gameState = 'waiting'; // waiting, playing, won, lost
        this.startTime = null;
        this.timerInterval = null;
        this.difficulty = 'easy';
        
        // 难度设置
        this.difficulties = {
            easy: { rows: 9, cols: 9, mines: 10 },
            medium: { rows: 16, cols: 16, mines: 40 },
            hard: { rows: 16, cols: 30, mines: 99 }
        };
        
        this.initializeGame();
        this.bindEvents();
    }
    
    initializeGame() {
        this.gameBoard = document.getElementById('game-board');
        this.updateDifficultyDisplay();
        this.resetGame();
    }
    
    bindEvents() {
        // 新游戏按钮
        document.getElementById('new-game').addEventListener('click', () => {
            this.resetGame();
        });
        
        // 难度选择按钮
        document.querySelectorAll('.btn-difficulty').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setDifficulty(e.target.dataset.difficulty);
            });
        });
        
        // 防止右键菜单
        document.addEventListener('contextmenu', (e) => {
            if (e.target.classList.contains('cell')) {
                e.preventDefault();
            }
        });
    }
    
    setDifficulty(difficulty) {
        this.difficulty = difficulty;
        
        // 更新按钮状态
        document.querySelectorAll('.btn-difficulty').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-difficulty="${difficulty}"]`).classList.add('active');
        
        this.updateDifficultyDisplay();
        this.resetGame();
    }
    
    updateDifficultyDisplay() {
        const config = this.difficulties[this.difficulty];
        document.documentElement.style.setProperty('--rows', config.rows);
        document.documentElement.style.setProperty('--cols', config.cols);
        document.getElementById('mine-count').textContent = config.mines;
    }
    
    resetGame() {
        this.gameState = 'waiting';
        this.startTime = null;
        this.clearTimer();
        this.updateGameMessage('点击开始游戏！');
        
        const config = this.difficulties[this.difficulty];
        this.createBoard(config.rows, config.cols, config.mines);
        this.renderBoard();
    }
    
    createBoard(rows, cols, mineCount) {
        this.board = [];
        
        // 初始化空棋盘
        for (let i = 0; i < rows; i++) {
            this.board[i] = [];
            for (let j = 0; j < cols; j++) {
                this.board[i][j] = {
                    isMine: false,
                    isRevealed: false,
                    isFlagged: false,
                    neighborMines: 0
                };
            }
        }
        
        // 放置地雷
        this.placeMines(mineCount);
        
        // 计算每个格子的邻居地雷数
        this.calculateNeighborMines();
    }
    
    placeMines(mineCount) {
        const config = this.difficulties[this.difficulty];
        let placed = 0;
        
        while (placed < mineCount) {
            const row = Math.floor(Math.random() * config.rows);
            const col = Math.floor(Math.random() * config.cols);
            
            if (!this.board[row][col].isMine) {
                this.board[row][col].isMine = true;
                placed++;
            }
        }
    }
    
    calculateNeighborMines() {
        const config = this.difficulties[this.difficulty];
        
        for (let i = 0; i < config.rows; i++) {
            for (let j = 0; j < config.cols; j++) {
                if (!this.board[i][j].isMine) {
                    this.board[i][j].neighborMines = this.countNeighborMines(i, j);
                }
            }
        }
    }
    
    countNeighborMines(row, col) {
        const config = this.difficulties[this.difficulty];
        let count = 0;
        
        for (let i = row - 1; i <= row + 1; i++) {
            for (let j = col - 1; j <= col + 1; j++) {
                if (i >= 0 && i < config.rows && j >= 0 && j < config.cols) {
                    if (this.board[i][j].isMine) {
                        count++;
                    }
                }
            }
        }
        
        return count;
    }
    
    renderBoard() {
        this.gameBoard.innerHTML = '';
        const config = this.difficulties[this.difficulty];
        
        for (let i = 0; i < config.rows; i++) {
            for (let j = 0; j < config.cols; j++) {
                const cell = document.createElement('button');
                cell.className = 'cell';
                cell.dataset.row = i;
                cell.dataset.col = j;
                
                // 绑定事件
                cell.addEventListener('click', (e) => this.handleCellClick(e));
                cell.addEventListener('contextmenu', (e) => this.handleRightClick(e));
                
                this.gameBoard.appendChild(cell);
            }
        }
    }
    
    handleCellClick(e) {
        if (this.gameState === 'won' || this.gameState === 'lost') {
            return;
        }
        
        const row = parseInt(e.target.dataset.row);
        const col = parseInt(e.target.dataset.col);
        
        if (this.gameState === 'waiting') {
            this.startGame();
        }
        
        if (this.gameState === 'playing') {
            this.revealCell(row, col);
            this.checkGameState();
        }
    }
    
    handleRightClick(e) {
        e.preventDefault();
        
        if (this.gameState === 'won' || this.gameState === 'lost') {
            return;
        }
        
        const row = parseInt(e.target.dataset.row);
        const col = parseInt(e.target.dataset.col);
        const cell = this.board[row][col];
        
        if (this.gameState === 'waiting') {
            this.startGame();
        }
        
        if (!cell.isRevealed) {
            cell.isFlagged = !cell.isFlagged;
            this.updateCellDisplay(row, col);
            this.updateMineCount();
        }
    }
    
    startGame() {
        this.gameState = 'playing';
        this.startTime = Date.now();
        this.startTimer();
        this.updateGameMessage('游戏进行中...');
    }
    
    revealCell(row, col) {
        const cell = this.board[row][col];
        
        if (cell.isRevealed || cell.isFlagged) {
            return;
        }
        
        cell.isRevealed = true;
        
        if (cell.isMine) {
            this.gameOver(false);
            return;
        }
        
        this.updateCellDisplay(row, col);
        
        // 如果周围没有地雷，自动展开相邻格子
        if (cell.neighborMines === 0) {
            this.revealNeighbors(row, col);
        }
    }
    
    revealNeighbors(row, col) {
        const config = this.difficulties[this.difficulty];
        
        for (let i = row - 1; i <= row + 1; i++) {
            for (let j = col - 1; j <= col + 1; j++) {
                if (i >= 0 && i < config.rows && j >= 0 && j < config.cols) {
                    if (!this.board[i][j].isRevealed && !this.board[i][j].isFlagged) {
                        this.revealCell(i, j);
                    }
                }
            }
        }
    }
    
    updateCellDisplay(row, col) {
        const cell = this.board[row][col];
        const cellElement = document.querySelector(`[data-row="${row}"][data-col="${col}"]`);
        
        cellElement.className = 'cell';
        
        if (cell.isFlagged) {
            cellElement.classList.add('flagged');
        } else if (cell.isRevealed) {
            cellElement.classList.add('revealed');
            
            if (cell.isMine) {
                cellElement.classList.add('mine');
                cellElement.textContent = '💣';
            } else if (cell.neighborMines > 0) {
                cellElement.textContent = cell.neighborMines;
                cellElement.dataset.count = cell.neighborMines;
            }
        }
    }
    
    checkGameState() {
        const config = this.difficulties[this.difficulty];
        let revealedCount = 0;
        let totalCells = config.rows * config.cols;
        let mineCount = config.mines;
        
        for (let i = 0; i < config.rows; i++) {
            for (let j = 0; j < config.cols; j++) {
                if (this.board[i][j].isRevealed) {
                    revealedCount++;
                }
            }
        }
        
        // 如果所有非地雷格子都被翻开，游戏胜利
        if (revealedCount === totalCells - mineCount) {
            this.gameOver(true);
        }
    }
    
    gameOver(won) {
        this.gameState = won ? 'won' : 'lost';
        this.clearTimer();
        
        if (won) {
            this.updateGameMessage('🎉 恭喜你赢了！');
            document.getElementById('game-message').classList.add('success');
        } else {
            this.updateGameMessage('💥 游戏结束！');
            document.getElementById('game-message').classList.add('game-over');
            this.revealAllMines();
        }
    }
    
    revealAllMines() {
        const config = this.difficulties[this.difficulty];
        
        for (let i = 0; i < config.rows; i++) {
            for (let j = 0; j < config.cols; j++) {
                const cell = this.board[i][j];
                if (cell.isMine) {
                    cell.isRevealed = true;
                    this.updateCellDisplay(i, j);
                    
                    // 添加爆炸动画
                    const cellElement = document.querySelector(`[data-row="${i}"][data-col="${j}"]`);
                    cellElement.classList.add('exploded');
                }
            }
        }
    }
    
    updateGameMessage(message) {
        const messageElement = document.getElementById('game-message');
        messageElement.textContent = message;
        messageElement.classList.remove('success', 'game-over');
    }
    
    startTimer() {
        this.timerInterval = setInterval(() => {
            if (this.startTime) {
                const elapsed = Math.floor((Date.now() - this.startTime) / 1000);
                document.getElementById('timer').textContent = elapsed.toString().padStart(3, '0');
            }
        }, 1000);
    }
    
    clearTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
        document.getElementById('timer').textContent = '000';
    }
    
    updateMineCount() {
        const config = this.difficulties[this.difficulty];
        let flaggedCount = 0;
        
        for (let i = 0; i < config.rows; i++) {
            for (let j = 0; j < config.cols; j++) {
                if (this.board[i][j].isFlagged) {
                    flaggedCount++;
                }
            }
        }
        
        document.getElementById('mine-count').textContent = config.mines - flaggedCount;
    }
}

// 初始化游戏
document.addEventListener('DOMContentLoaded', () => {
    new Minesweeper();
});
