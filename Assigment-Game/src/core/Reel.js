import { Container, Sprite, Graphics } from "pixi.js";
import { gsap } from "gsap";
import { Config } from "../config";
import Symbol from "./Symbols";

const EVENTS = {
  SPIN: 'spin',
  STOP: 'stop',
  FINISH: 'finish'
};

export default class Reel {
  constructor(app, textures) {
    this.app = app;
    this.textures = textures;

    this.container = new Container();
    this.bgContainer = new Container();
    this.reelsContainer = new Container();
    this.maskContainer = new Graphics();
    this.reels = [];
    this.isSpinning = false;

    this.init();
  }

  static get events() {
    return EVENTS;
  }

  async init() {
    this._createBackgrounds();
    await this._createReels();
    this._createMask();

    this.container.addChild(this.bgContainer, this.reelsContainer, this.maskContainer);
    this.container.x = this.app.screen.width / 2;
    this.container.y = this.app.screen.height / 2;
    this.app.stage.addChild(this.container);
  }

  async spin() {
    if (this.isSpinning) return;
    this.isSpinning = true;

    const response = await fetch("/api/spin");
    const data = await response.json();

    this.targetSymbols = data.reels;

    this._startSpinAnimation();

    return new Promise((resolve) => {
      gsap.to({}, {
        duration: Config.ReelsConfig.SpinTime / 1000,
        onComplete: () => {
          this.stop(this.targetSymbols, () => {
            this.isSpinning = false;
            resolve(data);
          });
        }
      });
    });

  }

  stop(targetReels, onComplete) {
    if (!this.isSpinning) return;
    this.isSpinning = false;

    const { SymbolHeight, SnapDuration, SnapEase, Rows } = Config.ReelsConfig;
    const halfMaskHeight = (Rows * SymbolHeight) / 2;
    const maskTop = -halfMaskHeight;
    const maskBottom = halfMaskHeight;

    let completed = 0;

    this.reels.forEach((reel, colIndex) => {
      const { container, tween, symbols } = reel;

      tween?.kill();
      reel.tween = null;

      const spritesWithGlobalY = symbols.map((s, idx) => ({
        symbolObj: s,
        idx,
        globalY: container.y + s.sprite.y,
      }));

      let visibleSprites = spritesWithGlobalY
        .filter((x) => x.globalY >= maskTop && x.globalY < maskBottom)
        .sort((a, b) => a.globalY - b.globalY);

      if (visibleSprites.length !== Rows) {
        visibleSprites = spritesWithGlobalY
          .map((x) => ({ ...x, dist: Math.abs(x.globalY) }))
          .sort((a, b) => a.dist - b.dist)
          .slice(0, Rows)
          .sort((a, b) => a.globalY - b.globalY);
      }

      const targetSymbols =
        targetReels && Array.isArray(targetReels[colIndex])
          ? targetReels[colIndex]
          : [];

      for (let i = 0; i < visibleSprites.length; i++) {
        const v = visibleSprites[i];
        const desiredId =
          targetSymbols[i] ?? reel.buffer[v.idx % reel.buffer.length];
        if (this.textures[desiredId]) {
          v.symbolObj.id = desiredId;
          v.symbolObj.sprite.texture = this.textures[desiredId];
        }
      }

      const remainder = container.y % SymbolHeight;
      const targetY = container.y - remainder;

      gsap.to(container, {
        y: targetY,
        duration: SnapDuration + colIndex * 0.08,
        ease: SnapEase,
        onComplete: () => {
          completed++;
          if (completed === this.reels.length) {
            this.isSpinning = false;
            onComplete?.();
          }
        },
      });
    });
  }

  getVisibleSymbols() {
    const result = [];
    const { Rows, SymbolHeight } = Config.ReelsConfig;
    const halfMaskHeight = (Rows * SymbolHeight) / 2;
    const maskTop = -halfMaskHeight;
    const maskBottom = halfMaskHeight;

    this.reels.forEach(reel => {
      const { container, symbols } = reel;
      const visible = symbols
        .map((s) => ({ id: s.id, y: container.y + s.sprite.y }))
        .filter(x => x.y >= maskTop && x.y < maskBottom)
        .sort((a, b) => a.y - b.y)
        .map(x => x.id);

      if (visible.length !== Rows) {
        const closest = symbols
          .map(s => ({ id: s.id, y: container.y + s.sprite.y, dist: Math.abs(container.y + s.sprite.y) }))
          .sort((a, b) => a.dist - b.dist)
          .slice(0, Rows)
          .map(x => x.id);
        result.push(closest);
      } else {
        result.push(visible);
      }
    });

    return result;
  }

