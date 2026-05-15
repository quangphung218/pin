import { Template } from "@scalable.software/component";

import {
  Pin,
  Tag,
  CSS,
  Attributes,
  Event as PinEvent,
  Visibility
} from "@quangphung218/pin";
import * as PinModule from "@quangphung218/pin";

// Configuration
configuration(Configuration.TAG, () => {
  and("Pin imported", () => {
    then("Pin is defined", () => {
      expect(Pin).toBeDefined();
    });

    and("Pin is defined", () => {
      then("Pin.Tag static getter is defined", () => {
        expect(Pin.Tag).toBeDefined();
      });

      and("Pin.Tag static getter is defined", () => {
        then("Pin.Tag is Tag", () => {
          expect(Pin.Tag).toBe(Tag);
        });
      });
    });
  });
});

configuration(Configuration.ATTRIBUTES, () => {
  and("Pin imported", () => {
    then("Pin is defined", () => {
      expect(Pin).toBeDefined();
    });

    and("Pin is defined", () => {
      then("Pin.Attributes static getter is defined", () => {
        expect(Pin.Attributes).toBeDefined();
      });

      and("Pin.Attributes static getter is defined", () => {
        then("Pin.Attributes is Attributes", () => {
          expect(Pin.Attributes).toBe(Attributes);
        });
      });
    });
  });
});

// Utilities
utility(Utilities.TEMPLATE, () => {
  then("Pin.Template static property is defined", () => {
    expect(Pin.Template).toBeDefined();
  });

  and("Pin.Template static property is defined", () => {
    then("Pin.Template is a Template", () => {
      expect(Pin.Template).toBeInstanceOf(Template);
    });
  });
});

// Compositions
composition(Composition.TEMPLATE, () => {
  given("Pin is defined in custom element registry", () => {
    beforeEach(() => {
      define(Pin.Tag, Pin);
    });

    and("HTML Template is added to DOM", () => {
      let template: HTMLTemplateElement;
      beforeEach(async () => {
        template = (await Pin.Template.load(
          "pin.template.html"
        )) as HTMLTemplateElement;
      });
      afterEach(() => {
        remove(Pin.Tag);
      });

      then("template is defined", () => {
        expect(template).toBeDefined();
      });

      and("a new component is added to DOM", () => {
        let component: Pin;
        beforeEach(() => {
          component = add<Pin>(Pin.Tag);
        });
        afterEach(() => {
          component.remove();
        });

        then("component.root contents contains template contents", () => {
          expect(component.root.innerHTML).toContain(template.innerHTML);
        });

        then("pin.root contains div.icon", () => {
          expect(component.root.querySelector("div.icon")).not.toBeNull();
        });

        then("div.icon contains svg.unpinned", () => {
          expect(
            component.root.querySelector("div.icon svg.unpinned")
          ).not.toBeNull();
        });

        then("svg.unpinned uses the design viewBox", () => {
          const svg = component.root.querySelector(
            "div.icon svg.unpinned"
          ) as SVGElement;

          expect(svg.getAttribute("viewBox")).toBe("0 0 20 20");
        });

        then("svg.unpinned uses the design size attributes", () => {
          const svg = component.root.querySelector(
            "div.icon svg.unpinned"
          ) as SVGElement;

          expect(svg.getAttribute("height")).toBe("24px");
          expect(svg.getAttribute("width")).toBe("24px");
        });

        then("div.icon contains svg.pinned", () => {
          expect(
            component.root.querySelector("div.icon svg.pinned")
          ).not.toBeNull();
        });

        then("svg.pinned uses the design viewBox", () => {
          const svg = component.root.querySelector(
            "div.icon svg.pinned"
          ) as SVGElement;

          expect(svg.getAttribute("viewBox")).toBe("0 0 20 20");
        });

        then("svg.pinned uses the design size attributes", () => {
          const svg = component.root.querySelector(
            "div.icon svg.pinned"
          ) as SVGElement;

          expect(svg.getAttribute("height")).toBe("24px");
          expect(svg.getAttribute("width")).toBe("24px");
        });

        then("pin.elements.icon is a cached reference to the div with class icon", () => {
          expect((component as any).elements.icon).toBe(
            component.root.querySelector("div.icon")
          );
        });
      });
    });
  });
});

composition(Composition.CSS, () => {
  given("Pin is defined in custom element registry", () => {
    beforeEach(() => {
      define(Pin.Tag, Pin);
    });
    and("HTML Template is added to DOM", () => {
      beforeEach(async () => {
        await Pin.Template.load("pin.template.html");
      });
      afterEach(() => {
        remove(Pin.Tag);
      });

      and("a new component is added to DOM", () => {
        let component: Pin;
        beforeEach(() => {
          component = add<Pin>(Pin.Tag);
        });
        afterEach(() => {
          component.remove();
        });

        then("component.root contents contains a link to stylesheet", () => {
          expect(component.root.innerHTML).toContain("stylesheet");
        });

        and("component.root contents contains a link to stylesheet", () => {
          then("the stylesheet file's name is correct", () => {
            expect(component.root.innerHTML).toContain(CSS);
          });
        });
      });
    });
  });
});

