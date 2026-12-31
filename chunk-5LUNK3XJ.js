import {
  LinksService,
  splitByAnchor
} from "./chunk-KCPIPYAE.js";
import {
  OpenRouterService,
  ToolsPromptKey,
  ToolsPrompts
} from "./chunk-FCZ3WTWW.js";
import {
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  TabsModule
} from "./chunk-HSFPBN2O.js";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupAddonModule,
  InputGroupModule
} from "./chunk-UNNKX7HP.js";
import {
  Tag,
  TagModule
} from "./chunk-7W5SZNQL.js";
import {
  Table,
  TableModule
} from "./chunk-WJ2V4XGS.js";
import "./chunk-7YOMSL3I.js";
import {
  RadioButton,
  RadioButtonModule
} from "./chunk-6FNEBULD.js";
import {
  InputNumber,
  InputNumberModule
} from "./chunk-3TL3IUWL.js";
import {
  StyleCardService
} from "./chunk-VA2TSJRD.js";
import {
  marker
} from "./chunk-NJX644NS.js";
import {
  Message,
  MessageModule
} from "./chunk-R2ZB2QXR.js";
import {
  IftaLabel,
  IftaLabelModule
} from "./chunk-OFUEDVGW.js";
import "./chunk-2TYYYYD6.js";
import {
  ProjectCacheService
} from "./chunk-G2BOCB3X.js";
import "./chunk-BLPXXQHT.js";
import "./chunk-ILIZOPWP.js";
import "./chunk-YGX2ORCQ.js";
import {
  FetchService,
  getAnchorLinkContext,
  getCanadaLinkContext
} from "./chunk-DSFFIND2.js";
import "./chunk-JFBTM4UU.js";
import "./chunk-KQUPUGBW.js";
import "./chunk-2ZCCZAZK.js";
import {
  generateUrl,
  getUrlLang,
  is404,
  isValidUrl,
  normalizePath,
  normalizeUrl
} from "./chunk-4G6AUWLH.js";
import "./chunk-AANV3EEF.js";
import "./chunk-EE6A7F6V.js";
import "./chunk-QRQ5OLUX.js";
import {
  SelectButton,
  SelectButtonModule,
  ToggleButton,
  ToggleButtonModule
} from "./chunk-HWM2PXDI.js";
import "./chunk-TYYZY6IE.js";
import {
  Select,
  SelectModule
} from "./chunk-ROSQK2KC.js";
import {
  normalizeText
} from "./chunk-WFNOYUXK.js";
import {
  InputText,
  InputTextModule,
  environment
} from "./chunk-KQXJ2ZPF.js";
import {
  Button,
  ButtonModule,
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-YLLXVVEN.js";
import {
  ChangeDetectionStrategy,
  Component,
  DatePipe,
  DecimalPipe,
  Injectable,
  Input,
  Output,
  PercentPipe,
  TranslatePipe,
  TranslateService,
  computed,
  inject,
  input,
  output,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵclassProp,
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
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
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
} from "./chunk-V5R3BEOE.js";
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

// src/app/views/toolbox/standalone-tools/link-reports/components/global-link/global-link-reports.component.ts
var _c0 = () => ({ max: 1e4 });
var _c1 = (a0) => ({ count: a0 });
var _c2 = () => [];
var _forTrack0 = ($index, $item) => $item["value"];
var _forTrack1 = ($index, $item) => $item.value;
var _forTrack2 = ($index, $item) => $item.field;
function GlobalLinkReportsComponent_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "p-radiobutton", 6);
    \u0275\u0275listener("ngModelChange", function GlobalLinkReportsComponent_For_9_Template_p_radiobutton_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selectReport($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 7);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const report_r3 = ctx.$implicit;
    const \u0275$index_13_r4 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("inputId", "globalReports_" + \u0275$index_13_r4)("ngModel", ctx_r1.selectedGlobalReport())("value", report_r3["value"]);
    \u0275\u0275advance();
    \u0275\u0275classProp("text-red", report_r3["devOnly"]);
    \u0275\u0275property("for", "globalReports_" + \u0275$index_13_r4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 7, report_r3.label));
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_0_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "p-radiobutton", 6);
    \u0275\u0275listener("ngModelChange", function GlobalLinkReportsComponent_Conditional_10_Conditional_0_For_5_Template_p_radiobutton_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.setProblemMode($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 7);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const option_r6 = ctx.$implicit;
    const \u0275$index_30_r7 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("inputId", "problemMode_" + \u0275$index_30_r7)("ngModel", ctx_r1.problemMode())("value", option_r6.value);
    \u0275\u0275advance();
    \u0275\u0275property("for", "problemMode_" + \u0275$index_30_r7);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(option_r6.label);
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 11);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 12);
    \u0275\u0275repeaterCreate(4, GlobalLinkReportsComponent_Conditional_10_Conditional_0_For_5_Template, 4, 5, "div", 5, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "linkReports.sitewide.problemsOptions"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.problemOptions);
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_1_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "p-radiobutton", 6);
    \u0275\u0275listener("ngModelChange", function GlobalLinkReportsComponent_Conditional_10_Conditional_1_For_5_Template_p_radiobutton_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.setOrphanMode($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 7);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const option_r9 = ctx.$implicit;
    const \u0275$index_45_r10 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("inputId", "orphanMode_" + \u0275$index_45_r10)("ngModel", ctx_r1.orphanMode())("value", option_r9.value);
    \u0275\u0275advance();
    \u0275\u0275property("for", "orphanMode_" + \u0275$index_45_r10);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(option_r9.label);
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 13);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 14);
    \u0275\u0275repeaterCreate(4, GlobalLinkReportsComponent_Conditional_10_Conditional_1_For_5_Template, 4, 5, "div", 5, _forTrack1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "linkReports.sitewide.orphanOptions"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.orphanOptions);
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_2_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "p-radiobutton", 6);
    \u0275\u0275listener("ngModelChange", function GlobalLinkReportsComponent_Conditional_10_Conditional_2_For_5_Template_p_radiobutton_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r11);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.setTextMode($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 7);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const option_r12 = ctx.$implicit;
    const \u0275$index_60_r13 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("inputId", "linkTextMode_" + \u0275$index_60_r13)("ngModel", ctx_r1.textMode())("value", option_r12.value);
    \u0275\u0275advance();
    \u0275\u0275property("for", "linkTextMode_" + \u0275$index_60_r13);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(option_r12.label);
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_2_Conditional_6_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-message", 26);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, "linkReports.sitewide.linkText.truncated", \u0275\u0275pureFunction0(4, _c0)));
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_2_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-input-group", 17)(1, "p-iftalabel", 18)(2, "input", 19);
    \u0275\u0275listener("keydown.enter", function GlobalLinkReportsComponent_Conditional_10_Conditional_2_Conditional_6_Template_input_keydown_enter_2_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.searchText());
    })("ngModelChange", function GlobalLinkReportsComponent_Conditional_10_Conditional_2_Conditional_6_Template_input_ngModelChange_2_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.textQuery.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "label", 20);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "p-iftalabel", 21)(7, "p-select", 22);
    \u0275\u0275listener("ngModelChange", function GlobalLinkReportsComponent_Conditional_10_Conditional_2_Conditional_6_Template_p_select_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.textMatch.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "label", 23);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "p-inputgroup-addon", 24)(12, "p-button", 25);
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275listener("onClick", function GlobalLinkReportsComponent_Conditional_10_Conditional_2_Conditional_6_Template_p_button_onClick_12_listener() {
      \u0275\u0275restoreView(_r14);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.searchText());
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(14, GlobalLinkReportsComponent_Conditional_10_Conditional_2_Conditional_6_Conditional_14_Template, 3, 5, "p-message", 26);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", ctx_r1.textQuery());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 9, "linkReports.th.linkText"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", ctx_r1.textMatch())("options", ctx_r1.matchOptions);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 11, "common.match"));
    \u0275\u0275advance(3);
    \u0275\u0275property("disabled", ctx_r1.textQuery().trim().length < 3)("label", \u0275\u0275pipeBind1(13, 13, "common.search"))("loading", ctx_r1.loading());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.truncated() ? 14 : -1);
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 15);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 16);
    \u0275\u0275repeaterCreate(4, GlobalLinkReportsComponent_Conditional_10_Conditional_2_For_5_Template, 4, 5, "div", 5, _forTrack1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(6, GlobalLinkReportsComponent_Conditional_10_Conditional_2_Conditional_6_Template, 15, 15);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 2, "linkReports.sitewide.linkTextOptions"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.linkTextOptions);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.textMode() === "userQuery" ? 6 : -1);
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 8);
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-message", 9);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "linkReports.global.loadError"));
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_5_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-iftalabel", 29)(1, "p-inputnumber", 31);
    \u0275\u0275listener("ngModelChange", function GlobalLinkReportsComponent_Conditional_10_Conditional_5_Conditional_8_Template_p_inputnumber_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r15);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.textLimit.set($event ?? 25));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 32);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("max", 1e3)("min", 1)("ngModel", ctx_r1.textLimit());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 4, "common.numberToShow"));
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 34);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r16 = ctx.$implicit;
    const \u0275$index_133_r17 = ctx.$index;
    \u0275\u0275classProp("border-left-1", !(\u0275$index_133_r17 === 0))("text-center", col_r16.type === "number" || col_r16.type === "date" || col_r16.type === "status");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 5, col_r16.header), " ");
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr");
    \u0275\u0275repeaterCreate(1, GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_10_For_2_Template, 3, 7, "th", 33, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const columns_r18 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(columns_r18);
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_For_2_Case_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 39);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const url_r19 = ctx;
    const ctx_r1 = \u0275\u0275nextContext(6);
    \u0275\u0275property("href", ctx_r1.generateUrl(url_r19), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(url_r19);
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_For_2_Case_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 40);
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_For_2_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37);
    \u0275\u0275conditionalCreate(1, GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_For_2_Case_1_Conditional_1_Template, 2, 2, "a", 39)(2, GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_For_2_Case_1_Conditional_2_Template, 1, 0, "i", 40);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_19_0;
    const col_r20 = \u0275\u0275nextContext().$implicit;
    const row_r21 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_19_0 = row_r21[col_r20.field]) ? 1 : 2, tmp_19_0);
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_For_2_Case_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 40);
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_For_2_Case_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 41);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "number");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r20 = \u0275\u0275nextContext(2).$implicit;
    const row_r21 = \u0275\u0275nextContext().$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind3(2, 1, row_r21[col_r20.field], "1.0-0", ctx_r1.projectCache.numberLocale()), " ");
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_For_2_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38);
    \u0275\u0275conditionalCreate(1, GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_For_2_Case_2_Conditional_1_Template, 1, 0, "i", 40)(2, GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_For_2_Case_2_Conditional_2_Template, 3, 5, "span", 41);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r20 = \u0275\u0275nextContext().$implicit;
    const row_r21 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r21[col_r20.field] === -1 ? 1 : 2);
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_For_2_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r20 = \u0275\u0275nextContext().$implicit;
    const row_r21 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind2(2, 1, row_r21[col_r20.field], "yyyy-MM-dd"), " ");
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_For_2_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 38);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r20 = \u0275\u0275nextContext().$implicit;
    const row_r21 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(2, 1, "linkReports.status." + row_r21[col_r20.field]), " ");
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_For_2_Case_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", ctx, " ");
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_For_2_Case_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 42);
    \u0275\u0275element(1, "i", 40);
    \u0275\u0275elementEnd();
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_For_2_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_For_2_Case_5_Conditional_0_Template, 1, 1)(1, GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_For_2_Case_5_Conditional_1_Template, 2, 0, "div", 42);
  }
  if (rf & 2) {
    let tmp_19_0;
    const col_r20 = \u0275\u0275nextContext().$implicit;
    const row_r21 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275conditional((tmp_19_0 = row_r21[col_r20.field]) ? 0 : 1, tmp_19_0);
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 36);
    \u0275\u0275conditionalCreate(1, GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_For_2_Case_1_Template, 3, 1, "div", 37)(2, GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_For_2_Case_2_Template, 3, 1, "div", 38)(3, GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_For_2_Case_3_Template, 3, 4, "div", 38)(4, GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_For_2_Case_4_Template, 3, 3, "div", 38)(5, GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_For_2_Case_5_Template, 2, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_19_0;
    const col_r20 = ctx.$implicit;
    const \u0275$index_142_r22 = ctx.$index;
    \u0275\u0275classProp("border-left-1", !(\u0275$index_142_r22 === 0));
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_19_0 = col_r20.type) === "url" ? 1 : tmp_19_0 === "number" ? 2 : tmp_19_0 === "date" ? 3 : tmp_19_0 === "status" ? 4 : 5);
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr");
    \u0275\u0275repeaterCreate(1, GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_For_2_Template, 6, 3, "td", 35, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const columns_r23 = ctx.columns;
    \u0275\u0275advance();
    \u0275\u0275repeater(columns_r23);
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 27)(1, "div")(2, "h3", 28);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 28);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(8, GlobalLinkReportsComponent_Conditional_10_Conditional_5_Conditional_8_Template, 5, 6, "p-iftalabel", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p-table", 30);
    \u0275\u0275template(10, GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_10_Template, 3, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(12, GlobalLinkReportsComponent_Conditional_10_Conditional_5_ng_template_12_Template, 3, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_5_0;
    let tmp_6_0;
    let tmp_8_0;
    const report_r24 = \u0275\u0275nextContext();
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 5, (tmp_5_0 = ctx_r1.config()) == null ? null : tmp_5_0.header));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(7, 7, (tmp_6_0 = ctx_r1.config()) == null ? null : tmp_6_0.description, \u0275\u0275pureFunction1(10, _c1, ctx_r1.rows().length)));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(report_r24 === "linkText" && ctx_r1.textMode() !== "userQuery" ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("columns", ((tmp_8_0 = ctx_r1.config()) == null ? null : tmp_8_0.columns) ?? \u0275\u0275pureFunction0(12, _c2))("value", ctx_r1.rows());
  }
}
function GlobalLinkReportsComponent_Conditional_10_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-message", 10);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "linkReports.global.empty"));
  }
}
function GlobalLinkReportsComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, GlobalLinkReportsComponent_Conditional_10_Conditional_0_Template, 6, 3);
    \u0275\u0275conditionalCreate(1, GlobalLinkReportsComponent_Conditional_10_Conditional_1_Template, 6, 3);
    \u0275\u0275conditionalCreate(2, GlobalLinkReportsComponent_Conditional_10_Conditional_2_Template, 7, 4);
    \u0275\u0275conditionalCreate(3, GlobalLinkReportsComponent_Conditional_10_Conditional_3_Template, 1, 0, "i", 8)(4, GlobalLinkReportsComponent_Conditional_10_Conditional_4_Template, 3, 3, "p-message", 9)(5, GlobalLinkReportsComponent_Conditional_10_Conditional_5_Template, 14, 13)(6, GlobalLinkReportsComponent_Conditional_10_Conditional_6_Template, 3, 3, "p-message", 10);
  }
  if (rf & 2) {
    let tmp_5_0;
    const report_r24 = ctx;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(report_r24 === "problem" ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(report_r24 === "orphan" ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(report_r24 === "linkText" ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loading() ? 3 : ctx_r1.loadError() ? 4 : ((tmp_5_0 = ctx_r1.rows()) == null ? null : tmp_5_0.length) ? 5 : ctx_r1.config() && ctx_r1.rows() ? 6 : -1);
  }
}
var REPORTS = {
  //Problems
  notFound: {
    header: marker("linkReports.sitewide.problem.notFound"),
    description: marker("linkReports.sitewide.problem.notFound.description"),
    columns: [
      { header: marker("common.path"), field: "path", type: "url" },
      { header: marker("common.status"), field: "status", type: "status" },
      { header: marker("linkReports.th.referrerCount"), field: "referrerCount", type: "number" },
      { header: marker("linkReports.th.lastChecked"), field: "lastChecked", type: "date" }
    ]
  },
  redirected: {
    header: marker("linkReports.sitewide.problem.redirected"),
    description: marker("linkReports.sitewide.problem.redirected.description"),
    columns: [
      { header: marker("common.path"), field: "path", type: "url" },
      { header: marker("common.status"), field: "status", type: "status" },
      { header: marker("linkReports.th.redirectsTo"), field: "redirectTo", type: "url" },
      { header: marker("linkReports.th.referrerCount"), field: "referrerCount", type: "number" },
      { header: marker("linkReports.th.lastChecked"), field: "lastChecked", type: "date" }
    ]
  },
  unexpected: {
    header: marker("linkReports.sitewide.problem.unexpected"),
    description: marker("linkReports.sitewide.problem.unexpected.description"),
    columns: [
      { header: marker("common.path"), field: "path", type: "url" },
      { header: marker("common.status"), field: "status", type: "status" },
      { header: marker("linkReports.th.referrerCount"), field: "referrerCount", type: "number" },
      { header: marker("linkReports.th.lastChecked"), field: "lastChecked", type: "date" }
    ]
  },
  //Orphans
  trueOrphaned: {
    header: marker("linkReports.sitewide.orphan.trueOrphaned"),
    description: marker("linkReports.sitewide.orphan.trueOrphaned.description"),
    columns: [
      { header: marker("common.path"), field: "path", type: "url" },
      { header: marker("linkReports.th.h1"), field: "h1", type: "text" },
      { header: marker("linkReports.th.referrerCount"), field: "mainReferrerCount", type: "number" },
      { header: marker("common.modified"), field: "lastmod", type: "date" }
    ]
  },
  iaOrphaned: {
    header: marker("linkReports.sitewide.orphan.iaOrphaned"),
    description: marker("linkReports.sitewide.orphan.iaOrphaned.description"),
    columns: [
      { header: marker("common.path"), field: "path", type: "url" },
      { header: marker("linkReports.th.h1"), field: "h1", type: "text" },
      { header: marker("linkReports.th.referrerCount"), field: "mainReferrerCount", type: "number" },
      { header: marker("common.modified"), field: "lastmod", type: "date" },
      { header: marker("linkReports.th.parent"), field: "parentPath", type: "url" }
    ]
  },
  //Link text
  userQuery: {
    header: marker("linkReports.sitewide.linkText.userQuery"),
    description: marker("linkReports.sitewide.linkText.userQuery.description"),
    columns: [
      { header: marker("linkReports.th.referencedFrom"), field: "fromPath", type: "url" },
      { header: marker("linkReports.th.linkText"), field: "text", type: "text" },
      { header: marker("linkReports.th.linksTo"), field: "dest", type: "url" }
    ]
  },
  mostCommon: {
    header: marker("linkReports.sitewide.linkText.mostCommon"),
    description: marker("linkReports.sitewide.linkText.mostCommon.description"),
    columns: [
      { header: marker("linkReports.th.linkText"), field: "text", type: "text" },
      { header: marker("linkReports.th.count"), field: "count", type: "number" }
    ]
  },
  leastCommon: {
    header: marker("linkReports.sitewide.linkText.leastCommon"),
    description: marker("linkReports.sitewide.linkText.leastCommon.description"),
    columns: [
      { header: marker("linkReports.th.linkText"), field: "text", type: "text" },
      { header: marker("linkReports.th.count"), field: "count", type: "number" }
    ]
  },
  //Unpublished
  unpublished: {
    header: marker("linkReports.sitewide.option.unpublished"),
    description: marker("linkReports.sitewide.option.unpublished.description"),
    columns: [
      { header: marker("common.path"), field: "path", type: "url" },
      { header: marker("linkReports.th.h1"), field: "h1", type: "text" },
      { header: marker("common.status"), field: "status", type: "status" },
      { header: marker("linkReports.th.unpublishedAt"), field: "unpublishedAt", type: "date" }
    ]
  }
};
var GlobalLinkReportsComponent = class _GlobalLinkReportsComponent {
  translate = inject(TranslateService);
  linksService = inject(LinksService);
  styleCardService = inject(StyleCardService);
  projectCache = inject(ProjectCacheService);
  prod = environment.production;
  generateUrl = generateUrl;
  selectedGlobalReport = signal(null, ...ngDevMode ? [{ debugName: "selectedGlobalReport" }] : (
    /* istanbul ignore next */
    []
  ));
  problemMode = signal(null, ...ngDevMode ? [{ debugName: "problemMode" }] : (
    /* istanbul ignore next */
    []
  ));
  orphanMode = signal(null, ...ngDevMode ? [{ debugName: "orphanMode" }] : (
    /* istanbul ignore next */
    []
  ));
  textMode = signal("userQuery", ...ngDevMode ? [{ debugName: "textMode" }] : (
    /* istanbul ignore next */
    []
  ));
  textLimit = signal(25, ...ngDevMode ? [{ debugName: "textLimit" }] : (
    /* istanbul ignore next */
    []
  ));
  /***************************************************
   ********** START OF REPORT CONFIGURATION **********
   ***************************************************/
  /** Filters devOnly options out of the production build */
  forEnv(options) {
    return this.prod ? options.filter((option) => !option.devOnly) : options;
  }
  /** All sitewide reports */
  get reportTypes() {
    return this.forEnv([
      { label: this.translate.instant("linkReports.sitewide.option.problem"), value: "problem" },
      { label: this.translate.instant("linkReports.sitewide.option.orphan"), value: "orphan" },
      { label: this.translate.instant("linkReports.sitewide.option.linkText"), value: "linkText" },
      { label: this.translate.instant("linkReports.sitewide.option.unpublished"), value: "unpublished" }
    ]);
  }
  /** Problem report options */
  get problemOptions() {
    return [
      { label: this.translate.instant("linkReports.sitewide.problem.notFound"), value: "notFound" },
      { label: this.translate.instant("linkReports.sitewide.problem.redirected"), value: "redirected" },
      { label: this.translate.instant("linkReports.sitewide.problem.unexpected"), value: "unexpected" }
    ];
  }
  /** Orphan report options */
  get orphanOptions() {
    return [
      { label: this.translate.instant("linkReports.sitewide.orphan.trueOrphaned"), value: "trueOrphaned" },
      { label: this.translate.instant("linkReports.sitewide.orphan.iaOrphaned"), value: "iaOrphaned" }
    ];
  }
  /** Link text report options */
  get linkTextOptions() {
    return [
      { label: this.translate.instant("linkReports.sitewide.linkText.userQuery"), value: "userQuery" },
      { label: this.translate.instant("linkReports.sitewide.linkText.mostCommon"), value: "mostCommon" },
      { label: this.translate.instant("linkReports.sitewide.linkText.leastCommon"), value: "leastCommon" }
    ];
  }
  /** Link text match options */
  get matchOptions() {
    return [
      { label: this.translate.instant("common.match.contains"), value: "contains" },
      { label: this.translate.instant("common.match.startsWith"), value: "startsWith" },
      { label: this.translate.instant("common.match.endsWith"), value: "endsWith" },
      { label: this.translate.instant("common.match.exact"), value: "exact" }
    ];
  }
  /********** END OF REPORT CONFIGURATION **********/
  /** Loaded once per visit */
  unpublishedPages = signal(null, ...ngDevMode ? [{ debugName: "unpublishedPages" }] : (
    /* istanbul ignore next */
    []
  ));
  problemPages = signal(null, ...ngDevMode ? [{ debugName: "problemPages" }] : (
    /* istanbul ignore next */
    []
  ));
  orphanPages = signal(null, ...ngDevMode ? [{ debugName: "orphanPages" }] : (
    /* istanbul ignore next */
    []
  ));
  iaOrphanPages = signal(null, ...ngDevMode ? [{ debugName: "iaOrphanPages" }] : (
    /* istanbul ignore next */
    []
  ));
  loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : (
    /* istanbul ignore next */
    []
  ));
  loadError = signal(false, ...ngDevMode ? [{ debugName: "loadError" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Link text search */
  textQuery = signal("", ...ngDevMode ? [{ debugName: "textQuery" }] : (
    /* istanbul ignore next */
    []
  ));
  textMatch = signal("contains", ...ngDevMode ? [{ debugName: "textMatch" }] : (
    /* istanbul ignore next */
    []
  ));
  textHits = signal(null, ...ngDevMode ? [{ debugName: "textHits" }] : (
    /* istanbul ignore next */
    []
  ));
  truncated = signal(false, ...ngDevMode ? [{ debugName: "truncated" }] : (
    /* istanbul ignore next */
    []
  ));
  textCounts = signal(null, ...ngDevMode ? [{ debugName: "textCounts" }] : (
    /* istanbul ignore next */
    []
  ));
  config = computed(() => {
    const type = this.selectedGlobalReport();
    const report = type === "problem" ? this.problemMode() : type === "orphan" ? this.orphanMode() : type === "linkText" ? this.textMode() : type;
    return report ? REPORTS[report] : null;
  }, ...ngDevMode ? [{ debugName: "config" }] : (
    /* istanbul ignore next */
    []
  ));
  rows = computed(() => {
    const report = this.selectedGlobalReport();
    if (report === "problem") {
      const mode = this.problemMode();
      if (!mode)
        return null;
      return this.problemPages()?.filter((page) => page.status === mode) ?? null;
    }
    if (report === "orphan") {
      const mode = this.orphanMode();
      if (!mode)
        return null;
      return mode === "trueOrphaned" ? this.orphanPages() : this.iaOrphanPages();
    }
    if (report === "linkText") {
      const mode = this.textMode();
      if (mode === "userQuery")
        return this.textHits();
      const counts = this.textCounts();
      if (!counts)
        return null;
      const n = this.textLimit();
      return mode === "mostCommon" ? counts.slice(0, n) : [...counts].sort((a, b) => a.count - b.count || a.text.localeCompare(b.text)).slice(0, n);
    }
    if (report === "unpublished")
      return this.unpublishedPages();
    return null;
  }, ...ngDevMode ? [{ debugName: "rows" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Loads the data behind the selected report, if it isn't loaded yet */
  selectReport(report) {
    return __async(this, null, function* () {
      this.selectedGlobalReport.set(report);
      this.loadError.set(false);
      const needsUnpublished = report === "unpublished" && !this.unpublishedPages();
      const needsProblems = report === "problem" && !this.problemPages();
      const needsTrueOrphans = report === "orphan" && this.orphanMode() === "trueOrphaned" && !this.orphanPages();
      const needsIaOrphans = report === "orphan" && this.orphanMode() === "iaOrphaned" && !this.iaOrphanPages();
      if (!needsUnpublished && !needsProblems && !needsTrueOrphans && !needsIaOrphans)
        return;
      this.loading.set(true);
      try {
        if (needsUnpublished)
          this.unpublishedPages.set((yield this.linksService.getAllUnpublished()).reverse());
        if (needsProblems)
          this.problemPages.set(yield this.linksService.getAllProblems());
        if (needsTrueOrphans)
          this.orphanPages.set((yield this.linksService.getAllOrphans()).map((page) => __spreadProps(__spreadValues({}, page), { mainReferrerCount: 0 })));
        if (needsIaOrphans)
          this.iaOrphanPages.set(yield this.linksService.getAllIaOrphans());
      } catch (e) {
        this.loadError.set(true);
      } finally {
        this.loading.set(false);
      }
    });
  }
  /** Switches between broken, redirected, and unexpected links, loading the data on first use */
  setProblemMode(mode) {
    this.problemMode.set(mode);
    void this.selectReport("problem");
  }
  /** Switches between true and IA orphans, loading the data on first use */
  setOrphanMode(mode) {
    this.orphanMode.set(mode);
    void this.selectReport("orphan");
  }
  /** Switches between search, most common, and least common. Counts load on first use. */
  setTextMode(mode) {
    this.textMode.set(mode);
    if (mode !== "userQuery" && !this.textCounts() && !this.loading())
      void this.loadTextCounts();
  }
  /** Every <main> link text with its count (one full scan of the links table) */
  loadTextCounts() {
    return __async(this, null, function* () {
      this.loading.set(true);
      this.loadError.set(false);
      try {
        this.textCounts.set(yield this.linksService.getLinkTextCounts());
      } catch (e) {
        this.loadError.set(true);
      } finally {
        this.loading.set(false);
      }
    });
  }
  /** Searches <main> link text. Called with arguments when a common text is clicked. */
  searchText() {
    return __async(this, arguments, function* (query = this.textQuery(), match = this.textMatch()) {
      this.textQuery.set(query);
      this.textMatch.set(match);
      if (query.trim().length < 3)
        return;
      this.loading.set(true);
      this.loadError.set(false);
      try {
        const { items, truncated } = yield this.linksService.searchAllLinkText(query, match);
        this.textHits.set(items);
        this.truncated.set(truncated);
      } catch (e) {
        this.loadError.set(true);
      } finally {
        this.loading.set(false);
      }
    });
  }
  static \u0275fac = function GlobalLinkReportsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _GlobalLinkReportsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GlobalLinkReportsComponent, selectors: [["aida-global-link-reports"]], decls: 11, vars: 9, consts: [["header", ""], ["body", ""], [1, "mt-0"], ["for", "globalReports", 1, "mb-1", "font-semibold", "block"], ["id", "globalReports", "role", "radiogroup", 1, "flex", "flex-row", "gap-3", "my-1"], [1, "field-radiobutton", "flex", "flex-row", "align-items-center", "gap-2", "mt-2"], ["size", "large", 3, "ngModelChange", "inputId", "ngModel", "value"], [1, "cursor-pointer", "font-semibold", 3, "for"], [1, "pi", "pi-spinner", "pi-spin", "text-2xl", "text-primary", "mt-4"], ["icon", "pi pi-times-circle", "severity", "error"], ["icon", "pi pi-info-circle", "severity", "info"], ["for", "problemOptions", 1, "mb-1", "font-semibold", "block"], ["id", "problemOptions", "role", "radiogroup", 1, "flex", "flex-row", "gap-3", "my-1"], ["for", "orphanOptions", 1, "mb-1", "font-semibold", "block"], ["id", "orphanOptions", "role", "radiogroup", 1, "flex", "flex-row", "gap-3", "my-1"], ["for", "textOptions", 1, "mb-1", "font-semibold", "block"], ["id", "textOptions", "role", "radiogroup", 1, "flex", "flex-row", "gap-3", "my-1"], [1, "my-3", "w-limited"], [1, "flex-1"], ["id", "linkTextQuery", "fluid", "", "pInputText", "", "type", "text", "variant", "outlined", 1, "secondary-outline", 3, "keydown.enter", "ngModelChange", "ngModel"], ["for", "linkTextQuery"], [1, "w-12rem", "flex-shrink-0"], ["fluid", "", "inputId", "linkTextMatch", "optionLabel", "label", "optionValue", "value", 3, "ngModelChange", "ngModel", "options"], ["for", "linkTextMatch"], [1, "flex-shrink-0"], ["icon", "pi pi-search", 1, "h-full", "white-space-nowrap", 3, "onClick", "disabled", "label", "loading"], ["icon", "pi pi-exclamation-triangle", "severity", "warn"], [1, "flex", "align-items-end", "gap-5", "mb-3"], [1, "my-0"], [1, "block", "w-12rem"], ["size", "small", "stripedRows", "", 1, "w-limited", 3, "columns", "value"], ["fluid", "", "inputId", "linkTextLimit", "mode", "decimal", "showButtons", "", "variant", "outlined", 1, "secondary-outline", 3, "ngModelChange", "max", "min", "ngModel"], ["for", "linkTextLimit"], ["scope", "col", 1, "white-space-nowrap", 3, "border-left-1", "text-center"], ["scope", "col", 1, "white-space-nowrap"], [1, "vertical-align-top", 3, "border-left-1"], [1, "vertical-align-top"], [1, "break-all"], [1, "flex", "justify-content-center", "white-space-nowrap"], ["rel", "noopener noreferrer", "target", "_blank", 3, "href"], [1, "pi", "pi-minus", "text-gray-400", "text-2xl"], [1, "w-4rem", "text-right", "tabular-nums"], [1, "flex", "justify-content-center"]], template: function GlobalLinkReportsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div")(1, "h2", 2);
      \u0275\u0275text(2);
      \u0275\u0275pipe(3, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "label", 3);
      \u0275\u0275text(5);
      \u0275\u0275pipe(6, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 4);
      \u0275\u0275repeaterCreate(8, GlobalLinkReportsComponent_For_9_Template, 5, 9, "div", 5, _forTrack0);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(10, GlobalLinkReportsComponent_Conditional_10_Template, 7, 4);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      let tmp_4_0;
      \u0275\u0275classMap(ctx.styleCardService.cardStyles());
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 5, "linkReports.global._title"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 7, "linkReports.chooseReport"));
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.reportTypes);
      \u0275\u0275advance(2);
      \u0275\u0275conditional((tmp_4_0 = ctx.selectedGlobalReport()) ? 10 : -1, tmp_4_0);
    }
  }, dependencies: [
    FormsModule,
    DefaultValueAccessor,
    NgControlStatus,
    NgModel,
    ButtonModule,
    Button,
    IftaLabelModule,
    IftaLabel,
    InputGroupAddonModule,
    InputGroupAddon,
    InputGroupModule,
    InputGroup,
    InputNumberModule,
    InputNumber,
    InputTextModule,
    InputText,
    MessageModule,
    Message,
    RadioButtonModule,
    RadioButton,
    SelectModule,
    Select,
    TableModule,
    Table,
    DatePipe,
    DecimalPipe,
    TranslatePipe
  ], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GlobalLinkReportsComponent, [{
    type: Component,
    args: [{ selector: "aida-global-link-reports", imports: [
      DatePipe,
      DecimalPipe,
      FormsModule,
      TranslatePipe,
      ButtonModule,
      IftaLabelModule,
      InputGroupAddonModule,
      InputGroupModule,
      InputNumberModule,
      InputTextModule,
      MessageModule,
      RadioButtonModule,
      SelectModule,
      TableModule
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div [class]="styleCardService.cardStyles()">
  <h2 class="mt-0">{{ 'linkReports.global._title' | translate }}</h2>
  <label class="mb-1 font-semibold block" for="globalReports">{{ 'linkReports.chooseReport' | translate }}</label>
  <div id="globalReports" class="flex flex-row gap-3 my-1" role="radiogroup">
    @for (report of reportTypes; track report['value']; let i = $index) {
      <div class="field-radiobutton flex flex-row align-items-center gap-2 mt-2">
        <p-radiobutton [inputId]="'globalReports_' + i" [ngModel]="selectedGlobalReport()" [value]="report['value']" (ngModelChange)="selectReport($event)" size="large" />
        <label [class.text-red]="report['devOnly']" [for]="'globalReports_' + i" class="cursor-pointer font-semibold">{{ report.label | translate }}</label>
      </div>
    }
  </div>
  @if (selectedGlobalReport(); as report) {
    <!-- Problem subreports-->
    @if (report === 'problem') {
      <label class="mb-1 font-semibold block" for="problemOptions">{{ 'linkReports.sitewide.problemsOptions' | translate }}</label>
      <div id="problemOptions" class="flex flex-row gap-3 my-1" role="radiogroup">
        @for (option of problemOptions; track option.value; let i = $index) {
          <div class="field-radiobutton flex flex-row align-items-center gap-2 mt-2">
            <p-radiobutton [inputId]="'problemMode_' + i" [ngModel]="problemMode()" [value]="option.value" (ngModelChange)="setProblemMode($event)" size="large" />
            <label [for]="'problemMode_' + i" class="cursor-pointer font-semibold">{{ option.label }}</label>
          </div>
        }
      </div>
    }
    <!-- Orphan subreports-->
    @if (report === 'orphan') {
      <label class="mb-1 font-semibold block" for="orphanOptions">{{ 'linkReports.sitewide.orphanOptions' | translate }}</label>
      <div id="orphanOptions" class="flex flex-row gap-3 my-1" role="radiogroup">
        @for (option of orphanOptions; track option.value; let i = $index) {
          <div class="field-radiobutton flex flex-row align-items-center gap-2 mt-2">
            <p-radiobutton [inputId]="'orphanMode_' + i" [ngModel]="orphanMode()" [value]="option.value" (ngModelChange)="setOrphanMode($event)" size="large" />
            <label [for]="'orphanMode_' + i" class="cursor-pointer font-semibold">{{ option.label }}</label>
          </div>
        }
      </div>
    }
    <!-- Link text subreports-->
    @if (report === 'linkText') {
      <label class="mb-1 font-semibold block" for="textOptions">{{ 'linkReports.sitewide.linkTextOptions' | translate }}</label>
      <div id="textOptions" class="flex flex-row gap-3 my-1" role="radiogroup">
        @for (option of linkTextOptions; track option.value; let i = $index) {
          <div class="field-radiobutton flex flex-row align-items-center gap-2 mt-2">
            <p-radiobutton [inputId]="'linkTextMode_' + i" [ngModel]="textMode()" [value]="option.value" (ngModelChange)="setTextMode($event)" size="large" />
            <label [for]="'linkTextMode_' + i" class="cursor-pointer font-semibold">{{ option.label }}</label>
          </div>
        }
      </div>
      @if (textMode() === 'userQuery') {
        <p-input-group class="my-3 w-limited">
          <p-iftalabel class="flex-1">
            <input
              id="linkTextQuery"
              [ngModel]="textQuery()"
              (keydown.enter)="searchText()"
              (ngModelChange)="textQuery.set($event)"
              class="secondary-outline"
              fluid
              pInputText
              type="text"
              variant="outlined"
            />
            <label for="linkTextQuery">{{ 'linkReports.th.linkText' | translate }}</label>
          </p-iftalabel>
          <p-iftalabel class="w-12rem flex-shrink-0">
            <p-select [ngModel]="textMatch()" [options]="matchOptions" (ngModelChange)="textMatch.set($event)" fluid inputId="linkTextMatch" optionLabel="label" optionValue="value" />
            <label for="linkTextMatch">{{ 'common.match' | translate }}</label>
          </p-iftalabel>
          <p-inputgroup-addon class="flex-shrink-0">
            <p-button
              [disabled]="textQuery().trim().length < 3"
              [label]="'common.search' | translate"
              [loading]="loading()"
              (onClick)="searchText()"
              class="h-full white-space-nowrap"
              icon="pi pi-search"
            />
          </p-inputgroup-addon>
        </p-input-group>
        @if (truncated()) {
          <p-message icon="pi pi-exclamation-triangle" severity="warn">{{ 'linkReports.sitewide.linkText.truncated' | translate: { max: 10000 } }}</p-message>
        }
      }
    }

    @if (loading()) {
      <i class="pi pi-spinner pi-spin text-2xl text-primary mt-4"></i>
    } @else if (loadError()) {
      <p-message icon="pi pi-times-circle" severity="error">{{ 'linkReports.global.loadError' | translate }}</p-message>
    } @else if (rows()?.length) {
      <div class="flex align-items-end gap-5 mb-3">
        <div>
          <h3 class="my-0">{{ config()?.header | translate }}</h3>
          <p class="my-0">{{ config()?.description | translate: { count: rows()!.length } }}</p>
        </div>
        @if (report === 'linkText' && textMode() !== 'userQuery') {
          <p-iftalabel class="block w-12rem">
            <p-inputnumber
              [max]="1000"
              [min]="1"
              [ngModel]="textLimit()"
              (ngModelChange)="textLimit.set($event ?? 25)"
              class="secondary-outline"
              fluid
              inputId="linkTextLimit"
              mode="decimal"
              showButtons
              variant="outlined"
            />
            <label for="linkTextLimit">{{ 'common.numberToShow' | translate }}</label>
          </p-iftalabel>
        }
      </div>
      <p-table [columns]="config()?.columns ?? []" [value]="rows()!" class="w-limited" size="small" stripedRows>
        <ng-template #header let-columns>
          <tr>
            @for (col of columns; track col.field) {
              <th [class.border-left-1]="!$first" [class.text-center]="col.type === 'number' || col.type === 'date' || col.type === 'status'" class="white-space-nowrap" scope="col">
                {{ col.header | translate }}
              </th>
            }
          </tr>
        </ng-template>
        <ng-template #body let-columns="columns" let-row>
          <tr>
            @for (col of columns; track col.field) {
              <td [class.border-left-1]="!$first" class="vertical-align-top">
                @switch (col.type) {
                  @case ('url') {
                    <div class="break-all">
                      @if (row[col.field]; as url) {
                        <a [href]="generateUrl(url)" rel="noopener noreferrer" target="_blank">{{ url }}</a>
                      } @else {
                        <i class="pi pi-minus text-gray-400 text-2xl"></i>
                      }
                    </div>
                  }
                  @case ('number') {
                    <div class="flex justify-content-center white-space-nowrap">
                      @if (row[col.field] === -1) {
                        <i class="pi pi-minus text-gray-400 text-2xl"></i>
                      } @else {
                        <span class="w-4rem text-right tabular-nums">
                          {{ row[col.field] | number: '1.0-0' : projectCache.numberLocale() }}
                        </span>
                      }
                    </div>
                  }
                  @case ('date') {
                    <div class="flex justify-content-center white-space-nowrap">
                      {{ row[col.field] | date: 'yyyy-MM-dd' }}
                    </div>
                  }
                  @case ('status') {
                    <div class="flex justify-content-center white-space-nowrap">
                      {{ 'linkReports.status.' + row[col.field] | translate }}
                    </div>
                  }
                  @default {
                    @if (row[col.field]; as text) {
                      {{ text }}
                    } @else {
                      <div class="flex justify-content-center"><i class="pi pi-minus text-gray-400 text-2xl"></i></div>
                    }
                  }
                }
              </td>
            }
          </tr>
        </ng-template>
      </p-table>
    } @else if (config() && rows()) {
      <p-message icon="pi pi-info-circle" severity="info">{{ 'linkReports.global.empty' | translate }}</p-message>
    }
  }
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GlobalLinkReportsComponent, { className: "GlobalLinkReportsComponent", filePath: "src/app/views/toolbox/standalone-tools/link-reports/components/global-link/global-link-reports.component.ts", lineNumber: 163 });
})();

// src/app/views/toolbox/standalone-tools/link-reports/components/single-link/single-link-counts.component.ts
function SingleLinkCountsComponent_Conditional_10_ng_template_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "th", 14);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "th", 14);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "th", 14);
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
function SingleLinkCountsComponent_Conditional_10_ng_template_21_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const row_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", row_r1.en, " ");
  }
}
function SingleLinkCountsComponent_Conditional_10_ng_template_21_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 16);
  }
}
function SingleLinkCountsComponent_Conditional_10_ng_template_21_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const row_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", row_r1.fr, " ");
  }
}
function SingleLinkCountsComponent_Conditional_10_ng_template_21_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 16);
  }
}
function SingleLinkCountsComponent_Conditional_10_ng_template_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "th", 15);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td");
    \u0275\u0275conditionalCreate(5, SingleLinkCountsComponent_Conditional_10_ng_template_21_Conditional_5_Template, 1, 1)(6, SingleLinkCountsComponent_Conditional_10_ng_template_21_Conditional_6_Template, 1, 0, "i", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275conditionalCreate(8, SingleLinkCountsComponent_Conditional_10_ng_template_21_Conditional_8_Template, 1, 1)(9, SingleLinkCountsComponent_Conditional_10_ng_template_21_Conditional_9_Template, 1, 0, "i", 16);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const row_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 3, row_r1.label));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(row_r1.en ? 5 : 6);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(row_r1.fr ? 8 : 9);
  }
}
function SingleLinkCountsComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "h2", 10);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 10)(5, "span", 11);
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275pipe(8, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 12)(12, "span", 11);
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275pipe(15, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(16);
    \u0275\u0275pipe(17, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "p-table", 13);
    \u0275\u0275template(19, SingleLinkCountsComponent_Conditional_10_ng_template_19_Template, 10, 9, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(21, SingleLinkCountsComponent_Conditional_10_ng_template_21_Template, 10, 5, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r1.styleCardService.cardStyles());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 10, "linkReports.countFor"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(7, 12, "common.language.english"), "", \u0275\u0275pipeBind1(8, 14, "common.colon"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.enUrl() || \u0275\u0275pipeBind1(10, 16, "common.unavailable"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(14, 18, "common.language.french"), "", \u0275\u0275pipeBind1(15, 20, "common.colon"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r1.frUrl() || \u0275\u0275pipeBind1(17, 22, "common.unavailable"), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("value", ctx_r1.countRows());
  }
}
function SingleLinkCountsComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-message", 8);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "linkReports.countError"));
  }
}
function SingleLinkCountsComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-message", 9);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "linkReports.noPathMessage"));
  }
}
var SingleLinkCountsComponent = class _SingleLinkCountsComponent {
  styleCardService = inject(StyleCardService);
  linksService = inject(LinksService);
  pageUrl = "";
  /**********************************************************
   ********** START OF SIGNALS AND OTHER VARIABLES **********
   **********************************************************/
  /** Outputs */
  urlEn = output();
  urlFr = output();
  selectedLang = output();
  isValid = output();
  /** EN/FR URLs */
  enUrl = signal("", ...ngDevMode ? [{ debugName: "enUrl" }] : (
    /* istanbul ignore next */
    []
  ));
  frUrl = signal("", ...ngDevMode ? [{ debugName: "frUrl" }] : (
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
  resetSignals() {
    this.enUrl.set("");
    this.frUrl.set("");
    this.countRows.set([]);
    this.hasCountError.set(false);
    this.loadingCount.set(true);
  }
  /********** END OF SIGNALS AND OTHER VARIABLES **********/
  /**************************************************
   ********** START OF LINK COUNT FUNCTION **********
   **************************************************/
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
        this.selectedLang.emit(lang);
        this.urlEn.emit(enUrl);
        this.urlFr.emit(frUrl);
        this.isValid.emit(true);
        this.enUrl.set(enUrl);
        this.frUrl.set(frUrl);
        const [en, fr] = yield Promise.all([enUrl ? this.linksService.getCounts(enUrl) : null, frUrl ? this.linksService.getCounts(frUrl) : null]);
        const countTypes = [
          { key: "referrers", label: marker("linkReports.data.option.mainRefLinks") },
          { key: "breadcrumb", label: marker("linkReports.data.option.bcRefLinks") },
          { key: "children", label: marker("linkReports.data.option.childPaths") },
          { key: "outgoing", label: marker("linkReports.data.option.outLinks") }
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
  static \u0275fac = function SingleLinkCountsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SingleLinkCountsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SingleLinkCountsComponent, selectors: [["aida-single-link-counts"]], outputs: { urlEn: "urlEn", urlFr: "urlFr", selectedLang: "selectedLang", isValid: "isValid" }, decls: 13, vars: 9, consts: [["header", ""], ["body", ""], [1, "flex", "flex-column", "gap-2"], [1, "w-full"], ["id", "page", "fluid", "", "pInputText", "", "type", "text", "variant", "outlined", 1, "secondary-outline", 3, "ngModelChange", "blur", "ngModel"], ["for", "page"], ["text", "", 1, "h-full", "white-space-nowrap", 3, "onClick", "label", "loading"], [3, "class"], ["icon", "pi pi-times-circle", "severity", "error"], ["icon", "pi pi-info-circle", "severity", "info"], [1, "my-0"], [1, "font-semibold"], [1, "mt-0"], ["size", "small", "stripedRows", "", 3, "value"], ["scope", "col"], ["scope", "row"], [1, "pi", "pi-minus", "text-color-secondary", "text-2xl"]], template: function SingleLinkCountsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 2)(1, "p-input-group")(2, "p-iftalabel", 3)(3, "input", 4);
      \u0275\u0275twoWayListener("ngModelChange", function SingleLinkCountsComponent_Template_input_ngModelChange_3_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.pageUrl, $event) || (ctx.pageUrl = $event);
        return $event;
      });
      \u0275\u0275listener("blur", function SingleLinkCountsComponent_Template_input_blur_3_listener() {
        return ctx.getLinkCounts(ctx.pageUrl);
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "label", 5);
      \u0275\u0275text(5);
      \u0275\u0275pipe(6, "translate");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "p-inputgroup-addon")(8, "p-button", 6);
      \u0275\u0275pipe(9, "translate");
      \u0275\u0275listener("onClick", function SingleLinkCountsComponent_Template_p_button_onClick_8_listener() {
        return ctx.getLinkCounts(ctx.pageUrl);
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(10, SingleLinkCountsComponent_Conditional_10_Template, 23, 24, "div", 7)(11, SingleLinkCountsComponent_Conditional_11_Template, 3, 3, "p-message", 8)(12, SingleLinkCountsComponent_Conditional_12_Template, 3, 3, "p-message", 9);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275twoWayProperty("ngModel", ctx.pageUrl);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 5, "common.path"));
      \u0275\u0275advance(3);
      \u0275\u0275property("label", \u0275\u0275pipeBind1(9, 7, "linkReports.getCount"))("loading", ctx.loadingCount());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.countRows().length > 0 ? 10 : ctx.hasCountError() ? 11 : 12);
    }
  }, dependencies: [FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, ButtonModule, Button, IftaLabelModule, IftaLabel, InputGroupAddonModule, InputGroupAddon, InputGroupModule, InputGroup, InputTextModule, InputText, MessageModule, Message, TableModule, Table, TabsModule, TranslatePipe], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SingleLinkCountsComponent, [{
    type: Component,
    args: [{ selector: "aida-single-link-counts", imports: [FormsModule, TranslatePipe, ButtonModule, IftaLabelModule, InputGroupAddonModule, InputGroupModule, InputTextModule, MessageModule, TableModule, TabsModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="flex flex-column gap-2">
  <p-input-group>
    <p-iftalabel class="w-full">
      <input id="page" [(ngModel)]="pageUrl" (blur)="getLinkCounts(pageUrl)" class="secondary-outline" fluid pInputText type="text" variant="outlined" />
      <label for="page">{{ 'common.path' | translate }}</label>
    </p-iftalabel>
    <p-inputgroup-addon>
      <p-button [label]="'linkReports.getCount' | translate" [loading]="loadingCount()" (onClick)="getLinkCounts(pageUrl)" class="h-full white-space-nowrap" text />
    </p-inputgroup-addon>
  </p-input-group>
  @if (countRows().length > 0) {
    <div [class]="styleCardService.cardStyles()">
      <h2 class="my-0">{{ 'linkReports.countFor' | translate }}</h2>
      <p class="my-0">
        <span class="font-semibold">{{ 'common.language.english' | translate }}{{ 'common.colon' | translate }}</span> {{ enUrl() || ('common.unavailable' | translate) }}
      </p>
      <p class="mt-0">
        <span class="font-semibold">{{ 'common.language.french' | translate }}{{ 'common.colon' | translate }}</span> {{ frUrl() || ('common.unavailable' | translate) }}
      </p>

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
  } @else if (hasCountError()) {
    <p-message icon="pi pi-times-circle" severity="error">{{ 'linkReports.countError' | translate }}</p-message>
  } @else {
    <p-message icon="pi pi-info-circle" severity="info">{{ 'linkReports.noPathMessage' | translate }}</p-message>
  }
</div>
` }]
  }], null, { urlEn: [{ type: Output, args: ["urlEn"] }], urlFr: [{ type: Output, args: ["urlFr"] }], selectedLang: [{ type: Output, args: ["selectedLang"] }], isValid: [{ type: Output, args: ["isValid"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SingleLinkCountsComponent, { className: "SingleLinkCountsComponent", filePath: "src/app/views/toolbox/standalone-tools/link-reports/components/single-link/single-link-counts.component.ts", lineNumber: 36 });
})();

// src/app/views/toolbox/standalone-tools/link-reports/services/link-text-checker.service.ts
var LinkTextCheckerService = class _LinkTextCheckerService {
  fetchService = inject(FetchService);
  openRouterService = inject(OpenRouterService);
  /** Cached page content and status for the current report so only 1 fetch is needed per page */
  docCache = /* @__PURE__ */ new Map();
  /** Clears cached page content */
  clearCache() {
    this.docCache.clear();
  }
  /** Retrieves a doc from the cache or fetches it if missing */
  getPage(url) {
    return __async(this, null, function* () {
      let page = this.docCache.get(url);
      if (!page) {
        page = this.fetchService.fetchContentAndStatus(url, "both", 3, "none", true).catch(() => null);
        this.docCache.set(url, page);
      }
      return page;
    });
  }
  /** Step 1: Fetch & extract link context from a Canada.ca page (H1 + intro)
   * @Returns {@link LinkContext} or null
   */
  extractLinkContext(url, hash) {
    return __async(this, null, function* () {
      try {
        const page = yield this.getPage(url);
        if (!page)
          return null;
        const notFound = is404(page.status, page.finalUrl);
        if (notFound)
          return { source: hash ? "anchor" : "canada", title: null, intro: null, httpStatus: page.status, notFound: true };
        const redirectedTo = normalizeUrl(page.finalUrl) !== normalizeUrl(url) ? page.finalUrl : void 0;
        const context = hash ? getAnchorLinkContext(page.doc, hash) : getCanadaLinkContext(page.doc);
        return __spreadProps(__spreadValues({}, context), { httpStatus: page.status, redirectedTo });
      } catch (e) {
        return null;
      }
    });
  }
  /**
   * Step 2a: Check if link label is an exact match for the destination page content
   * @Returns {@link AiVerdict} or null
   */
  judgeExactMatch(sourceLinkText, destContext) {
    const norm = (s) => (s ?? "").trim().replace(/\s+/g, " ").toLocaleLowerCase();
    return sourceLinkText && norm(sourceLinkText) === norm(destContext.title) ? {
      verdict: "match",
      confidence: 1,
      matchedFields: [destContext.source === "anchor" ? "headings" : "h1"],
      rationale: destContext.source === "anchor" ? "Link text exactly matches the heading the anchor points to." : "Link text exactly matches the destination h1."
    } : null;
  }
  /**
   * Step 2: Ask the AI model whether a link label matches the destination page content
   * @Returns {@link AiVerdict} or null
   */
  judgeLinkText(sourceLinkText, destContext) {
    return __async(this, null, function* () {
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
    if (matchedFields?.length)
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

// src/app/views/toolbox/standalone-tools/link-reports/services/table-to-csv.service.ts
var LinkReportToCsvService = class _LinkReportToCsvService {
  translate = inject(TranslateService);
  exportAsCsv(page, name, columns, items) {
    const header = columns.map((col) => this.escape(this.translate.instant(col.header)));
    const body = items.map((item) => columns.map((col) => this.escape(this.format(item[col.field], col.type))).join(","));
    const rows = [header.join(","), ...body];
    const BOM = "\uFEFF";
    const blob = new Blob([BOM + rows.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const filePrefix = page.split("/").pop()?.replace(".html", "") || "page";
    const a = document.createElement("a");
    a.href = url;
    a.download = `${filePrefix}-${name}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }
  /** Cell value as text, by column type */
  format(value, type) {
    if (value == null)
      return "";
    if (type === "list" && Array.isArray(value))
      return value.join("; ");
    if (type === "date") {
      const date = new Date(value);
      return Number.isNaN(date.getTime()) ? String(value) : date.toISOString().slice(0, 10);
    }
    if (type === "status")
      return this.translate.instant(`linkReports.status.${value}`);
    if (type === "boolean")
      return this.translate.instant(value ? "common.yes" : "common.no");
    if (type === "linkContext") {
      const { title, missingAnchor } = value;
      return missingAnchor ? this.translate.instant("linkReports.problem.anchorMissing") : title ?? "";
    }
    if (type === "linkAndTextList")
      return value.map((r) => `${r.path} (${r.text})`).join("; ");
    if (type === "textProblem") {
      const { multipleTexts, sharedWith, anchorMissing, notFound, redirectedTo } = value;
      return [
        notFound ? this.translate.instant(`linkReports.problem.notFound`) : "",
        redirectedTo ? `${this.translate.instant(`linkReports.problem.redirectsTo`)} ${redirectedTo}` : "",
        anchorMissing ? this.translate.instant("linkReports.problem.anchorMissing") : "",
        multipleTexts ? this.translate.instant("linkReports.problem.multipleTextsForLink") : "",
        sharedWith.length ? `${this.translate.instant("linkReports.problem.multipleLinksForTextLeadin")} ${sharedWith.join("; ")}` : ""
      ].filter(Boolean).join(" | ");
    }
    if (type === "aiVerdict") {
      if (typeof value === "string")
        return value;
      const { verdict, confidence } = value;
      return `${this.translate.instant(`linkReports.verdict.${verdict}`)} (${Math.round(confidence * 100)}%)`;
    }
    return String(value);
  }
  /** Quotes fields that need it (stops Excel from treating a value as a formula) */
  escape(text) {
    const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
    return /[",\r\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
  }
  static \u0275fac = function LinkReportToCsvService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LinkReportToCsvService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _LinkReportToCsvService, factory: _LinkReportToCsvService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LinkReportToCsvService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/views/toolbox/standalone-tools/link-reports/components/single-link/single-link-reports.component.ts
var _forTrack02 = ($index, $item) => $item.value;
var _forTrack12 = ($index, $item) => $item["value"];
var _forTrack22 = ($index, $item) => $item.field;
function SingleLinkReportsComponent_Conditional_0_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-tab", 5);
    \u0275\u0275listener("click", function SingleLinkReportsComponent_Conditional_0_For_3_Template_p_tab_click_0_listener() {
      const tab_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.generateReport(tab_r4));
    });
    \u0275\u0275elementStart(1, "div", 6);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const tab_r4 = ctx.$implicit;
    \u0275\u0275property("value", tab_r4.value);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, tab_r4.title), " ");
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 10)(1, "p-radiobutton", 11);
    \u0275\u0275listener("ngModelChange", function SingleLinkReportsComponent_Conditional_0_For_6_For_9_Template_p_radiobutton_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      const tab_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      tab_r6.selectedReport.set($event);
      return \u0275\u0275resetView(ctx_r1.generateReport(tab_r6));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 12);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const report_r7 = ctx.$implicit;
    const \u0275$index_28_r8 = ctx.$index;
    const tab_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("inputId", tab_r6.reportType + \u0275$index_28_r8)("ngModel", tab_r6.selectedReport())("value", report_r7["value"]);
    \u0275\u0275advance();
    \u0275\u0275classProp("text-red", report_r7["devOnly"]);
    \u0275\u0275property("for", tab_r6.reportType + \u0275$index_28_r8);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 7, report_r7.label));
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-input-group", 16)(1, "p-iftalabel", 14);
    \u0275\u0275element(2, "input", 24);
    \u0275\u0275elementStart(3, "label", 25);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "p-iftalabel", 14)(7, "input", 26);
    \u0275\u0275listener("blur", function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_8_Template_input_blur_7_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.updateH1Match(ctx_r1.currentH1Context(), ctx_r1.plannedH1Context()));
    })("ngModelChange", function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_8_Template_input_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.setPlannedH1Context($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "label", 27);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "p-inputgroup-addon", 28)(12, "p-button", 29);
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275listener("onClick", function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_8_Template_p_button_onClick_12_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.checkAiH1Match(ctx_r1.plannedH1Context()));
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_14_0;
    let tmp_16_0;
    const ctx_r1 = \u0275\u0275nextContext(4);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngModel", (tmp_14_0 = ctx_r1.currentH1Context()) == null ? null : tmp_14_0.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(5, 6, "common.h1.current"));
    \u0275\u0275advance(3);
    \u0275\u0275property("ngModel", (tmp_16_0 = ctx_r1.plannedH1Context()) == null ? null : tmp_16_0.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 8, "common.h1.planned"));
    \u0275\u0275advance(3);
    \u0275\u0275property("label", \u0275\u0275pipeBind1(13, 10, "linkReports.button.aiLinkText"))("loading", ctx_r1.judgingH1());
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-button", 30);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275listener("onClick", function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_12_Template_p_button_onClick_0_listener() {
      const btn_r12 = \u0275\u0275restoreView(_r11);
      return \u0275\u0275resetView(btn_r12.action());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const btn_r12 = ctx;
    \u0275\u0275property("icon", btn_r12.icon)("label", \u0275\u0275pipeBind1(1, 3, btn_r12.text))("loading", (btn_r12.loading == null ? null : btn_r12.loading()) ?? false);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-togglebutton", 31);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("ngModelChange", function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_13_Template_p_togglebutton_ngModelChange_0_listener($event) {
      \u0275\u0275restoreView(_r13);
      const table_r14 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(table_r14.toggle.set($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const table_r14 = \u0275\u0275nextContext();
    \u0275\u0275property("ngModel", table_r14.toggle())("offLabel", \u0275\u0275pipeBind1(1, 3, "common.toggle.showingAll"))("onLabel", \u0275\u0275pipeBind1(2, 5, "common.toggle.showingProblems"));
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 21);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r15 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, col_r15.header));
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr");
    \u0275\u0275repeaterCreate(1, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_1_For_2_Template, 3, 3, "th", null, _forTrack22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const columns_r16 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(columns_r16);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_1_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 34);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const text_r17 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(text_r17);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 33);
    \u0275\u0275repeaterCreate(1, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_1_For_2_Template, 2, 1, "li", 34, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r18 = \u0275\u0275nextContext().$implicit;
    const row_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(row_r19[col_r18.field]);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 34);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "date");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r18 = \u0275\u0275nextContext().$implicit;
    const row_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(2, 1, row_r19[col_r18.field], "yyyy-MM-dd"));
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 36);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 37);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275conditionalCreate(1, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_3_Conditional_1_Template, 1, 0, "i", 36)(2, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_3_Conditional_2_Template, 1, 0, "i", 37);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r18 = \u0275\u0275nextContext().$implicit;
    const row_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(row_r19[col_r18.field] ? 1 : 2);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    const col_r18 = \u0275\u0275nextContext().$implicit;
    const row_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "linkReports.status." + row_r19[col_r18.field]), " ");
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p-tag", 38);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275property("value", \u0275\u0275pipeBind1(1, 1, "linkReports.problem.anchorMissing"));
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 39);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const context_r20 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(context_r20.title);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_5_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 37);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275conditionalCreate(1, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_5_Conditional_1_Template, 2, 3, "p-tag", 38)(2, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_5_Conditional_2_Template, 2, 1, "span", 39)(3, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_5_Conditional_3_Template, 1, 0, "i", 37);
  }
  if (rf & 2) {
    const col_r18 = \u0275\u0275nextContext().$implicit;
    const row_r19 = \u0275\u0275nextContext().$implicit;
    const context_r21 = \u0275\u0275storeLet(row_r19[col_r18.field]);
    \u0275\u0275advance();
    \u0275\u0275conditional(context_r21.missingAnchor ? 1 : (context_r21 == null ? null : context_r21.title) ? 2 : 3);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_6_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 40)(1, "span", 39);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "br");
    \u0275\u0275elementStart(4, "span", 41);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const page_r22 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(page_r22.text);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(page_r22.path);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul", 33);
    \u0275\u0275repeaterCreate(1, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_6_For_2_Template, 6, 2, "li", 40, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const col_r18 = \u0275\u0275nextContext().$implicit;
    const row_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(row_r19[col_r18.field]);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "linkReports.problem.multipleTextsForLink"));
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Conditional_1_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const path_r23 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(path_r23);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ul", 42);
    \u0275\u0275repeaterCreate(4, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Conditional_1_For_5_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const path_r24 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, "linkReports.problem.multipleLinksForTextLeadin"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(path_r24.sharedWith);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275element(1, "p-tag", 38);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("value", \u0275\u0275pipeBind1(2, 1, "linkReports.problem.notFound"));
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const path_r24 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(2, 2, "linkReports.problem.redirectsTo"), " ", path_r24.redirectedTo);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275element(1, "p-tag", 43);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275advance();
    \u0275\u0275property("value", \u0275\u0275pipeBind1(2, 1, "linkReports.problem.anchorMissing"));
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Conditional_0_Template, 3, 3, "div");
    \u0275\u0275conditionalCreate(1, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Conditional_1_Template, 6, 3);
    \u0275\u0275conditionalCreate(2, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Conditional_2_Template, 3, 3, "div");
    \u0275\u0275conditionalCreate(3, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Conditional_3_Template, 3, 4, "div");
    \u0275\u0275conditionalCreate(4, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Conditional_4_Template, 3, 3, "div");
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const path_r24 = \u0275\u0275readContextLet(0);
    \u0275\u0275conditional(path_r24.multipleTexts ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(path_r24.sharedWith.length ? 1 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(path_r24.notFound ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(path_r24.redirectedTo ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(path_r24.anchorMissing ? 4 : -1);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 37);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275conditionalCreate(1, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_1_Template, 5, 5)(2, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Conditional_2_Template, 1, 0, "i", 37);
  }
  if (rf & 2) {
    const col_r18 = \u0275\u0275nextContext().$implicit;
    const row_r19 = \u0275\u0275nextContext().$implicit;
    const path_r25 = \u0275\u0275storeLet(row_r19[col_r18.field]);
    \u0275\u0275advance();
    \u0275\u0275conditional(path_r25 ? 1 : 2);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 44);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 45);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
    \u0275\u0275pipe(2, "percent");
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const verdict_r26 = \u0275\u0275readContextLet(0);
    \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind1(1, 2, "linkReports.verdict." + verdict_r26.verdict), " (", \u0275\u0275pipeBind1(2, 4, verdict_r26.confidence), ") ");
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "linkReports.verdict.noContext"), " ");
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 37);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
    \u0275\u0275pipe(1, "translate");
  }
  if (rf & 2) {
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(1, 1, "linkReports.verdict.noResponse"), " ");
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275conditionalCreate(1, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Conditional_1_Template, 1, 0, "i", 44)(2, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Conditional_2_Template, 1, 0, "i", 45)(3, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Conditional_3_Template, 3, 6)(4, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Conditional_4_Template, 2, 3)(5, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Conditional_5_Template, 1, 0, "i", 37)(6, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Conditional_6_Template, 2, 3);
  }
  if (rf & 2) {
    const col_r18 = \u0275\u0275nextContext().$implicit;
    const row_r19 = \u0275\u0275nextContext().$implicit;
    const verdict_r27 = \u0275\u0275storeLet(row_r19[col_r18.field]);
    \u0275\u0275advance();
    \u0275\u0275conditional(verdict_r27 === "pending" ? 1 : verdict_r27 === "loading" ? 2 : verdict_r27 ? 3 : row_r19.context === null ? 4 : (row_r19.problem == null ? null : row_r19.problem.anchorMissing) || (row_r19.problem == null ? null : row_r19.problem.notFound) ? 5 : 6);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const col_r18 = \u0275\u0275nextContext().$implicit;
    const row_r19 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", row_r19[col_r18.field], " ");
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 32);
    \u0275\u0275conditionalCreate(1, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_1_Template, 3, 0, "ul", 33)(2, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_2_Template, 3, 4, "span", 34)(3, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_3_Template, 3, 1, "div", 35)(4, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_4_Template, 2, 3)(5, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_5_Template, 4, 2)(6, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_6_Template, 3, 0, "ul", 33)(7, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_7_Template, 3, 2)(8, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_8_Template, 7, 2)(9, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Case_9_Template, 1, 1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_29_0;
    const col_r18 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_29_0 = col_r18.type) === "list" ? 1 : tmp_29_0 === "date" ? 2 : tmp_29_0 === "boolean" ? 3 : tmp_29_0 === "status" ? 4 : tmp_29_0 === "linkContext" ? 5 : tmp_29_0 === "linkAndTextList" ? 6 : tmp_29_0 === "textProblem" ? 7 : tmp_29_0 === "aiVerdict" ? 8 : 9);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr");
    \u0275\u0275repeaterCreate(1, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_For_2_Template, 10, 1, "td", 32, _forTrack22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const columns_r28 = ctx.columns;
    \u0275\u0275advance();
    \u0275\u0275repeater(columns_r28);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-table", 22);
    \u0275\u0275template(1, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_1_Template, 3, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(3, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_ng_template_3_Template, 3, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const table_r14 = \u0275\u0275nextContext();
    \u0275\u0275property("columns", table_r14.columns)("value", table_r14.data().items);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-message", 23);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const table_r14 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, table_r14.emptyMessage));
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 14)(2, "h2", 15);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6);
    \u0275\u0275pipe(7, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_8_Template, 14, 12, "p-input-group", 16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 17)(10, "p-button", 18);
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275listener("onClick", function SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Template_p_button_onClick_10_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.exportCsv(ctx_r1.selectedTable()));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(12, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_12_Template, 2, 5, "p-button", 19);
    \u0275\u0275conditionalCreate(13, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_13_Template, 3, 7, "p-togglebutton", 20);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(14, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_14_Template, 1, 0, "i", 21)(15, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_15_Template, 5, 2, "p-table", 22)(16, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Conditional_16_Template, 3, 3, "p-message", 23);
  }
  if (rf & 2) {
    let tmp_17_0;
    let tmp_19_0;
    const table_r14 = ctx;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 7, table_r14.title));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(7, 9, table_r14.description));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.selectedTable() === "h1" ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("label", \u0275\u0275pipeBind1(11, 11, "common.exportCSV"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_17_0 = table_r14.button) ? 12 : -1, tmp_17_0);
    \u0275\u0275advance();
    \u0275\u0275conditional(table_r14.toggle ? 13 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((table_r14.loading == null ? null : table_r14.loading()) ? 14 : ((tmp_19_0 = table_r14.data()) == null ? null : tmp_19_0.items == null ? null : tmp_19_0.items.length) ? 15 : 16);
  }
}
function SingleLinkReportsComponent_Conditional_0_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-tabpanel", 2)(1, "p", 7);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "label", 8);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 9);
    \u0275\u0275repeaterCreate(8, SingleLinkReportsComponent_Conditional_0_For_6_For_9_Template, 5, 9, "div", 10, _forTrack12);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(10, SingleLinkReportsComponent_Conditional_0_For_6_Conditional_10_Template, 17, 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_17_0;
    const tab_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("value", tab_r6.value);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 6, tab_r6.description));
    \u0275\u0275advance(2);
    \u0275\u0275property("for", tab_r6.reportType);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 8, "linkReports.chooseReport"));
    \u0275\u0275advance(2);
    \u0275\u0275property("id", tab_r6.reportType);
    \u0275\u0275advance();
    \u0275\u0275repeater(tab_r6.reportList);
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_17_0 = ctx_r1.activeTable()) ? 10 : -1, tmp_17_0);
  }
}
function SingleLinkReportsComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-tabs", 3);
    \u0275\u0275twoWayListener("valueChange", function SingleLinkReportsComponent_Conditional_0_Template_p_tabs_valueChange_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.selectedTab, $event) || (ctx_r1.selectedTab = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(1, "p-tablist");
    \u0275\u0275repeaterCreate(2, SingleLinkReportsComponent_Conditional_0_For_3_Template, 4, 4, "p-tab", 4, _forTrack02);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p-tabpanels");
    \u0275\u0275repeaterCreate(5, SingleLinkReportsComponent_Conditional_0_For_6_Template, 11, 10, "p-tabpanel", 2, _forTrack02);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275twoWayProperty("value", ctx_r1.selectedTab);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.tabs);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.tabs);
  }
}
var SingleLinkReportsComponent = class _SingleLinkReportsComponent {
  translate = inject(TranslateService);
  styleCardService = inject(StyleCardService);
  linksService = inject(LinksService);
  linkTextCheckerService = inject(LinkTextCheckerService);
  linkReportToCsvService = inject(LinkReportToCsvService);
  fetchService = inject(FetchService);
  prod = environment.production;
  /**********************************************************
   ********** START OF SIGNALS AND OTHER VARIABLES **********
   **********************************************************/
  /** Selected page URL */
  url = input.required(...ngDevMode ? [{ debugName: "url" }] : (
    /* istanbul ignore next */
    []
  ));
  isValid = input.required(...ngDevMode ? [{ debugName: "isValid" }] : (
    /* istanbul ignore next */
    []
  ));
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
  /** Impact report signals */
  h1ImpactReport = signal(null, ...ngDevMode ? [{ debugName: "h1ImpactReport" }] : (
    /* istanbul ignore next */
    []
  ));
  anchorImpactReport = signal(null, ...ngDevMode ? [{ debugName: "anchorImpactReport" }] : (
    /* istanbul ignore next */
    []
  ));
  currentH1Context = signal(null, ...ngDevMode ? [{ debugName: "currentH1Context" }] : (
    /* istanbul ignore next */
    []
  ));
  plannedH1Context = signal(null, ...ngDevMode ? [{ debugName: "plannedH1Context" }] : (
    /* istanbul ignore next */
    []
  ));
  /** QA report signals  */
  refTextReport = signal(null, ...ngDevMode ? [{ debugName: "refTextReport" }] : (
    /* istanbul ignore next */
    []
  ));
  refEnFrReport = signal(null, ...ngDevMode ? [{ debugName: "refEnFrReport" }] : (
    /* istanbul ignore next */
    []
  ));
  outTextReport = signal(null, ...ngDevMode ? [{ debugName: "outTextReport" }] : (
    /* istanbul ignore next */
    []
  ));
  outEnFrReport = signal(null, ...ngDevMode ? [{ debugName: "outEnFrReport" }] : (
    /* istanbul ignore next */
    []
  ));
  loadingOutTextReport = signal(false, ...ngDevMode ? [{ debugName: "loadingOutTextReport" }] : (
    /* istanbul ignore next */
    []
  ));
  outTextContexts = signal([], ...ngDevMode ? [{ debugName: "outTextContexts" }] : (
    /* istanbul ignore next */
    []
  ));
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
  /** Latest AI run per report */
  aiRuns = /* @__PURE__ */ new Map();
  /** Show all rows or just problems */
  showProblems = signal(true, ...ngDevMode ? [{ debugName: "showProblems" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Reset data signals to default values (leave UI signals alone) */
  resetSignals() {
    this.selectedImpactReport.set(null);
    this.selectedQAReport.set(null);
    this.selectedDataReport.set(null);
    this.selectedTable.set(null);
    this.showProblems.set(true);
    this.h1ImpactReport.set(null);
    this.anchorImpactReport.set(null);
    this.currentH1Context.set(null);
    this.plannedH1Context.set(null);
    this.refTextReport.set(null);
    this.refEnFrReport.set(null);
    this.outTextReport.set(null);
    this.loadingOutTextReport.set(false);
    this.outEnFrReport.set(null);
    this.mainRefLinksReport.set(null);
    this.bcRefLinksReport.set(null);
    this.childPathsReport.set(null);
    this.outLinksReport.set(null);
  }
  /********** END OF SIGNALS AND OTHER VARIABLES **********/
  /*********************************************************************
   ********** START OF COMPUTED ROWS (FOR TOGGLEABLE REPORTS) **********
   *********************************************************************/
  /** Impact: H1 change report table - true while any H1 impact row is waiting for an AI verdict */
  judgingH1 = computed(() => !!this.h1ImpactReport()?.items.some((row) => row.verdict === "loading"), ...ngDevMode ? [{ debugName: "judgingH1" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Impact: H1 change report rows - shows all rows or just rows with problems */
  h1ImpactRows = computed(() => {
    const allRows = this.h1ImpactReport();
    if (!allRows || !this.showProblems())
      return allRows;
    return __spreadProps(__spreadValues({}, allRows), {
      items: allRows.items.filter((row) => {
        const v = row.verdict;
        const badVerdict = typeof v === "object" && v !== null && (v.verdict === "mismatch" || v.verdict === "uncertain");
        return v === "pending" || v === "loading" || badVerdict;
      })
    });
  }, ...ngDevMode ? [{ debugName: "h1ImpactRows" }] : (
    /* istanbul ignore next */
    []
  ));
  /** QA: Outgoing text table - true while any outgoing text row is waiting for an AI verdict */
  judgingOutText = computed(() => !!this.outTextReport()?.items.some((row) => row.verdict === "loading"), ...ngDevMode ? [{ debugName: "judgingOutText" }] : (
    /* istanbul ignore next */
    []
  ));
  /** QA: Outgoing text report rows - shows all rows or just rows with problems */
  outTextRows = computed(() => {
    const allRows = this.outTextReport();
    if (!allRows || !this.showProblems())
      return allRows;
    return __spreadProps(__spreadValues({}, allRows), {
      items: allRows.items.filter((row) => {
        const v = row.verdict;
        const badVerdict = typeof v === "object" && v !== null && (v.verdict === "mismatch" || v.verdict === "uncertain");
        return !!row.problem || v === "pending" || v === "loading" || badVerdict;
      })
    });
  }, ...ngDevMode ? [{ debugName: "outTextRows" }] : (
    /* istanbul ignore next */
    []
  ));
  /********** END OF COMPUTED ROWS (FOR TOGGLEABLE REPORTS) **********/
  /***************************************************************
   ********** START OF TAB & RADIO BUTTON CONFIGURATION **********
   ***************************************************************/
  /** Tab options: impact reports, qa reports, & raw data reports */
  selectedTab = signal(1, ...ngDevMode ? [{ debugName: "selectedTab" }] : (
    /* istanbul ignore next */
    []
  ));
  tabs = [
    {
      title: marker("linkReports.impact._title"),
      description: marker("linkReports.impact._description"),
      value: 1,
      reportList: this.impactReports,
      reportType: "impact",
      selectedReport: this.selectedImpactReport
    },
    {
      title: marker("linkReports.qa._title"),
      description: marker("linkReports.qa._description"),
      value: 2,
      reportList: this.qaReports,
      reportType: "qa",
      selectedReport: this.selectedQAReport
    },
    {
      title: marker("linkReports.data._title"),
      description: marker("linkReports.data._description"),
      value: 3,
      reportList: this.dataReports,
      reportType: "data",
      selectedReport: this.selectedDataReport
    }
  ];
  /** Impact report options */
  get impactReports() {
    return this.forEnv([
      { label: this.translate.instant("linkReports.impact.option.unpublish"), value: "unpublish", devOnly: true },
      { label: this.translate.instant("linkReports.impact.option.move"), value: "move", devOnly: true },
      { label: this.translate.instant("linkReports.impact.option.h1"), value: "h1" },
      { label: this.translate.instant("linkReports.impact.option.anchor"), value: "anchor" },
      { label: this.translate.instant("linkReports.impact.option.ajax"), value: "ajax", devOnly: true }
    ]);
  }
  /** QA report options */
  get qaReports() {
    return this.forEnv([
      { label: this.translate.instant("linkReports.qa.option.refText"), value: "refText", devOnly: true },
      { label: this.translate.instant("linkReports.qa.option.refEnFr"), value: "refEnFr", devOnly: true },
      { label: this.translate.instant("linkReports.qa.option.outText"), value: "outText" },
      { label: this.translate.instant("linkReports.qa.option.outEnFr"), value: "outEnFr", devOnly: true }
    ]);
  }
  /** Raw data report options */
  get dataReports() {
    return this.forEnv([
      { label: this.translate.instant("linkReports.data.option.mainRefLinks"), value: "mainRefLinks" },
      { label: this.translate.instant("linkReports.data.option.bcRefLinks"), value: "bcRefLinks" },
      { label: this.translate.instant("linkReports.data.option.childPaths"), value: "childPaths" },
      { label: this.translate.instant("linkReports.data.option.outLinks"), value: "outLinks" }
    ]);
  }
  /** Filters devOnly options out of the production build */
  forEnv(options) {
    return this.prod ? options.filter((option) => !option.devOnly) : options;
  }
  /** Generates a report when tab or radio button selection changes */
  generateReport(tab) {
    const url = this.url();
    const selectedReport = tab.selectedReport();
    this.selectedTable.set(selectedReport);
    if (!url || !selectedReport)
      return;
    switch (tab.reportType) {
      case "impact":
        this.generateImpactReport(url, selectedReport);
        break;
      case "qa":
        this.generateQAReport(url, selectedReport);
        break;
      case "data": {
        this.getRawData(url, selectedReport);
        break;
      }
    }
  }
  /********** END OF TAB & RADIO BUTTON CONFIGURATION **********/
  /**************************************************
   ********** START OF TABLE CONFIGURATION **********
   **************************************************/
  /** Table data */
  tableOptions = {
    //RAW DATA TABLES
    mainRefLinks: {
      title: marker("linkReports.data.option.mainRefLinks"),
      emptyMessage: marker("linkReports.noReferringLinks"),
      data: this.mainRefLinksReport,
      columns: [
        { header: marker("linkReports.th.referencedFrom"), field: "fromPath", type: "text" },
        { header: marker("linkReports.th.linkText"), field: "texts", type: "list" },
        { header: marker("common.status"), field: "fromState", type: "status" }
      ]
    },
    bcRefLinks: {
      title: marker("linkReports.data.option.bcRefLinks"),
      emptyMessage: marker("linkReports.noBreadcrumbLinks"),
      data: this.bcRefLinksReport,
      columns: [
        { header: marker("linkReports.th.referencedFrom"), field: "fromPath", type: "text" },
        { header: marker("linkReports.th.linkText"), field: "texts", type: "list" },
        { header: marker("common.status"), field: "fromState", type: "status" }
      ]
    },
    childPaths: {
      title: marker("linkReports.data.option.childPaths"),
      emptyMessage: marker("linkReports.noChildPages"),
      data: this.childPathsReport,
      columns: [
        { header: marker("linkReports.th.childPath"), field: "path", type: "text" },
        { header: marker("common.modified"), field: "lastmod", type: "date" },
        { header: marker("common.status"), field: "status", type: "status" }
      ]
    },
    outLinks: {
      title: marker("linkReports.data.option.outLinks"),
      emptyMessage: marker("linkReports.noOutgoingLinks"),
      data: this.outLinksReport,
      columns: [
        { header: marker("linkReports.th.linksTo"), field: "toPath", type: "text" },
        { header: marker("linkReports.th.linkText"), field: "texts", type: "list" },
        { header: marker("linkReports.th.linkLoc"), field: "kind", type: "status" },
        { header: marker("common.status"), field: "state", type: "status" }
      ]
    },
    //QA TABLES
    refText: {
      title: marker("linkReports.qa.option.refText"),
      emptyMessage: marker("linkReports.noReferringLinks"),
      data: this.refTextReport,
      columns: [
        { header: marker("linkReports.th.referencedFrom"), field: "fromPath", type: "text" },
        { header: marker("linkReports.th.linkText"), field: "texts", type: "list" }
      ]
    },
    outText: {
      title: marker("linkReports.qa.option.outText"),
      button: { text: marker("linkReports.button.aiLinkText"), action: () => this.generateOutTextReport(), icon: "pi pi-sparkles", loading: this.judgingOutText },
      toggle: this.showProblems,
      emptyMessage: marker("linkReports.noOutgoingLinks"),
      data: this.outTextRows,
      columns: [
        { header: marker("linkReports.th.linksTo"), field: "dest", type: "text" },
        { header: marker("linkReports.th.linkText"), field: "texts", type: "list" },
        { header: marker("linkReports.th.destContext"), field: "context", type: "linkContext" },
        { header: marker("linkReports.th.linkProblem"), field: "problem", type: "textProblem" },
        { header: marker("linkReports.th.aiVerdict"), field: "verdict", type: "aiVerdict" }
      ],
      loading: this.loadingOutTextReport
    },
    //IMPACT TABLES
    h1: {
      title: marker("linkReports.impact.option.h1"),
      toggle: this.showProblems,
      emptyMessage: marker("linkReports.noReferringLinks"),
      data: this.h1ImpactRows,
      columns: [
        { header: marker("linkReports.th.linkText"), field: "refText", type: "text" },
        { header: marker("linkReports.th.aiVerdict"), field: "verdict", type: "aiVerdict" },
        { header: marker("linkReports.th.referencedFrom"), field: "paths", type: "list" }
      ]
    },
    anchor: {
      title: marker("linkReports.impact.option.anchor"),
      emptyMessage: marker("linkReports.noAnchorLinks"),
      data: this.anchorImpactReport,
      columns: [
        { header: marker("linkReports.th.anchor"), field: "anchor", type: "text" },
        { header: marker("linkReports.th.anchorContext"), field: "context", type: "linkContext" },
        { header: marker("linkReports.th.referencedFrom"), field: "refs", type: "linkAndTextList" },
        { header: marker("linkReports.th.uniqueLinkTexts"), field: "texts", type: "list" }
      ]
    }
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
  exportCsv(key) {
    if (!key)
      return;
    const option = this.tableOptions[key];
    if (!option)
      return;
    const page = this.url() ?? "unknown";
    this.linkReportToCsvService.exportAsCsv(page, key, option.columns, option.data()?.items ?? []);
  }
  /********** END OF TABLE CONFIGURATION **********/
  /*************************************************
   ********** START OF RAW DATA FUNCTIONS **********
   *************************************************/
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
  /********** END OF RAW DATA FUNCTIONS **********/
  /******************************************************
   ********** START OF IMPACT REPORT FUNCTIONS **********
   ******************************************************/
  generateImpactReport(path, mode) {
    return __async(this, null, function* () {
      const collator = new Intl.Collator(this.translate.currentLang() ?? "EN-CA", { sensitivity: "base" });
      switch (mode) {
        case "unpublish":
          break;
        case "move":
          break;
        case "h1": {
          if (this.mainRefLinksReport() === null) {
            yield this.getRawData(path, "mainRefLinks");
          }
          const refReport = this.mainRefLinksReport();
          if (!refReport)
            break;
          const context = yield this.linkTextCheckerService.extractLinkContext(path);
          this.currentH1Context.set(context);
          this.plannedH1Context.set(context);
          const byText = /* @__PURE__ */ new Map();
          for (const ref of refReport.items) {
            for (const { hash, text } of ref.links) {
              if (hash || !text)
                continue;
              const key = normalizeText(text);
              const entry = byText.get(key) ?? { refText: text, paths: /* @__PURE__ */ new Set() };
              entry.paths.add(ref.fromPath);
              byText.set(key, entry);
            }
          }
          this.h1ImpactReport.set({
            items: [...byText.values()].map(({ refText, paths }) => ({
              refText,
              verdict: context ? this.linkTextCheckerService.judgeExactMatch(refText, context) ?? "pending" : null,
              paths: [...paths].sort(collator.compare)
            })).sort((a, b) => b.paths.length - a.paths.length || collator.compare(a.refText, b.refText)),
            nextCursor: refReport.nextCursor
          });
          break;
        }
        case "anchor": {
          if (this.mainRefLinksReport() === null) {
            yield this.getRawData(path, "mainRefLinks");
          }
          const refReport = this.mainRefLinksReport();
          if (!refReport)
            break;
          const doc = yield this.fetchService.fetchContent(path).catch(() => null);
          const targetOf = (hash) => {
            if (!doc)
              return { title: null, missingAnchor: false };
            const id = decodeURIComponent(hash);
            const el = doc.getElementById(id) ?? doc.querySelector(`[name="${CSS.escape(id)}"]`);
            if (!el)
              return { title: null, missingAnchor: true };
            const text = (el.textContent ?? "").replace(/\s+/g, " ").trim();
            return { title: text.length > 50 ? `${text.slice(0, 49)}\u2026` : text, missingAnchor: false };
          };
          const byAnchor = /* @__PURE__ */ new Map();
          for (const ref of refReport.items) {
            for (const { hash, text } of ref.links) {
              if (!hash)
                continue;
              const entry = byAnchor.get(hash) ?? { refs: /* @__PURE__ */ new Map(), texts: /* @__PURE__ */ new Set() };
              entry.refs.set(`${ref.fromPath}|${text}`, { path: ref.fromPath, text });
              if (text)
                entry.texts.add(text);
              byAnchor.set(hash, entry);
            }
          }
          this.anchorImpactReport.set({
            items: [...byAnchor].map(([hash, { refs, texts }]) => ({
              anchor: `#${hash}`,
              context: targetOf(hash),
              refs: [...refs.values()].sort((a, b) => collator.compare(a.path, b.path) || collator.compare(a.text, b.text)),
              texts: [...texts].sort(collator.compare)
            })).sort((a, b) => collator.compare(a.anchor, b.anchor)),
            nextCursor: refReport.nextCursor
          });
          break;
        }
        case "ajax":
          break;
      }
    });
  }
  /** H1 impact report: set context for planned H1 change */
  setPlannedH1Context(title) {
    this.plannedH1Context.update((context) => __spreadProps(__spreadValues({}, context ?? { source: "canada", intro: null }), { title }));
  }
  /** H1 impact report: update table for exact matches and set remainder to pending */
  updateH1Match(currentH1Context, plannedH1Context) {
    const report = this.h1ImpactReport();
    if (!plannedH1Context || currentH1Context?.title === plannedH1Context?.title || !report)
      return;
    this.h1ImpactReport.set(__spreadProps(__spreadValues({}, report), {
      items: report.items.map((item) => __spreadProps(__spreadValues({}, item), { verdict: item.refText ? this.linkTextCheckerService.judgeExactMatch(item.refText, plannedH1Context) ?? "pending" : null }))
    }));
  }
  // H1 impact: every row is judged against the same (planned) H1
  checkAiH1Match(linkContext) {
    this.judgeRows(this.h1ImpactReport, (row) => row.refText, () => linkContext);
  }
  /********** END OF IMPACT REPORT FUNCTIONS **********/
  /**************************************************
   ********** START OF QA REPORT FUNCTIONS **********
   **************************************************/
  outTextInitialRun = 0;
  generateQAReport(path, mode) {
    return __async(this, null, function* () {
      const collator = new Intl.Collator(this.translate.currentLang() ?? "EN-CA", { sensitivity: "base" });
      switch (mode) {
        case "refText": {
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
        }
        case "refEnFr": {
          if (this.mainRefLinksReport() === null) {
            yield this.getRawData(path, "mainRefLinks");
          }
          const refReport = this.mainRefLinksReport();
          if (refReport) {
            this.refEnFrReport.set(__spreadProps(__spreadValues({}, refReport), {
              items: [...refReport.items].sort((a, b) => collator.compare(a.texts[0] ?? "", b.texts[0] ?? ""))
            }));
          }
          break;
        }
        case "outText": {
          this.linkTextCheckerService.clearCache();
          const run = ++this.outTextInitialRun;
          this.loadingOutTextReport.set(true);
          try {
            if (this.outLinksReport() === null) {
              yield this.getRawData(path, "outLinks");
            }
            const outReport = this.outLinksReport();
            if (!outReport)
              break;
            const destOf = (row) => normalizePath(row.toPath) + (row.hash ? `#${row.hash}` : "");
            const items = outReport.items.filter((item) => item.kind !== "breadcrumb").flatMap(splitByAnchor).flatMap((row) => row.texts.map((text) => __spreadProps(__spreadValues({}, row), { texts: [text] }))).sort((a, b) => collator.compare(destOf(a), destOf(b)) || collator.compare(a.texts[0] ?? "", b.texts[0] ?? ""));
            const normText = (text) => text.trim().replace(/\s+/g, " ").toLocaleLowerCase();
            const destsByText = /* @__PURE__ */ new Map();
            const textsByDest = /* @__PURE__ */ new Map();
            for (const row of items) {
              const dest = destOf(row);
              for (const text of row.texts) {
                const key = normText(text);
                if (!key)
                  continue;
                let set = destsByText.get(key);
                if (!set)
                  destsByText.set(key, set = /* @__PURE__ */ new Set());
                set.add(dest);
                textsByDest.set(dest, (textsByDest.get(dest) ?? /* @__PURE__ */ new Set()).add(key));
              }
            }
            const contexts = [];
            for (const row of items) {
              const destContext = yield this.linkTextCheckerService.extractLinkContext(generateUrl(normalizePath(row.toPath)), row.hash);
              contexts.push(destContext ?? null);
            }
            this.outTextContexts.set(contexts);
            if (run !== this.outTextInitialRun)
              break;
            this.outTextReport.set(__spreadProps(__spreadValues({}, outReport), {
              items: items.map((row, i) => {
                const dest = destOf(row);
                const distinctTexts = new Set(row.texts.map(normText).filter(Boolean));
                const textSharedWith = /* @__PURE__ */ new Set();
                for (const t of distinctTexts) {
                  for (const other of destsByText.get(t) ?? []) {
                    if (other !== dest)
                      textSharedWith.add(other);
                  }
                }
                const sharedWith = [...textSharedWith];
                const multipleTexts = (textsByDest.get(dest)?.size ?? 0) > 1;
                const anchorMissing = !!contexts[i]?.anchorMissing;
                const notFound = !!contexts[i]?.notFound;
                const redirectedTo = contexts[i]?.redirectedTo ?? null;
                const hasProblem = sharedWith.length || multipleTexts || anchorMissing || notFound || redirectedTo;
                return __spreadProps(__spreadValues({}, row), {
                  dest: destOf(row),
                  context: contexts[i],
                  problem: hasProblem ? { sharedWith, multipleTexts, anchorMissing, notFound, redirectedTo } : null,
                  verdict: contexts[i] && !anchorMissing && !notFound ? this.linkTextCheckerService.judgeExactMatch(row.texts[0], contexts[i]) ?? "pending" : null
                });
              })
            }));
            this.loadingOutTextReport.set(false);
          } catch (error) {
            console.log(error);
          } finally {
            this.loadingOutTextReport.set(false);
          }
          break;
        }
        case "outEnFr": {
          if (this.mainRefLinksReport() === null) {
            yield this.getRawData(path, "mainRefLinks");
          }
          const outReport = this.outLinksReport();
          if (outReport) {
            this.outEnFrReport.set(__spreadProps(__spreadValues({}, outReport), {
              items: outReport.items.filter((item) => item.kind !== "breadcrumb").sort((a, b) => collator.compare(a.texts[0] ?? "", b.texts[0] ?? ""))
            }));
          }
          break;
        }
      }
    });
  }
  // outgoing link text: each row has its own destination context
  generateOutTextReport() {
    this.judgeRows(this.outTextReport, (row) => row.texts[0], (_row, i) => this.outTextContexts()[i]);
  }
  /********** END OF QA REPORT FUNCTIONS **********/
  /******************************************************
   ********** START OF SHARED REPORT FUNCTIONS **********
   ******************************************************/
  /** Sends every 'pending' row to the AI and fills in its verdict. Works for any report whose rows have a `verdict` field. */
  judgeRows(report, getText, getContext) {
    const items = report()?.items;
    if (!items)
      return;
    const run = (this.aiRuns.get(report) ?? 0) + 1;
    this.aiRuns.set(report, run);
    try {
      report.update((r) => r && __spreadProps(__spreadValues({}, r), { items: r.items.map((row) => row.verdict === "pending" ? __spreadProps(__spreadValues({}, row), { verdict: "loading" }) : row) }));
      const setVerdict = (i, verdict) => {
        if (run !== this.aiRuns.get(report))
          return;
        report.update((r) => r && __spreadProps(__spreadValues({}, r), { items: r.items.map((item, j) => j === i ? __spreadProps(__spreadValues({}, item), { verdict }) : item) }));
      };
      items.forEach((row, i) => {
        const context = getContext(row, i);
        if (!context || row.verdict !== "pending")
          return;
        this.linkTextCheckerService.judgeLinkText(getText(row), context).then((verdict) => setVerdict(i, verdict)).catch(() => setVerdict(i, null));
      });
    } catch (error) {
      console.log(error);
    }
  }
  /********** END OF SHARED REPORT FUNCTIONS **********/
  /***********************************************
   ********** START OF TRANSLATION KEYS **********
   ***********************************************/
  markForTranslation() {
    marker("linkReports.status.unpublished");
    marker("linkReports.status.published");
    marker("linkReports.status.notFound");
    marker("linkReports.status.redirected");
    marker("linkReports.status.unexpected");
    marker("linkReports.status.notInSitemap");
    marker("linkReports.status.breadcrumb");
    marker("linkReports.status.main");
    marker("linkReports.verdict.match");
    marker("linkReports.verdict.mismatch");
    marker("linkReports.verdict.uncertain");
  }
  static \u0275fac = function SingleLinkReportsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SingleLinkReportsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SingleLinkReportsComponent, selectors: [["aida-single-link-reports"]], inputs: { url: [1, "url"], isValid: [1, "isValid"] }, decls: 1, vars: 1, consts: [["header", ""], ["body", ""], [3, "value"], [3, "valueChange", "value"], [1, "border-round-top", "hover:bg-primary-light", 3, "value"], [1, "border-round-top", "hover:bg-primary-light", 3, "click", "value"], [1, "flex", "align-content-center", "gap-2"], [1, "mt-0"], [1, "mb-1", "font-semibold", "block", 3, "for"], ["role", "radiogroup", 1, "flex", "flex-row", "gap-3", "my-1", 3, "id"], [1, "field-radiobutton", "flex", "flex-row", "align-items-center", "gap-2", "mt-2"], ["size", "large", 3, "ngModelChange", "inputId", "ngModel", "value"], [1, "cursor-pointer", "font-semibold", 3, "for"], [1, "flex", "justify-content-between", "w-limited"], [1, "flex-1"], [1, "mb-0"], [1, "mb-3"], [1, "flex", "gap-2", "flex-shrink-0"], ["icon", "pi pi-download", "outlined", "", "styleClass", "h-2.75rem", 3, "onClick", "label"], ["styleClass", "h-2.75rem", 3, "icon", "label", "loading"], ["offIcon", "pi pi-filter-slash", "onIcon", "pi pi-filter", 1, "h-2.75rem", "w-14rem", "min-w-max", 3, "ngModel", "offLabel", "onLabel"], [1, "pi", "pi-spinner", "pi-spin", "text-2xl", "text-primary", "mt-4"], ["size", "small", "stripedRows", "", 3, "columns", "value"], ["icon", "pi pi-info-circle", "severity", "info"], ["id", "currentH1", "disabled", "", "fluid", "", "pInputText", "", "type", "text", "variant", "outlined", 1, "secondary-outline", 3, "ngModel"], ["for", "currentH1"], ["id", "plannedH1", "fluid", "", "pInputText", "", "type", "text", "variant", "outlined", 1, "secondary-outline", 3, "blur", "ngModelChange", "ngModel"], ["for", "plannedH1"], [1, "flex-shrink-0"], ["icon", "pi pi-sparkles", 1, "h-full", "white-space-nowrap", 3, "onClick", "label", "loading"], ["styleClass", "h-2.75rem", 3, "onClick", "icon", "label", "loading"], ["offIcon", "pi pi-filter-slash", "onIcon", "pi pi-filter", 1, "h-2.75rem", "w-14rem", "min-w-max", 3, "ngModelChange", "ngModel", "offLabel", "onLabel"], [1, "vertical-align-top"], [1, "mt-0", "-ml-4"], [1, "white-space-nowrap"], [1, "text-center"], [1, "pi", "pi-check", "text-green", "text-xl"], [1, "pi", "pi-minus", "text-color-secondary", "text-2xl"], ["severity", "danger", 3, "value"], [1, "font-semibold"], [1, "mb-1"], [1, "text-color-secondary", "white-space-nowrap", "text-sm"], [1, "m-0", "pl-4"], ["severity", "warn", 3, "value"], [1, "pi", "pi-question-circle"], [1, "pi", "pi-spin", "pi-spinner", "text-color-secondary"]], template: function SingleLinkReportsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, SingleLinkReportsComponent_Conditional_0_Template, 7, 1, "p-tabs", 2);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.url() && ctx.isValid() ? 0 : -1);
    }
  }, dependencies: [
    FormsModule,
    DefaultValueAccessor,
    NgControlStatus,
    NgModel,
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
    RadioButtonModule,
    RadioButton,
    TableModule,
    Table,
    TabsModule,
    Tabs,
    TabPanels,
    TabPanel,
    TabList,
    Tab,
    TagModule,
    Tag,
    ToggleButtonModule,
    ToggleButton,
    DatePipe,
    PercentPipe,
    TranslatePipe
  ], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SingleLinkReportsComponent, [{
    type: Component,
    args: [{ selector: "aida-single-link-reports", imports: [
      DatePipe,
      FormsModule,
      PercentPipe,
      TranslatePipe,
      ButtonModule,
      IftaLabelModule,
      InputGroupAddonModule,
      InputGroupModule,
      InputTextModule,
      MessageModule,
      RadioButtonModule,
      TableModule,
      TabsModule,
      TagModule,
      ToggleButtonModule
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `@if (url() && isValid()) {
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
          <label [for]="tab.reportType" class="mb-1 font-semibold block">{{ 'linkReports.chooseReport' | translate }}</label>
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
                <label [class.text-red]="report['devOnly']" [for]="tab.reportType + i" class="cursor-pointer font-semibold">{{ report.label | translate }}</label>
              </div>
            }
          </div>
          @if (activeTable(); as table) {
            <div class="flex justify-content-between w-limited">
              <div class="flex-1">
                <h2 class="mb-0">{{ table.title | translate }}</h2>
                <p>{{ table.description | translate }}</p>
                @if (selectedTable() === 'h1') {
                  <p-input-group class="mb-3">
                    <p-iftalabel class="flex-1">
                      <input id="currentH1" [ngModel]="currentH1Context()?.title" class="secondary-outline" disabled fluid pInputText type="text" variant="outlined" />
                      <label for="currentH1">{{ 'common.h1.current' | translate }}</label>
                    </p-iftalabel>
                    <p-iftalabel class="flex-1">
                      <input
                        id="plannedH1"
                        [ngModel]="plannedH1Context()?.title"
                        (blur)="updateH1Match(currentH1Context(), plannedH1Context())"
                        (ngModelChange)="setPlannedH1Context($event)"
                        class="secondary-outline"
                        fluid
                        pInputText
                        type="text"
                        variant="outlined"
                      />
                      <label for="plannedH1">{{ 'common.h1.planned' | translate }}</label>
                    </p-iftalabel>
                    <p-inputgroup-addon class="flex-shrink-0">
                      <p-button
                        [label]="'linkReports.button.aiLinkText' | translate"
                        [loading]="judgingH1()"
                        (onClick)="checkAiH1Match(plannedH1Context())"
                        class="h-full white-space-nowrap"
                        icon="pi pi-sparkles"
                      />
                    </p-inputgroup-addon>
                  </p-input-group>
                }
              </div>
              <div class="flex gap-2 flex-shrink-0">
                <p-button [label]="'common.exportCSV' | translate" (onClick)="exportCsv(selectedTable())" icon="pi pi-download" outlined styleClass="h-2.75rem" />
                @if (table.button; as btn) {
                  <p-button [icon]="btn.icon" [label]="btn.text | translate" [loading]="btn.loading?.() ?? false" (onClick)="btn.action()" styleClass="h-2.75rem" />
                }
                @if (table.toggle) {
                  <p-togglebutton
                    [ngModel]="table.toggle()"
                    [offLabel]="'common.toggle.showingAll' | translate"
                    [onLabel]="'common.toggle.showingProblems' | translate"
                    (ngModelChange)="table.toggle.set($event)"
                    class="h-2.75rem w-14rem min-w-max"
                    offIcon="pi pi-filter-slash"
                    onIcon="pi pi-filter"
                  />
                }
              </div>
            </div>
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
                      <td class="vertical-align-top">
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
                          @case ('boolean') {
                            <div class="text-center">
                              @if (row[col.field]) {
                                <i class="pi pi-check text-green text-xl"></i>
                              } @else {
                                <i class="pi pi-minus text-color-secondary text-2xl"></i>
                              }
                            </div>
                          }
                          @case ('status') {
                            {{ 'linkReports.status.' + row[col.field] | translate }}
                          }
                          @case ('linkContext') {
                            @let context = row[col.field];
                            @if (context.missingAnchor) {
                              <p-tag [value]="'linkReports.problem.anchorMissing' | translate" severity="danger" />
                            } @else if (context?.title) {
                              <span class="font-semibold">{{ context.title }}</span>
                            } @else {
                              <i class="pi pi-minus text-color-secondary text-2xl"></i>
                            }
                          }
                          @case ('linkAndTextList') {
                            <ul class="mt-0 -ml-4">
                              @for (page of row[col.field]; track $index) {
                                <li class="mb-1">
                                  <span class="font-semibold">{{ page.text }}</span>
                                  <br />
                                  <span class="text-color-secondary white-space-nowrap text-sm">{{ page.path }}</span>
                                </li>
                              }
                            </ul>
                          }
                          @case ('textProblem') {
                            @let path = row[col.field];
                            @if (path) {
                              @if (path.multipleTexts) {
                                <div>{{ 'linkReports.problem.multipleTextsForLink' | translate }}</div>
                              }
                              @if (path.sharedWith.length) {
                                <div>{{ 'linkReports.problem.multipleLinksForTextLeadin' | translate }}</div>
                                <ul class="m-0 pl-4">
                                  @for (path of path.sharedWith; track path) {
                                    <li>{{ path }}</li>
                                  }
                                </ul>
                              }
                              @if (path.notFound) {
                                <div><p-tag [value]="'linkReports.problem.notFound' | translate" severity="danger" /></div>
                              }
                              @if (path.redirectedTo) {
                                <div>{{ 'linkReports.problem.redirectsTo' | translate }} {{ path.redirectedTo }}</div>
                              }
                              @if (path.anchorMissing) {
                                <div><p-tag [value]="'linkReports.problem.anchorMissing' | translate" severity="warn" /></div>
                              }
                            } @else {
                              <i class="pi pi-minus text-color-secondary text-2xl"></i>
                            }
                          }
                          @case ('aiVerdict') {
                            @let verdict = row[col.field];
                            @if (verdict === 'pending') {
                              <i class="pi pi-question-circle"></i>
                            } @else if (verdict === 'loading') {
                              <i class="pi pi-spin pi-spinner text-color-secondary"></i>
                            } @else if (verdict) {
                              {{ 'linkReports.verdict.' + verdict.verdict | translate }} ({{ verdict.confidence | percent }})
                            } @else if (row.context === null) {
                              {{ 'linkReports.verdict.noContext' | translate }}
                            } @else if (row.problem?.anchorMissing || row.problem?.notFound) {
                              <i class="pi pi-minus text-color-secondary text-2xl"></i>
                            } @else {
                              {{ 'linkReports.verdict.noResponse' | translate }}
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
}
` }]
  }], null, { url: [{ type: Input, args: [{ isSignal: true, alias: "url", required: true }] }], isValid: [{ type: Input, args: [{ isSignal: true, alias: "isValid", required: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SingleLinkReportsComponent, { className: "SingleLinkReportsComponent", filePath: "src/app/views/toolbox/standalone-tools/link-reports/components/single-link/single-link-reports.component.ts", lineNumber: 133 });
})();

// src/app/views/toolbox/standalone-tools/link-reports/link-reports.component.ts
var _forTrack03 = ($index, $item) => $item["value"];
function LinkReportsComponent_For_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "p-radiobutton", 5);
    \u0275\u0275listener("ngModelChange", function LinkReportsComponent_For_13_Template_p_radiobutton_ngModelChange_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.reportType.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "label", 6);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const report_r3 = ctx.$implicit;
    const \u0275$index_18_r4 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("inputId", "report_" + \u0275$index_18_r4)("ngModel", ctx_r1.reportType())("value", report_r3["value"]);
    \u0275\u0275advance();
    \u0275\u0275classProp("text-red", report_r3["devOnly"]);
    \u0275\u0275property("for", "report_" + \u0275$index_18_r4);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 7, report_r3.label));
  }
}
function LinkReportsComponent_Conditional_14_Conditional_2_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "aida-single-link-reports", 14);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("hidden", ctx_r1.singleLang() !== "en")("isValid", ctx_r1.singleValid())("url", ctx);
  }
}
function LinkReportsComponent_Conditional_14_Conditional_2_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "aida-single-link-reports", 14);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275property("hidden", ctx_r1.singleLang() !== "fr")("isValid", ctx_r1.singleValid())("url", ctx);
  }
}
function LinkReportsComponent_Conditional_14_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "div", 9)(2, "h2", 10);
    \u0275\u0275text(3);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p-selectbutton", 11);
    \u0275\u0275listener("ngModelChange", function LinkReportsComponent_Conditional_14_Conditional_2_Template_p_selectbutton_ngModelChange_5_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.singleLang.set($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "p", 12)(7, "span", 13);
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275pipe(10, "translate");
    \u0275\u0275pipe(11, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275text(12);
    \u0275\u0275pipe(13, "translate");
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(15, LinkReportsComponent_Conditional_14_Conditional_2_Conditional_15_Template, 1, 3, "aida-single-link-reports", 14);
    \u0275\u0275conditionalCreate(16, LinkReportsComponent_Conditional_14_Conditional_2_Conditional_16_Template, 1, 3, "aida-single-link-reports", 14);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_9_0;
    let tmp_10_0;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classMap(ctx_r1.styleCardService.cardStyles());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(4, 11, "linkReports.reportFor"));
    \u0275\u0275advance(2);
    \u0275\u0275property("allowEmpty", false)("ngModel", ctx_r1.singleLang())("options", ctx_r1.langOptions());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", ctx_r1.singleLang() === "en" ? \u0275\u0275pipeBind1(9, 13, "common.language.english") : \u0275\u0275pipeBind1(10, 15, "common.language.french"), "", \u0275\u0275pipeBind1(11, 17, "common.colon"), " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", ctx_r1.singleLang() === "en" ? ctx_r1.enUrl() || \u0275\u0275pipeBind1(13, 19, "common.unavailable") : ctx_r1.frUrl() || \u0275\u0275pipeBind1(14, 21, "common.unavailable"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275conditional((tmp_9_0 = ctx_r1.enUrl()) ? 15 : -1, tmp_9_0);
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_10_0 = ctx_r1.frUrl()) ? 16 : -1, tmp_10_0);
  }
}
function LinkReportsComponent_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4)(1, "aida-single-link-counts", 7);
    \u0275\u0275listener("isValid", function LinkReportsComponent_Conditional_14_Template_aida_single_link_counts_isValid_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.singleValid.set($event));
    })("selectedLang", function LinkReportsComponent_Conditional_14_Template_aida_single_link_counts_selectedLang_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.singleLang.set($event));
    })("urlEn", function LinkReportsComponent_Conditional_14_Template_aida_single_link_counts_urlEn_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.enUrl.set($event));
    })("urlFr", function LinkReportsComponent_Conditional_14_Template_aida_single_link_counts_urlFr_1_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.frUrl.set($event));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(2, LinkReportsComponent_Conditional_14_Conditional_2_Template, 17, 23, "div", 8);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.enUrl() || ctx_r1.frUrl() ? 2 : -1);
  }
}
function LinkReportsComponent_Conditional_15_Template(rf, ctx) {
}
function LinkReportsComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "aida-global-link-reports");
  }
}
var LinkReportsComponent = class _LinkReportsComponent {
  translate = inject(TranslateService);
  styleCardService = inject(StyleCardService);
  prod = environment.production;
  reportType = signal("single", ...ngDevMode ? [{ debugName: "reportType" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Single page report URLs */
  enUrl = signal("", ...ngDevMode ? [{ debugName: "enUrl" }] : (
    /* istanbul ignore next */
    []
  ));
  frUrl = signal("", ...ngDevMode ? [{ debugName: "frUrl" }] : (
    /* istanbul ignore next */
    []
  ));
  singleLang = signal("en", ...ngDevMode ? [{ debugName: "singleLang" }] : (
    /* istanbul ignore next */
    []
  ));
  singleValid = signal(false, ...ngDevMode ? [{ debugName: "singleValid" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Filters devOnly options out of the production build */
  forEnv(options) {
    return this.prod ? options.filter((option) => !option.devOnly) : options;
  }
  /***************************************************
   ********** START OF REPORT CONFIGURATION **********
   ***************************************************/
  get reportTypes() {
    return this.forEnv([
      { label: this.translate.instant("linkReports.reportTypes.option.single"), value: "single" },
      { label: this.translate.instant("linkReports.reportTypes.option.multiple"), value: "multiple", devOnly: true },
      { label: this.translate.instant("linkReports.reportTypes.option.global"), value: "global" }
    ]);
  }
  langOptions = computed(() => [
    { label: this.translate.instant("common.language.english"), value: "en", disabled: !this.enUrl() },
    { label: this.translate.instant("common.language.french"), value: "fr", disabled: !this.frUrl() }
  ], ...ngDevMode ? [{ debugName: "langOptions" }] : (
    /* istanbul ignore next */
    []
  ));
  static \u0275fac = function LinkReportsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LinkReportsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LinkReportsComponent, selectors: [["aida-link-reports"]], decls: 17, vars: 13, consts: [["id", "wb-cont"], ["for", "reports", 1, "mb-1", "font-semibold", "block"], ["id", "reports", "role", "radiogroup", 1, "flex", "flex-row", "gap-3", "my-1"], [1, "field-radiobutton", "flex", "flex-row", "align-items-center", "gap-2", "mt-2"], [1, "flex", "flex-column", "gap-2"], ["size", "large", 3, "ngModelChange", "inputId", "ngModel", "value"], [1, "cursor-pointer", "font-semibold", 3, "for"], [3, "isValid", "selectedLang", "urlEn", "urlFr"], [3, "class"], [1, "flex", "align-items-center", "gap-3", "flex-wrap"], ["id", "reportFor", 1, "my-0"], ["ariaLabelledBy", "reportFor", "optionDisabled", "disabled", "optionLabel", "label", "optionValue", "value", 3, "ngModelChange", "allowEmpty", "ngModel", "options"], [1, "mt-1"], [1, "font-semibold"], [3, "hidden", "isValid", "url"]], template: function LinkReportsComponent_Template(rf, ctx) {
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
      \u0275\u0275elementStart(7, "div")(8, "label", 1);
      \u0275\u0275text(9);
      \u0275\u0275pipe(10, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "div", 2);
      \u0275\u0275repeaterCreate(12, LinkReportsComponent_For_13_Template, 5, 9, "div", 3, _forTrack03);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(14, LinkReportsComponent_Conditional_14_Template, 3, 1, "div", 4)(15, LinkReportsComponent_Conditional_15_Template, 0, 0)(16, LinkReportsComponent_Conditional_16_Template, 1, 0, "aida-global-link-reports");
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 5, "linkReports._title"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate2("", \u0275\u0275pipeBind1(5, 7, "linkReports.description"), "", \u0275\u0275pipeBind1(6, 9, "linkReports.description2"));
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(10, 11, "linkReports.chooseReport"));
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.reportTypes);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.reportType() === "single" ? 14 : ctx.reportType() === "multiple" ? 15 : ctx.reportType() === "global" ? 16 : -1);
    }
  }, dependencies: [FormsModule, NgControlStatus, NgModel, RadioButtonModule, RadioButton, SelectButtonModule, SelectButton, GlobalLinkReportsComponent, SingleLinkCountsComponent, SingleLinkReportsComponent, TranslatePipe], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LinkReportsComponent, [{
    type: Component,
    args: [{ selector: "aida-link-reports", imports: [FormsModule, TranslatePipe, RadioButtonModule, SelectButtonModule, GlobalLinkReportsComponent, SingleLinkCountsComponent, SingleLinkReportsComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: `<h1 id="wb-cont">{{ 'linkReports._title' | translate }}</h1>
<p>{{ 'linkReports.description' | translate }}{{ 'linkReports.description2' | translate }}</p>

<div>
  <label class="mb-1 font-semibold block" for="reports">{{ 'linkReports.chooseReport' | translate }}</label>
  <div id="reports" class="flex flex-row gap-3 my-1" role="radiogroup">
    @for (report of reportTypes; track report['value']; let i = $index) {
      <div class="field-radiobutton flex flex-row align-items-center gap-2 mt-2">
        <p-radiobutton [inputId]="'report_' + i" [ngModel]="reportType()" [value]="report['value']" (ngModelChange)="reportType.set($event)" size="large" />
        <label [class.text-red]="report['devOnly']" [for]="'report_' + i" class="cursor-pointer font-semibold">{{ report.label | translate }}</label>
      </div>
    }
  </div>
</div>

@if (reportType() === 'single') {
  <div class="flex flex-column gap-2">
    <aida-single-link-counts (isValid)="singleValid.set($event)" (selectedLang)="singleLang.set($event)" (urlEn)="enUrl.set($event)" (urlFr)="frUrl.set($event)" />
    @if (enUrl() || frUrl()) {
      <div [class]="styleCardService.cardStyles()">
        <div class="flex align-items-center gap-3 flex-wrap">
          <h2 id="reportFor" class="my-0">{{ 'linkReports.reportFor' | translate }}</h2>
          <p-selectbutton
            [allowEmpty]="false"
            [ngModel]="singleLang()"
            [options]="langOptions()"
            (ngModelChange)="singleLang.set($event)"
            ariaLabelledBy="reportFor"
            optionDisabled="disabled"
            optionLabel="label"
            optionValue="value"
          />
        </div>
        <p class="mt-1">
          <span class="font-semibold"> {{ singleLang() === 'en' ? ('common.language.english' | translate) : ('common.language.french' | translate) }}{{ 'common.colon' | translate }} </span>
          {{ singleLang() === 'en' ? enUrl() || ('common.unavailable' | translate) : frUrl() || ('common.unavailable' | translate) }}
        </p>
        @if (enUrl(); as url) {
          <aida-single-link-reports [hidden]="singleLang() !== 'en'" [isValid]="singleValid()" [url]="url" />
        }
        @if (frUrl(); as url) {
          <aida-single-link-reports [hidden]="singleLang() !== 'fr'" [isValid]="singleValid()" [url]="url" />
        }
      </div>
    }
  </div>
} @else if (reportType() === 'multiple') {
  <!--ADD ANOTHER COMPONENT-->
} @else if (reportType() === 'global') {
  <aida-global-link-reports />
}
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LinkReportsComponent, { className: "LinkReportsComponent", filePath: "src/app/views/toolbox/standalone-tools/link-reports/link-reports.component.ts", lineNumber: 29 });
})();
export {
  LinkReportsComponent
};
//# sourceMappingURL=chunk-5LUNK3XJ.js.map
