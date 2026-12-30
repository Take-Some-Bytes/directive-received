import EcsWorld, { EcsComponent } from "../src/world.ts";

function createPositionClass() {
  return class Position extends EcsComponent {
    public value: [number, number];

    constructor(x: number = 0, y: number = 0) {
      super();

      this.value = [x, y];
    }
  };
}

/**
 * Specs note: the Entity class has convenience methods for each component
 * operation method on the EcsWorld class. Specifically:
 *  - Entity#has calls EcsWorld#hasComponent
 *  - Entity#get calls EcsWorld#getComponent
 *  - Entity#add calls EcsWorld#addComponent
 * Since the convenience methods are simple wrappers around their respective
 * methods on EcsWorld, they are tested as well in the below specs.
 */

describe("The EcsWorld#hasComponent method", () => {
  it("returns false if a given entity does not have a given component", () => {
    const Position = createPositionClass();
    const world = new EcsWorld();
    const entity = world.entity();

    world.component(Position);

    expect(world.hasComponent(Position, entity)).toBeFalse();
    expect(entity.has(Position)).toBeFalse();
  });

  it("returns true if a given entity has a given component", () => {
    const Position = createPositionClass();
    const world = new EcsWorld();
    const entity = world.entity();

    world.component(Position);
    entity.add(new Position());

    expect(world.hasComponent(Position, entity)).toBeTrue();
    expect(entity.has(Position)).toBeTrue();
  });
});
