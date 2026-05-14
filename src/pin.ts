/**
 * @module Pin
 */

// Base Component
import { Component, Template } from "@scalable.software/component";
import { type Configuration } from "@scalable.software/component";

// Component Metadata
import {
  Tag,
  CSS,
  Attributes,
  Event as PinEvent,
  Visibility,
  Status,
  Gesture
} from "./pin.meta.js";
import { Validate } from "./pin.validation.js";

/**
 * Optional Configuration: required for components with custom layout and style
 * @category Configuration
 */
export const configuration: Configuration = {
  url: import.meta.url,
  template: {
    id: Tag
  },
  css: {
    name: CSS
  }
} as const;

/**
 * @category Component
 */
export class Pin extends Component {
  /**
   * The tag name of the component
   * @category Configuration
   */
  public static get Tag() {
    return Tag;
  }

  /**
   * Only attributes defined the Attributes object will be observed in DOM
   * @category State
   */
  public static get Attributes(): Attributes {
    return Attributes;
  }

  /**
   * Helper function to load the component template into DOM
   * @category Utility
   */
  public static Template = new Template(import.meta.url);

  /**
   * Cache element references to improve performance
   * @category State
   * @hidden
   */
  protected elements: {
    icon?: Element | null;
  } = {};

  /**
   * @category State
   * @hidden
   */
  private _visibility: Visibility = Visibility.VISIBLE;

  /**
   * @category State
   * @hidden
   */
  private _status: Status = Status.UNPINNED;

  /**
   * @category Events
   * @hidden
   */
  private _onhide: EventListener | null = null;

  /**
   * @category Events
   * @hidden
   */
  private _onshow: EventListener | null = null;

  /**
   * @category Events
   * @hidden
   */
  private _onpin: EventListener | null = null;

  /**
   * @category Events
   * @hidden
   */
  private _onunpin: EventListener | null = null;

  /**
   * @hidden
   */
  constructor() {
    super(configuration);
  }

  /**
   * List operations to perform for selected attributes being observed in the DOM.
   * @category Configuration
   * @hidden
   */
  protected _attributeHandlers = {
    [Attributes.VISIBILITY]: (value: Visibility) => (this.visibility = value),
    [Attributes.STATUS]: (value: Status | null) =>
      value == null
        ? this.setAttribute(Attributes.STATUS, this._status)
        : (this.status = value)
  };

  /**
   * Cache element references to improve performance
   * @category Configuration
   * @hidden
   */
  protected _cache = () => {
    this.elements.icon = this.root.querySelector(".icon");
  };

  /**
   * Initialize component attributes with default values
   * @category Configuration
   * @hidden
   */
  protected _initialize = () => {
    !this.hasAttribute(Attributes.STATUS) &&
      this.setAttribute(Attributes.STATUS, this._status);
  };

  /**
   * @category State
   */
  public get visibility() {
    return this._visibility;
  }

  /**
   * @category State
   */
  public get status() {
    return this._status;
  }

  /**
   * @category State
   */
  public set status(value: Status) {
    Validate.status(value);

    const previous = this._status;
    if (value === this._status) return;

    this._status = value;
    this.setAttribute(Attributes.STATUS, value);

    previous === Status.UNPINNED &&
      value === Status.PINNED &&
      this._dispatchEvent(PinEvent.ON_PIN, {
        detail: { status: value }
      });
    previous === Status.PINNED &&
      value === Status.UNPINNED &&
      this._dispatchEvent(PinEvent.ON_UNPIN, {
        detail: { status: value }
      });
  }

  /**
   * @category State
   */
  public set visibility(value: Visibility | null | undefined) {
    value = value ?? Visibility.VISIBLE;
    Validate.visibility(value);

    const previous = this._visibility;
    if (value === this._visibility) return;

    this._visibility = value;
    value === Visibility.VISIBLE
      ? this.removeAttribute(Attributes.VISIBILITY)
      : this.setAttribute(Attributes.VISIBILITY, value);

    previous === Visibility.VISIBLE &&
      value === Visibility.HIDDEN &&
      this._dispatchEvent(PinEvent.ON_HIDE, {
        detail: { visibility: value }
      });
    previous === Visibility.HIDDEN &&
      value === Visibility.VISIBLE &&
      this._dispatchEvent(PinEvent.ON_SHOW, {
        detail: { visibility: value }
      });
  }

  /**
   * @category Operations
   */
  public hide = () => {
    this.visibility = Visibility.HIDDEN;
  };

  /**
   * @category Operations
   */
  public show = () => {
    this.visibility = Visibility.VISIBLE;
  };

  /**
   * @category Operations
   */
  public pin = () => {
    this.status = Status.PINNED;
  };

  /**
   * @category Operations
   */
  public unpin = () => {
    this.status = Status.UNPINNED;
  };

  /**
   * @category Operations
   */
  public toggle = () => {
    this.status === Status.PINNED ? this.unpin() : this.pin();
  };

  /**
   * @category Operations
   * @hidden
   */
  private _handleClick = () => {
    this.toggle();
  };

  /**
   * @category Events
   */
  public set onhide(listener: EventListener | null) {
    this._onhide &&
      this.removeEventListener(PinEvent.ON_HIDE, this._onhide);

    this._onhide = listener;
    this._onhide && this.addEventListener(PinEvent.ON_HIDE, this._onhide);
  }

  /**
   * @category Events
   */
  public set onshow(listener: EventListener | null) {
    this._onshow &&
      this.removeEventListener(PinEvent.ON_SHOW, this._onshow);

    this._onshow = listener;
    this._onshow && this.addEventListener(PinEvent.ON_SHOW, this._onshow);
  }

  /**
   * @category Events
   */
  public set onpin(listener: EventListener | null) {
    this._onpin &&
      this.removeEventListener(PinEvent.ON_PIN, this._onpin);

    this._onpin = listener;
    this._onpin && this.addEventListener(PinEvent.ON_PIN, this._onpin);
  }

  /**
   * @category Events
   */
  public set onunpin(listener: EventListener | null) {
    this._onunpin &&
      this.removeEventListener(PinEvent.ON_UNPIN, this._onunpin);

    this._onunpin = listener;
    this._onunpin && this.addEventListener(PinEvent.ON_UNPIN, this._onunpin);
  }

  /**
   * Called by the connectedCallback prototypical method
   * @category Configuration
   * @hidden
   */
  protected _addEventListeners = () => {
    this.elements.icon?.addEventListener(Gesture.CLICK, this._handleClick);
  };

  /**
   * Called by the disconnectedCallback prototypical method
   * @category Configuration
   * @hidden
   */
  protected _removeEventListeners = () => {
    this.elements.icon?.removeEventListener(Gesture.CLICK, this._handleClick);
  };
}
