// Futures risk arithmetic. Contract specifications follow CME Group's published specs for the
// E-mini and Micro E-mini S&P 500 and Nasdaq-100 futures (tick 0.25 index points for all four).
export const CONTRACTS = {
  ES: { name: 'E-mini S&P 500', tick: 0.25, pointValue: 50 },
  MES: { name: 'Micro E-mini S&P 500', tick: 0.25, pointValue: 5 },
  NQ: { name: 'E-mini Nasdaq-100', tick: 0.25, pointValue: 20 },
  MNQ: { name: 'Micro E-mini Nasdaq-100', tick: 0.25, pointValue: 2 },
} as const;
export type ContractId = keyof typeof CONTRACTS;

export const tickValue = (id: ContractId) => CONTRACTS[id].tick * CONTRACTS[id].pointValue;

/** Dollar risk of one contract between entry and stop. */
export const riskPerContract = (id: ContractId, entry: number, stop: number) => Math.abs(entry - stop) * CONTRACTS[id].pointValue;

/** Whole number of contracts whose combined risk stays within the dollar limit (rounded down;
 *  0 means even one contract is too much risk for the plan). */
export function positionSize(id: ContractId, riskDollars: number, entry: number, stop: number) {
  const per = riskPerContract(id, entry, stop);
  if (per <= 0) throw new Error('The stop must differ from the entry.');
  const contracts = Math.floor(riskDollars / per + 1e-9);
  return { contracts, perContract: per, totalRisk: contracts * per };
}

export type Side = 'long' | 'short';
/** Price of a target n R away from the entry, where 1R is the entry-to-stop distance. */
export function targetAt(side: Side, entry: number, stop: number, r: number) {
  const d = Math.abs(entry - stop);
  return side === 'long' ? entry + r * d : entry - r * d;
}
/** Result of an exit in R multiples. */
export function rMultiple(side: Side, entry: number, stop: number, exit: number) {
  const d = Math.abs(entry - stop);
  return (side === 'long' ? exit - entry : entry - exit) / d;
}
/** Check a stop is on the losing side of the entry. */
export function checkStop(side: Side, entry: number, stop: number) {
  if (side === 'long' ? stop >= entry : stop <= entry) throw new Error(`A ${side} stop must be ${side === 'long' ? 'below' : 'above'} the entry.`);
}
/** Expectancy in R per trade, from a win rate and average win and loss in R. */
export const expectancy = (winRate: number, avgWinR: number, avgLossR = 1) => winRate * avgWinR - (1 - winRate) * avgLossR;
