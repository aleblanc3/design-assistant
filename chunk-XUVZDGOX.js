import {
  ViewPagesComponent
} from "./chunk-SBC6GPIU.js";
import {
  AddPagesComponent
} from "./chunk-PDT4MIA4.js";
import "./chunk-4HCQX72D.js";
import "./chunk-ZO5UXGRT.js";
import "./chunk-3IRNQHS2.js";
import "./chunk-IKTMZO5Q.js";
import "./chunk-K4YPQZQ4.js";
import "./chunk-SB467JY6.js";
import "./chunk-ME76SRN7.js";
import "./chunk-B4MROB5E.js";
import "./chunk-Q2OK654I.js";
import "./chunk-55XGG6SF.js";
import "./chunk-NC6HJOMP.js";
import "./chunk-UVB7B2ZR.js";
import "./chunk-LNYEUFEL.js";
import "./chunk-KSTOCXOM.js";
import "./chunk-UEVTLSVL.js";
import "./chunk-3O7UDVD7.js";
import "./chunk-Z3KIX3OA.js";
import "./chunk-I2VEQW6B.js";
import "./chunk-C2WODGVF.js";
import "./chunk-RZZ5MBTQ.js";
import {
  StyleCardService
} from "./chunk-SZ22CHND.js";
import "./chunk-NJX644NS.js";
import "./chunk-JJBKSV3Q.js";
import "./chunk-P24AQTOE.js";
import "./chunk-KCINOROC.js";
import "./chunk-YBN46YVK.js";
import "./chunk-BSUBD62Z.js";
import "./chunk-DQM4QMFT.js";
import "./chunk-6CYGG3UW.js";
import "./chunk-2FGDQQZS.js";
import "./chunk-T3XSFFZM.js";
import "./chunk-OBFKHDQX.js";
import "./chunk-JFBTM4UU.js";
import "./chunk-6EH2IX2O.js";
import "./chunk-6DK22TVV.js";
import "./chunk-V3NT5UZ3.js";
import "./chunk-GDNMI2HN.js";
import "./chunk-D4SJ7PW3.js";
import "./chunk-QRQ5OLUX.js";
import "./chunk-Z44LNE52.js";
import "./chunk-H35PACEN.js";
import "./chunk-772NBEEC.js";
import "./chunk-ZZVBVSHY.js";
import "./chunk-N7HZJP7E.js";
import "./chunk-A3VPUI3Z.js";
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
} from "./chunk-J3UALXNS.js";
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
//# sourceMappingURL=chunk-XUVZDGOX.js.map
