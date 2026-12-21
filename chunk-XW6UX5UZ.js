import {
  ViewPagesComponent
} from "./chunk-ZZJ2RAES.js";
import {
  AddPagesComponent
} from "./chunk-S2QGDMXU.js";
import "./chunk-6DOR3SUB.js";
import "./chunk-IGGBULQR.js";
import "./chunk-OHII2KGK.js";
import "./chunk-DY2HW4QI.js";
import "./chunk-FKCMIFVA.js";
import "./chunk-ZI6B6CIB.js";
import "./chunk-FJE6ZYQW.js";
import "./chunk-PKJ6MXN6.js";
import "./chunk-SYLZXYBP.js";
import "./chunk-B2DIYPMG.js";
import "./chunk-R27AW4HN.js";
import "./chunk-URQIGUYL.js";
import "./chunk-C7OQWYJP.js";
import "./chunk-GHBUGYJD.js";
import "./chunk-T6JVIRAQ.js";
import "./chunk-WNCTIJMW.js";
import "./chunk-CMP73UMZ.js";
import "./chunk-OEBHA7XT.js";
import "./chunk-ESW2QSLC.js";
import "./chunk-ESUHZKMA.js";
import {
  StyleCardService
} from "./chunk-A7B5BSNY.js";
import "./chunk-NJX644NS.js";
import "./chunk-JJJYABXP.js";
import "./chunk-BNQT6QXW.js";
import "./chunk-DXNUXWZU.js";
import "./chunk-QND7YZH7.js";
import "./chunk-24O66CPM.js";
import "./chunk-TCATXXM5.js";
import "./chunk-DUMMSYML.js";
import "./chunk-YHFWGUTN.js";
import "./chunk-JDUGHUDT.js";
import "./chunk-Z64DPJXP.js";
import "./chunk-JFBTM4UU.js";
import "./chunk-MTB7LZVE.js";
import "./chunk-KO665D2U.js";
import "./chunk-6KV3MB2F.js";
import "./chunk-GEWU2V6V.js";
import "./chunk-DGJRJY7O.js";
import "./chunk-QRQ5OLUX.js";
import "./chunk-3SNUSH6C.js";
import "./chunk-PYECXSJN.js";
import "./chunk-GBQBZ45V.js";
import "./chunk-LKYV3FLH.js";
import "./chunk-AZB77QH3.js";
import "./chunk-NJZR7D2J.js";
import "./chunk-4HLUKELE.js";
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
} from "./chunk-SRLJJNDG.js";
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
//# sourceMappingURL=chunk-XW6UX5UZ.js.map
