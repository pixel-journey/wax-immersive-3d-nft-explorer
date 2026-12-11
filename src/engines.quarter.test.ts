import { describe, expect, it } from "vitest";
import { demoPixelJourneyScene, isQuarterRing } from "./engines";

describe("isQuarterRing", () => {
  it("places four cards at 0, 90, 180, and 270 with depth 260", () => {
    const scene = demoPixelJourneyScene();
    expect(scene.cards.map((c) => c.orbitDegrees)).toEqual([0, 90, 180, 270]);
    expect(scene.radiusPx).toBe(260);
    expect(isQuarterRing(scene)).toBe(true);
  });
});
