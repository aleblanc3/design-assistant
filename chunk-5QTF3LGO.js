import {
  CompareSelectComponent
} from "./chunk-HFYKX3L2.js";
import {
  OrganizationChart,
  OrganizationChartModule,
  Tree,
  TreeModule
} from "./chunk-RN3BS5IH.js";
import {
  CompareService
} from "./chunk-CNTOWURI.js";
import "./chunk-MTIX3M4U.js";
import "./chunk-UW5HXRYP.js";
import "./chunk-D7HIX4DF.js";
import "./chunk-ZLETWK3X.js";
import "./chunk-BYUZ56RV.js";
import "./chunk-RVLGRX4F.js";
import "./chunk-7CLTGBGG.js";
import "./chunk-LVQ5S6AL.js";
import {
  SettingsProjectComponent
} from "./chunk-QIHNKLBE.js";
import "./chunk-ASYEMWQM.js";
import {
  ProjectCacheService
} from "./chunk-GVWCJOEW.js";
import {
  ProjectStateService
} from "./chunk-S6LEWM2B.js";
import "./chunk-6BIYOBJY.js";
import "./chunk-2CWPG42C.js";
import "./chunk-EJJ32FMO.js";
import "./chunk-QRQ5OLUX.js";
import "./chunk-FVWHAOXR.js";
import "./chunk-YT66BMQU.js";
import "./chunk-NJX644NS.js";
import "./chunk-CEYVVAL7.js";
import "./chunk-YBJYUA4M.js";
import {
  FetchService,
  HtmlNormalizationService
} from "./chunk-LP2QAPZ6.js";
import "./chunk-JFBTM4UU.js";
import {
  generateUrl
} from "./chunk-QUOIROV4.js";
import "./chunk-PYECXSJN.js";
import "./chunk-JGP5LC5K.js";
import "./chunk-ZRIJFNVL.js";
import "./chunk-CQ4Q5TII.js";
import "./chunk-WLQHTLCV.js";
import "./chunk-NOYKSBNY.js";
import {
  PrimeTemplate,
  TreeDragDropService
} from "./chunk-QPQK3BK6.js";
import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  setClassMetadata,
  signal,
  untracked,
  ɵsetClassDebugInfo,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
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
  __async
} from "./chunk-YCXP4XZS.js";

