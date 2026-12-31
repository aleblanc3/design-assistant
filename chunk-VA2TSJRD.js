import {
  UserSettingsService
} from "./chunk-KQXJ2ZPF.js";
import {
  BaseIcon
} from "./chunk-YLLXVVEN.js";
import {
  Component,
  Injectable,
  inject,
  setClassMetadata,
  signal,
  ɵɵInheritDefinitionFeature,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdomElement,
  ɵɵgetInheritedFactory,
  ɵɵnamespaceSVG
} from "./chunk-V5R3BEOE.js";

// src/app/services/style-card.service.ts
var StyleCardService = class _StyleCardService {
  settingsService = inject(UserSettingsService);
  /** Naming convention: f = flat, i = interactive, a = active, i = light mode, d = dark mode */
  /** Border radius (flat, interactive & active) */
  fiaClasses = signal("border-round ", ...ngDevMode ? [{ debugName: "fiaClasses" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Border width, border colour and bg colour (flat & interactive) */
  fiClasses = signal("border-1 ", ...ngDevMode ? [{ debugName: "fiClasses" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Shadow, hover shadow, hover border colour, cursor (interactive, active) */
  iaClasses = signal("shadow-1 hover:shadow-3 hover:border-primary cursor-pointer ", ...ngDevMode ? [{ debugName: "iaClasses" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Light mode: Hover bg colour (interactive) */
  ilClasses = signal("hover:surface-50 ", ...ngDevMode ? [{ debugName: "ilClasses" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Dark mode: Hover bg colour (interactive) */
  idClasses = signal("hover:surface-50 ", ...ngDevMode ? [{ debugName: "idClasses" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Light mode: Border width, border colour, bg colour, and hover bg colour (active) */
  alClasses = signal("border-2 border-primary bg-primary-50 hover:bg-primary-100 ", ...ngDevMode ? [{ debugName: "alClasses" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Dark mode: Border width, border colour, bg colour, and hover bg colour (active) */
  adClasses = signal("border-2 border-primary bg-primary-900 hover:bg-primary-800 ", ...ngDevMode ? [{ debugName: "adClasses" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Custom or default background for non-active cards */
  bgClass(customBG) {
    return customBG ? customBG + " " : "surface-card ";
  }
  /** Custom or default border colour for non-active cards */
  borderClass(customBorder) {
    return customBorder ? customBorder + " " : "surface-border ";
  }
  /** Custom class or empty string */
  customClass(customClass) {
    return customClass ? customClass + " " : "";
  }
  /** Parameters are set to false by default so static cards can be displayed without adding anything
   *
   ** interactive - set to true for clickable cards
   ** active - set to true for currently active card (for example, phase, active project)
   ** noPadding - set to true if you need to use custom padding for your card
   ** customBG - set to a background class if you need to override the default background colour (does not affect hover colour)
   ** customBorder - set to a border colour class if you need to override the default border colour (does not affect active or hover colour)
   ** customClass - any other class you want to add
   */
  cardStyles(interactive = false, active = false, noPadding = false, customBG, customBorder, customClass) {
    const isDark = this.settingsService.darkMode();
    const padding = noPadding ? "w-full min-w-min" : "p-4 w-full min-w-min";
    if (active)
      return this.fiaClasses() + this.iaClasses() + (isDark ? this.adClasses() : this.alClasses()) + padding;
    if (interactive)
      return this.fiaClasses() + this.fiClasses() + this.iaClasses() + this.bgClass(customBG) + this.borderClass(customBorder) + this.customClass(customClass) + (isDark ? this.idClasses() : this.ilClasses()) + padding;
    else
      return this.fiaClasses() + this.fiClasses() + this.bgClass(customBG) + this.borderClass(customBorder) + this.customClass(customClass) + padding;
  }
  static \u0275fac = function StyleCardService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StyleCardService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _StyleCardService, factory: _StyleCardService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StyleCardService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// node_modules/primeng/fesm2022/primeng-icons-chevronleft.mjs
var _c0 = ["data-p-icon", "chevron-left"];
var ChevronLeftIcon = class _ChevronLeftIcon extends BaseIcon {
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275ChevronLeftIcon_BaseFactory;
    return function ChevronLeftIcon_Factory(__ngFactoryType__) {
      return (\u0275ChevronLeftIcon_BaseFactory || (\u0275ChevronLeftIcon_BaseFactory = \u0275\u0275getInheritedFactory(_ChevronLeftIcon)))(__ngFactoryType__ || _ChevronLeftIcon);
    };
  })();
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _ChevronLeftIcon,
    selectors: [["", "data-p-icon", "chevron-left"]],
    features: [\u0275\u0275InheritDefinitionFeature],
    attrs: _c0,
    decls: 1,
    vars: 0,
    consts: [["d", "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z", "fill", "currentColor"]],
    template: function ChevronLeftIcon_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275domElement(0, "path", 0);
      }
    },
    encapsulation: 2
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ChevronLeftIcon, [{
    type: Component,
    args: [{
      selector: '[data-p-icon="chevron-left"]',
      standalone: true,
      template: `
        <svg:path
            d="M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z"
            fill="currentColor"
        />
    `
    }]
  }], null, null);
})();

export {
  ChevronLeftIcon,
  StyleCardService
};
//# sourceMappingURL=chunk-VA2TSJRD.js.map