// State
state("visibility", () => {
  given("Pin is defined in custom element registry", () => {
    beforeEach(() => {
      define(Pin.Tag, Pin);
    });

    and("HTML Template is added to DOM", () => {
      beforeEach(async () => {
        await Pin.Template.load("pin.template.html");
      });
      afterEach(() => {
        remove(Pin.Tag);
      });

      and("a new component is added to DOM", () => {
        let component: Pin;
        beforeEach(() => {
          component = add<Pin>(Pin.Tag);
        });
        afterEach(() => {
          component.remove();
        });

        then("pin.visibility getter exists", () => {
          expect(
            Object.getOwnPropertyDescriptor(
              Object.getPrototypeOf(component),
              "visibility"
            )?.get
          ).toBeDefined();
        });

        then("pin.visibility getter returns Visibility.VISIBLE", () => {
          expect((component as any).visibility).toBe(Visibility.VISIBLE);
        });

        then("pin.visibility setter exists", () => {
          expect(hasSetter(component, "visibility")).toBeTrue();
        });

        then("set pin.visibility to Visibility.HIDDEN updates state", () => {
          (component as any).visibility = Visibility.HIDDEN;

          expect((component as any).visibility).toBe(Visibility.HIDDEN);
        });

        then("set pin.visibility to null updates state to Visibility.VISIBLE", () => {
          (component as any).visibility = Visibility.HIDDEN;
          (component as any).visibility = null;

          expect((component as any).visibility).toBe(Visibility.VISIBLE);
        });

        then("set pin.visibility to Visibility.HIDDEN updates attribute", () => {
          (component as any).visibility = Visibility.HIDDEN;

          expect(component.getAttribute(Attributes.VISIBILITY)).toBe(
            Visibility.HIDDEN
          );
        });

        then("set visibility attribute to Visibility.HIDDEN updates state", () => {
          component.setAttribute(Attributes.VISIBILITY, Visibility.HIDDEN);

          expect((component as any).visibility).toBe(Visibility.HIDDEN);
        });

        then("set pin.visibility to invalid throws error", () => {
          expect(() => {
            (component as any).visibility = "invalid";
          }).toThrowError("Invalid visibility value: invalid");
        });
      });
    });
  });
});


state("status", () => {
  given("Pin is defined in custom element registry", () => {
    beforeEach(() => {
      define(Pin.Tag, Pin);
    });

    and("HTML Template is added to DOM", () => {
      beforeEach(async () => {
        await Pin.Template.load("pin.template.html");
      });
      afterEach(() => {
        remove(Pin.Tag);
      });

      and("a new component is added to DOM", () => {
        let component: Pin;
        beforeEach(() => {
          component = add<Pin>(Pin.Tag);
        });
        afterEach(() => {
          component.remove();
        });

        then("pin.status getter exists", () => {
          expect(
            Object.getOwnPropertyDescriptor(
              Object.getPrototypeOf(component),
              "status"
            )?.get
          ).toBeDefined();
        });

        then("pin.status getter returns Status.UNPINNED", () => {
          expect((component as any).status).toBe((PinModule as any).Status.UNPINNED);
        });

        then("status attribute exists", () => {
          expect(component.hasAttribute((PinModule as any).Attributes.STATUS)).toBeTrue();
        });

        then("status attribute is Status.UNPINNED", () => {
          expect(component.getAttribute((PinModule as any).Attributes.STATUS)).toBe(
            (PinModule as any).Status.UNPINNED
          );
        });

        then("remove status attribute restores Status.UNPINNED attribute", () => {
          component.removeAttribute((PinModule as any).Attributes.STATUS);

          expect(component.getAttribute((PinModule as any).Attributes.STATUS)).toBe(
            (PinModule as any).Status.UNPINNED
          );
        });

        then("remove status attribute when pin.status is Status.PINNED restores Status.PINNED attribute", () => {
          (component as any).status = (PinModule as any).Status.PINNED;
          component.removeAttribute((PinModule as any).Attributes.STATUS);

          expect((component as any).status).toBe((PinModule as any).Status.PINNED);
          expect(component.getAttribute((PinModule as any).Attributes.STATUS)).toBe(
            (PinModule as any).Status.PINNED
          );
        });

        then("pin.status setter exists", () => {
          expect(hasSetter(component, "status")).toBeTrue();
        });

        then("set pin.status to Status.PINNED updates state", () => {
          (component as any).status = (PinModule as any).Status.PINNED;

          expect((component as any).status).toBe((PinModule as any).Status.PINNED);
        });

        then("set pin.status to Status.PINNED updates attribute", () => {
          (component as any).status = (PinModule as any).Status.PINNED;

          expect(component.getAttribute((PinModule as any).Attributes.STATUS)).toBe(
            (PinModule as any).Status.PINNED
          );
        });

        then("set status attribute to Status.PINNED updates state", () => {
          component.setAttribute(
            (PinModule as any).Attributes.STATUS,
            (PinModule as any).Status.PINNED
          );

          expect((component as any).status).toBe((PinModule as any).Status.PINNED);
        });

        then("set pin.status to invalid throws error", () => {
          expect(() => {
            // @ts-expect-error status only accepts Status values
            component.status = "invalid";
          }).toThrowError("Invalid status value: invalid");
        });

        then("set pin.status to null throws error", () => {
          expect(() => {
            component.status = null;
          }).toThrowError("Invalid status value: null");
        });

        then("set pin.status to undefined throws error", () => {
          expect(() => {
            component.status = undefined;
          }).toThrowError("Invalid status value: undefined");
        });
      });
    });
  });
});

