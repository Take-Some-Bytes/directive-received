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

describe("The EcsWorld#hasComponent method", () => {
  it("returns false if a given entity does not have a given component", () => {
    const Position = createPositionClass();
    const world = new EcsWorld();
    const entity = world.entity();

    world.component(Position);

    expect(world.hasComponent(Position, entity)).toBeFalse();
  });

  it("returns true if a given entity has a given component", () => {
    const Position = createPositionClass();
    const world = new EcsWorld();
    const entity = world.entity();

    world.component(Position);
    world.addComponent(Position, entity, new Position(1, 1));

    expect(world.hasComponent(Position, entity)).toBeTrue();
  });
});
