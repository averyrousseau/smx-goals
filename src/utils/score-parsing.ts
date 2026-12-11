import type { ClearType, Goal, Score, StarCount } from "./types";

export const SORTED_DIFS = ["basic", "easy", "easy+", "hard", "hard+", "wild", "dual", "dual+", "full", "full+"];
export const SORTED_CLEAR_TYPES: ClearType[] = ["fail", "clear", "fc", "pfc", "apc"];

export function getClearType(score: Score): ClearType {
  if (!score.cleared) {
    return "fail"; // can technically have a FC that's also a lifebar fail, so check that first
  } else if (score.score === 100000) {
    return "apc";
  } else if (score.full_combo && score.early === 0 && score.late === 0) {
    return "pfc";
  } else if (score.full_combo) {
    return "fc";
  } else {
    return "clear";
  }
}

export function getStarCount(score: Score): StarCount {
  const points = score.score;
  if (points === 100000) {
    return 7;
  } else if (points >= 99725) {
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

export function isGoalMet(goal: Goal, score: Score | undefined, requireClearForStarGoals: boolean) {
  if (score === undefined) return false;
  
  if (goal.primary === "stars") {
    const scoreStars = getStarCount(score);
    return scoreStars >= goal.secondary && (score.cleared || !requireClearForStarGoals);
  } else if (goal.primary === "score") {
    return score.score >= goal.secondary;
  } else if (goal.primary === "cleartype") {
    const scoreClearType = getClearType(score);
    return SORTED_CLEAR_TYPES.indexOf(scoreClearType) >= SORTED_CLEAR_TYPES.indexOf(goal.secondary);
  }
  
  return false;
}