  checkWins() {
    const visibleSymbols = this.getVisibleSymbols();
    const wins = [];
    const { Rows } = Config.ReelsConfig;

    for (let row = 0; row < Rows; row++) {
      const lineSymbols = [];
      for (let col = 0; col < visibleSymbols.length; col++) {
        lineSymbols.push(visibleSymbols[col][row]);
      }
      const winInfo = this._checkLineWin(lineSymbols);
      if (winInfo.isWin) {
        wins.push({
          type: 'horizontal',
          row,
          symbols: lineSymbols,
          ...winInfo
        });
      }
    }
    return wins;
  }

  quickStop() {
    if (!this.isSpinning) return;
    this.stop(this.targetSymbols ?? null);
  }

  destroy() {
    this.reels.forEach((reel) => reel.tween?.kill());
    if (this.container.parent) this.container.parent.removeChild(this.container);
    this.container.destroy({ children: true });
  }

  _createBackgrounds() {
    const { Cols, SymbolWidth } = Config.ReelsConfig;
    for (let i = 0; i < Cols; i++) {
      const bg = new Sprite(this.textures.reel);
      bg.anchor.set(0.5);
      bg.x = (i - (Cols - 1) / 2) * SymbolWidth;
      this.bgContainer.addChild(bg);
    }
  }

  async _createReels() {
    const response = await fetch("http://localhost:3000/api/config");
    const reelBuffers = await response.json();

    const { Cols, SymbolWidth, SymbolHeight } = Config.ReelsConfig;

    const chunkSize = Math.floor(reelBuffers.length / Cols);
    const reelColumns = Array.from({ length: Cols }, (_, i) =>
      reelBuffers.slice(i * chunkSize, (i + 1) * chunkSize)
    );

    for (let col = 0; col < Cols; col++) {
      const reelContainer = new Container();
      const buffer = reelColumns[col];
      const symbols = [];

      for (let i = 0; i < buffer.length; i++) {
        const id = buffer[i];
        const symbol = new Symbol(id, this.textures[id]);
        symbol.sprite.y = i * SymbolHeight;
        reelContainer.addChild(symbol.sprite);
        symbols.push(symbol);
      }

      reelContainer.x = (col - (Cols - 1) / 2) * SymbolWidth;
      reelContainer.y = -SymbolHeight * 3;

      this.reelsContainer.addChild(reelContainer);

      this.reels.push({
        container: reelContainer,
        symbols,
        buffer,
        currentIndex: 0,
        tween: null,
      });
    }
  }



  _createMask() {
    const { Cols, Rows, SymbolWidth, SymbolHeight } = Config.ReelsConfig;

    const maskWidth = Cols * SymbolWidth;
    const maskHeight = Rows * SymbolHeight;

    this.maskContainer.fill(0xffffff);
    this.maskContainer.rect(-maskWidth / 2, -maskHeight / 2, maskWidth, maskHeight);
    this.maskContainer.endFill();

    this.maskContainer.x = 0;
    this.maskContainer.y = 0;

    this.reelsContainer.mask = this.maskContainer;
  }

  _startSpinAnimation() {
    const { SymbolHeight } = Config.ReelsConfig;

    this.reels.forEach((reel, index) => {
      const { container, buffer } = reel;
      const totalHeight = buffer.length * SymbolHeight;

      reel.tween = gsap.to(container, {
        y: `+=${totalHeight}`,
        duration: 0.9 + index * 0.05,
        ease: "linear",
        repeat: -1,
        modifiers: {
          y: gsap.utils.wrap(-totalHeight, 0)
        },
      });
    });
  }

  _checkLineWin(symbols) {
    const firstSymbol = symbols[0];
    let matchCount = 1;
    for (let i = 1; i < symbols.length; i++) {
      if (symbols[i] === firstSymbol) matchCount++;
      else break;
    }
    if (matchCount >= 2) {
      return {
        isWin: true,
        matchCount,
        symbol: firstSymbol,
        winType: matchCount === 3 ? 'big' : 'small'
      };
    }
    return { isWin: false };
  }
}
