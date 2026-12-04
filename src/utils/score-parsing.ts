import type { ClearType, Score, StarCount } from "./types";

export function getClearType(score: Score): ClearType {
  if (score.score === 100000) {
    return "apc";
  } else if (score.full_combo && score.early === 0 && score.late === 0) {
    return "pfc";
  } else if (score.full_combo) {
    return "fc";
  } else if (score.cleared) {
    return "clear";
  } else {
    return "fail";
  }
}

export function getStarCount(score: Score): StarCount {
  const points = score.score;
  if (points >= 99725) {
    return 6;
  } else if (points >= 98000) {
    return 5;
  } else if (points >= 86500) {
    return 4;
  } else if (points >= 72500) {
    return 3;
  } else if (points >= 56000) {
    return 2;
  } else {
    return 1;
  }
}
