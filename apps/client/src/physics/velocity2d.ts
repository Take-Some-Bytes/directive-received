import { EcsComponent } from "ecs";
import { Vector2d } from "math";

export default class Velocity2d extends EcsComponent {
  public value: Vector2d;

  constructor();
  constructor(initial: Vector2d);
  constructor(initial: Vector2d = Vector2d.zero()) {
    super();

    this.value = initial;
  }
}
