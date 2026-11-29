/**
 * Shared by the kit importers (LOGIC-CORE). Beta game files can carry a raw text key where a name belongs
 * ("Severian_Talent_01_Title": the name isn't written yet). Such a key is never shown: "No name yet" instead, and the
 * piece's game text stays (owner's ruling via MANAGER, T39).
 */
export const NO_NAME = 'No name yet';

export const RAW_KEY = /^[A-Za-z0-9]+(?:_[A-Za-z0-9]+)+$/;

export const shownName = (name: string) => (RAW_KEY.test(name.trim()) ? NO_NAME : name);

/** Leaked characters to read too: the manifest's new characters for this game that aren't released yet. */
export const leakedIds = (manifestNew: { character?: (number | string)[] } | undefined, live: Record<string, unknown>) =>
  (manifestNew?.character ?? []).map(String).filter((id) => !(id in live));

/**
 * Every character the newest build has and the live game's files don't: not out yet, so read as a leak
 * (beta kit text). Not only the manifest's "new" list, which names only the newest build's additions:
 * with two betas ahead (ZZZ 3.4 and 3.5) the 3.4 agents fell off it.
 */
export const notLiveIds = (latest: Record<string, unknown>, live: Record<string, unknown>) =>
  Object.keys(latest)
    .filter((id) => !(id in live))
    .sort((a, b) => Number(a) - Number(b));
