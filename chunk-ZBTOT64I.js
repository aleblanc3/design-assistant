import {
  ViewPagesComponent
} from "./chunk-VIO7HDVC.js";
import {
  AddPagesComponent
} from "./chunk-H3ZHXAUU.js";
import "./chunk-Z4CYRPBK.js";
import "./chunk-HSFPBN2O.js";
import "./chunk-F3BCOIXB.js";
import "./chunk-PF3I6SYD.js";
import "./chunk-VWWSBFKA.js";
import "./chunk-DAGC44Z7.js";
import "./chunk-3WTFFPBC.js";
import "./chunk-S7YTJRWH.js";
import "./chunk-B6GBTXOY.js";
import "./chunk-UNNKX7HP.js";
import "./chunk-7W5SZNQL.js";
import "./chunk-XY44XDZC.js";
import "./chunk-GYONK2OV.js";
import "./chunk-7KAYO6Y5.js";
import "./chunk-G3K7COLM.js";
import "./chunk-WJ2V4XGS.js";
import "./chunk-7YOMSL3I.js";
import "./chunk-6FNEBULD.js";
import "./chunk-3TL3IUWL.js";
import {
  StyleCardService
} from "./chunk-VA2TSJRD.js";
import "./chunk-NJX644NS.js";
import "./chunk-64Z3RJMD.js";
import "./chunk-KLPOHC5Z.js";
import "./chunk-R2ZB2QXR.js";
import "./chunk-OFUEDVGW.js";
import "./chunk-2TYYYYD6.js";
import "./chunk-G2BOCB3X.js";
import "./chunk-BLPXXQHT.js";
import "./chunk-ILIZOPWP.js";
import "./chunk-YGX2ORCQ.js";
import "./chunk-DSFFIND2.js";
import "./chunk-JFBTM4UU.js";
import "./chunk-KQUPUGBW.js";
import "./chunk-2ZCCZAZK.js";
import "./chunk-4G6AUWLH.js";
import "./chunk-AANV3EEF.js";
import "./chunk-EE6A7F6V.js";
import "./chunk-QRQ5OLUX.js";
import "./chunk-HWM2PXDI.js";
import "./chunk-TYYZY6IE.js";
import "./chunk-ROSQK2KC.js";
import "./chunk-WFNOYUXK.js";
import "./chunk-KQXJ2ZPF.js";
import "./chunk-YLLXVVEN.js";
import {
  ChangeDetectionStrategy,
  Component,
  TranslatePipe,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate2
} from "./chunk-V5R3BEOE.js";
import "./chunk-REL7BCH6.js";
import "./chunk-MAKYC2XG.js";
import "./chunk-ADVVAQGW.js";
import "./chunk-UAFUCDFP.js";
import "./chunk-UB5ECMBM.js";
import "./chunk-UDFBNEAG.js";
import "./chunk-YCXP4XZS.js";

// src/app/views/project/add-pages/add-pages.component.ts
var AddOrViewPagesComponent = class _AddOrViewPagesComponent {
  styleCardService = inject(StyleCardService);
  static \u0275fac = function AddOrViewPagesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AddOrViewPagesComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AddOrViewPagesComponent, selectors: [["aida-add-or-view-pages"]], decls: 12, vars: 13, consts: [["id", "wb-cont"], [1, "flex", "flex-column", "gap-3", "mb-2"]], template: function AddOrViewPagesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "h1", 0);
      \u0275\u0275text(1);
      \u0275\u0275pipe(2, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "p");
      \u0275\u0275text(4);
      \u0275\u0275pipe(5, "translate");
      \u0275\u0275pipe(6, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 1)(8, "div");
      \u0275\u0275element(9, "aida-add-pages");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "div");
      \u0275\u0275element(11, "aida-view-pages");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 7, "addPages._title"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(5, 9, "addPages.description"), "", \u0275\u0275pipeBind1(6, 11, "addPages.description2"));
      \u0275\u0275advance(4);
      \u0275\u0275classMap(ctx.styleCardService.cardStyles());
      \u0275\u0275advance(2);
      \u0275\u0275classMap(ctx.styleCardService.cardStyles());
    }
  }, dependencies: [AddPagesComponent, ViewPagesComponent, TranslatePipe], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AddOrViewPagesComponent, [{
    type: Component,
    args: [{ selector: "aida-add-or-view-pages", imports: [TranslatePipe, AddPagesComponent, ViewPagesComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `<h1 id="wb-cont">{{ 'addPages._title' | translate }}</h1>
<p>{{ 'addPages.description' | translate }}{{ 'addPages.description2' | translate }}</p>

<!--Content-->
<div class="flex flex-column gap-3 mb-2">
  <!--Row 1: Add pages-->
  <div [class]="styleCardService.cardStyles()">
    <aida-add-pages />
  </div>
  <!--Row 2: View pages-->
  <div [class]="styleCardService.cardStyles()">
    <aida-view-pages />
  </div>
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AddOrViewPagesComponent, { className: "AddOrViewPagesComponent", filePath: "src/app/views/project/add-pages/add-pages.component.ts", lineNumber: 16 });
})();
export {
  AddOrViewPagesComponent
};
//# sourceMappingURL=chunk-ZBTOT64I.js.map
