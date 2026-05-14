/**
 * @module Pin
 */

import { Visibility, Status } from "./pin.meta.js";

/**
 * @category Validation
 */
export class Validate {
  /**
   * @category Validation
   */
  public static visibility = (value: unknown) => {
    if (Object.values(Visibility).includes(value as Visibility)) return;

    throw new Error(`Invalid visibility value: ${value}`);
  };

  /**
   * @category Validation
   */
  public static status = (value: unknown) => {
    if (value === Status.PINNED) return;

    throw new Error(`Invalid status value: ${value}`);
  };
}
