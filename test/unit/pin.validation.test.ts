import * as PinModule from "@quangphung218/pin";

validation("visibility", () => {
  then("Validate.visibility static method exists", () => {
    expect(typeof (PinModule as any).Validate?.visibility).toBe("function");
  });

validation("status", () => {
  then("Validate.status static method exists", () => {
    expect(typeof (PinModule as any).Validate?.status).toBe("function");
  });

  then("Validate.status(value) accepts Status.PINNED", () => {
    expect(() =>
      (PinModule as any).Validate.status((PinModule as any).Status.PINNED)
    ).not.toThrow();
  });

  then("Validate.status(value) accepts Status.UNPINNED", () => {
    expect(() =>
      (PinModule as any).Validate.status((PinModule as any).Status.UNPINNED)
    ).not.toThrow();
  });

  then("Validate.status(value) throws error if value is invalid", () => {
    expect(() => (PinModule as any).Validate.status("invalid")).toThrowError(
      "Invalid status value: invalid"
    );
  });

  then("Validate.status(value) throws error if value is null", () => {
    expect(() => (PinModule as any).Validate.status(null)).toThrowError(
      "Invalid status value: null"
    );
  });

  then("Validate.status(value) throws error if value is undefined", () => {
    expect(() => (PinModule as any).Validate.status(undefined)).toThrowError(
      "Invalid status value: undefined"
    );
  });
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

  then("Validate.visibility(value) throws error if value is invalid", () => {
    expect(() => (PinModule as any).Validate.visibility("invalid")).toThrowError(
      "Invalid visibility value: invalid"
    );
  });
});
