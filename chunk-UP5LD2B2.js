import {
  LinksService
} from "./chunk-UL5SBGPT.js";
import {
  OpenRouterService,
  ToolsPromptKey,
  ToolsPrompts
} from "./chunk-ZBKMZMYO.js";
import "./chunk-MTIX3M4U.js";
import {
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  TabsModule
} from "./chunk-RKGUFQC5.js";
import {
  StyleCardService
} from "./chunk-JCNOHKLM.js";
import {
  Table,
  TableModule
} from "./chunk-DGZL4USQ.js";
import "./chunk-KOD3PBS3.js";
import {
  RadioButton,
  RadioButtonModule
} from "./chunk-OWOF47O6.js";
import "./chunk-TPINBSFE.js";
import "./chunk-IVG3SHRE.js";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupAddonModule,
  InputGroupModule
} from "./chunk-5CX5AAUU.js";
import {
  Message,
  MessageModule
} from "./chunk-NHLCDYOZ.js";
import "./chunk-JEJG2F4B.js";
import {
  IftaLabel,
  IftaLabelModule
} from "./chunk-RVLGRX4F.js";
import "./chunk-7CLTGBGG.js";
import "./chunk-FVWHAOXR.js";
import "./chunk-YT66BMQU.js";
import {
  marker
} from "./chunk-NJX644NS.js";
import "./chunk-CEYVVAL7.js";
import {
  FetchService,
  getCanadaLinkContext
} from "./chunk-7MXTJW2K.js";
import {
  generateUrl,
  getUrlLang,
  isValidUrl,
  normalizePath,
  normalizeUrl
} from "./chunk-QUOIROV4.js";
import "./chunk-PYECXSJN.js";
import "./chunk-JGP5LC5K.js";
import "./chunk-ZRIJFNVL.js";
import {
  InputText,
  InputTextModule
} from "./chunk-CQ4Q5TII.js";
import "./chunk-WLQHTLCV.js";
import "./chunk-JFBTM4UU.js";
import "./chunk-NOYKSBNY.js";
import {
  Button,
  ButtonModule,
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-QPQK3BK6.js";
import {
  ChangeDetectionStrategy,
  Component,
  DatePipe,
  Injectable,
  PercentPipe,
  TranslatePipe,
  TranslateService,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstoreLet,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-4VRAPD36.js";
import "./chunk-REL7BCH6.js";
import "./chunk-MAKYC2XG.js";
import "./chunk-ADVVAQGW.js";
import "./chunk-UAFUCDFP.js";
import "./chunk-UB5ECMBM.js";
import "./chunk-UDFBNEAG.js";
import {
  __async,
  __spreadProps,
  __spreadValues
} from "./chunk-YCXP4XZS.js";

// src/app/views/toolbox/standalone-tools/referring-links/link-text-checker.service.ts
var LinkTextCheckerService = class _LinkTextCheckerService {
  fetchService = inject(FetchService);
  openRouterService = inject(OpenRouterService);
  /** Step 1: Fetch & extract link context from a Canada.ca page (H1 + intro)
   * @Returns {@link LinkContext} or null
   */
  extractLinkContext(url) {
    return __async(this, null, function* () {
      try {
        const doc = yield this.fetchService.fetchContent(url);
        return getCanadaLinkContext(doc);
      } catch (e) {
        return null;
      }
    });
  }
  /**
   * Step 2: Ask the AI model whether a link label matches the destination page content
   * @Returns {@link AiVerdict} or null
   */
  judgeLinkText(sourceLinkText, destContext) {
    return __async(this, null, function* () {
      const norm = (s) => (s ?? "").trim().replace(/\s+/g, " ").toLocaleLowerCase();
      const linkText = norm(sourceLinkText);
      if (linkText && linkText === norm(destContext.title)) {
        return { verdict: "match", confidence: 1, matchedFields: ["h1"], rationale: "Link text exactly matches the destination h1." };
      }
      const userPayload = {
        sourceLinkText,
        destination: {
          destContext
        }
      };
      console.log(userPayload);
      const text = yield this.openRouterService.getTextFromAI(ToolsPrompts[ToolsPromptKey.LinkText], JSON.stringify(userPayload));
      const verdict = this.toLinkTextVerdict(text);
      if (verdict)
        return verdict;
      else
        return null;
    });
  }
  /** Step 3: Validate AI result & coerce to AiVerdict
   * @Returns {@link AiVerdict} or null
   */
  toLinkTextVerdict(judged) {
    if (typeof judged === "string") {
      try {
        judged = JSON.parse(judged);
      } catch (e) {
        return null;
      }
    }
    if (!judged || typeof judged !== "object")
      return null;
    const obj = judged;
    const verdict = obj["verdict"];
    if (verdict !== "match" && verdict !== "mismatch" && verdict !== "uncertain")
      return null;
    let confidence = Number(obj["confidence"]);
    if (!Number.isFinite(confidence))
      confidence = 0;
    confidence = Math.max(0, Math.min(1, confidence));
    let matchedFields;
    if (Array.isArray(obj["matchedFields"])) {
      const arr = obj["matchedFields"];
      const allowed = /* @__PURE__ */ new Set(["h1", "title", "ogTitle", "metaDescription", "headings", "bodyPreview"]);
      matchedFields = arr.filter((x) => {
        return typeof x === "string" && allowed.has(x);
      }).slice();
    }
    const out = { verdict, confidence };
    if (typeof obj["rationale"] === "string")
      out.rationale = obj["rationale"];
    if (matchedFields && matchedFields.length)
      out.matchedFields = matchedFields;
    return out;
  }
  static \u0275fac = function LinkTextCheckerService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LinkTextCheckerService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _LinkTextCheckerService, factory: _LinkTextCheckerService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LinkTextCheckerService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/views/toolbox/standalone-tools/referring-links/referring-links.component.ts
var _forTrack0 = ($index, $item) => $item.value;
var _forTrack1 = ($index, $item) => $item["value"];
var _forTrack2 = ($index, $item) => $item.field;
function ReferringLinksComponent_Conditional_17_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "th", 16);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "th", 16);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th", 16);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, "common.type"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 5, "common.language.english"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(9, 7, "common.language.french"));
  }
}
function ReferringLinksComponent_Conditional_17_ng_template_11_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const row_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", row_r2.en, " ");
  }
}
function ReferringLinksComponent_Conditional_17_ng_template_11_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 18);
  }
}
function ReferringLinksComponent_Conditional_17_ng_template_11_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const row_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", row_r2.fr, " ");
  }
}
function ReferringLinksComponent_Conditional_17_ng_template_11_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 18);
  }
}
function ReferringLinksComponent_Conditional_17_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "th", 17);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td");
    \u0275\u0275conditionalCreate(5, ReferringLinksComponent_Conditional_17_ng_template_11_Conditional_5_Template, 1, 1)(6, ReferringLinksComponent_Conditional_17_ng_template_11_Conditional_6_Template, 1, 0, "i", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275conditionalCreate(8, ReferringLinksComponent_Conditional_17_ng_template_11_Conditional_8_Template, 1, 1)(9, ReferringLinksComponent_Conditional_17_ng_template_11_Conditional_9_Template, 1, 0, "i", 18);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r2 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, row_r2.label));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(row_r2.en ? 5 : 6);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(row_r2.fr ? 8 : 9);
  }
}
function ReferringLinksComponent_Conditional_17_For_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-tab", 19);
    \u0275\u0275listener("click", function ReferringLinksComponent_Conditional_17_For_24_Template_p_tab_click_0_listener() {
      const tab_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.generateReport(tab_r5));
    });
    \u0275\u0275elementStart(1, "div", 20);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tab_r5 = ctx.$implicit;
    \u0275\u0275property("value", tab_r5.value);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, tab_r5.title), " ");
  }
}
function ReferringLinksComponent_Conditional_17_For_27_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 23)(1, "p-radiobutton", 24);
    \u0275\u0275listener("ngModelChange", function ReferringLinksComponent_Conditional_17_For_27_For_9_Template_p_radiobutton_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r6);
      const tab_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      tab_r7.selectedReport.set($event);
      return \u0275\u0275resetView(ctx_r2.generateReport(tab_r7));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 25);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const report_r8 = ctx.$implicit;
    const \u0275$index_118_r9 = ctx.$index;
    const tab_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("inputId", tab_r7.reportType + \u0275$index_118_r9)("ngModel", tab_r7.selectedReport())("value", report_r8["value"]);
    \u0275\u0275advance();
    \u0275\u0275property("for", tab_r7.reportType + \u0275$index_118_r9);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 5, report_r8.label));
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 27);
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r10 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, col_r10.header));
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr");
    \u0275\u0275repeaterCreate(1, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_1_For_2_Template, 3, 3, "th", null, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const columns_r11 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(columns_r11);
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const text_r12 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(text_r12);
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 29);
    \u0275\u0275repeaterCreate(1, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_1_For_2_Template, 2, 1, "li", 30, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r13 = \u0275\u0275nextContext().$implicit;
    const row_r14 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(row_r14[col_r13.field]);
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 30);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r13 = \u0275\u0275nextContext().$implicit;
    const row_r14 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, row_r14[col_r13.field], "yyyy-MM-dd"));
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    const col_r13 = \u0275\u0275nextContext().$implicit;
    const row_r14 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "refLinks.status." + row_r14[col_r13.field]), " ");
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const context_r15 = \u0275\u0275readContextLet(0);
    \u0275\u0275textInterpolate1(" ", context_r15.title, " ");
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 18);
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275conditionalCreate(1, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_4_Conditional_1_Template, 1, 1)(2, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_4_Conditional_2_Template, 1, 0, "i", 18);
  }
  if (rf & 2) {
    const col_r13 = \u0275\u0275nextContext().$implicit;
    const row_r14 = \u0275\u0275nextContext().$implicit;
    const context_r16 = \u0275\u0275storeLet(row_r14[col_r13.field]);
    \u0275\u0275advance();
    \u0275\u0275conditional(context_r16.title ? 1 : 2);
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_5_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Multiple link texts");
    \u0275\u0275elementEnd();
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_5_Conditional_1_Conditional_1_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const path_r17 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(path_r17);
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_5_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1, "Link text also used by:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "ul", 31);
    \u0275\u0275repeaterCreate(3, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_5_Conditional_1_Conditional_1_For_4_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const path_r18 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(path_r18.sharedWith);
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_5_Conditional_1_Conditional_0_Template, 2, 0, "div");
    \u0275\u0275conditionalCreate(1, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_5_Conditional_1_Conditional_1_Template, 5, 0);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const path_r18 = \u0275\u0275readContextLet(0);
    \u0275\u0275conditional(path_r18.multipleTexts ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(path_r18.sharedWith.length ? 1 : -1);
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 18);
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275conditionalCreate(1, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_5_Conditional_1_Template, 2, 2)(2, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_5_Conditional_2_Template, 1, 0, "i", 18);
  }
  if (rf & 2) {
    const col_r13 = \u0275\u0275nextContext().$implicit;
    const row_r14 = \u0275\u0275nextContext().$implicit;
    const path_r19 = \u0275\u0275storeLet(row_r14[col_r13.field]);
    \u0275\u0275advance();
    \u0275\u0275conditional(path_r19 ? 1 : 2);
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_6_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 32);
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_6_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "percent");
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const verdict_r20 = \u0275\u0275readContextLet(0);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(1, 2, "refLinks.verdict." + verdict_r20.verdict), " (", \u0275\u0275pipeBind1(2, 4, verdict_r20.confidence), ") ");
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "refLinks.verdict.noContext"), " ");
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_6_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "refLinks.verdict.noResponse"), " ");
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275conditionalCreate(1, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_6_Conditional_1_Template, 1, 0, "i", 32)(2, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_6_Conditional_2_Template, 3, 6)(3, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_6_Conditional_3_Template, 2, 3)(4, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_6_Conditional_4_Template, 2, 3);
  }
  if (rf & 2) {
    const col_r13 = \u0275\u0275nextContext().$implicit;
    const row_r14 = \u0275\u0275nextContext().$implicit;
    const verdict_r21 = \u0275\u0275storeLet(row_r14[col_r13.field]);
    \u0275\u0275advance();
    \u0275\u0275conditional(verdict_r21 === "loading" ? 1 : verdict_r21 ? 2 : !row_r14.context ? 3 : 4);
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const col_r13 = \u0275\u0275nextContext().$implicit;
    const row_r14 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", row_r14[col_r13.field], " ");
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td");
    \u0275\u0275conditionalCreate(1, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_1_Template, 3, 0, "ul", 29)(2, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_2_Template, 3, 4, "span", 30)(3, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_3_Template, 2, 3)(4, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_4_Template, 3, 2)(5, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_5_Template, 3, 2)(6, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_6_Template, 5, 2)(7, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Case_7_Template, 1, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_31_0;
    const col_r13 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_31_0 = col_r13.type) === "list" ? 1 : tmp_31_0 === "date" ? 2 : tmp_31_0 === "status" ? 3 : tmp_31_0 === "linkContext" ? 4 : tmp_31_0 === "textProblem" ? 5 : tmp_31_0 === "aiVerdict" ? 6 : 7);
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr");
    \u0275\u0275repeaterCreate(1, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_For_2_Template, 8, 1, "td", null, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const columns_r22 = ctx.columns;
    \u0275\u0275advance();
    \u0275\u0275repeater(columns_r22);
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-table", 28);
    \u0275\u0275template(1, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_1_Template, 3, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(3, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_ng_template_3_Template, 3, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const table_r23 = \u0275\u0275nextContext();
    \u0275\u0275property("columns", table_r23.columns)("value", table_r23.data().items);
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-message", 9);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const table_r23 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, table_r23.emptyMessage));
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h2", 26);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_3_Template, 1, 0, "i", 27)(4, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_4_Template, 5, 2, "p-table", 28)(5, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Conditional_5_Template, 3, 3, "p-message", 9);
  }
  if (rf & 2) {
    let tmp_16_0;
    const table_r23 = ctx;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, table_r23.title));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((table_r23.loading == null ? null : table_r23.loading()) ? 3 : ((tmp_16_0 = table_r23.data()) == null ? null : tmp_16_0.items == null ? null : tmp_16_0.items.length) ? 4 : 5);
  }
}
function ReferringLinksComponent_Conditional_17_For_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-tabpanel", 15)(1, "p", 11);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "label", 21);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 22);
    \u0275\u0275repeaterCreate(8, ReferringLinksComponent_Conditional_17_For_27_For_9_Template, 5, 7, "div", 23, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(10, ReferringLinksComponent_Conditional_17_For_27_Conditional_10_Template, 6, 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_19_0;
    const tab_r7 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", tab_r7.value);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 6, tab_r7.description));
    \u0275\u0275advance(2);
    \u0275\u0275property("for", tab_r7.reportType);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 8, "refLinks.chooseReport"));
    \u0275\u0275advance(2);
    \u0275\u0275property("id", tab_r7.reportType);
    \u0275\u0275advance();
    \u0275\u0275repeater(tab_r7.reportList);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_19_0 = ctx_r2.activeTable()) ? 10 : -1, tmp_19_0);
  }
}
function ReferringLinksComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "h2", 10);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 10);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 11);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p-table", 12);
    \u0275\u0275template(9, ReferringLinksComponent_Conditional_17_ng_template_9_Template, 10, 9, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(11, ReferringLinksComponent_Conditional_17_ng_template_11_Template, 10, 5, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div")(14, "h2", 10);
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "p", 10);
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "p", 11);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "p-tabs", 13);
    \u0275\u0275twoWayListener("valueChange", function ReferringLinksComponent_Conditional_17_Template_p_tabs_valueChange_21_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.selectedTab, $event) || (ctx_r2.selectedTab = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(22, "p-tablist");
    \u0275\u0275repeaterCreate(23, ReferringLinksComponent_Conditional_17_For_24_Template, 4, 4, "p-tab", 14, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "p-tabpanels");
    \u0275\u0275repeaterCreate(26, ReferringLinksComponent_Conditional_17_For_27_Template, 11, 10, "p-tabpanel", 15, _forTrack0);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r2.styleCardService.cardStyles());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 12, "refLinks.countFor"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.enUrl());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.frUrl());
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r2.countRows());
    \u0275\u0275advance(5);
    \u0275\u0275classMap(ctx_r2.styleCardService.cardStyles());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(16, 14, "refLinks.reportFor"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.enUrl());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.frUrl());
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("value", ctx_r2.selectedTab);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.tabs);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r2.tabs);
  }
}
function ReferringLinksComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-message", 8);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "refLinks.countError"));
  }
}
function ReferringLinksComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-message", 9);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "refLinks.noPathMessage"));
  }
}
var ReferringLinksComponent = class _ReferringLinksComponent {
  translate = inject(TranslateService);
  styleCardService = inject(StyleCardService);
  linksService = inject(LinksService);
  linkTextCheckerService = inject(LinkTextCheckerService);
  pageUrl = "";
  /** Selected page URLs */
  enUrl = signal(null, ...ngDevMode ? [{ debugName: "enUrl" }] : (
    /* istanbul ignore next */
    []
  ));
  frUrl = signal(null, ...ngDevMode ? [{ debugName: "frUrl" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Link counts, error, & loading signals */
  countRows = signal([], ...ngDevMode ? [{ debugName: "countRows" }] : (
    /* istanbul ignore next */
    []
  ));
  hasCountError = signal(false, ...ngDevMode ? [{ debugName: "hasCountError" }] : (
    /* istanbul ignore next */
    []
  ));
  loadingCount = signal(false, ...ngDevMode ? [{ debugName: "loadingCount" }] : (
    /* istanbul ignore next */
    []
  ));
  loadingOutTextReport = signal(false, ...ngDevMode ? [{ debugName: "loadingOutTextReport" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Impact report signals */
  /** QA report signals  */
  /** Raw data report signals */
  mainRefLinksReport = signal(null, ...ngDevMode ? [{ debugName: "mainRefLinksReport" }] : (
    /* istanbul ignore next */
    []
  ));
  bcRefLinksReport = signal(null, ...ngDevMode ? [{ debugName: "bcRefLinksReport" }] : (
    /* istanbul ignore next */
    []
  ));
  childPathsReport = signal(null, ...ngDevMode ? [{ debugName: "childPathsReport" }] : (
    /* istanbul ignore next */
    []
  ));
  outLinksReport = signal(null, ...ngDevMode ? [{ debugName: "outLinksReport" }] : (
    /* istanbul ignore next */
    []
  ));
  /** QA report signals */
  refTextReport = signal(null, ...ngDevMode ? [{ debugName: "refTextReport" }] : (
    /* istanbul ignore next */
    []
  ));
  outTextReport = signal(null, ...ngDevMode ? [{ debugName: "outTextReport" }] : (
    /* istanbul ignore next */
    []
  ));
  outTextRun = 0;
  /** Selected report signals */
  selectedImpactReport = signal(null, ...ngDevMode ? [{ debugName: "selectedImpactReport" }] : (
    /* istanbul ignore next */
    []
  ));
  selectedQAReport = signal(null, ...ngDevMode ? [{ debugName: "selectedQAReport" }] : (
    /* istanbul ignore next */
    []
  ));
  selectedDataReport = signal(null, ...ngDevMode ? [{ debugName: "selectedDataReport" }] : (
    /* istanbul ignore next */
    []
  ));
  selectedTable = signal(null, ...ngDevMode ? [{ debugName: "selectedTable" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Reset data signals to default values (leave UI signals alone) */
  resetSignals() {
    this.enUrl.set(null);
    this.frUrl.set(null);
    this.countRows.set([]);
    this.hasCountError.set(false);
    this.loadingCount.set(true);
    this.mainRefLinksReport.set(null);
    this.bcRefLinksReport.set(null);
    this.childPathsReport.set(null);
    this.outLinksReport.set(null);
    this.refTextReport.set(null);
    this.outTextReport.set(null);
  }
  /** Tab options: impact reports, qa reports, & raw data reports */
  selectedTab = signal(1, ...ngDevMode ? [{ debugName: "selectedTab" }] : (
    /* istanbul ignore next */
    []
  ));
  tabs = [
    {
      title: marker("refLinks.impact._title"),
      description: marker("refLinks.impact._description"),
      value: 1,
      reportList: this.impactReports,
      reportType: "impact",
      selectedReport: this.selectedImpactReport
    },
    {
      title: marker("refLinks.qa._title"),
      description: marker("refLinks.qa._description"),
      value: 2,
      reportList: this.qaReports,
      reportType: "qa",
      selectedReport: this.selectedQAReport
    },
    {
      title: marker("refLinks.data._title"),
      description: marker("refLinks.data._description"),
      value: 3,
      reportList: this.dataReports,
      reportType: "data",
      selectedReport: this.selectedDataReport
    }
  ];
  /** Impact report options */
  get impactReports() {
    return [
      { label: this.translate.instant("refLinks.impact.option.move"), value: "move" },
      { label: this.translate.instant("refLinks.impact.option.h1"), value: "h1" },
      { label: this.translate.instant("refLinks.impact.option.anchor"), value: "anchor" },
      { label: this.translate.instant("refLinks.impact.option.ajax"), value: "ajax" }
    ];
  }
  /** QA report options */
  get qaReports() {
    return [
      { label: this.translate.instant("refLinks.qa.option.refText"), value: "refText" },
      { label: this.translate.instant("refLinks.qa.option.outText"), value: "outText" }
    ];
  }
  /** Raw data report options */
  get dataReports() {
    return [
      { label: this.translate.instant("refLinks.data.option.mainRefLinks"), value: "mainRefLinks" },
      { label: this.translate.instant("refLinks.data.option.bcRefLinks"), value: "bcRefLinks" },
      { label: this.translate.instant("refLinks.data.option.childPaths"), value: "childPaths" },
      { label: this.translate.instant("refLinks.data.option.outLinks"), value: "outLinks" }
    ];
  }
  generateReport(tab) {
    const enUrl = this.enUrl();
    const selectedReport = tab.selectedReport();
    this.selectedTable.set(selectedReport);
    if (!enUrl || !selectedReport)
      return;
    switch (tab.reportType) {
      case "impact":
        this.generateImpactReport(enUrl, selectedReport);
        break;
      case "qa":
        this.generateQAReport(enUrl, selectedReport);
        break;
      case "data": {
        this.getRawData(enUrl, selectedReport);
        break;
      }
    }
  }
  /** Table data */
  tableOptions = {
    //RAW DATA TABLES
    mainRefLinks: {
      title: marker("refLinks.data.option.mainRefLinks"),
      emptyMessage: marker("refLinks.noReferringLinks"),
      data: this.mainRefLinksReport,
      columns: [
        { header: marker("refLinks.th.referencedFrom"), field: "fromPath", type: "text" },
        { header: marker("refLinks.th.linkText"), field: "texts", type: "list" }
      ]
    },
    bcRefLinks: {
      title: marker("refLinks.data.option.bcRefLinks"),
      emptyMessage: marker("refLinks.noBreadcrumbLinks"),
      data: this.bcRefLinksReport,
      columns: [
        { header: marker("refLinks.th.referencedFrom"), field: "fromPath", type: "text" },
        { header: marker("refLinks.th.linkText"), field: "texts", type: "list" }
      ]
    },
    childPaths: {
      title: marker("refLinks.data.option.childPaths"),
      emptyMessage: marker("refLinks.noChildPages"),
      data: this.childPathsReport,
      columns: [
        { header: marker("refLinks.th.childPath"), field: "path", type: "text" },
        { header: marker("common.modified"), field: "lastmod", type: "date" },
        { header: marker("common.status"), field: "status", type: "status" }
      ]
    },
    outLinks: {
      title: marker("refLinks.data.option.outLinks"),
      emptyMessage: marker("refLinks.noOutgoingLinks"),
      data: this.outLinksReport,
      columns: [
        { header: marker("refLinks.th.linksTo"), field: "toPath", type: "text" },
        { header: marker("refLinks.th.linkText"), field: "texts", type: "list" },
        { header: marker("refLinks.th.linkLoc"), field: "kind", type: "status" },
        { header: marker("common.status"), field: "state", type: "status" }
      ]
    },
    //QA TABLES
    refText: {
      title: marker("refLinks.data.option.mainRefLinks"),
      emptyMessage: marker("refLinks.noReferringLinks"),
      data: this.refTextReport,
      columns: [
        { header: marker("refLinks.th.referencedFrom"), field: "fromPath", type: "text" },
        { header: marker("refLinks.th.linkText"), field: "texts", type: "list" }
      ]
    },
    outText: {
      title: marker("refLinks.data.option.outLinks"),
      emptyMessage: marker("refLinks.noOutgoingLinks"),
      data: this.outTextReport,
      columns: [
        { header: marker("refLinks.th.linksTo"), field: "toPath", type: "text" },
        { header: marker("refLinks.th.linkText"), field: "texts", type: "list" },
        { header: marker("refLinks.th.destContext"), field: "context", type: "linkContext" },
        { header: marker("refLinks.th.linkProblem"), field: "problem", type: "textProblem" },
        { header: marker("refLinks.th.aiVerdict"), field: "verdict", type: "aiVerdict" }
      ],
      loading: this.loadingOutTextReport
    }
    //IMPACT TABLES
  };
  activeTable = computed(() => {
    const table = this.selectedTable();
    if (!table)
      return null;
    const config = this.tableOptions[table];
    return config && (config.data() || config.loading?.()) ? config : null;
  }, ...ngDevMode ? [{ debugName: "activeTable" }] : (
    /* istanbul ignore next */
    []
  ));
  getLinkCounts(path) {
    return __async(this, null, function* () {
      this.resetSignals();
      try {
        const lang = getUrlLang(path);
        const url = normalizeUrl(path);
        if (!lang || !isValidUrl(url))
          throw new Error("Invalid URL");
        const oppUrl = yield this.linksService.getPair(url);
        const enUrl = lang === "en" ? url : generateUrl(normalizePath((yield this.linksService.getPair(url)) ?? "").slice(1));
        const frUrl = lang === "fr" ? url : oppUrl ? generateUrl(normalizePath(oppUrl.slice(1))) : "";
        this.enUrl.set(enUrl);
        this.frUrl.set(frUrl);
        const [en, fr] = yield Promise.all([enUrl ? this.linksService.getCounts(enUrl) : null, frUrl ? this.linksService.getCounts(frUrl) : null]);
        const countTypes = [
          { key: "referrers", label: marker("refLinks.data.option.mainRefLinks") },
          { key: "breadcrumb", label: marker("refLinks.data.option.bcRefLinks") },
          { key: "children", label: marker("refLinks.data.option.childPaths") },
          { key: "outgoing", label: marker("refLinks.data.option.outLinks") }
        ];
        this.countRows.set(countTypes.map(({ key, label }) => ({
          label,
          en: en?.[key] ?? null,
          fr: fr?.[key] ?? null
        })));
      } catch (e) {
        this.hasCountError.set(true);
      } finally {
        this.loadingCount.set(false);
      }
    });
  }
  getRawData(path, mode) {
    return __async(this, null, function* () {
      const collator = new Intl.Collator(this.translate.currentLang() ?? "EN-CA", { sensitivity: "base" });
      switch (mode) {
        case "mainRefLinks":
          if (this.mainRefLinksReport() === null) {
            const mainRefReport = yield this.linksService.getReferrers(path);
            if (mainRefReport) {
              this.mainRefLinksReport.set(__spreadProps(__spreadValues({}, mainRefReport), {
                items: [...mainRefReport.items].sort((a, b) => collator.compare(a.fromPath[0] ?? "", b.fromPath[0] ?? ""))
              }));
            }
          }
          break;
        case "bcRefLinks":
          if (this.bcRefLinksReport() === null) {
            const bcRefReport = yield this.linksService.getReferrers(path, ["breadcrumb"]);
            if (bcRefReport) {
              this.bcRefLinksReport.set(__spreadProps(__spreadValues({}, bcRefReport), {
                items: [...bcRefReport.items].sort((a, b) => collator.compare(a.fromPath[0] ?? "", b.fromPath[0] ?? ""))
              }));
            }
          }
          break;
        case "childPaths":
          if (this.childPathsReport() === null) {
            const childReport = yield this.linksService.getChildren(path);
            if (childReport) {
              this.childPathsReport.set(__spreadProps(__spreadValues({}, childReport), {
                items: [...childReport.items].sort((a, b) => collator.compare(a.path[0] ?? "", b.path[0] ?? ""))
              }));
            }
          }
          break;
        case "outLinks":
          if (this.outLinksReport() === null) {
            const outReport = yield this.linksService.getOutgoing(path);
            if (outReport) {
              this.outLinksReport.set(__spreadProps(__spreadValues({}, outReport), {
                items: [...outReport.items].sort((a, b) => collator.compare(a.toPath[0] ?? "", b.toPath[0] ?? ""))
              }));
            }
          }
          break;
      }
      return;
    });
  }
  generateImpactReport(path, mode) {
    return __async(this, null, function* () {
      switch (mode) {
        case "move":
          break;
        case "h1":
          break;
        case "anchor":
          break;
        case "ajax":
          break;
      }
    });
  }
  generateQAReport(path, mode) {
    return __async(this, null, function* () {
      const collator = new Intl.Collator(this.translate.currentLang() ?? "EN-CA", { sensitivity: "base" });
      switch (mode) {
        case "refText":
          if (this.mainRefLinksReport() === null) {
            yield this.getRawData(path, "mainRefLinks");
          }
          const refReport = this.mainRefLinksReport();
          if (refReport) {
            this.refTextReport.set(__spreadProps(__spreadValues({}, refReport), {
              items: [...refReport.items].sort((a, b) => collator.compare(a.texts[0] ?? "", b.texts[0] ?? ""))
            }));
          }
          break;
        case "outText":
          const run = ++this.outTextRun;
          this.loadingOutTextReport.set(true);
          try {
            if (this.outLinksReport() === null) {
              yield this.getRawData(path, "outLinks");
            }
            const outReport = this.outLinksReport();
            if (!outReport)
              break;
            const items = outReport.items.filter((item) => item.kind !== "breadcrumb").sort((a, b) => collator.compare(a.texts[0] ?? "", b.texts[0] ?? ""));
            const normText = (text) => text.trim().replace(/\s+/g, " ").toLocaleLowerCase();
            const destsByText = /* @__PURE__ */ new Map();
            for (const row of items) {
              const dest = normalizePath(row.toPath);
              for (const text of row.texts) {
                const key = normText(text);
                if (!key)
                  continue;
                let set = destsByText.get(key);
                if (!set)
                  destsByText.set(key, set = /* @__PURE__ */ new Set());
                set.add(dest);
              }
            }
            const contexts = [];
            for (const row of items) {
              const destContext = yield this.linkTextCheckerService.extractLinkContext(generateUrl(normalizePath(row.toPath)));
              contexts.push(destContext ?? null);
            }
            if (run !== this.outTextRun)
              break;
            this.outTextReport.set(__spreadProps(__spreadValues({}, outReport), {
              items: items.map((row, i) => {
                const dest = normalizePath(row.toPath);
                const distinctTexts = new Set(row.texts.map(normText).filter(Boolean));
                const textSharedWith = /* @__PURE__ */ new Set();
                for (const t of distinctTexts) {
                  for (const other of destsByText.get(t) ?? []) {
                    if (other !== dest)
                      textSharedWith.add(other);
                  }
                }
                const sharedWith = [...textSharedWith];
                const multipleTexts = distinctTexts.size > 1;
                return __spreadProps(__spreadValues({}, row), { context: contexts[i], verdict: contexts[i] ? "loading" : null, problem: sharedWith.length || multipleTexts ? { sharedWith, multipleTexts } : null });
              })
            }));
            this.loadingOutTextReport.set(false);
            const setVerdict = (i, verdict) => {
              if (run !== this.outTextRun)
                return;
              this.outTextReport.update((row) => row ? __spreadProps(__spreadValues({}, row), { items: row.items.map((item, j) => j === i ? __spreadProps(__spreadValues({}, item), { verdict }) : item) }) : row);
            };
            items.forEach((row, i) => {
              const context = contexts[i];
              if (!context)
                return;
              this.linkTextCheckerService.judgeLinkText(row.texts[0], context).then((verd) => setVerdict(i, verd)).catch(() => setVerdict(i, null));
            });
          } catch (error) {
            console.log(error);
          } finally {
            this.loadingOutTextReport.set(false);
          }
          break;
      }
    });
  }
  markForTranslation() {
    marker("refLinks.status.unpublished");
    marker("refLinks.status.published");
    marker("refLinks.status.notInSitemap");
    marker("refLinks.status.breadcrumb");
    marker("refLinks.status.main");
    marker("refLinks.verdict.match");
    marker("refLinks.verdict.mismatch");
    marker("refLinks.verdict.uncertain");
  }
  static \u0275fac = function ReferringLinksComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ReferringLinksComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ReferringLinksComponent, selectors: [["aida-referring-links"]], decls: 20, vars: 18, consts: [["header", ""], ["body", ""], ["id", "wb-cont"], [1, "flex", "flex-column", "gap-2"], [1, "w-full"], ["id", "page", "fluid", "", "pInputText", "", "type", "text", "variant", "outlined", 1, "secondary-outline", 3, "ngModelChange", "blur", "ngModel"], ["for", "page"], ["text", "", 1, "h-full", "white-space-nowrap", 3, "onClick", "label", "loading"], ["icon", "pi pi-times-circle", "severity", "error"], ["icon", "pi pi-info-circle", "severity", "info"], [1, "my-0"], [1, "mt-0"], ["size", "small", "stripedRows", "", 3, "value"], [3, "valueChange", "value"], [1, "border-round-top", "hover:bg-primary-light", 3, "value"], [3, "value"], ["scope", "col"], ["scope", "row"], [1, "pi", "pi-minus", "text-color-secondary", "text-2xl"], [1, "border-round-top", "hover:bg-primary-light", 3, "click", "value"], [1, "flex", "align-content-center", "gap-2"], [1, "mb-1", "font-semibold", "block", 3, "for"], ["role", "radiogroup", 1, "flex", "flex-row", "gap-3", "my-1", 3, "id"], [1, "field-radiobutton", "flex", "flex-row", "align-items-center", "gap-2", "mt-2"], ["size", "large", 3, "ngModelChange", "inputId", "ngModel", "value"], [1, "cursor-pointer", "font-semibold", 3, "for"], [1, "mb-0"], [1, "pi", "pi-spinner", "pi-spin", "text-2xl", "text-primary", "mt-4"], ["size", "small", "stripedRows", "", 3, "columns", "value"], [1, "mt-0", "-ml-4"], [1, "white-space-nowrap"], [1, "m-0", "pl-4"], [1, "pi", "pi-spin", "pi-spinner", "text-color-secondary"]], template: function ReferringLinksComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "h1", 2);
      \u0275\u0275text(1);
      \u0275\u0275pipe(2, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "p");
      \u0275\u0275text(4);
      \u0275\u0275pipe(5, "translate");
      \u0275\u0275pipe(6, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 3)(8, "p-input-group")(9, "p-iftalabel", 4)(10, "input", 5);
      \u0275\u0275twoWayListener("ngModelChange", function ReferringLinksComponent_Template_input_ngModelChange_10_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.pageUrl, $event) || (ctx.pageUrl = $event);
        return $event;
      });
      \u0275\u0275listener("blur", function ReferringLinksComponent_Template_input_blur_10_listener() {
        return ctx.getLinkCounts(ctx.pageUrl);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "label", 6);
      \u0275\u0275text(12);
      \u0275\u0275pipe(13, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "p-inputgroup-addon")(15, "p-button", 7);
      \u0275\u0275pipe(16, "translate");
      \u0275\u0275listener("onClick", function ReferringLinksComponent_Template_p_button_onClick_15_listener() {
        return ctx.getLinkCounts(ctx.pageUrl);
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(17, ReferringLinksComponent_Conditional_17_Template, 28, 16)(18, ReferringLinksComponent_Conditional_18_Template, 3, 3, "p-message", 8)(19, ReferringLinksComponent_Conditional_19_Template, 3, 3, "p-message", 9);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 8, "refLinks._title"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(5, 10, "refLinks.description"), "", \u0275\u0275pipeBind1(6, 12, "refLinks.description2"));
      \u0275\u0275advance(6);
      \u0275\u0275twoWayProperty("ngModel", ctx.pageUrl);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(13, 14, "common.path"));
      \u0275\u0275advance(3);
      \u0275\u0275property("label", \u0275\u0275pipeBind1(16, 16, "refLinks.getCount"))("loading", ctx.loadingCount());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.countRows().length > 0 ? 17 : ctx.hasCountError() ? 18 : 19);
    }
  }, dependencies: [
    FormsModule,
    DefaultValueAccessor,
    NgControlStatus,
    NgModel,
    TabsModule,
    Tabs,
    TabPanels,
    TabPanel,
    TabList,
    Tab,
    RadioButtonModule,
    RadioButton,
    ButtonModule,
    Button,
    IftaLabelModule,
    IftaLabel,
    InputGroupAddonModule,
    InputGroupAddon,
    InputGroupModule,
    InputGroup,
    InputTextModule,
    InputText,
    MessageModule,
    Message,
    TableModule,
    Table,
    PercentPipe,
    TranslatePipe,
    DatePipe
  ], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ReferringLinksComponent, [{
    type: Component,
    args: [{ selector: "aida-referring-links", imports: [
      FormsModule,
      PercentPipe,
      TranslatePipe,
      TabsModule,
      RadioButtonModule,
      ButtonModule,
      IftaLabelModule,
      InputGroupAddonModule,
      InputGroupModule,
      InputTextModule,
      MessageModule,
      DatePipe,
      TableModule
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<h1 id="wb-cont">{{ 'refLinks._title' | translate }}</h1>
<p>{{ 'refLinks.description' | translate }}{{ 'refLinks.description2' | translate }}</p>

<div class="flex flex-column gap-2">
  <p-input-group>
    <p-iftalabel class="w-full">
      <input id="page" [(ngModel)]="pageUrl" (blur)="getLinkCounts(pageUrl)" class="secondary-outline" fluid pInputText type="text" variant="outlined" />
      <label for="page">{{ 'common.path' | translate }}</label>
    </p-iftalabel>
    <p-inputgroup-addon>
      <p-button [label]="'refLinks.getCount' | translate" [loading]="loadingCount()" (onClick)="getLinkCounts(pageUrl)" class="h-full white-space-nowrap" text />
    </p-inputgroup-addon>
  </p-input-group>

  @if (countRows().length > 0) {
    <div [class]="styleCardService.cardStyles()">
      <h2 class="my-0">{{ 'refLinks.countFor' | translate }}</h2>
      <p class="my-0">{{ enUrl() }}</p>
      <p class="mt-0">{{ frUrl() }}</p>
      <p-table [value]="countRows()" size="small" stripedRows>
        <ng-template #header>
          <tr>
            <th scope="col">{{ 'common.type' | translate }}</th>
            <th scope="col">{{ 'common.language.english' | translate }}</th>
            <th scope="col">{{ 'common.language.french' | translate }}</th>
          </tr>
        </ng-template>
        <ng-template #body let-row>
          <tr>
            <th scope="row">{{ row.label | translate }}</th>
            <td>
              @if (row.en) {
                {{ row.en }}
              } @else {
                <i class="pi pi-minus text-color-secondary text-2xl"></i>
              }
            </td>
            <td>
              @if (row.fr) {
                {{ row.fr }}
              } @else {
                <i class="pi pi-minus text-color-secondary text-2xl"></i>
              }
            </td>
          </tr>
        </ng-template>
      </p-table>
    </div>

    <div [class]="styleCardService.cardStyles()">
      <h2 class="my-0">{{ 'refLinks.reportFor' | translate }}</h2>
      <p class="my-0">{{ enUrl() }}</p>
      <p class="mt-0">{{ frUrl() }}</p>
      <p-tabs [(value)]="selectedTab">
        <p-tablist>
          @for (tab of tabs; track tab.value) {
            <p-tab [value]="tab.value" (click)="generateReport(tab)" class="border-round-top hover:bg-primary-light">
              <div class="flex align-content-center gap-2">
                {{ tab.title | translate }}
              </div>
            </p-tab>
          }
        </p-tablist>
        <p-tabpanels>
          @for (tab of tabs; track tab.value) {
            <p-tabpanel [value]="tab.value">
              <p class="mt-0">{{ tab.description | translate }}</p>
              <label [for]="tab.reportType" class="mb-1 font-semibold block">{{ 'refLinks.chooseReport' | translate }}</label>
              <div [id]="tab.reportType" class="flex flex-row gap-3 my-1" role="radiogroup">
                @for (report of tab.reportList; track report['value']; let i = $index) {
                  <div class="field-radiobutton flex flex-row align-items-center gap-2 mt-2">
                    <p-radiobutton
                      [inputId]="tab.reportType + i"
                      [ngModel]="tab.selectedReport()"
                      [value]="report['value']"
                      (ngModelChange)="tab.selectedReport.set($event); generateReport(tab)"
                      size="large"
                    />
                    <label [for]="tab.reportType + i" class="cursor-pointer font-semibold">{{ report.label | translate }}</label>
                  </div>
                }
              </div>
              @if (activeTable(); as table) {
                <h2 class="mb-0">{{ table.title | translate }}</h2>
                @if (table.loading?.()) {
                  <i class="pi pi-spinner pi-spin text-2xl text-primary mt-4"></i>
                } @else if (table.data()?.items?.length) {
                  <p-table [columns]="table.columns" [value]="table.data()!.items" size="small" stripedRows>
                    <ng-template #header let-columns>
                      <tr>
                        @for (col of columns; track col.field) {
                          <th>{{ col.header | translate }}</th>
                        }
                      </tr>
                    </ng-template>
                    <ng-template #body let-columns="columns" let-row>
                      <tr>
                        @for (col of columns; track col.field) {
                          <td>
                            @switch (col.type) {
                              @case ('list') {
                                <ul class="mt-0 -ml-4">
                                  @for (text of row[col.field]; track $index) {
                                    <li class="white-space-nowrap">{{ text }}</li>
                                  }
                                </ul>
                              }
                              @case ('date') {
                                <span class="white-space-nowrap">{{ row[col.field] | date: 'yyyy-MM-dd' }}</span>
                              }
                              @case ('status') {
                                {{ 'refLinks.status.' + row[col.field] | translate }}
                              }
                              @case ('linkContext') {
                                @let context = row[col.field];
                                @if (context.title) {
                                  {{ context.title }}
                                } @else {
                                  <i class="pi pi-minus text-color-secondary text-2xl"></i>
                                }
                              }
                              @case ('textProblem') {
                                @let path = row[col.field];
                                @if (path) {
                                  @if (path.multipleTexts) {
                                    <div>Multiple link texts</div>
                                  }
                                  @if (path.sharedWith.length) {
                                    <div>Link text also used by:</div>
                                    <ul class="m-0 pl-4">
                                      @for (path of path.sharedWith; track path) {
                                        <li>{{ path }}</li>
                                      }
                                    </ul>
                                  }
                                } @else {
                                  <i class="pi pi-minus text-color-secondary text-2xl"></i>
                                }
                              }
                              @case ('aiVerdict') {
                                @let verdict = row[col.field];
                                @if (verdict === 'loading') {
                                  <i class="pi pi-spin pi-spinner text-color-secondary"></i>
                                } @else if (verdict) {
                                  {{ 'refLinks.verdict.' + verdict.verdict | translate }} ({{ verdict.confidence | percent }})
                                } @else if (!row.context) {
                                  {{ 'refLinks.verdict.noContext' | translate }}
                                } @else {
                                  {{ 'refLinks.verdict.noResponse' | translate }}
                                }
                              }
                              @default {
                                {{ row[col.field] }}
                              }
                            }
                          </td>
                        }
                      </tr>
                    </ng-template>
                  </p-table>
                } @else {
                  <p-message icon="pi pi-info-circle" severity="info">{{ table.emptyMessage | translate }}</p-message>
                }
              }
            </p-tabpanel>
          }
        </p-tabpanels>
      </p-tabs>
    </div>
  } @else if (hasCountError()) {
    <p-message icon="pi pi-times-circle" severity="error">{{ 'refLinks.countError' | translate }}</p-message>
  } @else {
    <p-message icon="pi pi-info-circle" severity="info">{{ 'refLinks.noPathMessage' | translate }}</p-message>
  }
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ReferringLinksComponent, { className: "ReferringLinksComponent", filePath: "src/app/views/toolbox/standalone-tools/referring-links/referring-links.component.ts", lineNumber: 100 });
})();
export {
  ReferringLinksComponent
};
//# sourceMappingURL=chunk-UP5LD2B2.js.map
