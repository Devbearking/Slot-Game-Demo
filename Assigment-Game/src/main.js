import { Application, Assets } from "pixi.js";
import { manifest } from "./manifest.js";
import Game from "./core/Game.js"

export let app;
export let textures = {};

(async () => {
  app = new Application();
  await app.init({
    background: "#1099bb",
    resizeTo: window,
  });

  const container = document.getElementById("pixi-container");
  container.appendChild(app.canvas);

  await Assets.init({ manifest });

  const bundleNames = manifest.bundles.map(bundle => bundle.name);
  const loadedBundles = await Promise.all(
    bundleNames.map(name => Assets.loadBundle(name))
  );

  textures = Object.assign({}, ...loadedBundles);

  new Game();
})();