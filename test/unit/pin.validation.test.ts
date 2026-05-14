import * as PinModule from "@quangphung218/pin";

validation("visibility", () => {
  then("Validate.visibility static method exists", () => {
    expect(typeof (PinModule as any).Validate?.visibility).toBe("function");
  });
});
