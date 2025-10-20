import { generateReelResult } from "../utils/reelUtils.js";

export const handleSpin = (req, res) => {
  const result = generateReelResult();
  res.json(result);
};
