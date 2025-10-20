import { Container } from "pixi.js";
import { app, textures } from "../main";
import Reel from "./Reel";
import UI from "./UI";

export default class Game {
  constructor() {
    this.container = new Container();
    app.stage.addChild(this.container);

    this._createReel();
    this._createUI();
  }

  _createReel() {
    this.reel = new Reel(app, textures);
    this.container.addChild(this.reel.container);
  }

  _createUI() {
    this.UI = new UI(app, textures, this.reel);
  }
}
