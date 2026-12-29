import semver from "semver";

// Returns the higher of two semantic versions, or throws when either is invalid.
export function newest(a, b) {
  for (const v of [a, b]) {
    if (!semver.valid(v)) {
      throw new Error(`invalid version: ${v}`);
    }
  }
  return semver.gt(a, b) ? a : b;
}

// Returns the lower of two semantic versions, or throws when either is invalid.
export function oldest(a, b) {
  for (const v of [a, b]) {
    if (!semver.valid(v)) {
      throw new Error(`invalid version: ${v}`);
    }
  }
  return semver.lt(b, a) ? b : a;
}
