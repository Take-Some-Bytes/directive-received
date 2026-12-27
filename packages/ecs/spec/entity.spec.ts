import Entity from "../src/entity.ts";
import EcsWorld from "../src/world.ts";

describe("The Entity#equals method", () => {
  it("returns true for entities with same index and version", () => {
    const world = new EcsWorld();
    const e1 = Entity.fromIndex(1, world);
    const e2 = Entity.fromIndex(1, world);

    expect(e1.equals(e2)).toBeTrue();
  });
});
