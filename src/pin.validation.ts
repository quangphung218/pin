/**
 * @module Pin
 */

/**
 * @category Validation
 */
export class Validate {
  /**
   * @category Validation
   */
  public static visibility = (value: unknown) => {
    throw new Error(`Invalid visibility value: ${value}`);
  };
}
