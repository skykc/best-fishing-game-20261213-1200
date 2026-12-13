// Lore index: one file per water, gathered for the pier log and panels.
import * as saltmarsh from './saltmarsh-steps.js';
import * as ferry from './old-ferry-cut.js';
import * as gullwing from './gullwing-harbour.js';
import * as customs from './customs-basin.js';
import * as lantern from './lantern-pier.js';
import * as breakwater from './breakwater-teeth.js';
import * as widow from './widow-rock.js';
import * as amber from './amber-shallows.js';
import * as kelp from './kelp-cathedral.js';
import * as millpond from './millpond-reach.js';
import * as weirpool from './weirpool-dark.js';
import * as alder from './alder-bend.js';
import * as trout from './trout-stair.js';
import * as lock from './canal-lock-nine.js';
import * as brickworks from './brickworks-cut.js';
import * as willow from './willow-basin.js';
import * as mirror from './mirror-lake.js';
import * as peat from './peat-bog-pool.js';
import * as chapel from './sunken-chapel.js';
import * as race from './tidal-race.js';
import * as oyster from './oyster-beds.js';
import * as foghorn from './foghorn-point.js';
import * as nightmarket from './night-market-wharf.js';
import * as deep from './the-deep-ledger.js';

export const LORE = {
  'Saltmarsh Steps': saltmarsh, 'Old Ferry Cut': ferry, 'Gullwing Harbour': gullwing,
  'Customs Basin': customs, 'Lantern Pier': lantern, 'Breakwater Teeth': breakwater,
  'Widow Rock': widow, 'Amber Shallows': amber, 'Kelp Cathedral': kelp,
  'Millpond Reach': millpond, 'Weirpool Dark': weirpool, 'Alder Bend': alder,
  'Trout Stair': trout, 'Canal Lock Nine': lock, 'Brickworks Cut': brickworks,
  'Willow Basin': willow, 'Mirror Lake': mirror, 'Peat Bog Pool': peat,
  'Sunken Chapel': chapel, 'Tidal Race': race, 'Oyster Beds': oyster,
  'Foghorn Point': foghorn, 'Night Market Wharf': nightmarket, 'The Deep Ledger': deep,
};
export function loreFor(waterName) { return LORE[waterName] || { lore: '', tip: '' }; }
