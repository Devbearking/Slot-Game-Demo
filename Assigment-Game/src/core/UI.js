import { Text, Sprite, } from "pixi.js";
import { Config } from "../config";

export default class UI {
  constructor(app, textures, reel) {
    this.app = app;
    this.textures = textures;
    this.reel = reel;

    this.balance = Config.GameConfig.StartBalance;
    this.winAmount = 0;

    this.balanceText = new Text({
      text: `Balance: $${this.balance}`,
      style: {
        fill: "#ffffff",
        fontSize: 20,
      },
    });
    this.balanceText.x = 20;
    this.balanceText.y = 20;

    this.winText = new Text({
      text: `Win: $${this.winAmount}`,
      style: {
        fill: "#ffffff",
        fontSize: 20,
      },
    });

    this.winText.x = 20;
    this.winText.y = 55;

    this.spinButton = new Sprite(this.textures.play);
    this.spinButton.anchor.set(0.5);
    this.spinButton.x = app.screen.width / 2;
    this.spinButton.y = 650;
    this.spinButton.interactive = true;
    this.spinButton.buttonMode = true;
    this.spinButton.eventMode = "static";
    this.disabled = false;

    this.spinButton.on("pointerdown", async () => {
      if (this.disabled) return;

      this.setDisabled(true);

      this.balance -= Config.GameConfig.SpinCost;
      this.updateBalance(this.balance);

      const result = await this.reel.spin();

      if (result.win && result.win > 0) {
        this.balance += result.win;
        this.updateBalance(this.balance);
        this.updateWin(result.win);
      } else {
        this.updateWin(0);
      }

      this.setDisabled(false);
    });

    app.stage.addChild(this.balanceText, this.winText, this.spinButton);
  }

  updateBalance(value) {
    this.balanceText.text = `Balance: $${value}`;
  }

  updateWin(value) {
    this.winText.text = `Win: $${value}`;
  }

  setDisabled(disabled) {
    this.disabled = disabled;
    this.spinButton.texture = disabled ? this.textures.play_disabled : this.textures.play;
  }
}
