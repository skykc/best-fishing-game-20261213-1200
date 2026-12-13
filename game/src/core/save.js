// Local persistence for records and owned gear; never blocks play.
const KEY = 'lantern-cove-day-v1';
export function loadSave() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}
export function storeSave(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify({
      records: state.records, ownedRods: state.ownedRods,
      ownedBaits: state.ownedBaits, bestScore: state.bestScore,
    }));
  } catch { /* private mode: the day still plays */ }
}