// Operation
operation("visibility", () => {
  given("Pin is defined in custom element registry", () => {
    beforeEach(() => {
      define(Pin.Tag, Pin);
    });

    and("HTML Template is added to DOM", () => {
      beforeEach(async () => {
        await Pin.Template.load("pin.template.html");
      });
      afterEach(() => {
        remove(Pin.Tag);
      });

      and("a new component is added to DOM", () => {
        let component: Pin;
        beforeEach(() => {
          component = add<Pin>(Pin.Tag);
        });
        afterEach(() => {
          component.remove();
        });

        then("pin.hide method exists", () => {
          expect(typeof (component as any).hide).toBe("function");
        });

        then("Invoke pin.hide sets pin.visibility to Visibility.HIDDEN", () => {
          (component as any).hide();

          expect((component as any).visibility).toBe(Visibility.HIDDEN);
        });

        then("pin.show method exists", () => {
          expect(typeof (component as any).show).toBe("function");
        });

        then("Invoke pin.show when pin.visibility is Visibility.HIDDEN sets pin.visibility to Visibility.VISIBLE", () => {
          (component as any).visibility = Visibility.HIDDEN;
          (component as any).show();

          expect((component as any).visibility).toBe(Visibility.VISIBLE);
        });
      });
    });
  });
});


operation("status", () => {
  given("Pin is defined in custom element registry", () => {
    beforeEach(() => {
      define(Pin.Tag, Pin);
    });

    and("HTML Template is added to DOM", () => {
      beforeEach(async () => {
        await Pin.Template.load("pin.template.html");
      });
      afterEach(() => {
        remove(Pin.Tag);
      });

      and("a new component is added to DOM", () => {
        let component: Pin;
        beforeEach(() => {
          component = add<Pin>(Pin.Tag);
        });
        afterEach(() => {
          component.remove();
        });

        then("pin.pin method exists", () => {
          expect(typeof (component as any).pin).toBe("function");
        });

        then("Invoke pin.pin sets pin.status to Status.PINNED", () => {
          (component as any).pin();

          expect((component as any).status).toBe((PinModule as any).Status.PINNED);
        });

        then("pin.unpin method exists", () => {
          expect(typeof (component as any).unpin).toBe("function");
        });

        then("Invoke pin.unpin when pin.status is Status.PINNED sets pin.status to Status.UNPINNED", () => {
          (component as any).status = (PinModule as any).Status.PINNED;
          (component as any).unpin();

          expect((component as any).status).toBe((PinModule as any).Status.UNPINNED);
        });

        then("pin.toggle method exists", () => {
          expect(typeof (component as any).toggle).toBe("function");
        });

        then("Invoke pin.toggle toggles pin.status from Status.UNPINNED to Status.PINNED and visa versa", () => {
          (component as any).toggle();
          expect((component as any).status).toBe((PinModule as any).Status.PINNED);

          (component as any).toggle();
          expect((component as any).status).toBe((PinModule as any).Status.UNPINNED);
        });
      });
    });
  });
});

