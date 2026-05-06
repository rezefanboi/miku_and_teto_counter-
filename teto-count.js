// teto-count.js — needs t×2, e×1, o×1
function countTeto(freq) {
  return Math.min(Math.floor(freq['t'] / 2), freq['e'], freq['o']);
}