// src/app/views/tasks/diagram-fieldflow/diagram-fieldflow.service.ts
var clean = (s) => s.replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
function liToNode(li) {
  const label = clean(Array.from(li.childNodes).filter((n) => n.nodeType === Node.TEXT_NODE).map((n) => n.textContent ?? "").join(""));
  const sub = li.querySelector(":scope > .wb-fieldflow-sub");
  if (sub) {
    const question = clean(sub.querySelector(":scope > .wb-fieldflow-header > .wb-fieldflow-label")?.textContent ?? "");
    const items = Array.from(sub.querySelectorAll(":scope > ul > li"));
    return {
      label,
      expanded: true,
      data: { question },
      children: items.map(liToNode)
    };
  }
  const raw = li.getAttribute("data-wb-fieldflow");
  const resultId = raw ? JSON.parse(raw).source?.replace(/^#/, "") : void 0;
  return { label, leaf: true, data: { resultId } };
}
function parseFieldflow(doc) {
  const root = doc.querySelector(".wb-fieldflow");
  if (!root)
    return null;
  return {
    label: clean(root.querySelector(":scope > .wb-fieldflow-header > .wb-fieldflow-label")?.textContent ?? ""),
    expanded: true,
    children: Array.from(root.querySelectorAll(":scope > ul > li")).map(liToNode)
  };
}
function extractAnswers(doc) {
  const root = doc.querySelector(".wb-fieldflow");
  if (!root)
    return { answers: [], missing: [] };
  const ids = /* @__PURE__ */ new Set();
  root.querySelectorAll("li[data-wb-fieldflow]").forEach((li) => {
    try {
      const cfg = JSON.parse(li.getAttribute("data-wb-fieldflow"));
      if (cfg.action === "removeClass" && typeof cfg.source === "string" && cfg.source.startsWith("#")) {
        ids.add(cfg.source.slice(1));
      }
    } catch (e) {
    }
  });
  const answers = [];
  const missing = [];
  for (const id of ids) {
    const el = doc.getElementById(id);
    if (!el) {
      missing.push(id);
      continue;
    }
    const clone = el.cloneNode(true);
    clone.removeAttribute("id");
    clone.classList.remove("hidden");
    answers.push({ id, html: clone.innerHTML });
  }
  return { answers, missing };
}

// src/app/views/tasks/diagram-fieldflow/diagram-fieldflow.component.ts
function DiagramFieldflowComponent_Conditional_3_ng_template_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "a", 10);
    \u0275\u0275listener("click", function DiagramFieldflowComponent_Conditional_3_ng_template_1_Conditional_0_Template_a_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const node_r2 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.showResult(node_r2.data.resultId));
    });
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const node_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(node_r2.label);
    \u0275\u0275advance();
    \u0275\u0275property("href", "#" + node_r2.data.resultId, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", node_r2.data.resultId);
  }
}
function DiagramFieldflowComponent_Conditional_3_ng_template_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const node_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", node_r2.label, " ");
  }
}
function DiagramFieldflowComponent_Conditional_3_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, DiagramFieldflowComponent_Conditional_3_ng_template_1_Conditional_0_Template, 5, 3, "div", 8)(1, DiagramFieldflowComponent_Conditional_3_ng_template_1_Conditional_1_Template, 2, 1, "div", 9);
  }
  if (rf & 2) {
    const node_r2 = ctx.$implicit;
    \u0275\u0275conditional(node_r2.leaf ? 0 : 1);
  }
}
function DiagramFieldflowComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p-organization-chart", 3);
    \u0275\u0275template(1, DiagramFieldflowComponent_Conditional_3_ng_template_1_Template, 2, 1, "ng-template", 7);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("value", ctx_r2.fieldflow());
  }
}
function DiagramFieldflowComponent_Conditional_4_ng_template_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 14);
  }
}
function DiagramFieldflowComponent_Conditional_4_ng_template_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 15);
  }
}
function DiagramFieldflowComponent_Conditional_4_ng_template_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 16);
  }
}
function DiagramFieldflowComponent_Conditional_4_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "div", 13);
    \u0275\u0275conditionalCreate(2, DiagramFieldflowComponent_Conditional_4_ng_template_1_Conditional_2_Template, 1, 0, "i", 14)(3, DiagramFieldflowComponent_Conditional_4_ng_template_1_Conditional_3_Template, 1, 0, "i", 15)(4, DiagramFieldflowComponent_Conditional_4_ng_template_1_Conditional_4_Template, 1, 0, "i", 16);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const node_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.draggable ? 2 : (node_r5.children == null ? null : node_r5.children.length) > 0 ? 3 : 4);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", node_r5.label, " ", node_r5.data == null ? null : node_r5.data.resultId, " ");
  }
}
function DiagramFieldflowComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p-tree", 11);
    \u0275\u0275twoWayListener("selectionChange", function DiagramFieldflowComponent_Conditional_4_Template_p_tree_selectionChange_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.selectedNode, $event) || (ctx_r2.selectedNode = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("contextmenu", function DiagramFieldflowComponent_Conditional_4_Template_p_tree_contextmenu_0_listener($event) {
      return $event.preventDefault();
    })("onNodeDrop", function DiagramFieldflowComponent_Conditional_4_Template_p_tree_onNodeDrop_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.handleNodeDrop($event));
    });
    \u0275\u0275template(1, DiagramFieldflowComponent_Conditional_4_ng_template_1_Template, 6, 3, "ng-template", 7);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275twoWayProperty("selection", ctx_r2.selectedNode);
    \u0275\u0275property("draggableNodes", ctx_r2.draggable)("droppableNodes", true)("selectionMode", ctx_r2.selectable ? "multiple" : null)("validateDrop", true)("value", ctx_r2.fieldflow());
  }
}
function DiagramFieldflowComponent_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275element(3, "div", 17);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const answer_r6 = ctx.$implicit;
    \u0275\u0275property("id", answer_r6.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(answer_r6.id);
    \u0275\u0275advance();
    \u0275\u0275property("innerHTML", answer_r6.html, \u0275\u0275sanitizeHtml);
  }
}
var DiagramFieldflowComponent = class _DiagramFieldflowComponent {
  projectState = inject(ProjectStateService);
  projectCache = inject(ProjectCacheService);
  compareService = inject(CompareService);
  fetchService = inject(FetchService);
  htmlNormalizationService = inject(HtmlNormalizationService);
  fieldflow = signal([], ...ngDevMode ? [{ debugName: "fieldflow" }] : (
    /* istanbul ignore next */
    []
  ));
  answers = signal([], ...ngDevMode ? [{ debugName: "answers" }] : (
    /* istanbul ignore next */
    []
  ));
  is404 = signal(false, ...ngDevMode ? [{ debugName: "is404" }] : (
    /* istanbul ignore next */
    []
  ));
  noFieldflow = signal(false, ...ngDevMode ? [{ debugName: "noFieldflow" }] : (
    /* istanbul ignore next */
    []
  ));
  //Drag & drop states
  selectedNode;
  draggable = true;
  selectable = false;
  handleNodeDrop(event) {
    const dragNode = event.dragNode;
    const dropNode = event.dropNode;
    if (!dragNode || !dropNode)
      return;
    event.accept?.();
  }
  constructor() {
    effect((onCleanup) => {
      const page = this.compareService.selectedPage();
      const version = this.compareService.selectedSource();
      untracked(() => {
        const bothPaths = this.projectState.getBothPaths(page);
        this.resetSignals();
        if (!bothPaths)
          return;
        const { owner, repo } = this.projectState.getProject().github;
        const urlEN = generateUrl(bothPaths.en, version, owner, repo);
        const urlFR = generateUrl(bothPaths.fr, version, owner, repo);
        let stale = false;
        onCleanup(() => stale = true);
        this.setHTML(urlEN, urlFR, () => stale);
      });
    });
  }
  resetSignals() {
    this.fieldflow.set([]);
    this.answers.set([]);
    this.is404.set(false);
    this.noFieldflow.set(false);
  }
  setHTML(urlEN, urlFR, isStale) {
    return __async(this, null, function* () {
      try {
        const htmlEN = yield this.fetchService.fetchContent(urlEN, "both");
        const htmlFR = yield this.fetchService.fetchContent(urlFR, "both");
        this.htmlNormalizationService.updateRelativeURLs(htmlEN, "https://www.canada.ca");
        this.htmlNormalizationService.updateRelativeURLs(htmlFR, "https://www.canada.ca");
        const fieldflow = parseFieldflow(htmlEN);
        const { answers } = extractAnswers(htmlEN);
        if (isStale())
          return;
        if (!fieldflow) {
          this.noFieldflow.set(true);
          return;
        }
        this.fieldflow.set([fieldflow]);
        this.answers.set(answers);
      } catch (error) {
        console.error("Error fetching content", error);
        this.is404.set(true);
      }
    });
  }
  showResult(id) {
    console.log(id);
  }
  static \u0275fac = function DiagramFieldflowComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DiagramFieldflowComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DiagramFieldflowComponent, selectors: [["aida-diagram-fieldflow"]], features: [\u0275\u0275ProvidersFeature([TreeDragDropService])], decls: 8, vars: 7, consts: [[1, "flex", "gap-2", "align-items-end"], [3, "onlyFF", "versionsToShow"], [3, "allowLive", "allowPreview", "showDisplayIA", "showLang"], ["selectionMode", "single", 3, "value"], ["draggableScope", "self", "droppableScope", "self", 3, "selection", "draggableNodes", "droppableNodes", "selectionMode", "validateDrop", "value"], [1, "flex", "flex-wrap", "gap-2"], [1, "border-1", "surface-border", "p-3", "min-w-15rem", "max-w-30rem", 3, "id"], ["pTemplate", "default"], [1, "flex", "flex-column", "gap-2", "align-items-center", "w-15rem"], [1, "w-15rem"], [3, "click", "href"], ["draggableScope", "self", "droppableScope", "self", 3, "selectionChange", "contextmenu", "onNodeDrop", "selection", "draggableNodes", "droppableNodes", "selectionMode", "validateDrop", "value"], [1, "flex", "justify-content-between", "gap-2"], [1, "flex", "align-items-center", "gap-2"], [1, "pi", "pi-arrows-alt", "cursor-move", "text-color-secondary"], [1, "pi", "pi-folder"], [1, "pi", "pi-file"], [3, "innerHTML"]], template: function DiagramFieldflowComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "aida-compare-select", 1)(2, "aida-settings-project", 2);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(3, DiagramFieldflowComponent_Conditional_3_Template, 2, 1, "p-organization-chart", 3)(4, DiagramFieldflowComponent_Conditional_4_Template, 2, 6, "p-tree", 4);
      \u0275\u0275elementStart(5, "div", 5);
      \u0275\u0275repeaterCreate(6, DiagramFieldflowComponent_For_7_Template, 4, 3, "div", 6, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275property("onlyFF", true)("versionsToShow", 1);
      \u0275\u0275advance();
      \u0275\u0275property("allowLive", true)("allowPreview", true)("showDisplayIA", true)("showLang", true);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.projectCache.selectedDisplayIA() === "tree" ? 3 : 4);
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.answers());
    }
  }, dependencies: [OrganizationChartModule, OrganizationChart, PrimeTemplate, TreeModule, Tree, CompareSelectComponent, SettingsProjectComponent], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DiagramFieldflowComponent, [{
    type: Component,
    args: [{ selector: "aida-diagram-fieldflow", imports: [OrganizationChartModule, TreeModule, CompareSelectComponent, SettingsProjectComponent], providers: [TreeDragDropService], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div class="flex gap-2 align-items-end">
  <aida-compare-select [onlyFF]="true" [versionsToShow]="1" />

  <aida-settings-project [allowLive]="true" [allowPreview]="true" [showDisplayIA]="true" [showLang]="true" />
</div>

@if (projectCache.selectedDisplayIA() === 'tree') {
  <p-organization-chart [value]="fieldflow()" selectionMode="single">
    <ng-template let-node pTemplate="default">
      @if (node.leaf) {
        <div class="flex flex-column gap-2 align-items-center w-15rem">
          <span>{{ node.label }}</span>
          <a [href]="'#' + node.data.resultId" (click)="showResult(node.data.resultId)"> {{ node.data.resultId }}</a>
        </div>
      } @else {
        <div class="w-15rem">
          {{ node.label }}
        </div>
      }
    </ng-template>
  </p-organization-chart>
} @else {
  <p-tree
    [(selection)]="selectedNode"
    [draggableNodes]="draggable"
    [droppableNodes]="true"
    [selectionMode]="selectable ? 'multiple' : null"
    [validateDrop]="true"
    [value]="fieldflow()"
    (contextmenu)="$event.preventDefault()"
    (onNodeDrop)="handleNodeDrop($event)"
    draggableScope="self"
    droppableScope="self"
  >
    <ng-template let-node pTemplate="default">
      <div class="flex justify-content-between gap-2">
        <div class="flex align-items-center gap-2">
          @if (draggable) {
            <i class="pi pi-arrows-alt cursor-move text-color-secondary"></i>
          } @else if (node.children?.length > 0) {
            <i class="pi pi-folder"></i>
          } @else {
            <i class="pi pi-file"></i>
          }
          {{ node.label }}
          {{ node.data?.resultId }}
        </div>
      </div>
    </ng-template>
  </p-tree>
}

<div class="flex flex-wrap gap-2">
  @for (answer of answers(); track $index) {
    <div [id]="answer.id" class="border-1 surface-border p-3 min-w-15rem max-w-30rem">
      <span>{{ answer.id }}</span>
      <div [innerHTML]="answer.html"></div>
    </div>
  }
</div>
` }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DiagramFieldflowComponent, { className: "DiagramFieldflowComponent", filePath: "src/app/views/tasks/diagram-fieldflow/diagram-fieldflow.component.ts", lineNumber: 26 });
})();
export {
  DiagramFieldflowComponent
};
//# sourceMappingURL=chunk-5QTF3LGO.js.map
