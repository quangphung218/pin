import {
  Tag,
  Attributes,
  State,
  Operation,
  Event,
  Gesture
} from "@quangphung218/pin";
import * as PinModule from "@quangphung218/pin";

// Tag
metadata(Metadata.TAG, () => {
  when("Tag imported", () => {
    then("Tag is defined", () => {
      expect(Tag).toBeDefined();
    });
  });
});

// Attributes
metadata(Metadata.ATTRIBUTES, () => {
  and("Attribute imported", () => {
    then("Attributes is defined", () => {
      expect(Attributes).toBeDefined();
    });

    when("Attributes is defined", () => {
      then("Attributes is an object", () => {
        expect(typeof Attributes).toBe("object");
      });

      then("Attributes.VISIBILITY and State.VISIBILITY exists", () => {
        expect((Attributes as any).VISIBILITY).toBe("visibility");
        expect((State as any).VISIBILITY).toBe("visibility");
      });

      then("Attributes.STATUS and State.STATUS exists", () => {
        expect((Attributes as any).STATUS).toBe("status");
        expect((State as any).STATUS).toBe("status");
      });
    });
  });
});

// State
metadata(Metadata.STATE, () => {
  and("State imported", () => {
    then("State is defined", () => {
      expect(State).toBeDefined();
    });

    when("State is defined", () => {
      then("State is an object", () => {
        expect(typeof State).toBe("object");
      });
    });
  });

  and("Visibility imported", () => {
    then("Visibility exists", () => {
      expect((PinModule as any).Visibility).toBeDefined();
    });

    then("Visibility.VISIBLE exists", () => {
      expect((PinModule as any).Visibility.VISIBLE).toBe("visible");
    });

    then("Visibility.HIDDEN exists", () => {
      expect((PinModule as any).Visibility.HIDDEN).toBe("hidden");
    });
  });

  and("Status imported", () => {
    then("Status exists", () => {
      expect((PinModule as any).Status).toBeDefined();
    });

    then("Status.PINNED exists", () => {
      expect((PinModule as any).Status.PINNED).toBe("pinned");
    });

    then("Status.UNPINNED exists", () => {
      expect((PinModule as any).Status.UNPINNED).toBe("unpinned");
    });
  });
});

// Operation
metadata(Metadata.OPERATION, () => {
  and("Operation imported", () => {
    then("Operation is defined", () => {
      expect(Operation).toBeDefined();
    });

    when("Operation is defined", () => {
      then("Operation is an object", () => {
        expect(typeof Operation).toBe("object");
      });

      then("Operation.HIDE exists", () => {
        expect((Operation as any).HIDE).toBe("hide");
      });

      then("Operation.SHOW exists", () => {
        expect((Operation as any).SHOW).toBe("show");
      });

      then("Operation.PIN exists", () => {
        expect((Operation as any).PIN).toBe("pin");
      });

      then("Operation.UNPIN exists", () => {
        expect((Operation as any).UNPIN).toBe("unpin");
      });

      then("Operation.TOGGLE exists", () => {
        expect((Operation as any).TOGGLE).toBe("toggle");
      });
    });
  });
});

// Event
metadata(Metadata.EVENT, () => {
  and("Event imported", () => {
    then("Event is defined", () => {
      expect(Event).toBeDefined();
    });

    when("Event is defined", () => {
      then("Event is an object", () => {
        expect(typeof Event).toBe("object");
      });

      then("Event.ON_HIDE exists", () => {
        expect((Event as any).ON_HIDE).toBe("onhide");
      });

      then("Event.ON_SHOW exists", () => {
        expect((Event as any).ON_SHOW).toBe("onshow");
      });

      then("Event.ON_PIN exists", () => {
        expect((Event as any).ON_PIN).toBe("onpin");
      });

      then("Event.ON_UNPIN exists", () => {
        expect((Event as any).ON_UNPIN).toBe("onunpin");
      });
    });
  });
});

// Gesture
metadata(Metadata.GESTURE, () => {
  and("Gesture imported", () => {
    then("Gesture is defined", () => {
      expect(Gesture).toBeDefined();
    });

    when("Gesture is defined", () => {
      then("Gesture is an object", () => {
        expect(typeof Gesture).toBe("object");
      });

      then("Gesture.CLICK exists", () => {
        expect((Gesture as any).CLICK).toBe("click");
      });
    });
  });
});
