import * as PinModule from "@quangphung218/pin";

validation("visibility", () => {
  then("Validate.visibility static method exists", () => {
    expect(typeof (PinModule as any).Validate?.visibility).toBe("function");
  });

  then("Validate.visibility(value) accepts Visibility.VISIBLE", () => {
    expect(() =>
      (PinModule as any).Validate.visibility((PinModule as any).Visibility.VISIBLE)
    ).not.toThrow();
  });

  then("Validate.visibility(value) accepts Visibility.HIDDEN", () => {
    expect(() =>
      (PinModule as any).Validate.visibility((PinModule as any).Visibility.HIDDEN)
    ).not.toThrow();
  });
});
