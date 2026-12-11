import {
  AddPagesComponent
} from "./chunk-4GEQTR4L.js";
import "./chunk-ZUK342NC.js";
import "./chunk-AK6HRESO.js";
import "./chunk-EYCKOOGM.js";
import "./chunk-RKGUFQC5.js";
import {
  ViewPagesComponent
} from "./chunk-BD42W2ON.js";
import "./chunk-G7AHB3UP.js";
import "./chunk-ZPBYFK2Y.js";
import "./chunk-H4PFUPBK.js";
import {
  StyleCardService
} from "./chunk-JCNOHKLM.js";
import "./chunk-P4NQSO4R.js";
import "./chunk-DGZL4USQ.js";
import "./chunk-KOD3PBS3.js";
import "./chunk-OWOF47O6.js";
import "./chunk-TPINBSFE.js";
import "./chunk-IVG3SHRE.js";
import "./chunk-B7532HVH.js";
import "./chunk-5CX5AAUU.js";
import "./chunk-WLATMXER.js";
import "./chunk-43JAEENR.js";
import "./chunk-OHKJZF2S.js";
import "./chunk-NHLCDYOZ.js";
import "./chunk-UTCBD6UL.js";
import "./chunk-JEJG2F4B.js";
import "./chunk-BYUZ56RV.js";
import "./chunk-RVLGRX4F.js";
import "./chunk-7CLTGBGG.js";
import "./chunk-LVQ5S6AL.js";
import "./chunk-QIHNKLBE.js";
import "./chunk-ASYEMWQM.js";
import "./chunk-GVWCJOEW.js";
import "./chunk-S6LEWM2B.js";
import "./chunk-6BIYOBJY.js";
import "./chunk-2CWPG42C.js";
import "./chunk-EJJ32FMO.js";
import "./chunk-QRQ5OLUX.js";
import "./chunk-FVWHAOXR.js";
import "./chunk-YT66BMQU.js";
import "./chunk-NJX644NS.js";
import "./chunk-CEYVVAL7.js";
import "./chunk-YBJYUA4M.js";
import "./chunk-LP2QAPZ6.js";
import "./chunk-JFBTM4UU.js";
import "./chunk-QUOIROV4.js";
import "./chunk-PYECXSJN.js";
import "./chunk-JGP5LC5K.js";
import "./chunk-ZRIJFNVL.js";
import "./chunk-CQ4Q5TII.js";
import "./chunk-WLQHTLCV.js";
import "./chunk-NOYKSBNY.js";
import "./chunk-QPQK3BK6.js";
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
} from "./chunk-4VRAPD36.js";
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
//# sourceMappingURL=chunk-KGKVIURN.js.map
