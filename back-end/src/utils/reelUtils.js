import { ReelsConfig } from "../config/config.js";

export const generateReelResult = () => {
    const { Cols, Rows, ReelBuffers, Paytable } = ReelsConfig;

    const reelsResult = [];
    for (let col = 0; col < Cols; col++) {
        const column = [];
        for (let row = 0; row < Rows; row++) {
            const randomSymbol =
                ReelBuffers[Math.floor(Math.random() * ReelBuffers.length)];
            column.push(randomSymbol);
        }
        reelsResult.push(column);
    }

    const middleRow = reelsResult.map((col) => col[1]);

    let win = 0;
    let symbol = null;

    if (middleRow[0] === middleRow[1] && middleRow[1] === middleRow[2]) {
        symbol = middleRow[0];
        win = Paytable[symbol]?.[3] || 0;
    } else if (
        middleRow[0] === middleRow[1] ||
        middleRow[1] === middleRow[2]
    ) {
        symbol = middleRow[1];
        win = Paytable[symbol]?.[2] || 0;
    }

    return {
        reels: reelsResult,
        win,
        symbol,
        middleRow,
    };
};
