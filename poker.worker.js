import { calculate } from './poker.js';
self.onmessage = ({data}) => {
  try { self.postMessage({result: calculate(data.hole, data.board)}); }
  catch (e) { self.postMessage({error: String(e.message)}); }
};
