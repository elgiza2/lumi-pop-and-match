import { expect, it } from "vitest";
import { TASK_CAMPAIGN_FEE_GRAM, TASK_CAMPAIGN_TARGET } from "./task-campaign";
it("adding a task costs 1 GRAM, not a per-user reward", () => {
  expect(TASK_CAMPAIGN_FEE_GRAM).toBe(1);
});
it("a task campaign targets 1000 users", () => {
  expect(TASK_CAMPAIGN_TARGET).toBe(1000);
});