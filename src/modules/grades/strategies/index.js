import { AutoGradingStrategy } from "./auto.js";
import { ManualGradingStrategy } from "./manual.js";

const strategies = {
  quiz: () => new AutoGradingStrategy(),
  essay: () => new ManualGradingStrategy(),
};

// STRATEGY REGISTRY AND RESOLVER
export function resolveGradingStrategy(assignmentType) {
  const createStrategy = strategies[assignmentType];
  if (!createStrategy)
    throw new Error(`Unknown assignment type: ${assignmentType}`);
  return createStrategy();
}
