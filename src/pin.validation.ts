/**
 * @module Pin
 */

import { Visibility } from "./pin.meta.js";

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
}
