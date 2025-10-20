import { Sprite } from "pixi.js";

export default class Symbol {
  constructor(id, texture) {
    this.id = id;
    this.sprite = new Sprite(texture);
    this.sprite.anchor.set(0.5);
  }
}