// Event
events("visibility", () => {
  given("Pin is defined in custom element registry", () => {
    beforeEach(() => {
      define(Pin.Tag, Pin);
    });

    and("HTML Template is added to DOM", () => {
      beforeEach(async () => {
        await Pin.Template.load("pin.template.html");
      });
      afterEach(() => {
        remove(Pin.Tag);
      });

      and("a new component is added to DOM", () => {
        let component: Pin;
        beforeEach(() => {
          component = add<Pin>(Pin.Tag);
        });
        afterEach(() => {
          component.remove();
        });

        then("pin.onhide setter exists", () => {
          expect(hasSetter(component, "onhide")).toBeTrue();
        });

        then("pin.onhide listener is called when pin.visibility changes from Visibility.VISIBLE to Visibility.HIDDEN", () => {
          let called = false;
          (component as any).onhide = () => (called = true);

          (component as any).visibility = Visibility.HIDDEN;

          expect(called).toBeTrue();
        });

        then("When pin.onhide listener is called then it is called with { detail: { visibility: Visibility.HIDDEN } }", () => {
          let detail: any;
          (component as any).onhide = (event: CustomEvent) => {
            detail = event.detail;
          };

          (component as any).visibility = Visibility.HIDDEN;

          expect(detail).toEqual({ visibility: Visibility.HIDDEN });
        });

        then("pin.onshow setter exists", () => {
          expect(hasSetter(component, "onshow")).toBeTrue();
        });

        then("pin.onshow listener is called when pin.visibility changes from Visibility.HIDDEN to Visibility.VISIBLE", () => {
          let called = false;
          (component as any).visibility = Visibility.HIDDEN;
          (component as any).onshow = () => (called = true);

          (component as any).visibility = Visibility.VISIBLE;

          expect(called).toBeTrue();
        });

        then("When pin.onshow listener is called then it is called with { detail: { visibility: Visibility.VISIBLE } }", () => {
          let detail: any;
          (component as any).visibility = Visibility.HIDDEN;
          (component as any).onshow = (event: CustomEvent) => {
            detail = event.detail;
          };

          (component as any).visibility = Visibility.VISIBLE;

          expect(detail).toEqual({ visibility: Visibility.VISIBLE });
        });
      });
    });
  });
});


events("status", () => {
  given("Pin is defined in custom element registry", () => {
    beforeEach(() => {
      define(Pin.Tag, Pin);
    });

    and("HTML Template is added to DOM", () => {
      beforeEach(async () => {
        await Pin.Template.load("pin.template.html");
      });
      afterEach(() => {
        remove(Pin.Tag);
      });

      and("a new component is added to DOM", () => {
        let component: Pin;
        beforeEach(() => {
          component = add<Pin>(Pin.Tag);
        });
        afterEach(() => {
          component.remove();
        });

        then("pin.onpin setter exists", () => {
          expect(hasSetter(component, "onpin")).toBeTrue();
        });

        then("pin.onpin listener is called when pin.status changes from Status.UNPINNED to Status.PINNED", () => {
          let called = false;
          (component as any).onpin = () => (called = true);

          (component as any).status = (PinModule as any).Status.PINNED;

          expect(called).toBeTrue();
        });

        then("When pin.onpin listener is called then it is called with { detail: { status: Status.PINNED } }", () => {
          let detail: any;
          (component as any).onpin = (event: CustomEvent) => {
            detail = event.detail;
          };

          (component as any).status = (PinModule as any).Status.PINNED;

          expect(detail).toEqual({ status: (PinModule as any).Status.PINNED });
        });

        then("pin.onunpin setter exists", () => {
          expect(hasSetter(component, "onunpin")).toBeTrue();
        });

        then("pin.onunpin listener is called when pin.status changes from Status.PINNED to Status.UNPINNED", () => {
          let called = false;
          (component as any).status = (PinModule as any).Status.PINNED;
          (component as any).onunpin = () => (called = true);

          (component as any).status = (PinModule as any).Status.UNPINNED;

          expect(called).toBeTrue();
        });

        then("When pin.onunpin listener is called then it is called with { detail: { status: Status.UNPINNED } }", () => {
          let detail: any;
          (component as any).status = (PinModule as any).Status.PINNED;
          (component as any).onunpin = (event: CustomEvent) => {
            detail = event.detail;
          };

          (component as any).status = (PinModule as any).Status.UNPINNED;

          expect(detail).toEqual({ status: (PinModule as any).Status.UNPINNED });
        });
      });
    });
  });
});

// Gesture

gesture("click", () => {
  given("Pin is defined in custom element registry", () => {
    beforeEach(() => {
      define(Pin.Tag, Pin);
    });

    and("HTML Template is added to DOM", () => {
      beforeEach(async () => {
        await Pin.Template.load("pin.template.html");
      });
      afterEach(() => {
        remove(Pin.Tag);
      });

      and("a new component is added to DOM", () => {
        let component: Pin;
        beforeEach(() => {
          component = add<Pin>(Pin.Tag);
        });
        afterEach(() => {
          component.remove();
        });

        then("Gesture.CLICK on div with class icon toggle pin.status from Status.UNPINNED to Status.PINNED and visa versa", () => {
          const icon = component.root.querySelector("div.icon") as HTMLElement;

          icon.click();
          expect((component as any).status).toBe((PinModule as any).Status.PINNED);

          icon.click();
          expect((component as any).status).toBe((PinModule as any).Status.UNPINNED);
        });
      });
    });
  });
});
