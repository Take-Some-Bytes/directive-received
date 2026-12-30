import EcsWorld, { EcsComponent } from "../src/world.ts";
import type Entity from "./entity.ts";

function createPositionClass() {
  return class Position extends EcsComponent {
    public value: [number, number];

    constructor(x: number = 0, y: number = 0) {
      super();

      this.value = [x, y];
    }
  };
}

function createInstances(): [
  ReturnType<typeof createPositionClass>,
  EcsWorld,
  Entity,
] {
  const Position = createPositionClass();
  const world = new EcsWorld();
  const entity = world.entity();

  world.component(Position);

  return [Position, world, entity];
}

describe("The EcsWorld#hasComponent method", () => {
  it("returns false if a given entity does not have a given component", () => {
    const [Position, world, entity] = createInstances();

    world.component(Position);

    expect(world.hasComponent(Position, entity)).toBeFalse();
  });

  it("returns true if a given entity has a given component", () => {
    const [Position, world, entity] = createInstances();

    world.component(Position);
    world.addComponent(Position, entity, new Position(1, 1));

    expect(world.hasComponent(Position, entity)).toBeTrue();
  });
});

describe("The EcsWorld#removeComponent method", () => {
  it("removes a given component's data from a given entity", () => {
    const [Position, world, entity] = createInstances();

    world.component(Position);
    world.addComponent(Position, entity, new Position(1, 1));

    world.removeComponent(Position, entity);

    expect(world.hasComponent(Position, entity)).toBeFalse();
  });

  it("returns true if removal is successful", () => {
    const [Position, world, entity] = createInstances();

    world.addComponent(Position, entity, new Position(1, 1));

    expect(world.removeComponent(Position, entity)).toBeTrue();
  });

  it("returns false if removal is unsuccessful", () => {
    const [Position, world, entity] = createInstances();

    expect(world.removeComponent(Position, entity)).toBeFalse();
  });
});
