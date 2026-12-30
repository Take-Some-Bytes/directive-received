import { EcsComponent } from "ecs";
import { Vector2d } from "math";

export default class Position2d extends EcsComponent {
  public value: Vector2d;

  constructor(value: Vector2d);
  constructor(x: number, y: number);
  constructor(valueOrX: Vector2d | number, y?: number) {
    super();

    if (valueOrX instanceof Vector2d) this.value = valueOrX;
    else if (typeof y === "number") this.value = new Vector2d(valueOrX, y);
    // shouldn't ever happen
    else throw new TypeError();
  }
}
