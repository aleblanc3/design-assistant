import {
  ALL_CLASSES,
  PRINT_CLASSES,
  RESPONSIVE_CLASSES,
  VISUAL_CLASSES,
  WEB_CLASSES
} from "./chunk-2JOV43H5.js";
import {
  Table,
  TableModule
} from "./chunk-3O7UDVD7.js";
import "./chunk-Z3KIX3OA.js";
import "./chunk-I2VEQW6B.js";
import "./chunk-C2WODGVF.js";
import "./chunk-RZZ5MBTQ.js";
import {
  StyleCardService
} from "./chunk-SZ22CHND.js";
import {
  marker
} from "./chunk-NJX644NS.js";
import "./chunk-BSUBD62Z.js";
import "./chunk-GDNMI2HN.js";
import "./chunk-D4SJ7PW3.js";
import {
  SMALL_WORDS_ENGLISH,
  SMALL_WORDS_FRENCH
} from "./chunk-QRQ5OLUX.js";
import "./chunk-Z44LNE52.js";
import "./chunk-H35PACEN.js";
import "./chunk-772NBEEC.js";
import {
  PageTemplate
} from "./chunk-WFNOYUXK.js";
import "./chunk-N7HZJP7E.js";
import {
  RouterLink
} from "./chunk-A3VPUI3Z.js";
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
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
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

// src/app/views/utility/help/help.component.ts
var _c0 = () => [];
var _c1 = () => ({});
var _c2 = (a0) => [a0];
function HelpComponent_For_414_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const word_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(word_r1);
  }
}
function HelpComponent_For_420_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const word_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(word_r2);
  }
}
function HelpComponent_ng_template_426_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "th");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "th");
    \u0275\u0275text(5, "Classes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "th");
    \u0275\u0275text(7, "Attributes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "th");
    \u0275\u0275text(9, "Other");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 1, "languages.hidden.forWho"));
  }
}
function HelpComponent_ng_template_428_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const class_r3 = ctx.$implicit;
    const \u0275$index_665_r4 = ctx.$index;
    const \u0275$count_665_r5 = ctx.$count;
    \u0275\u0275textInterpolate2(" ", class_r3, "", !(\u0275$index_665_r4 === \u0275$count_665_r5 - 1) ? "," : "", " ");
  }
}
function HelpComponent_ng_template_428_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const class_r6 = ctx.$implicit;
    const \u0275$index_681_r7 = ctx.$index;
    const \u0275$count_681_r8 = ctx.$count;
    \u0275\u0275textInterpolate2(" ", class_r6, "", !(\u0275$index_681_r7 === \u0275$count_681_r8 - 1) ? "," : "", " ");
  }
}
function HelpComponent_ng_template_428_For_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const class_r9 = ctx.$implicit;
    const \u0275$index_715_r10 = ctx.$index;
    const \u0275$count_715_r11 = ctx.$count;
    \u0275\u0275textInterpolate2(" ", class_r9, "", !(\u0275$index_715_r10 === \u0275$count_715_r11 - 1) ? "," : "", " ");
  }
}
function HelpComponent_ng_template_428_For_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const class_r12 = ctx.$implicit;
    const \u0275$index_733_r13 = ctx.$index;
    const \u0275$count_733_r14 = ctx.$count;
    \u0275\u0275textInterpolate2(" ", class_r12, "", !(\u0275$index_733_r13 === \u0275$count_733_r14 - 1) ? "," : "", " ");
  }
}
function HelpComponent_ng_template_428_For_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const class_r15 = ctx.$implicit;
    const \u0275$index_751_r16 = ctx.$index;
    const \u0275$count_751_r17 = ctx.$count;
    \u0275\u0275textInterpolate2(" ", class_r15, "", !(\u0275$index_751_r16 === \u0275$count_751_r17 - 1) ? "," : "", " ");
  }
}
function HelpComponent_ng_template_428_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td");
    \u0275\u0275repeaterCreate(5, HelpComponent_ng_template_428_For_6_Template, 1, 2, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td");
    \u0275\u0275text(8, "hidden");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "td");
    \u0275\u0275text(10, "Inline styles: display:none, visibility:hidden");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "tr")(12, "td");
    \u0275\u0275text(13);
    \u0275\u0275pipe(14, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td");
    \u0275\u0275repeaterCreate(16, HelpComponent_ng_template_428_For_17_Template, 1, 2, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "td");
    \u0275\u0275element(19, "i", 77);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "td");
    \u0275\u0275text(21, "Image alt text");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "tr")(23, "td");
    \u0275\u0275text(24);
    \u0275\u0275pipe(25, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "td");
    \u0275\u0275element(27, "i", 77);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "td");
    \u0275\u0275text(29, 'aria-hidden="true"');
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "td");
    \u0275\u0275element(31, "i", 77);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "tr")(33, "td");
    \u0275\u0275text(34);
    \u0275\u0275pipe(35, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "td");
    \u0275\u0275repeaterCreate(37, HelpComponent_ng_template_428_For_38_Template, 1, 2, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "td");
    \u0275\u0275element(40, "i", 77);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "td");
    \u0275\u0275element(42, "i", 77);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(43, "tr")(44, "td");
    \u0275\u0275text(45);
    \u0275\u0275pipe(46, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "td");
    \u0275\u0275repeaterCreate(48, HelpComponent_ng_template_428_For_49_Template, 1, 2, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "td");
    \u0275\u0275element(51, "i", 77);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(52, "td");
    \u0275\u0275element(53, "i", 77);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(54, "tr")(55, "td");
    \u0275\u0275text(56);
    \u0275\u0275pipe(57, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(58, "td");
    \u0275\u0275repeaterCreate(59, HelpComponent_ng_template_428_For_60_Template, 1, 2, null, null, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(61, "td");
    \u0275\u0275element(62, "i", 77);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(63, "td");
    \u0275\u0275element(64, "i", 77);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r17 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(3, 6, "languages.hidden.user.all"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r17.allClasses);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(14, 8, "languages.hidden.user.visual"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r17.visualClasses);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(25, 10, "languages.hidden.user.screenreaders"));
    \u0275\u0275advance(10);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(35, 12, "languages.hidden.user.print"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r17.printClasses);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(46, 14, "languages.hidden.user.web"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r17.webClasses);
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(57, 16, "languages.hidden.user.responsive"));
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r17.responsiveClasses);
  }
}
var HelpComponent = class _HelpComponent {
  styleCardService = inject(StyleCardService);
  stopWordsEN = SMALL_WORDS_ENGLISH;
  stopWordsFR = SMALL_WORDS_FRENCH;
  allClasses = ALL_CLASSES;
  visualClasses = VISUAL_CLASSES;
  printClasses = PRINT_CLASSES;
  webClasses = WEB_CLASSES;
  responsiveClasses = RESPONSIVE_CLASSES;
  PageTemplate = PageTemplate;
  markForTranslation() {
    marker("template.content");
    marker("template.subway");
    marker("template.oldSubway");
    marker("template.newsroom");
    marker("template.videoTranscript");
    marker("template.campaign");
    marker("template.readmeForm");
    marker("template.readmeGuide");
    marker("template.guide");
    marker("template.guideT1");
    marker("template.readmeT1");
    marker("template.readmeTD1");
    marker("template.readmePayroll");
    marker("template.contact");
    marker("template.topic");
    marker("template.oldTopic");
    marker("template.navigation");
    marker("template.brochure");
    marker("template.pdfDownload");
    marker("template.multimediaGallery");
    marker("template.taxtip");
    marker("template.taxFilingSeasonMediaKit");
    marker("template.enforcementNotice");
    marker("template.freestyle");
  }
  static \u0275fac = function HelpComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HelpComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HelpComponent, selectors: [["aida-help"]], decls: 1337, vars: 98, consts: [["header", ""], ["body", ""], ["id", "wb-cont"], [1, "my-0"], [1, "mt-0", "mb-5"], ["fragment", "about", 3, "routerLink"], ["fragment", "start", 3, "routerLink"], ["fragment", "documentation", 3, "routerLink"], ["fragment", "data", 3, "routerLink"], ["fragment", "urls", 3, "routerLink"], ["fragment", "hidden", 3, "routerLink"], ["fragment", "release", 3, "routerLink"], [1, "flex", "flex-column", "gap-3", "my-3"], ["id", "about"], [1, "flex", "flex-row", "gap-8"], ["href", "mailto:AIPIA-PIAAI@cra-arc.gc.ca?subject=Interested%20in%20contributing%20to%20AIDA&body=Hi%2C%0A%0AI'd%20like%20to%20get%20involved%20with%20AIDA%20as%20a%20%5Bdeveloper%20%2F%20researcher%20%2F%20tester%5D.%20Here's%20a%20bit%20about%20my%20background%20and%20what%20I'd%20like%20to%20help%20with%3A%0A%0A%5BYour%20message%20here%5D%0A%0A%E2%80%94%20%5BYour%20name%5D"], ["id", "start"], ["id", "documentation"], ["id", "data"], [1, "mb-1"], [1, "mt-1"], [1, "custom"], ["id", "urls"], [1, "grid"], [1, "col-3"], [1, "my-0", "ml-3"], [1, "mt-0"], ["id", "hidden"], ["size", "small", "stripedRows", "", 3, "value"], ["id", "release"], ["id", "0-8-12"], ["id", "0-8-11"], ["id", "0-8-10"], ["id", "0-8-9"], ["id", "0-8-8"], ["id", "0-8-7"], ["id", "0-8-6"], ["id", "0-8-5"], ["id", "0-8-4"], ["id", "0-8-3"], ["id", "0-8-2"], ["id", "0-8-1"], ["id", "0-8-0"], ["id", "0-7-8"], [1, "text-red"], [1, "text-green"], ["id", "0-7-7"], ["id", "0-7-6"], ["id", "0-7-5"], ["id", "0-7-4"], ["id", "0-7-3"], ["id", "0-7-2"], ["id", "0-7-1"], ["id", "0-7-0"], ["id", "0-6-12"], ["id", "0-6-11"], ["id", "0-6-10"], ["id", "0-6-9"], ["id", "0-6-8"], ["id", "0-6-7"], ["id", "0-6-6"], ["id", "0-6-5"], ["id", "0-6-4"], ["id", "0-6-3"], ["id", "0-6-2"], ["id", "0-6-1"], ["id", "0-6-0"], ["id", "0-5-8"], ["id", "0-5-7"], ["id", "0-5-6"], ["id", "0-5-5"], ["id", "0-5-4"], ["id", "0-5-3"], ["id", "0-5-2"], ["id", "0-5-1"], ["id", "0-5-0"], ["id", "0-4-0"], [1, "pi", "pi-minus", "text-2xl", "text-color-secondary"]], template: function HelpComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "h1", 2);
      \u0275\u0275text(1);
      \u0275\u0275pipe(2, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(3, "p");
      \u0275\u0275text(4, "New to AIDA? Start with the basics or jump to a specific topic below.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h2", 3);
      \u0275\u0275text(6, "On this page");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "ul", 4)(8, "li")(9, "a", 5);
      \u0275\u0275text(10, "About AIDA");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(11, "li")(12, "a", 6);
      \u0275\u0275text(13, "Starting a project");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "li")(15, "a", 7);
      \u0275\u0275text(16, "Documentation");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(17, "ul")(18, "li")(19, "a", 8);
      \u0275\u0275text(20, "How AIDA collects its data");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(21, "li")(22, "a", 9);
      \u0275\u0275text(23, "How AIDA generates new URLs");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "li")(25, "a", 10);
      \u0275\u0275text(26, "How AIDA identifies hidden content");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(27, "li")(28, "a", 11);
      \u0275\u0275text(29, "Release notes");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(30, "div", 12)(31, "section")(32, "h2", 13);
      \u0275\u0275text(33, "About AIDA");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "p");
      \u0275\u0275text(35, "The DDPD GenAI Project is exploring how artificial intelligence and automation can improve web content design for Canada.ca.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "p");
      \u0275\u0275text(37, "The AI Design Assistant (AIDA) helps content designers manage projects, analyze pages, identify issues, and create prototypes.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "div", 14)(39, "div")(40, "h3");
      \u0275\u0275text(41, "What it does now");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "ul")(43, "li");
      \u0275\u0275text(44, "Generate and manage your content inventory");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "li");
      \u0275\u0275text(46, "Update your metadata with AI assistance");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(47, "li");
      \u0275\u0275text(48, "Visualize and make changes to your information architecture");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "li");
      \u0275\u0275text(50, "Export your prototypes to GitHub for editing");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "li");
      \u0275\u0275text(52, "Compare your prototype with the live page or with AI-assisted edits");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(53, "div")(54, "h3");
      \u0275\u0275text(55, "What's coming next");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(56, "ul")(57, "li");
      \u0275\u0275text(58, "AI-assisted content review");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(59, "li");
      \u0275\u0275text(60, "Accessibility checking");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(61, "li");
      \u0275\u0275text(62, "Automated quality assurance tools");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(63, "li");
      \u0275\u0275text(64, " Have an idea? ");
      \u0275\u0275elementStart(65, "a", 15);
      \u0275\u0275text(66, "Contact CDIA");
      \u0275\u0275elementEnd();
      \u0275\u0275text(67, ". ");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(68, "section")(69, "h2", 16);
      \u0275\u0275text(70, "Starting a project");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(71, "p");
      \u0275\u0275text(72, ` When you load AIDA for the first time, it's going to bring you to the "New project" page. There is `);
      \u0275\u0275elementStart(73, "strong");
      \u0275\u0275text(74, "no");
      \u0275\u0275elementEnd();
      \u0275\u0275text(75, " requirement to complete any steps on this page in any particular order. These options will resurface throughout the AIDA if you need to complete something before using one of the tools. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(76, "p");
      \u0275\u0275text(77, ' You will start out working in the "autosave" file. If you want to have multiple projects that you can switch between, go ahead and give your project a name in the "Set up project" box. When you name your project, AIDA will automatically fill out the GitHub repository name for you but feel free to override that with a name of your choosing. ');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(78, "p");
      \u0275\u0275text(79, ` The next thing you'll want to do is add some pages. You can copy and paste one or more Canada.ca URLs into the "Add pages" tool, or use the "Find pages" tool to copy all the URLs for whichever task you are interested in. You'll need to have at least one page in your inventory to make use of the other tools. After you've added at least one page, you can also use the "Find pages" tool to find any child pages to fill out your inventory. `);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(80, "p");
      \u0275\u0275text(81, "Some of the other tools in AIDA include:");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(82, "ul")(83, "li");
      \u0275\u0275text(84, "a content inventory that pulls in all kinds of information about your pages from various sources");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(85, "li");
      \u0275\u0275text(86, "an IA diagram view where you can make changes to the IA");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(87, "li");
      \u0275\u0275text(88, "an export tool where you can download a copy of your pages or export them to GitHub for prototyping");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(89, "li");
      \u0275\u0275text(90, "a compare versions tool where you can compare any version of your pages to any other version (for example, your protoype with the live page)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(91, "p");
      \u0275\u0275text(92, "Go ahead and look around. We'll add more detailed instructions for each of these tools in a future release.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(93, "section")(94, "h2", 17);
      \u0275\u0275text(95, "Documentation");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(96, "p");
      \u0275\u0275text(97, "Some of the information below is intended for AIDA contributors and may be a bit technical. You don't need to understand this part to use AIDA.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(98, "h3", 18);
      \u0275\u0275text(99, "How AIDA collects its data");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(100, "p");
      \u0275\u0275text(101, "When you add a Canada.ca page to your project, AIDA fetches information from:");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(102, "ul")(103, "li");
      \u0275\u0275text(104, "the live English and French pages");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(105, "li");
      \u0275\u0275text(106, "the live content.json file");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(107, "li");
      \u0275\u0275text(108, "the task airtable");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(109, "li");
      \u0275\u0275text(110, "a static export of page visits from the UPD");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(111, "li");
      \u0275\u0275text(112, "a static export of vanity URLs from gcPedia");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(113, "h4");
      \u0275\u0275text(114, "Page templates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(115, "p");
      \u0275\u0275text(116, ` AIDA detects page templates based on specific criteria from the page itself and puts that information in the "Template" column of your content inventory table. This helps give you an overview of what kind of pages you're working with. Here's what AIDA looks for: `);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(117, "p", 19)(118, "strong");
      \u0275\u0275text(119, "Navigation templates:");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(120, "ul", 20)(121, "li")(122, "strong");
      \u0275\u0275text(123);
      \u0275\u0275pipe(124, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275text(125, " - has classes ");
      \u0275\u0275elementStart(126, "code", 21);
      \u0275\u0275text(127, "most-requested-bullets");
      \u0275\u0275elementEnd();
      \u0275\u0275text(128, " or ");
      \u0275\u0275elementStart(129, "code", 21);
      \u0275\u0275text(130, "gc-srvinfo");
      \u0275\u0275elementEnd();
      \u0275\u0275text(131, " or ");
      \u0275\u0275elementStart(132, "code", 21);
      \u0275\u0275text(133, "mwsdoormat-links-container");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(134, "li")(135, "strong");
      \u0275\u0275text(136);
      \u0275\u0275pipe(137, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275text(138, " - has class ");
      \u0275\u0275elementStart(139, "code", 21);
      \u0275\u0275text(140, "list-group-item");
      \u0275\u0275elementEnd();
      \u0275\u0275text(141, " where more than 80% are links ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(142, "li")(143, "strong");
      \u0275\u0275text(144);
      \u0275\u0275pipe(145, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275text(146, " - has class ");
      \u0275\u0275elementStart(147, "code", 21);
      \u0275\u0275text(148, "gc-subway");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(149, "li")(150, "strong");
      \u0275\u0275text(151);
      \u0275\u0275pipe(152, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275text(153, " - has class ");
      \u0275\u0275elementStart(154, "code", 21);
      \u0275\u0275text(155, "gc-navseq");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(156, "li")(157, "strong");
      \u0275\u0275text(158);
      \u0275\u0275pipe(159, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275text(160, " - where none of the above apply and more than 70% of the text is links ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(161, "p")(162, "strong");
      \u0275\u0275text(163, "Content templates");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(164, "ul")(165, "li")(166, "strong");
      \u0275\u0275text(167);
      \u0275\u0275pipe(168, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275text(169, " - url includes ");
      \u0275\u0275elementStart(170, "code", 21);
      \u0275\u0275text(171, "/news/cra-multimedia-library/");
      \u0275\u0275elementEnd();
      \u0275\u0275text(172, " or ");
      \u0275\u0275elementStart(173, "code", 21);
      \u0275\u0275text(174, "/nouvelles/bibliotheque-multimedia-arc/");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(175, "li")(176, "strong");
      \u0275\u0275text(177);
      \u0275\u0275pipe(178, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275text(179, " - has ");
      \u0275\u0275elementStart(180, "code", 21);
      \u0275\u0275text(181, "<video>");
      \u0275\u0275elementEnd();
      \u0275\u0275text(182, ' element, H2 contains "transcript", and is a child of the multimedia gallery ');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(183, "li")(184, "strong");
      \u0275\u0275text(185);
      \u0275\u0275pipe(186, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275text(187, ' - h1 starts with "Contact" or "Contactez" ');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(188, "li")(189, "strong");
      \u0275\u0275text(190);
      \u0275\u0275pipe(191, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275text(192, " - has classes ");
      \u0275\u0275elementStart(193, "code", 21);
      \u0275\u0275text(194, "panel-heading bg-primary");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(195, "li")(196, "strong");
      \u0275\u0275text(197);
      \u0275\u0275pipe(198, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275text(199, " - has a pdf link with classes ");
      \u0275\u0275elementStart(200, "code", 21);
      \u0275\u0275text(201, "btn stretched-link");
      \u0275\u0275elementEnd();
      \u0275\u0275text(202, " and either the ");
      \u0275\u0275elementStart(203, "code", 21);
      \u0275\u0275text(204, "thumbnail");
      \u0275\u0275elementEnd();
      \u0275\u0275text(205, " class or a ");
      \u0275\u0275elementStart(206, "code", 21);
      \u0275\u0275text(207, "<small>");
      \u0275\u0275elementEnd();
      \u0275\u0275text(208, ' element with "PDF, # KB, # page" or "PDF, # Ko, # page" ');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(209, "li")(210, "strong");
      \u0275\u0275text(211);
      \u0275\u0275pipe(212, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275text(213, " - if no other page templates apply ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(214, "p")(215, "strong");
      \u0275\u0275text(216, "Newsroom templates:");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(217, "ul", 20)(218, "li")(219, "strong");
      \u0275\u0275text(220);
      \u0275\u0275pipe(221, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275text(222, " - url includes ");
      \u0275\u0275elementStart(223, "code", 21);
      \u0275\u0275text(224, "/news/####");
      \u0275\u0275elementEnd();
      \u0275\u0275text(225, " or ");
      \u0275\u0275elementStart(226, "code", 21);
      \u0275\u0275text(227, "/nouvelles/####");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(228, "li")(229, "strong");
      \u0275\u0275text(230);
      \u0275\u0275pipe(231, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275text(232, " - url includes ");
      \u0275\u0275elementStart(233, "code", 21);
      \u0275\u0275text(234, "/newsroom/tax-tips/");
      \u0275\u0275elementEnd();
      \u0275\u0275text(235, " or ");
      \u0275\u0275elementStart(236, "code", 21);
      \u0275\u0275text(237, "/salle-presse/conseils-fiscaux/");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(238, "li")(239, "strong");
      \u0275\u0275text(240);
      \u0275\u0275pipe(241, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275text(242, " - url includes ");
      \u0275\u0275elementStart(243, "code", 21);
      \u0275\u0275text(244, "/tax-tips/tax-filing-season-media-kit");
      \u0275\u0275elementEnd();
      \u0275\u0275text(245, " or ");
      \u0275\u0275elementStart(246, "code", 21);
      \u0275\u0275text(247, "/salle-presse/mesures-relatives-enquetes-criminelles-accusations-condamnations");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(248, "li")(249, "strong");
      \u0275\u0275text(250);
      \u0275\u0275pipe(251, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275text(252, " - url includes ");
      \u0275\u0275elementStart(253, "code", 21);
      \u0275\u0275text(254, "/newsroom/criminal-investigations-actions-charges-convictions");
      \u0275\u0275elementEnd();
      \u0275\u0275text(255, " or ");
      \u0275\u0275elementStart(256, "code", 21);
      \u0275\u0275text(257, "/salle-presse/mesures-relatives-enquetes-criminelles-accusations-condamnations");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(258, "li")(259, "strong");
      \u0275\u0275text(260);
      \u0275\u0275pipe(261, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275text(262, " - url includes ");
      \u0275\u0275elementStart(263, "code", 21);
      \u0275\u0275text(264, "/campaigns/");
      \u0275\u0275elementEnd();
      \u0275\u0275text(265, " or ");
      \u0275\u0275elementStart(266, "code", 21);
      \u0275\u0275text(267, "/campagnes/");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(268, "p")(269, "strong");
      \u0275\u0275text(270, "Forms and publications templates:");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(271, "ul")(272, "li")(273, "strong");
      \u0275\u0275text(274);
      \u0275\u0275pipe(275, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275text(276, " - url includes ");
      \u0275\u0275elementStart(277, "code", 21);
      \u0275\u0275text(278, "/forms-publications/forms/");
      \u0275\u0275elementEnd();
      \u0275\u0275text(279, " or ");
      \u0275\u0275elementStart(280, "code", 21);
      \u0275\u0275text(281, "/formulaires-publications/formulaires/");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(282, "li")(283, "strong");
      \u0275\u0275text(284);
      \u0275\u0275pipe(285, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275text(286, " - url includes ");
      \u0275\u0275elementStart(287, "code", 21);
      \u0275\u0275text(288, "/forms-publications/publications/[guide number].html");
      \u0275\u0275elementEnd();
      \u0275\u0275text(289, " or ");
      \u0275\u0275elementStart(290, "code", 21);
      \u0275\u0275text(291, "/formulaires-publications/publications/[guide number].html");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(292, "li")(293, "strong");
      \u0275\u0275text(294);
      \u0275\u0275pipe(295, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275text(296, " - url includes ");
      \u0275\u0275elementStart(297, "code", 21);
      \u0275\u0275text(298, "/general-income-tax-benefit-package/[province]?/5###-[1 to 5 letters].html");
      \u0275\u0275elementEnd();
      \u0275\u0275text(299, " or ");
      \u0275\u0275elementStart(300, "code", 21);
      \u0275\u0275text(301, "/trousse-generale-impot-prestations/[province]?/5###-[1 to 5 letters].html");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(302, "li")(303, "strong");
      \u0275\u0275text(304);
      \u0275\u0275pipe(305, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275text(306, " - url includes ");
      \u0275\u0275elementStart(307, "code", 21);
      \u0275\u0275text(308, "/td1-forms-pay-received-on-january-1-[year]?-later/[filename].html");
      \u0275\u0275elementEnd();
      \u0275\u0275text(309, " or ");
      \u0275\u0275elementStart(310, "code", 21);
      \u0275\u0275text(311, "/formulaires-td1-paies-recues-1er-janvier-[year]?-apres/[filename].html");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(312, "li")(313, "strong");
      \u0275\u0275text(314);
      \u0275\u0275pipe(315, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275text(316, " - url includes: ");
      \u0275\u0275elementStart(317, "ul")(318, "li")(319, "code", 21);
      \u0275\u0275text(320, "/t4127-payroll-deductions-formulas/");
      \u0275\u0275elementEnd();
      \u0275\u0275text(321, " or ");
      \u0275\u0275elementStart(322, "code", 21);
      \u0275\u0275text(323, "/t4127-formules-calcul-retenues-paie/");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(324, "li")(325, "code", 21);
      \u0275\u0275text(326, "/payroll-deductions-t4127-payroll-deductions-formulas/");
      \u0275\u0275elementEnd();
      \u0275\u0275text(327, " or ");
      \u0275\u0275elementStart(328, "code", 21);
      \u0275\u0275text(329, "/t4127-formules-calcul-retenues-paie-annees-precedentes/");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(330, "li")(331, "code", 21);
      \u0275\u0275text(332, "/t4032-payroll-deductions-tables/");
      \u0275\u0275elementEnd();
      \u0275\u0275text(333, " or ");
      \u0275\u0275elementStart(334, "code", 21);
      \u0275\u0275text(335, "/t4032-tables-retenues-paie/");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(336, "li")(337, "code", 21);
      \u0275\u0275text(338, "/t4032-payroll-deductions-tables-previous-years/");
      \u0275\u0275elementEnd();
      \u0275\u0275text(339, " or ");
      \u0275\u0275elementStart(340, "code", 21);
      \u0275\u0275text(341, "/t4032-tables-retenues-paie-documents-annees-anterieures/");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(342, "li")(343, "code", 21);
      \u0275\u0275text(344, "/t4008-payroll-deductions-supplementary-tables/");
      \u0275\u0275elementEnd();
      \u0275\u0275text(345, " or ");
      \u0275\u0275elementStart(346, "code", 21);
      \u0275\u0275text(347, "/t4008-tables-supplementaires-retenues-paie/");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(348, "li")(349, "code", 21);
      \u0275\u0275text(350, "/t4008-payroll-deductions-supplementary-tables-previous-years/");
      \u0275\u0275elementEnd();
      \u0275\u0275text(351, " or ");
      \u0275\u0275elementStart(352, "code", 21);
      \u0275\u0275text(353, "/t4008-tables-supplementaires-retenues-paie-annees-anterieures/");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(354, "li");
      \u0275\u0275text(355, "followed by ");
      \u0275\u0275elementStart(356, "code", 21);
      \u0275\u0275text(357, "[filename].html");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(358, "li")(359, "strong");
      \u0275\u0275text(360);
      \u0275\u0275pipe(361, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275text(362, " - url includes ");
      \u0275\u0275elementStart(363, "code", 21);
      \u0275\u0275text(364, "/forms-publications/publications/");
      \u0275\u0275elementEnd();
      \u0275\u0275text(365, " or ");
      \u0275\u0275elementStart(366, "code", 21);
      \u0275\u0275text(367, "/formulaires-publications/publications/");
      \u0275\u0275elementEnd();
      \u0275\u0275text(368, " if readme (guide) doesn't apply ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(369, "li")(370, "strong");
      \u0275\u0275text(371);
      \u0275\u0275pipe(372, "translate");
      \u0275\u0275elementEnd();
      \u0275\u0275text(373, " - url includes: ");
      \u0275\u0275elementStart(374, "ul")(375, "li")(376, "code", 21);
      \u0275\u0275text(377, "/general-income-tax-benefit-package/5000-g.html");
      \u0275\u0275elementEnd();
      \u0275\u0275text(378, " or ");
      \u0275\u0275elementStart(379, "code", 21);
      \u0275\u0275text(380, "/trousse-generale-impot-prestations/5000-g.html");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(381, "li")(382, "code", 21);
      \u0275\u0275text(383, "/general-income-tax-benefit-package/[province]?/5###-[1 to 5 letters]/[guide].html");
      \u0275\u0275elementEnd();
      \u0275\u0275text(384, " or ");
      \u0275\u0275elementStart(385, "code", 21);
      \u0275\u0275text(386, "/trousse-generale-impot-prestations/[province]?/5###-[1 to 5 letters]/[guide].html");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(387, "p");
      \u0275\u0275text(388, "If AIDA tags a page incorrectly or if you think we're missing a template type, please let us know.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(389, "h3", 22);
      \u0275\u0275text(390, "How AIDA generates new URLs");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(391, "p");
      \u0275\u0275text(392, "For new pages, AIDA will use the H1 to generate a URL by doing the following:");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(393, "ul")(394, "li");
      \u0275\u0275text(395, "remove accents");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(396, "li");
      \u0275\u0275text(397, "remove punctuation (except periods or hyphens)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(398, "li");
      \u0275\u0275text(399, "convert everything to lowercase");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(400, "li");
      \u0275\u0275text(401, "remove any small words from the English and French lists below");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(402, "li");
      \u0275\u0275text(403, "convert spaces to hyphens");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(404, "p");
      \u0275\u0275text(405, "AIDA will continue to keep your new page url in sync with your H1 up until you make a deliberate change to the url or until it detects the page is no longer a 404.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(406, "p");
      \u0275\u0275text(407, "If any small words are missing from these lists, please let us know.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(408, "div", 23)(409, "div", 24)(410, "h4", 25);
      \u0275\u0275text(411, "English");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(412, "ul", 26);
      \u0275\u0275repeaterCreate(413, HelpComponent_For_414_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(415, "div", 24)(416, "h4", 25);
      \u0275\u0275text(417, "French");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(418, "ul", 26);
      \u0275\u0275repeaterCreate(419, HelpComponent_For_420_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(421, "h3", 27);
      \u0275\u0275text(422, "How AIDA identifies hidden content");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(423, "p");
      \u0275\u0275text(424, "AIDA looks for specific classes, attributes, and inline styles to identify content that is hidden to some users.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(425, "p-table", 28);
      \u0275\u0275template(426, HelpComponent_ng_template_426_Template, 10, 3, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(428, HelpComponent_ng_template_428_Template, 65, 18, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(430, "section")(431, "h2", 29);
      \u0275\u0275text(432, "Release notes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(433, "h3", 30);
      \u0275\u0275text(434, "Release 0.8.12 (Dec 29, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(435, "h4");
      \u0275\u0275text(436, "Minor updates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(437, "ul")(438, "li");
      \u0275\u0275text(439, "Changes to topic template conversion and doormat rewrite prompt");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(440, "li");
      \u0275\u0275text(441, "Adjust link crawl to avoid indexing links on redirected pages");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(442, "h3", 31);
      \u0275\u0275text(443, "Release 0.8.11 (Dec 16, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(444, "h4");
      \u0275\u0275text(445, "New upload report tool for AIDA developers");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(446, "ul")(447, "li");
      \u0275\u0275text(448, "Drag and drop reports into AIDA and open a PR to update the JSON files that AIDA retrieves data from");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(449, "li");
      \u0275\u0275text(450, " Available for: ");
      \u0275\u0275elementStart(451, "ul")(452, "li");
      \u0275\u0275text(453, "gcPageReport from AEM, to retrieve list of noindex pages for AIDA's scheduled link crawler");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(454, "li");
      \u0275\u0275text(455, "vanities-MMMYYYY.csv from SharePoint, to retrieve list of vanity urls for AIDA's vanity-urls.json file");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(456, "li");
      \u0275\u0275text(457, "upd-data-table_export.csv from UPD, to retrieve list of previous years visits for AIDA's visits-urls.json file");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(458, "h4");
      \u0275\u0275text(459, "Other updates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(460, "ul")(461, "li");
      \u0275\u0275text(462, "Integrate new tasks DB into all features except tasks table (waiting for page DB to finish re-indexing)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(463, "li");
      \u0275\u0275text(464, 'Add rel="noopener" to external AIDA links');
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(465, "h3", 31);
      \u0275\u0275text(466, "Release 0.8.11 (Dec 21, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(467, "h4");
      \u0275\u0275text(468, "Updates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(469, "ul")(470, "li");
      \u0275\u0275text(471, 'Edit pages has a new "User defined" AI prompt option');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(472, "li");
      \u0275\u0275text(473, "Integrate task DB into all functions that used to read airtable data (reduces load times!)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(474, "li");
      \u0275\u0275text(475, "Add front-end UI for dev's to update static data sources (UPD visits, vanity URLs, and noindex pages)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(476, "h3", 32);
      \u0275\u0275text(477, "Release 0.8.10 (Dec 14, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(478, "h4");
      \u0275\u0275text(479, "New topic page tools");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(480, "ul")(481, "li");
      \u0275\u0275text(482, "Add topic page template conversion tool");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(483, "li");
      \u0275\u0275text(484, "Add AI report for updating doormat text");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(485, "h4");
      \u0275\u0275text(486, "New review tasks view");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(487, "ul")(488, "li");
      \u0275\u0275text(489, "Compiles a list of tasks associated to a project and sorts by % of task pages included in the project");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(490, "h4");
      \u0275\u0275text(491, "Minor updates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(492, "ul")(493, "li");
      \u0275\u0275text(494, "Make IA diagram text inherit the black/white text from the node");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(495, "li");
      \u0275\u0275text(496, "Remove problems tab from compare versions view");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(497, "li");
      \u0275\u0275text(498, "Update add pages by task dropdown to use new tasks DB (faster, and no broken links!)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(499, "h3", 33);
      \u0275\u0275text(500, "Release 0.8.9 (Dec 3, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(501, "h4");
      \u0275\u0275text(502, "New panning option");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(503, "ul")(504, "li");
      \u0275\u0275text(505, "Make IA diagram pannable");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(506, "li");
      \u0275\u0275text(507, "Add user setting to choose right or left click for panning");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(508, "h3", 34);
      \u0275\u0275text(509, "Release 0.8.8 (Dec 2, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(510, "h4");
      \u0275\u0275text(511, "New database");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(512, "ul")(513, "li");
      \u0275\u0275text(514, "Set up referring link DB & update schedule (still needs testing before we can surface referring links in AIDA)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(515, "h4");
      \u0275\u0275text(516, "New tools");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(517, "ul")(518, "li");
      \u0275\u0275text(519, 'Add link comparison to "Compare languages" tool');
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(520, "h4");
      \u0275\u0275text(521, "Bug fixes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(522, "ul")(523, "li");
      \u0275\u0275text(524, "For Jekyll exports, defer loading inline scripts until after DOM content");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(525, "h4");
      \u0275\u0275text(526, "Other changes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(527, "ul")(528, "li");
      \u0275\u0275text(529, "Reorganize fetch service (split functions into several utilities)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(530, "li");
      \u0275\u0275text(531, "Reorganize alerts prompts (move interfaces and functions to separate files)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(532, "h3", 35);
      \u0275\u0275text(533, "Release 0.8.7 (Nov 19, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(534, "h4");
      \u0275\u0275text(535, "Bug fixes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(536, "ul")(537, "li");
      \u0275\u0275text(538, "Adjust how language (en/fr) and languages (en/fr/both) are kept in sync");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(539, "h4");
      \u0275\u0275text(540, "Minor updates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(541, "ul")(542, "li");
      \u0275\u0275text(543, "Display prototype H1 in select page dropdown and on exported index pages (previously used live H1)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(544, "li");
      \u0275\u0275text(545, "Reorganize content on prompt editor");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(546, "h3", 36);
      \u0275\u0275text(547, "Release 0.8.6 (Nov 16, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(548, "h4");
      \u0275\u0275text(549, "Bug fixes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(550, "ul")(551, "li");
      \u0275\u0275text(552, 'Strip query parameters from URLs when users add them to "Add pages" input');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(553, "li");
      \u0275\u0275text(554, "Remove key from confirmation dialog when deleting pages with child pages (was no longer needed, and prevented popup from showing)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(555, "h4");
      \u0275\u0275text(556, "Minor updates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(557, "ul")(558, "li");
      \u0275\u0275text(559, "Adjust some of the wording to be more scannable");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(560, "li");
      \u0275\u0275text(561, "Add additional toast message when adding pages to indicate how many were skipped or not found");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(562, "li");
      \u0275\u0275text(563, "Remove negative words from url small word exclusion list");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(564, "h3", 37);
      \u0275\u0275text(565, "Release 0.8.5 (Nov 12, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(566, "h4");
      \u0275\u0275text(567, "Minor updates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(568, "ul")(569, "li");
      \u0275\u0275text(570, "Add more hidden classes to hidden content comparison");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(571, "li");
      \u0275\u0275text(572, 'Adjust how English/French/Both toggle works for tools without "Both" as an option');
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(573, "h3", 38);
      \u0275\u0275text(574, "Release 0.8.4 (Nov 10, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(575, "h4");
      \u0275\u0275text(576, 'New alert prompt in "Edit pages" view');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(577, "ul")(578, "li");
      \u0275\u0275text(579, "Identifies any problems with the alerts on the page");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(580, "li");
      \u0275\u0275text(581, "Rewrites alerts to align with the guidance");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(582, "h4");
      \u0275\u0275text(583, "New view for comparing English and French pages");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(584, "ul")(585, "li");
      \u0275\u0275text(586, " This view includes 6 tools ");
      \u0275\u0275elementStart(587, "ol")(588, "li")(589, "strong");
      \u0275\u0275text(590, "Data:");
      \u0275\u0275elementEnd();
      \u0275\u0275text(591, " compares all the French and English data collected by AIDA");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(592, "li")(593, "strong");
      \u0275\u0275text(594, "HTML:");
      \u0275\u0275elementEnd();
      \u0275\u0275text(595, " compares element, class, and attribute counts to identify if structure is different or missing");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(596, "li")(597, "strong");
      \u0275\u0275text(598, "Hidden:");
      \u0275\u0275elementEnd();
      \u0275\u0275text(599, " pulls out all hidden content for user to compare side-by-side, flags identical content as a potential problem (missing translation)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(600, "li")(601, "strong");
      \u0275\u0275text(602, "Numbers:");
      \u0275\u0275elementEnd();
      \u0275\u0275text(603, " pulls out all numbers for user to compare side-by-side, flags differences as potential problems");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(604, "li")(605, "strong");
      \u0275\u0275text(606, "AI summary:");
      \u0275\u0275elementEnd();
      \u0275\u0275text(607, " prompts AI to find differences in the pages");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(608, "li")(609, "strong");
      \u0275\u0275text(610, "Web pages:");
      \u0275\u0275elementEnd();
      \u0275\u0275text(611, " side-by-side view of the English and French pages");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(612, "h4");
      \u0275\u0275text(613, "Minor updates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(614, "ul")(615, "li");
      \u0275\u0275text(616, 'Add new "Colour-coding" user setting that toggles row status highlighting on/off in tables');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(617, "li");
      \u0275\u0275text(618, 'Prevent users from reaching "new page" view via back button');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(619, "li");
      \u0275\u0275text(620, "Adjust colours on IA diagram to improve contrast with text");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(621, "li");
      \u0275\u0275text(622, "Add key to confirmation popover to prevent duplicatation with confirmation dialog");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(623, "h3", 39);
      \u0275\u0275text(624, "Release 0.8.3 (Nov 4, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(625, "h4");
      \u0275\u0275text(626, "Minor updates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(627, "ul")(628, "li");
      \u0275\u0275text(629, "On metadata view, move row and column filters to drawer");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(630, "li");
      \u0275\u0275text(631, "Update style of content inventory table to match metadata table");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(632, "li");
      \u0275\u0275text(633, "Add export options to global project dropdown menu");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(634, "h3", 40);
      \u0275\u0275text(635, "Release 0.8.2 (Oct 30, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(636, "h4");
      \u0275\u0275text(637, "Backend updates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(638, "ul")(639, "li");
      \u0275\u0275text(640, "Update lamdba dependencies to latest versions");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(641, "li");
      \u0275\u0275text(642, "Update deployment workflow to latest versions");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(643, "li");
      \u0275\u0275text(644, "Adjust caching for static and hashed files so updates are seamless for users (no more ctrl + F5 to see latest translations!)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(645, "h4");
      \u0275\u0275text(646, "Sign in updates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(647, "ul")(648, "li");
      \u0275\u0275text(649, "Pop up the sign-in dialog before converting cloud projects to local if the user is a collaborator");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(650, "li");
      \u0275\u0275text(651, "Offer PAT sign-in from forked repos (OAuth is only available on dev and prod)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(652, "h4");
      \u0275\u0275text(653, "Other changes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(654, "ul")(655, "li");
      \u0275\u0275text(656, "New standalone scratch pad view for quickly getting a character count, word count, and grade level for one or more snippets of text");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(657, "li");
      \u0275\u0275text(658, "On metadata view, add single page actions for both the editor and each table row");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(659, "li");
      \u0275\u0275text(660, "On metadata view, add button to generate AI metadata to cells that haven't had metadata generated for them yet");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(661, "li");
      \u0275\u0275text(662, "Add storage type to dashboard (4 states: cloud, not a collab of a cloud, browser copy of a cloud, browser)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(663, "h3", 41);
      \u0275\u0275text(664, "Release 0.8.1 (Oct 29, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(665, "h4");
      \u0275\u0275text(666, "Minor updates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(667, "ul")(668, "li");
      \u0275\u0275text(669, "Add button to generate metadata title for prototype from H1 and double H1");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(670, "li");
      \u0275\u0275text(671, "Adjust metadata view labels, legend, and link editable cells to the editor");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(672, "h4");
      \u0275\u0275text(673, "UI updates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(674, "ul")(675, "li");
      \u0275\u0275text(676, "Increase size of input labels to 0.75rem");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(677, "h3", 42);
      \u0275\u0275text(678, "Release 0.8.0 (Oct 28, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(679, "h4");
      \u0275\u0275text(680, "New metadata view");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(681, "ul")(682, "li");
      \u0275\u0275text(683, "Add new metadata view for editing prototype metadata and generating AI metadata");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(684, "h3", 43);
      \u0275\u0275text(685, "Release 0.7.8 (Oct 26, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(686, "h4");
      \u0275\u0275text(687, "Data management");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(688, "ul")(689, "li");
      \u0275\u0275text(690, "Increase memory available for saving projects by 4x to 512MB");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(691, "li");
      \u0275\u0275text(692, "Save AI responses to both service cache and session so results are not lost on refresh");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(693, "h4");
      \u0275\u0275text(694, "UI updates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(695, "ul")(696, "li");
      \u0275\u0275text(697, "Increase size of small buttons to regular and regular to large");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(698, "li");
      \u0275\u0275text(699, "Set secondary outline colour for buttons to surface-border (same as rest of app)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(700, "li");
      \u0275\u0275text(701, "Improve contrast on toggle buttons");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(702, "li");
      \u0275\u0275text(703, "Add theme-responsive ");
      \u0275\u0275elementStart(704, "span", 44);
      \u0275\u0275text(705, "red");
      \u0275\u0275elementEnd();
      \u0275\u0275text(706, " & ");
      \u0275\u0275elementStart(707, "span", 45);
      \u0275\u0275text(708, "green");
      \u0275\u0275elementEnd();
      \u0275\u0275text(709, " colour classes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(710, "li");
      \u0275\u0275text(711, 'Change "ROT" label to "Unpublish"');
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(712, "h3", 46);
      \u0275\u0275text(713, "Release 0.7.7 (Oct 22, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(714, "h4");
      \u0275\u0275text(715, "Minor fixes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(716, "ul")(717, "li");
      \u0275\u0275text(718, "Add warning when loading a local version of a cloud project");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(719, "h4");
      \u0275\u0275text(720, "Style changes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(721, "ul")(722, "li");
      \u0275\u0275text(723, "Update card styles to more clearly differentiate static and interactive cards");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(724, "li");
      \u0275\u0275text(725, "Give outlined buttons a background colour (they were transparent)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(726, "li");
      \u0275\u0275text(727, "Apply border-round consistently");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(728, "h3", 47);
      \u0275\u0275text(729, "Release 0.7.6 (Oct 15, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(730, "h4");
      \u0275\u0275text(731, "Update IA");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(732, "ul")(733, "li");
      \u0275\u0275text(734, "Reorganize all routes into new hierarchy");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(735, "li");
      \u0275\u0275text(736, "Update side nav to clarify which tools work on the active project");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(737, "li");
      \u0275\u0275text(738, "Add new home page");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(739, "h4");
      \u0275\u0275text(740, "Other updates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(741, "ul")(742, "li");
      \u0275\u0275text(743, "On IA diagram, add optional popup to confirm which child pages to add (can be adjusted in user settings)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(744, "li");
      \u0275\u0275text(745, 'Move the "page move" view from the content inventory to the IA diagram');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(746, "li");
      \u0275\u0275text(747, "When exporting pages to a zip file, store a local content hash so we can skip that file on next export (the hash can be used to check for changes in future if needed)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(748, "h3", 48);
      \u0275\u0275text(749, "Release 0.7.5 (Oct 8, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(750, "h4");
      \u0275\u0275text(751, "Minor updates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(752, "ul")(753, "li");
      \u0275\u0275text(754, "Add export breakdown of new, existing and skipped pages");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(755, "li");
      \u0275\u0275text(756, "Fix taxes theme exports (unique template)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(757, "li");
      \u0275\u0275text(758, "Add more small word exclusions to auto-generated new page urls");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(759, "h3", 49);
      \u0275\u0275text(760, "Release 0.7.4 (Oct 1, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(761, "h4");
      \u0275\u0275text(762, "Minor updates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(763, "ul")(764, "li");
      \u0275\u0275text(765, "Add checkboxes to export page (same behaviour as the toggle buttons)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(766, "h3", 50);
      \u0275\u0275text(767, "Release 0.7.3 (Sept 29, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(768, "h4");
      \u0275\u0275text(769, "Optional project lock");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(770, "ul")(771, "li");
      \u0275\u0275text(772, "Added option for a user to soft-lock a cloud project (this will show others who locked the project, any collaborator can unlock if needed)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(773, "h4");
      \u0275\u0275text(774, "Content inventory updates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(775, "ul")(776, "li");
      \u0275\u0275text(777, "Make notes visible by default in content inventory");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(778, "li");
      \u0275\u0275text(779, 'Adjust column visibily when filtering on "flagged pages" to show only booleans');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(780, "li");
      \u0275\u0275text(781, "Add 'View pages' box to bottom of content inventory");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(782, "h4");
      \u0275\u0275text(783, "Other changes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(784, "ul")(785, "li");
      \u0275\u0275text(786, "For new pages only, sync H1 to url and keep url in sync with parent url during edits or moves");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(787, "li");
      \u0275\u0275text(788, "Add autosave indicator to IA diagram");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(789, "li");
      \u0275\u0275text(790, 'Add page titles to "Export pages" view');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(791, "li");
      \u0275\u0275text(792, "Move cache & version tools from AI review tools to select a page");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(793, "li");
      \u0275\u0275text(794, "Add handling for changes found in nested ex/hides on web page diff");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(795, "h3", 51);
      \u0275\u0275text(796, "Release 0.7.2 (Sept 28, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(797, "h4");
      \u0275\u0275text(798, "Minor updates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(799, "ul")(800, "li");
      \u0275\u0275text(801, "Limited active project storage to the browser session");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(802, "li");
      \u0275\u0275text(803, 'Returning users without an active project are redirected from landing page to "Saved projects" view');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(804, "li");
      \u0275\u0275text(805, 'Expand all nodes when opening the IA diagram (they can be collapsed from the "Page move" view)');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(806, "li");
      \u0275\u0275text(807, "Added route guard for IA diagram to capture previous page so we don't have to remember to add the function wherever we add a link to the diagram");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(808, "h3", 52);
      \u0275\u0275text(809, "Release 0.7.1 (Sept 25, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(810, "h4");
      \u0275\u0275text(811, "Minor updates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(812, "ul")(813, "li");
      \u0275\u0275text(814, "Make openrouter/free the last option for AI requests since its the most unstable");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(815, "li");
      \u0275\u0275text(816, "Fix bug that blocks page moves and other actions while a view option is set (the view options create a clone and actions need to run on original)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(817, "li");
      \u0275\u0275text(818, "Adjust max width for source code view");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(819, "li");
      \u0275\u0275text(820, "Keep new page names in sync until the page goes live");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(821, "h3", 53);
      \u0275\u0275text(822, "Release 0.7.0 (Sept 24, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(823, "h4");
      \u0275\u0275text(824, 'New "Edit pages" and "Compare versions" views');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(825, "ul")(826, "li");
      \u0275\u0275text(827, "View tracked changes for the rendered web page or source code");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(828, "li");
      \u0275\u0275text(829, " Switch between any version of any page in the project: ");
      \u0275\u0275elementStart(830, "ul")(831, "li");
      \u0275\u0275text(832, "Canada.ca");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(833, "li");
      \u0275\u0275text(834, "AEM preview");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(835, "li");
      \u0275\u0275text(836, "GitHub");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(837, "li");
      \u0275\u0275text(838, "Local (UT)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(839, "li");
      \u0275\u0275text(840, "AI suggestions");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(841, "li");
      \u0275\u0275text(842, "Changes can be accepted or rejected");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(843, "li");
      \u0275\u0275text(844, "Before & after versions can be edited");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(845, "li");
      \u0275\u0275text(846, "Editing in source view lets the user right click to add snippets of code (and/or pattern, rescue link, list, alert, ex/hide)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(847, "li");
      \u0275\u0275text(848, ' "Edit pages" lets users compare their source page with AI assisted edits ');
      \u0275\u0275elementStart(849, "ul")(850, "li");
      \u0275\u0275text(851, "First page-level AI report to change tense between past, present, and future");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(852, "li");
      \u0275\u0275text(853, "More AI reports and the ability to sync changes back to GitHub or local (UT) will be available in a future release");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(854, "h4");
      \u0275\u0275text(855, "Other changes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(856, "ul")(857, "li");
      \u0275\u0275text(858, "Edit page button on content inventory is now a dropdown menu with both edit and open in new tab options");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(859, "li");
      \u0275\u0275text(860, "Add tooltips to side nav in mobile view");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(861, "li");
      \u0275\u0275text(862, "Adjust default inventory view");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(863, "h3", 54);
      \u0275\u0275text(864, "Release 0.6.12 (Sept 22, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(865, "h4");
      \u0275\u0275text(866, 'Updates to "Find and add pages"');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(867, "ul")(868, "li");
      \u0275\u0275text(869, 'Combine "Add pages" and "Find pages" into a single "Find and add pages" tabbed interface');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(870, "li");
      \u0275\u0275text(871, "When adding task or child pages, filter in-scope urls out of the found pages");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(872, "li");
      \u0275\u0275text(873, "Add toast popup when add is complete");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(874, "li");
      \u0275\u0275text(875, "Add GET fallback to last HEAD request to prevent pages being incorrectly flagged as 404 during add");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(876, "li");
      \u0275\u0275text(877, "Add rescue links to this view from all other tasks");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(878, "h4");
      \u0275\u0275text(879, "Minor fixes & improvments");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(880, "ul")(881, "li");
      \u0275\u0275text(882, "Set default org and toolbox values");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(883, "li");
      \u0275\u0275text(884, "Route new users to landing page instead of new project page");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(885, "li");
      \u0275\u0275text(886, "Add image to 404 page");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(887, "li");
      \u0275\u0275text(888, "Allow custom content to be passed into sign-in button so anything can pop up the sign-in dialog");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(889, "li");
      \u0275\u0275text(890, "Add sign-in popup to cloud storage toggle and switch project read-only tag");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(891, "li");
      \u0275\u0275text(892, "Add confirmation dialog when user deletes a cloud project");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(893, "li");
      \u0275\u0275text(894, "Add toast message when cloud project autoconverts to local (collab not signed in, or not a collab)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(895, "li");
      \u0275\u0275text(896, "Add method to name unamed projects from landing page");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(897, "li");
      \u0275\u0275text(898, "Comment out phase advancer on landing page");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(899, "li");
      \u0275\u0275text(900, "Update character count tooltip to include colour explanation (on inventory page)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(901, "li");
      \u0275\u0275text(902, "Add filter for h1, double h1 or page path on inventory page");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(903, "h3", 55);
      \u0275\u0275text(904, "Release 0.6.11 (Sept 17, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(905, "h4");
      \u0275\u0275text(906, "Minor fixes & improvments");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(907, "ul")(908, "li");
      \u0275\u0275text(909, "Add hover effect to phase cards");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(910, "li");
      \u0275\u0275text(911, "Remove repository setup from new project view");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(912, "li");
      \u0275\u0275text(913, 'Add sign-in button under "Save to browser" / "Save to cloud" toggle if user is not signed in');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(914, "li");
      \u0275\u0275text(915, 'Surface "How to get a token" tooltip as a label');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(916, "li");
      \u0275\u0275text(917, "Add .html to links if missing when fetching breadcrumb or page links");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(918, "li");
      \u0275\u0275text(919, "Add tooltip to add pages icon on IA diagram");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(920, "h3", 56);
      \u0275\u0275text(921, "Release 0.6.10 (Sept 16, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(922, "h4");
      \u0275\u0275text(923, "Minor fixes & improvments");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(924, "ul")(925, "li");
      \u0275\u0275text(926, "Improve latency on manage inventory page");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(927, "li");
      \u0275\u0275text(928, "Add new tooltip directive (fixes squished tooltips on inventory page)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(929, "li");
      \u0275\u0275text(930, "Add double H1 with project name to views that read project data");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(931, "h4");
      \u0275\u0275text(932, "Updates to saved projects view");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(933, "ul")(934, "li");
      \u0275\u0275text(935, "Pre-filter saved project list to the users projects");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(936, "li");
      \u0275\u0275text(937, "Add buttons to toggle pre-filter list on saved projects page");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(938, "li");
      \u0275\u0275text(939, "Add border and background tint for active project and border for a duplicate cloud/browser version");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(940, "li");
      \u0275\u0275text(941, "Add dialog for uploading projects to the cloud if user has actions to complete first (previously it just hid the upload button)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(942, "h3", 57);
      \u0275\u0275text(943, "Release 0.6.9 (Sept 14, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(944, "h4");
      \u0275\u0275text(945, "Minor fixes & improvments");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(946, "ul")(947, "li");
      \u0275\u0275text(948, "Fix reactivity of collaborators dropdown so it populates if you log in while the tool is visible");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(949, "li");
      \u0275\u0275text(950, "Add global indicator for current project, storage type, and conditional warnings if user is not signed in");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(951, "li");
      \u0275\u0275text(952, "Reorganize project url paths (routes)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(953, "li");
      \u0275\u0275text(954, 'Add breadcrumbs and topic pages for "Project" and "Tasks"');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(955, "li");
      \u0275\u0275text(956, "Extract doormats to reusable template for topic pages");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(957, "li");
      \u0275\u0275text(958, 'Add "Hide # level of child pages" option to IA diagram so everything past the 4th level can be hidden (for example)');
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(959, "h3", 58);
      \u0275\u0275text(960, "Release 0.6.8 (Sept 11, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(961, "h4");
      \u0275\u0275text(962, "Minor fixes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(963, "ul")(964, "li");
      \u0275\u0275text(965, "Add link to GitHub at end of PAT instructions");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(966, "li");
      \u0275\u0275text(967, "Add error message if PAT is expired or invalid");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(968, "li");
      \u0275\u0275text(969, "Add missing data to inventory csv export (phone numbers, IA orphan status, and original parent urls)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(970, "li");
      \u0275\u0275text(971, "Fix encoding for tree csv export");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(972, "li");
      \u0275\u0275text(973, "Remove root Canada.ca node from tree csv export");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(974, "li");
      \u0275\u0275text(975, "Add both languages to tree csv export (it previously only used whichever language the project was created in)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(976, "li");
      \u0275\u0275text(977, "Add description to new/edit project page");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(978, "h3", 59);
      \u0275\u0275text(979, "Release 0.6.7 (Sept 10, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(980, "h4");
      \u0275\u0275text(981, "Cloud storage");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(982, "ul")(983, "li");
      \u0275\u0275text(984, "Update cloud storage to handle larger file sizes");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(985, "h4");
      \u0275\u0275text(986, "New data collected");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(987, "ul")(988, "li");
      \u0275\u0275text(989, "Track which pages link to the sign-in page");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(990, "h3", 60);
      \u0275\u0275text(991, "Release 0.6.6 (Sept 8, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(992, "h4");
      \u0275\u0275text(993, "Minor improvements");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(994, "ul")(995, "li");
      \u0275\u0275text(996, "Add bulk update buttons to content inventory for in-scope, ROT, archived, and noindex");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(997, "li");
      \u0275\u0275text(998, "Fix issue with undefined notes preventing edit node popup from opening");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(999, "h3", 61);
      \u0275\u0275text(1e3, "Release 0.6.5 (Sept 4, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1001, "h4");
      \u0275\u0275text(1002, "Minor improvements");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1003, "ul")(1004, "li");
      \u0275\u0275text(1005, "Added legend to IA diagram");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1006, "li");
      \u0275\u0275text(1007, 'Add "View notes" context menu option to IA diagram (if notes exist)');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1008, "li");
      \u0275\u0275text(1009, "Added option to edit notes from the edit page popup");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1010, "li");
      \u0275\u0275text(1011, "Lowered number of pages needed to trigger pagination on content inventory from 50 to 25");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1012, "li");
      \u0275\u0275text(1013, "Added help cursor for content inventory table cells with context menus");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1014, "li");
      \u0275\u0275text(1015, "Added bulk status toggles to Actions dropdown on content inventory");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1016, "li");
      \u0275\u0275text(1017, "Updated help text");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1018, "h3", 62);
      \u0275\u0275text(1019, "Release 0.6.4 (August 28, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1020, "h4");
      \u0275\u0275text(1021, "Bug fixes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1022, "ul")(1023, "li");
      \u0275\u0275text(1024, "Adding a duplicate out-of-scope page will flip its status to in-scope instead of skipping it");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1025, "li");
      \u0275\u0275text(1026, "Fix heading logic for subway page exports");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1027, "li");
      \u0275\u0275text(1028, "Fix z-index for invalid url dialog");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1029, "h4");
      \u0275\u0275text(1030, "Navigation & instructions");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1031, "ul")(1032, "li");
      \u0275\u0275text(1033, "Add help page with information on getting started");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1034, "li");
      \u0275\u0275text(1035, "Add phase-based navigation pages");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1036, "h3", 63);
      \u0275\u0275text(1037, "Release 0.6.3 (August 13, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1038, "h4");
      \u0275\u0275text(1039, "Framework upgrade");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1040, "ul")(1041, "li");
      \u0275\u0275text(1042, "Upgraded Angular framework from v19 to v21 to ensure we get any security patches");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1043, "li");
      \u0275\u0275text(1044, "Updated primeNG component library and icon library to stay current with framework upgrade");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1045, "li");
      \u0275\u0275text(1046, "Updated internal build tooling (TypeScript, ngx-translate-extract) to stay current with framework updrade");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1047, "h3", 64);
      \u0275\u0275text(1048, "Release 0.6.2 (August 11, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1049, "h4");
      \u0275\u0275text(1050, "Security & maintenance");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1051, "ul")(1052, "li");
      \u0275\u0275text(1053, " Migrated ngx-translate from v16 to v18 (required for the upcoming Angular 20 upgrade)");
      \u0275\u0275element(1054, "br");
      \u0275\u0275elementStart(1055, "strong");
      \u0275\u0275text(1056, "note:");
      \u0275\u0275elementEnd();
      \u0275\u0275text(1057, " ngx-translate-extract-marker can be removed in a future update as marker is now part of ngx-translate ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1058, "li");
      \u0275\u0275text(1059, "Updated Angular framework, AWS SDK, and other dependencies to resolve flagged vulnerabilities");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1060, "li");
      \u0275\u0275text(1061, "Removed unused @angular/platform-browser-dynamic dependency");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1062, "li");
      \u0275\u0275text(1063, "Updated ESlint rules to warn about more patterns in preparation for Angular 20 upgrade");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1064, "h4");
      \u0275\u0275text(1065, "Other updates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1066, "ul")(1067, "li");
      \u0275\u0275text(1068, "Added loading spinner during initial app load");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1069, "li");
      \u0275\u0275text(1070, `Added new invalid urls component for reviewing urls that don't pass validation during "Add pages"`);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1071, "h3", 65);
      \u0275\u0275text(1072, "Release 0.6.1 (July 30, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1073, "h4");
      \u0275\u0275text(1074, "Export improvements");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1075, "ul")(1076, "li");
      \u0275\u0275text(1077, "Add index page to local exports");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1078, "li");
      \u0275\u0275text(1079, "Apply prettier after local html is built");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1080, "li");
      \u0275\u0275text(1081, "Add handling for new pages");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1082, "li");
      \u0275\u0275text(1083, "Add option to choose which source to use for export (Canada.ca, GitHub, Local)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1084, "li");
      \u0275\u0275text(1085, "Add warning if a local project already exists at chosen location");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1086, "li");
      \u0275\u0275text(1087, "Add bookmarklet to toggle between UT and Canada.ca");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1088, "h4");
      \u0275\u0275text(1089, "Other improvements");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1090, "ul")(1091, "li");
      \u0275\u0275text(1092, "Add option to show navigational children to IA diagram");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1093, "li");
      \u0275\u0275text(1094, "Fix issue with links in IA diagram");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1095, "li");
      \u0275\u0275text(1096, "Fix issue with dates on project load");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1097, "li");
      \u0275\u0275text(1098, "When creating new page, pop up the node editor right away");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1099, "li");
      \u0275\u0275text(1100, "Add primary border and background to toggle buttons so active state stands out more");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1101, "li");
      \u0275\u0275text(1102, "Extract UI selectors to shared component with shared state");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1103, "li");
      \u0275\u0275text(1104, 'Add UI selectors to URL drawer on "Edit project" page so users can review or copy whichever set they want');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1105, "li");
      \u0275\u0275text(1106, "Update inventory & tree CSV exports for new data model");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1107, "h3", 66);
      \u0275\u0275text(1108, "Release 0.6.0 (July 20, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1109, "h4");
      \u0275\u0275text(1110, "Data structure");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1111, "ul")(1112, "li");
      \u0275\u0275text(1113, 'Reorganized data into "baseline", "live", and "prototype" subsections for better tracking and quick comparisons');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1114, "li");
      \u0275\u0275text(1115, ` Users can refresh the "live" data from Canada.ca or the "prototype" data from GitHub ("baseline" doesn't refresh, so changes can be tracked from start of project or from current live state) `);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1116, "li");
      \u0275\u0275text(1117, "Old saved files will be patched to the new structure automatically");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1118, "li");
      \u0275\u0275text(1119, "The new structure is used to calculate what actions are needed (Create new page, unpublish from Canada.ca etc.)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1120, "h4");
      \u0275\u0275text(1121, "IA diagram improvements");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1122, "ul")(1123, "li");
      \u0275\u0275text(1124, "Added drag & drop function for page moves");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1125, "li");
      \u0275\u0275text(1126, "Added menu option to reorder sibling pages");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1127, "li");
      \u0275\u0275text(1128, "Added menu option and button to find child pages for a specific page");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1129, "li");
      \u0275\u0275text(1130, "Added menu option to open a popup for editing page data");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1131, "li");
      \u0275\u0275text(1132, "Added toggle for English and French page labels");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1133, "li");
      \u0275\u0275text(1134, 'The "changes" view will now show the live page title crossed out above the prototype title if they are different');
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1135, "h4");
      \u0275\u0275text(1136, "Other improvements");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1137, "ul")(1138, "li");
      \u0275\u0275text(1139, "Content inventory is now separated by English and French instead of primary and opposite language");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1140, "li");
      \u0275\u0275text(1141, "Content inventory now includes a menu to any version of a page, vanity urls, chatbot indicator, reading grade level, link count, and phone numbers");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1142, "li");
      \u0275\u0275text(1143, "Added an option to export pages to a zip file instead of GitHub");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1144, "li");
      \u0275\u0275text(1145, "Exported index pages now open the correct repo link, even if you fork, move, or rename the repo");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1146, "li");
      \u0275\u0275text(1147, 'Added a "New tab GitHub" bookmarklet to open the other version in a new tab (same as the "Toggle GitHub" bookmarklet but opens in a new tab instead of the same tab)');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1148, "li");
      \u0275\u0275text(1149, 'Added a "Toggle night mode" bookmarklet so users can darken Canada.ca pages if preferred for reading');
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1150, "h3", 67);
      \u0275\u0275text(1151, "Release 0.5.8 (June 15, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1152, "h4");
      \u0275\u0275text(1153, "Content inventory");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1154, "ul")(1155, "li");
      \u0275\u0275text(1156, "Add notes group with 'issues' and 'solutions' for user to document whatever they wish");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1157, "h3", 68);
      \u0275\u0275text(1158, "Release 0.5.7 (June 12, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1159, "h4");
      \u0275\u0275text(1160, "New IA diagram features");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1161, "ul")(1162, "li");
      \u0275\u0275text(1163, "Add options to hide or unhide specific pages or all child pages");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1164, "li");
      \u0275\u0275text(1165, "Add option to view any page as the root page so users can focus on specific sections of the IA");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1166, "h4");
      \u0275\u0275text(1167, "Other improvements");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1168, "ul")(1169, "li");
      \u0275\u0275text(1170, 'Separate "Find pages" options with tabs');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1171, "li");
      \u0275\u0275text(1172, "Add monitoring dashboard");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1173, "li");
      \u0275\u0275text(1174, "Update project bookmarklet to load index page instead of repo");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1175, "li");
      \u0275\u0275text(1176, "Add more padding between items in page move table");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1177, "h3", 69);
      \u0275\u0275text(1178, "Release 0.5.6 (June 4, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1179, "h4");
      \u0275\u0275text(1180, "Content inventory improvement");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1181, "ul")(1182, "li");
      \u0275\u0275text(1183, "Make more cells editable");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1184, "h3", 70);
      \u0275\u0275text(1185, "Release 0.5.5 (April 15, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1186, "h4");
      \u0275\u0275text(1187, "Feature improvements");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1188, "ul")(1189, "li");
      \u0275\u0275text(1190, "Strip /content/canadasite from links so we don't mislabel pages as IA orphans");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1191, "li");
      \u0275\u0275text(1192, 'Update find child pages function to use checkboxes so user can select which to copy to the "Add pages" input');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1193, "li");
      \u0275\u0275text(1194, "Prevent fetching cached json data (last modified dates and content owners will be more accurate now)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1195, "li");
      \u0275\u0275text(1196, "Maintain cnt-wdth-lmtd when exporting pages to GitHub");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1197, "li");
      \u0275\u0275text(1198, `Fix bug on "Page move" view so navigating away while editing doesn't lock a page from future edits`);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1199, "h3", 71);
      \u0275\u0275text(1200, "Release 0.5.4 (April 10, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1201, "h4");
      \u0275\u0275text(1202, "New find child pages feature");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1203, "ul")(1204, "li");
      \u0275\u0275text(1205, 'Add find child pages functionality to the "Find pages" component');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1206, "li");
      \u0275\u0275text(1207, "This function crawls your in-scope pages for potential child pages. It can also find IA orphans if they are linked from other in-scope pages");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1208, "h4");
      \u0275\u0275text(1209, "Content inventory improvement");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1210, "ul")(1211, "li");
      \u0275\u0275text(1212, "Add sort function to table");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1213, "li");
      \u0275\u0275text(1214, "Add pagination for projects with more than 50 pages");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1215, "li");
      \u0275\u0275text(1216, "Improve status filters");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1217, "h4");
      \u0275\u0275text(1218, "IA diagram improvement");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1219, "ul")(1220, "li");
      \u0275\u0275text(1221, "Add toggle to view baseline or final version");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1222, "h3", 72);
      \u0275\u0275text(1223, "Release 0.5.3 (March 31, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1224, "h4");
      \u0275\u0275text(1225, "GitHub export improvements");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1226, "ul")(1227, "li");
      \u0275\u0275text(1228, "Add option to export English, French or both languages for prototyping");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1229, "li");
      \u0275\u0275text(1230, 'All pages get robots: "noindex, nofollow" from _config.yml, individual pages may have it listed as well if the live page has it');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1231, "li");
      \u0275\u0275text(1232, "Copy everything from core-prototype/_includes instead of specific files");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1233, "li");
      \u0275\u0275text(1234, "Add 2s delay before enabling GitHub Pages (preview)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1235, "h4");
      \u0275\u0275text(1236, "UPD integration");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1237, "ul")(1238, "li");
      \u0275\u0275text(1239, "Content inventory table now links directly to the UPD data for each page (opens UPD in new tab)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1240, "h4");
      \u0275\u0275text(1241, "Update bookmarklets");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1242, "ul")(1243, "li");
      \u0275\u0275text(1244, 'Update "Toggle [repo name] and "Toggle github" to work with new cra-test-arc.canada.ca subdomain');
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1245, "h4");
      \u0275\u0275text(1246, "Update template detection");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1247, "ul")(1248, "li");
      \u0275\u0275text(1249, 'Add "mwsdoormat-links-container" to topic page template detection logic');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1250, "li");
      \u0275\u0275text(1251, "Add additional double H1 detection for <p> elements");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1252, "h3", 73);
      \u0275\u0275text(1253, "Release 0.5.2 (March 27, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1254, "h4");
      \u0275\u0275text(1255, "Add pages improvements");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1256, "ul")(1257, "li");
      \u0275\u0275text(1258, "Added input validation to enforce single-language page entry");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1259, "li");
      \u0275\u0275text(1260, "Automatic URL formatting and normalization");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1261, "li");
      \u0275\u0275text(1262, "Removed list of urls undergoing validation (we still show urls with problems and valid or skipped urls)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1263, "li");
      \u0275\u0275text(1264, 'Added "View pages" section to the Edit/New project view');
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1265, "h4");
      \u0275\u0275text(1266, "Github export improvements");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1267, "ul")(1268, "li");
      \u0275\u0275text(1269, "Improved GitHub index.html to support bilingual sitemap generation with paired English/French URLs");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1270, "h3", 74);
      \u0275\u0275text(1271, "Release 0.5.1 (March 26, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1272, "h4");
      \u0275\u0275text(1273, "New bookmarklet");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1274, "ul")(1275, "li");
      \u0275\u0275text(1276, 'Added project-specific "Toggle [repo name]" bookmarklet to toggle between GitHub preview, edit mode, and Canada.ca.');
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1277, "h3", 75);
      \u0275\u0275text(1278, "Release 0.5.0 (March 25, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1279, "h4");
      \u0275\u0275text(1280, "AI-powered metadata generation");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1281, "ul")(1282, "li");
      \u0275\u0275text(1283, "Generate metadata automatically for selected pages using AI assistance");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1284, "h4");
      \u0275\u0275text(1285, "Content inventory improvements");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1286, "ul")(1287, "li");
      \u0275\u0275text(1288, "Expanded data collection: word count, noindex status, last modified/published dates");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1289, "li");
      \u0275\u0275text(1290, "Expanded metadata collection to both languages");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1291, "li");
      \u0275\u0275text(1292, "Secondary toolbar for bulk actions on selected pages");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1293, "li");
      \u0275\u0275text(1294, "Improved page status filtering");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1295, "li");
      \u0275\u0275text(1296, "Added option to refresh the collected page data");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1297, "li");
      \u0275\u0275text(1298, "Reorganized IA orphan detection into dedicated problem category");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1299, "h4");
      \u0275\u0275text(1300, "Switch project improvements");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1301, "ul")(1302, "li");
      \u0275\u0275text(1303, "Fixed cloud project upload with GitHub Personal Access Tokens");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1304, "li");
      \u0275\u0275text(1305, "Filters on switch project view are now linked to the project files");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1306, "h4");
      \u0275\u0275text(1307, "GitHub export improvements");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1308, "ul")(1309, "li");
      \u0275\u0275text(1310, "Added an index.html page to generate a list of files in your repo and robots.txt");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1311, "li");
      \u0275\u0275text(1312, "Breadcrumbs now reflect any changes you've made in AIDA instead of the live page");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1313, "h4");
      \u0275\u0275text(1314, "New toolbox view");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1315, "ul")(1316, "li");
      \u0275\u0275text(1317, 'Added bookmarklets, "Open in AIDA", "Toggle GitHub", and "Check links"');
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1318, "li");
      \u0275\u0275text(1319, "Note: this view will eventually have some standalone tools that aren't linked to project data");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(1320, "h3", 76);
      \u0275\u0275text(1321, "Release 0.4.0 (February 25, 2026)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1322, "h4");
      \u0275\u0275text(1323, "Initial release - core project management");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1324, "ul")(1325, "li");
      \u0275\u0275text(1326, "Project dashboard view with high level stats and design phase tracking (discover, assess, design, approve)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1327, "li");
      \u0275\u0275text(1328, "Edit/New project view where you can name your project, associate it with a GitHub repo, add collaborators, add pages, or find pages from the task inventory");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1329, "li");
      \u0275\u0275text(1330, "Switch project view where you can switch between your projects, view any cloud project, or mark projects for deletion (they are stored for 30 days before final deletion)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1331, "li");
      \u0275\u0275text(1332, "Manage inventory view where you can see all the data collected for your pages, add brand new pages, or change the IA structure");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1333, "li");
      \u0275\u0275text(1334, "IA diagram view where you can see the page hierarchy");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(1335, "li");
      \u0275\u0275text(1336, " Export to GitHub view where you can export your pages in Jekyll format. The file comparison table can detect if you've made changes in GitHub after the export and will automatically skip those files on future exports (can be overriden by the user). ");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 40, "help._title"));
      \u0275\u0275advance(8);
      \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(88, _c0));
      \u0275\u0275advance(3);
      \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(89, _c0));
      \u0275\u0275advance(3);
      \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(90, _c0));
      \u0275\u0275advance(4);
      \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(91, _c0));
      \u0275\u0275advance(3);
      \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(92, _c0));
      \u0275\u0275advance(3);
      \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(93, _c0));
      \u0275\u0275advance(3);
      \u0275\u0275property("routerLink", \u0275\u0275pureFunction0(94, _c0));
      \u0275\u0275advance(3);
      \u0275\u0275classMap(ctx.styleCardService.cardStyles());
      \u0275\u0275advance(37);
      \u0275\u0275classMap(ctx.styleCardService.cardStyles());
      \u0275\u0275advance(25);
      \u0275\u0275classMap(ctx.styleCardService.cardStyles());
      \u0275\u0275advance(30);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(124, 42, ctx.PageTemplate.Topic));
      \u0275\u0275advance(13);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(137, 44, ctx.PageTemplate.OldTopic));
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(145, 46, ctx.PageTemplate.Subway));
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(152, 48, ctx.PageTemplate.OldSubway));
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(159, 50, ctx.PageTemplate.Navigation));
      \u0275\u0275advance(9);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(168, 52, ctx.PageTemplate.MultimediaGallery));
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(178, 54, ctx.PageTemplate.VideoTranscript));
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(186, 56, ctx.PageTemplate.Contact));
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(191, 58, ctx.PageTemplate.Brochure));
      \u0275\u0275advance(7);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(198, 60, ctx.PageTemplate.PdfDownload));
      \u0275\u0275advance(14);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(212, 62, ctx.PageTemplate.Content));
      \u0275\u0275advance(9);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(221, 64, ctx.PageTemplate.Newsroom));
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(231, 66, ctx.PageTemplate.Taxtip));
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(241, 68, ctx.PageTemplate.TaxFilingSeasonMediaKit));
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(251, 70, ctx.PageTemplate.EnforcementNotice));
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(261, 72, ctx.PageTemplate.Campaign));
      \u0275\u0275advance(14);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(275, 74, ctx.PageTemplate.ReadmeForm));
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(285, 76, ctx.PageTemplate.ReadmeGuide));
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(295, 78, ctx.PageTemplate.ReadmeT1));
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(305, 80, ctx.PageTemplate.ReadmeTD1));
      \u0275\u0275advance(10);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(315, 82, ctx.PageTemplate.ReadmePayroll));
      \u0275\u0275advance(46);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(361, 84, ctx.PageTemplate.Guide));
      \u0275\u0275advance(11);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(372, 86, ctx.PageTemplate.GuideT1));
      \u0275\u0275advance(42);
      \u0275\u0275repeater(ctx.stopWordsEN);
      \u0275\u0275advance(6);
      \u0275\u0275repeater(ctx.stopWordsFR);
      \u0275\u0275advance(6);
      \u0275\u0275property("value", \u0275\u0275pureFunction1(96, _c2, \u0275\u0275pureFunction0(95, _c1)));
      \u0275\u0275advance(5);
      \u0275\u0275classMap(ctx.styleCardService.cardStyles());
    }
  }, dependencies: [RouterLink, TableModule, Table, TranslatePipe], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HelpComponent, [{
    type: Component,
    args: [{ selector: "aida-help", imports: [RouterLink, TranslatePipe, TableModule], changeDetection: ChangeDetectionStrategy.OnPush, template: `<h1 id="wb-cont">{{ 'help._title' | translate }}</h1>
<p>New to AIDA? Start with the basics or jump to a specific topic below.</p>

<h2 class="my-0">On this page</h2>
<ul class="mt-0 mb-5">
  <li><a [routerLink]="[]" fragment="about">About AIDA</a></li>
  <li><a [routerLink]="[]" fragment="start">Starting a project</a></li>
  <!--li><a [routerLink]="[]" fragment="inventory">Manage your content inventory</a>
        <ul>
            <li><a [routerLink]="[]" fragment="add-existing">Add Canada.ca pages</a></li>
            <li><a [routerLink]="[]" fragment="add-new">Add new pages</a></li>
            <li><a [routerLink]="[]" fragment="view-ia">View your IA diagram</a></li>
            <li><a [routerLink]="[]" fragment="change-ia">Change your IA structure</a></li>
            <li><a [routerLink]="[]" fragment="export-csv">Export to CSV</a></li>
        </ul>
    </li>
    <li><a [routerLink]="[]" fragment="signin">Sign in</a>
        <ul>
            <li><a [routerLink]="[]" fragment="cloud">Store your project in the cloud</a></li>
            <li><a [routerLink]="[]" fragment="collab">Add collaborators to your project</a></li>
            <li><a [routerLink]="[]" fragment="github">Export pages to GitHub for prototyping</a></li>
            <li><a [routerLink]="[]" fragment="jekyll">How to adjust the Jekyll templates</a></li>
            <li><a [routerLink]="[]" fragment="generate-metadata">Generate metadata with AI</a></li>
        </ul>
    </li-->
  <li>
    <a [routerLink]="[]" fragment="documentation">Documentation</a>
    <ul>
      <li><a [routerLink]="[]" fragment="data">How AIDA collects its data</a></li>
      <li><a [routerLink]="[]" fragment="urls">How AIDA generates new URLs</a></li>
      <li><a [routerLink]="[]" fragment="hidden">How AIDA identifies hidden content</a></li>
    </ul>
  </li>
  <li><a [routerLink]="[]" fragment="release">Release notes</a></li>
</ul>

<div class="flex flex-column gap-3 my-3">
  <section [class]="styleCardService.cardStyles()">
    <h2 id="about">About AIDA</h2>
    <p>The DDPD GenAI Project is exploring how artificial intelligence and automation can improve web content design for Canada.ca.</p>
    <p>The AI Design Assistant (AIDA) helps content designers manage projects, analyze pages, identify issues, and create prototypes.</p>
    <div class="flex flex-row gap-8">
      <div>
        <h3>What it does now</h3>
        <ul>
          <li>Generate and manage your content inventory</li>
          <li>Update your metadata with AI assistance</li>
          <li>Visualize and make changes to your information architecture</li>
          <li>Export your prototypes to GitHub for editing</li>
          <li>Compare your prototype with the live page or with AI-assisted edits</li>
        </ul>
      </div>
      <div>
        <h3>What's coming next</h3>
        <ul>
          <li>AI-assisted content review</li>
          <li>Accessibility checking</li>
          <li>Automated quality assurance tools</li>
          <li>
            Have an idea?
            <a
              href="mailto:AIPIA-PIAAI@cra-arc.gc.ca?subject=Interested%20in%20contributing%20to%20AIDA&body=Hi%2C%0A%0AI'd%20like%20to%20get%20involved%20with%20AIDA%20as%20a%20%5Bdeveloper%20%2F%20researcher%20%2F%20tester%5D.%20Here's%20a%20bit%20about%20my%20background%20and%20what%20I'd%20like%20to%20help%20with%3A%0A%0A%5BYour%20message%20here%5D%0A%0A%E2%80%94%20%5BYour%20name%5D"
              >Contact CDIA</a
            >.
          </li>
        </ul>
      </div>
    </div>
  </section>

  <section [class]="styleCardService.cardStyles()">
    <h2 id="start">Starting a project</h2>
    <p>
      When you load AIDA for the first time, it's going to bring you to the "New project" page. There is <strong>no</strong> requirement to complete any steps on this page in any particular order.
      These options will resurface throughout the AIDA if you need to complete something before using one of the tools.
    </p>
    <p>
      You will start out working in the "autosave" file. If you want to have multiple projects that you can switch between, go ahead and give your project a name in the "Set up project" box. When you
      name your project, AIDA will automatically fill out the GitHub repository name for you but feel free to override that with a name of your choosing.
    </p>
    <p>
      The next thing you'll want to do is add some pages. You can copy and paste one or more Canada.ca URLs into the "Add pages" tool, or use the "Find pages" tool to copy all the URLs for whichever
      task you are interested in. You'll need to have at least one page in your inventory to make use of the other tools. After you've added at least one page, you can also use the "Find pages" tool
      to find any child pages to fill out your inventory.
    </p>
    <p>Some of the other tools in AIDA include:</p>
    <ul>
      <li>a content inventory that pulls in all kinds of information about your pages from various sources</li>
      <li>an IA diagram view where you can make changes to the IA</li>
      <li>an export tool where you can download a copy of your pages or export them to GitHub for prototyping</li>
      <li>a compare versions tool where you can compare any version of your pages to any other version (for example, your protoype with the live page)</li>
      <!--li>a review problems tool where you can review all of the problems that AIDA has identified on your pages</li-->
    </ul>
    <p>Go ahead and look around. We'll add more detailed instructions for each of these tools in a future release.</p>
  </section>

  <!--section [class]="styleCardService.cardStyles()">
        <h2 id="inventory">Manage your content inventory</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.</p>

        <h3 id="add-existing">Add Canada.ca pages</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Excepteur sint occaecat cupidatat non proident.</p>

        <h3 id="add-new">Add new pages</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut perspiciatis unde omnis iste natus error.</p>

        <h3 id="view-ia">View your IA diagram</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nemo enim ipsam voluptatem quia voluptas sit aspernatur.</p>

        <h3 id="change-ia">Change your IA structure</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Neque porro quisquam est, qui dolorem ipsum quia dolor sit.</p>

        <h3 id="export-csv">Export to CSV</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minima veniam, quis nostrum exercitationem ullam.</p>
    </section>

    <section [class]="styleCardService.cardStyles()">
        <h2 id="signin">Sign in</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis autem vel eum iure reprehenderit qui in ea voluptate velit.</p>

        <h3 id="cloud">Store your project in the cloud</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et harum quidem rerum facilis est et expedita distinctio.</p>

        <h3 id="collab">Add collaborators to your project</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Temporibus autem quibusdam et aut officiis debitis aut rerum.</p>

        <h3 id="github">Export pages to GitHub for prototyping</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. At vero eos et accusamus et iusto odio dignissimos ducimus.</p>

        <h3 id="jekyll">How to adjust the Jekyll templates</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut perspiciatis unde omnis iste natus error sit voluptatem.</p>

        <h3 id="generate-metadata">Generate metadata with AI</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Temporibus autem quibusdam et aut officiis debitis aut rerum.</p>
    </section-->

  <section [class]="styleCardService.cardStyles()">
    <h2 id="documentation">Documentation</h2>
    <p>Some of the information below is intended for AIDA contributors and may be a bit technical. You don't need to understand this part to use AIDA.</p>

    <h3 id="data">How AIDA collects its data</h3>
    <p>When you add a Canada.ca page to your project, AIDA fetches information from:</p>
    <ul>
      <li>the live English and French pages</li>
      <li>the live content.json file</li>
      <li>the task airtable</li>
      <li>a static export of page visits from the UPD</li>
      <li>a static export of vanity URLs from gcPedia</li>
    </ul>

    <h4>Page templates</h4>
    <p>
      AIDA detects page templates based on specific criteria from the page itself and puts that information in the "Template" column of your content inventory table. This helps give you an overview of
      what kind of pages you're working with. Here's what AIDA looks for:
    </p>
    <p class="mb-1"><strong>Navigation templates:</strong></p>
    <ul class="mt-1">
      <li>
        <strong>{{ PageTemplate.Topic | translate }}</strong> - has classes <code class="custom">most-requested-bullets</code> or <code class="custom">gc-srvinfo</code> or
        <code class="custom">mwsdoormat-links-container</code>
      </li>
      <li>
        <strong>{{ PageTemplate.OldTopic | translate }}</strong> - has class <code class="custom">list-group-item</code> where more than 80% are links
      </li>
      <li>
        <strong>{{ PageTemplate.Subway | translate }}</strong> - has class <code class="custom">gc-subway</code>
      </li>
      <li>
        <strong>{{ PageTemplate.OldSubway | translate }}</strong> - has class <code class="custom">gc-navseq</code>
      </li>
      <li>
        <strong>{{ PageTemplate.Navigation | translate }}</strong> - where none of the above apply and more than 70% of the text is links
      </li>
    </ul>

    <p><strong>Content templates</strong></p>
    <ul>
      <li>
        <strong>{{ PageTemplate.MultimediaGallery | translate }}</strong> - url includes <code class="custom">/news/cra-multimedia-library/</code> or
        <code class="custom">/nouvelles/bibliotheque-multimedia-arc/</code>
      </li>
      <li>
        <strong>{{ PageTemplate.VideoTranscript | translate }}</strong> - has <code class="custom">&lt;video&gt;</code> element, H2 contains "transcript", and is a child of the multimedia gallery
      </li>
      <li>
        <strong>{{ PageTemplate.Contact | translate }}</strong> - h1 starts with "Contact" or "Contactez"
      </li>
      <li>
        <strong>{{ PageTemplate.Brochure | translate }}</strong> - has classes <code class="custom">panel-heading bg-primary</code>
      </li>
      <li>
        <strong>{{ PageTemplate.PdfDownload | translate }}</strong> - has a pdf link with classes <code class="custom">btn stretched-link</code> and either the
        <code class="custom">thumbnail</code> class or a <code class="custom">&lt;small&gt;</code> element with "PDF, # KB, # page" or "PDF, # Ko, # page"
      </li>
      <li>
        <strong>{{ PageTemplate.Content | translate }}</strong> - if no other page templates apply
      </li>
    </ul>

    <p><strong>Newsroom templates:</strong></p>
    <ul class="mt-1">
      <li>
        <strong>{{ PageTemplate.Newsroom | translate }}</strong> - url includes <code class="custom">/news/####</code> or <code class="custom">/nouvelles/####</code>
      </li>
      <li>
        <strong>{{ PageTemplate.Taxtip | translate }}</strong> - url includes <code class="custom">/newsroom/tax-tips/</code> or <code class="custom">/salle-presse/conseils-fiscaux/</code>
      </li>
      <li>
        <strong>{{ PageTemplate.TaxFilingSeasonMediaKit | translate }}</strong> - url includes <code class="custom">/tax-tips/tax-filing-season-media-kit</code> or
        <code class="custom">/salle-presse/mesures-relatives-enquetes-criminelles-accusations-condamnations</code>
      </li>
      <li>
        <strong>{{ PageTemplate.EnforcementNotice | translate }}</strong> - url includes <code class="custom">/newsroom/criminal-investigations-actions-charges-convictions</code> or
        <code class="custom">/salle-presse/mesures-relatives-enquetes-criminelles-accusations-condamnations</code>
      </li>
      <li>
        <strong>{{ PageTemplate.Campaign | translate }}</strong> - url includes <code class="custom">/campaigns/</code> or <code class="custom">/campagnes/</code>
      </li>
    </ul>

    <p><strong>Forms and publications templates:</strong></p>
    <ul>
      <li>
        <strong>{{ PageTemplate.ReadmeForm | translate }}</strong> - url includes <code class="custom">/forms-publications/forms/</code> or
        <code class="custom">/formulaires-publications/formulaires/</code>
      </li>
      <li>
        <strong>{{ PageTemplate.ReadmeGuide | translate }}</strong> - url includes <code class="custom">/forms-publications/publications/[guide number].html</code> or
        <code class="custom">/formulaires-publications/publications/[guide number].html</code>
      </li>
      <li>
        <strong>{{ PageTemplate.ReadmeT1 | translate }}</strong> - url includes <code class="custom">/general-income-tax-benefit-package/[province]?/5###-[1 to 5 letters].html</code> or
        <code class="custom">/trousse-generale-impot-prestations/[province]?/5###-[1 to 5 letters].html</code>
      </li>
      <li>
        <strong>{{ PageTemplate.ReadmeTD1 | translate }}</strong> - url includes <code class="custom">/td1-forms-pay-received-on-january-1-[year]?-later/[filename].html</code> or
        <code class="custom">/formulaires-td1-paies-recues-1er-janvier-[year]?-apres/[filename].html</code>
      </li>
      <li>
        <strong>{{ PageTemplate.ReadmePayroll | translate }}</strong> - url includes:
        <ul>
          <li><code class="custom">/t4127-payroll-deductions-formulas/</code> or <code class="custom">/t4127-formules-calcul-retenues-paie/</code></li>
          <li><code class="custom">/payroll-deductions-t4127-payroll-deductions-formulas/</code> or <code class="custom">/t4127-formules-calcul-retenues-paie-annees-precedentes/</code></li>
          <li><code class="custom">/t4032-payroll-deductions-tables/</code> or <code class="custom">/t4032-tables-retenues-paie/</code></li>
          <li><code class="custom">/t4032-payroll-deductions-tables-previous-years/</code> or <code class="custom">/t4032-tables-retenues-paie-documents-annees-anterieures/</code></li>
          <li><code class="custom">/t4008-payroll-deductions-supplementary-tables/</code> or <code class="custom">/t4008-tables-supplementaires-retenues-paie/</code></li>
          <li>
            <code class="custom">/t4008-payroll-deductions-supplementary-tables-previous-years/</code> or <code class="custom">/t4008-tables-supplementaires-retenues-paie-annees-anterieures/</code>
          </li>
          <li>followed by <code class="custom">[filename].html</code></li>
        </ul>
      </li>
      <li>
        <strong>{{ PageTemplate.Guide | translate }}</strong> - url includes <code class="custom">/forms-publications/publications/</code> or
        <code class="custom">/formulaires-publications/publications/</code> if readme (guide) doesn't apply
      </li>
      <li>
        <strong>{{ PageTemplate.GuideT1 | translate }}</strong> - url includes:
        <ul>
          <li><code class="custom">/general-income-tax-benefit-package/5000-g.html</code> or <code class="custom">/trousse-generale-impot-prestations/5000-g.html</code></li>
          <li>
            <code class="custom">/general-income-tax-benefit-package/[province]?/5###-[1 to 5 letters]/[guide].html</code> or
            <code class="custom">/trousse-generale-impot-prestations/[province]?/5###-[1 to 5 letters]/[guide].html</code>
          </li>
        </ul>
      </li>
    </ul>

    <p>If AIDA tags a page incorrectly or if you think we're missing a template type, please let us know.</p>

    <h3 id="urls">How AIDA generates new URLs</h3>
    <p>For new pages, AIDA will use the H1 to generate a URL by doing the following:</p>
    <ul>
      <li>remove accents</li>
      <li>remove punctuation (except periods or hyphens)</li>
      <li>convert everything to lowercase</li>
      <li>remove any small words from the English and French lists below</li>
      <li>convert spaces to hyphens</li>
    </ul>
    <p>AIDA will continue to keep your new page url in sync with your H1 up until you make a deliberate change to the url or until it detects the page is no longer a 404.</p>
    <p>If any small words are missing from these lists, please let us know.</p>
    <div class="grid">
      <div class="col-3">
        <h4 class="my-0 ml-3">English</h4>
        <ul class="mt-0">
          @for (word of stopWordsEN; track $index) {
            <li>{{ word }}</li>
          }
        </ul>
      </div>
      <div class="col-3">
        <h4 class="my-0 ml-3">French</h4>
        <ul class="mt-0">
          @for (word of stopWordsFR; track $index) {
            <li>{{ word }}</li>
          }
        </ul>
      </div>
    </div>

    <h3 id="hidden">How AIDA identifies hidden content</h3>
    <p>AIDA looks for specific classes, attributes, and inline styles to identify content that is hidden to some users.</p>
    <p-table [value]="[{}]" size="small" stripedRows>
      <ng-template #header>
        <tr>
          <th>{{ 'languages.hidden.forWho' | translate }}</th>
          <th>Classes</th>
          <th>Attributes</th>
          <th>Other</th>
        </tr>
      </ng-template>
      <ng-template #body>
        <tr>
          <td>{{ 'languages.hidden.user.all' | translate }}</td>
          <td>
            @for (class of allClasses; track $index; let isLast = $last) {
              {{ class }}{{ !isLast ? ',' : '' }}
            }
          </td>
          <td>hidden</td>
          <td>Inline styles: display:none, visibility:hidden</td>
        </tr>
        <tr>
          <td>{{ 'languages.hidden.user.visual' | translate }}</td>
          <td>
            @for (class of visualClasses; track $index; let isLast = $last) {
              {{ class }}{{ !isLast ? ',' : '' }}
            }
          </td>
          <td><i class="pi pi-minus text-2xl text-color-secondary"></i></td>
          <td>Image alt text</td>
        </tr>
        <tr>
          <td>{{ 'languages.hidden.user.screenreaders' | translate }}</td>
          <td><i class="pi pi-minus text-2xl text-color-secondary"></i></td>
          <td>aria-hidden="true"</td>
          <td><i class="pi pi-minus text-2xl text-color-secondary"></i></td>
        </tr>
        <tr>
          <td>{{ 'languages.hidden.user.print' | translate }}</td>
          <td>
            @for (class of printClasses; track $index; let isLast = $last) {
              {{ class }}{{ !isLast ? ',' : '' }}
            }
          </td>
          <td><i class="pi pi-minus text-2xl text-color-secondary"></i></td>
          <td><i class="pi pi-minus text-2xl text-color-secondary"></i></td>
        </tr>
        <tr>
          <td>{{ 'languages.hidden.user.web' | translate }}</td>
          <td>
            @for (class of webClasses; track $index; let isLast = $last) {
              {{ class }}{{ !isLast ? ',' : '' }}
            }
          </td>
          <td><i class="pi pi-minus text-2xl text-color-secondary"></i></td>
          <td><i class="pi pi-minus text-2xl text-color-secondary"></i></td>
        </tr>
        <tr>
          <td>{{ 'languages.hidden.user.responsive' | translate }}</td>
          <td>
            @for (class of responsiveClasses; track $index; let isLast = $last) {
              {{ class }}{{ !isLast ? ',' : '' }}
            }
          </td>
          <td><i class="pi pi-minus text-2xl text-color-secondary"></i></td>
          <td><i class="pi pi-minus text-2xl text-color-secondary"></i></td>
        </tr>
      </ng-template>
    </p-table>
  </section>

  <section [class]="styleCardService.cardStyles()">
    <h2 id="release">Release notes</h2>
    <h3 id="0-8-12">Release 0.8.12 (Dec 29, 2026)</h3>
    <h4>Minor updates</h4>
    <ul>
      <li>Changes to topic template conversion and doormat rewrite prompt</li>
      <li>Adjust link crawl to avoid indexing links on redirected pages</li>
    </ul>
    <h3 id="0-8-11">Release 0.8.11 (Dec 16, 2026)</h3>
    <h4>New upload report tool for AIDA developers</h4>
    <ul>
      <li>Drag and drop reports into AIDA and open a PR to update the JSON files that AIDA retrieves data from</li>
      <li>
        Available for:
        <ul>
          <li>gcPageReport from AEM, to retrieve list of noindex pages for AIDA's scheduled link crawler</li>
          <li>vanities-MMMYYYY.csv from SharePoint, to retrieve list of vanity urls for AIDA's vanity-urls.json file</li>
          <li>upd-data-table_export.csv from UPD, to retrieve list of previous years visits for AIDA's visits-urls.json file</li>
        </ul>
      </li>
    </ul>
    <h4>Other updates</h4>
    <ul>
      <li>Integrate new tasks DB into all features except tasks table (waiting for page DB to finish re-indexing)</li>
      <li>Add rel="noopener" to external AIDA links</li>
    </ul>
    <h3 id="0-8-11">Release 0.8.11 (Dec 21, 2026)</h3>
    <h4>Updates</h4>
    <ul>
      <li>Edit pages has a new "User defined" AI prompt option</li>
      <li>Integrate task DB into all functions that used to read airtable data (reduces load times!)</li>
      <li>Add front-end UI for dev's to update static data sources (UPD visits, vanity URLs, and noindex pages)</li>
    </ul>
    <h3 id="0-8-10">Release 0.8.10 (Dec 14, 2026)</h3>
    <h4>New topic page tools</h4>
    <ul>
      <li>Add topic page template conversion tool</li>
      <li>Add AI report for updating doormat text</li>
    </ul>
    <h4>New review tasks view</h4>
    <ul>
      <li>Compiles a list of tasks associated to a project and sorts by % of task pages included in the project</li>
    </ul>
    <h4>Minor updates</h4>
    <ul>
      <li>Make IA diagram text inherit the black/white text from the node</li>
      <li>Remove problems tab from compare versions view</li>
      <li>Update add pages by task dropdown to use new tasks DB (faster, and no broken links!)</li>
    </ul>
    <h3 id="0-8-9">Release 0.8.9 (Dec 3, 2026)</h3>
    <h4>New panning option</h4>
    <ul>
      <li>Make IA diagram pannable</li>
      <li>Add user setting to choose right or left click for panning</li>
    </ul>
    <h3 id="0-8-8">Release 0.8.8 (Dec 2, 2026)</h3>
    <h4>New database</h4>
    <ul>
      <li>Set up referring link DB & update schedule (still needs testing before we can surface referring links in AIDA)</li>
    </ul>
    <h4>New tools</h4>
    <ul>
      <li>Add link comparison to "Compare languages" tool</li>
    </ul>
    <h4>Bug fixes</h4>
    <ul>
      <li>For Jekyll exports, defer loading inline scripts until after DOM content</li>
    </ul>
    <h4>Other changes</h4>
    <ul>
      <li>Reorganize fetch service (split functions into several utilities)</li>
      <li>Reorganize alerts prompts (move interfaces and functions to separate files)</li>
    </ul>
    <h3 id="0-8-7">Release 0.8.7 (Nov 19, 2026)</h3>
    <h4>Bug fixes</h4>
    <ul>
      <li>Adjust how language (en/fr) and languages (en/fr/both) are kept in sync</li>
    </ul>
    <h4>Minor updates</h4>
    <ul>
      <li>Display prototype H1 in select page dropdown and on exported index pages (previously used live H1)</li>
      <li>Reorganize content on prompt editor</li>
    </ul>
    <h3 id="0-8-6">Release 0.8.6 (Nov 16, 2026)</h3>
    <h4>Bug fixes</h4>
    <ul>
      <li>Strip query parameters from URLs when users add them to "Add pages" input</li>
      <li>Remove key from confirmation dialog when deleting pages with child pages (was no longer needed, and prevented popup from showing)</li>
    </ul>
    <h4>Minor updates</h4>
    <ul>
      <li>Adjust some of the wording to be more scannable</li>
      <li>Add additional toast message when adding pages to indicate how many were skipped or not found</li>
      <li>Remove negative words from url small word exclusion list</li>
    </ul>
    <h3 id="0-8-5">Release 0.8.5 (Nov 12, 2026)</h3>
    <h4>Minor updates</h4>
    <ul>
      <li>Add more hidden classes to hidden content comparison</li>
      <li>Adjust how English/French/Both toggle works for tools without "Both" as an option</li>
    </ul>

    <h3 id="0-8-4">Release 0.8.4 (Nov 10, 2026)</h3>
    <h4>New alert prompt in "Edit pages" view</h4>
    <ul>
      <li>Identifies any problems with the alerts on the page</li>
      <li>Rewrites alerts to align with the guidance</li>
    </ul>
    <h4>New view for comparing English and French pages</h4>
    <ul>
      <li>
        This view includes 6 tools
        <ol>
          <li><strong>Data:</strong> compares all the French and English data collected by AIDA</li>
          <li><strong>HTML:</strong> compares element, class, and attribute counts to identify if structure is different or missing</li>
          <li><strong>Hidden:</strong> pulls out all hidden content for user to compare side-by-side, flags identical content as a potential problem (missing translation)</li>
          <li><strong>Numbers:</strong> pulls out all numbers for user to compare side-by-side, flags differences as potential problems</li>
          <li><strong>AI summary:</strong> prompts AI to find differences in the pages</li>
          <li><strong>Web pages:</strong> side-by-side view of the English and French pages</li>
        </ol>
      </li>
    </ul>
    <h4>Minor updates</h4>
    <ul>
      <li>Add new "Colour-coding" user setting that toggles row status highlighting on/off in tables</li>
      <li>Prevent users from reaching "new page" view via back button</li>
      <li>Adjust colours on IA diagram to improve contrast with text</li>
      <li>Add key to confirmation popover to prevent duplicatation with confirmation dialog</li>
    </ul>
    <h3 id="0-8-3">Release 0.8.3 (Nov 4, 2026)</h3>
    <h4>Minor updates</h4>
    <ul>
      <li>On metadata view, move row and column filters to drawer</li>
      <li>Update style of content inventory table to match metadata table</li>
      <li>Add export options to global project dropdown menu</li>
    </ul>
    <h3 id="0-8-2">Release 0.8.2 (Oct 30, 2026)</h3>
    <h4>Backend updates</h4>
    <ul>
      <li>Update lamdba dependencies to latest versions</li>
      <li>Update deployment workflow to latest versions</li>
      <li>Adjust caching for static and hashed files so updates are seamless for users (no more ctrl + F5 to see latest translations!)</li>
    </ul>
    <h4>Sign in updates</h4>
    <ul>
      <li>Pop up the sign-in dialog before converting cloud projects to local if the user is a collaborator</li>
      <li>Offer PAT sign-in from forked repos (OAuth is only available on dev and prod)</li>
    </ul>
    <h4>Other changes</h4>
    <ul>
      <li>New standalone scratch pad view for quickly getting a character count, word count, and grade level for one or more snippets of text</li>
      <li>On metadata view, add single page actions for both the editor and each table row</li>
      <li>On metadata view, add button to generate AI metadata to cells that haven't had metadata generated for them yet</li>
      <li>Add storage type to dashboard (4 states: cloud, not a collab of a cloud, browser copy of a cloud, browser)</li>
    </ul>
    <h3 id="0-8-1">Release 0.8.1 (Oct 29, 2026)</h3>
    <h4>Minor updates</h4>
    <ul>
      <li>Add button to generate metadata title for prototype from H1 and double H1</li>
      <li>Adjust metadata view labels, legend, and link editable cells to the editor</li>
    </ul>
    <h4>UI updates</h4>
    <ul>
      <li>Increase size of input labels to 0.75rem</li>
    </ul>
    <h3 id="0-8-0">Release 0.8.0 (Oct 28, 2026)</h3>
    <h4>New metadata view</h4>
    <ul>
      <li>Add new metadata view for editing prototype metadata and generating AI metadata</li>
    </ul>
    <h3 id="0-7-8">Release 0.7.8 (Oct 26, 2026)</h3>
    <h4>Data management</h4>
    <ul>
      <li>Increase memory available for saving projects by 4x to 512MB</li>
      <li>Save AI responses to both service cache and session so results are not lost on refresh</li>
    </ul>
    <h4>UI updates</h4>
    <ul>
      <li>Increase size of small buttons to regular and regular to large</li>
      <li>Set secondary outline colour for buttons to surface-border (same as rest of app)</li>
      <li>Improve contrast on toggle buttons</li>
      <li>Add theme-responsive <span class="text-red">red</span> & <span class="text-green">green</span> colour classes</li>
      <li>Change "ROT" label to "Unpublish"</li>
    </ul>
    <h3 id="0-7-7">Release 0.7.7 (Oct 22, 2026)</h3>
    <h4>Minor fixes</h4>
    <ul>
      <li>Add warning when loading a local version of a cloud project</li>
    </ul>
    <h4>Style changes</h4>
    <ul>
      <li>Update card styles to more clearly differentiate static and interactive cards</li>
      <li>Give outlined buttons a background colour (they were transparent)</li>
      <li>Apply border-round consistently</li>
    </ul>
    <h3 id="0-7-6">Release 0.7.6 (Oct 15, 2026)</h3>
    <h4>Update IA</h4>
    <ul>
      <li>Reorganize all routes into new hierarchy</li>
      <li>Update side nav to clarify which tools work on the active project</li>
      <li>Add new home page</li>
    </ul>
    <h4>Other updates</h4>
    <ul>
      <li>On IA diagram, add optional popup to confirm which child pages to add (can be adjusted in user settings)</li>
      <li>Move the "page move" view from the content inventory to the IA diagram</li>
      <li>When exporting pages to a zip file, store a local content hash so we can skip that file on next export (the hash can be used to check for changes in future if needed)</li>
    </ul>
    <h3 id="0-7-5">Release 0.7.5 (Oct 8, 2026)</h3>
    <h4>Minor updates</h4>
    <ul>
      <li>Add export breakdown of new, existing and skipped pages</li>
      <li>Fix taxes theme exports (unique template)</li>
      <li>Add more small word exclusions to auto-generated new page urls</li>
    </ul>
    <h3 id="0-7-4">Release 0.7.4 (Oct 1, 2026)</h3>
    <h4>Minor updates</h4>
    <ul>
      <li>Add checkboxes to export page (same behaviour as the toggle buttons)</li>
    </ul>
    <h3 id="0-7-3">Release 0.7.3 (Sept 29, 2026)</h3>
    <h4>Optional project lock</h4>
    <ul>
      <li>Added option for a user to soft-lock a cloud project (this will show others who locked the project, any collaborator can unlock if needed)</li>
    </ul>
    <h4>Content inventory updates</h4>
    <ul>
      <li>Make notes visible by default in content inventory</li>
      <li>Adjust column visibily when filtering on "flagged pages" to show only booleans</li>
      <li>Add 'View pages' box to bottom of content inventory</li>
    </ul>
    <h4>Other changes</h4>
    <ul>
      <li>For new pages only, sync H1 to url and keep url in sync with parent url during edits or moves</li>
      <li>Add autosave indicator to IA diagram</li>
      <li>Add page titles to "Export pages" view</li>
      <li>Move cache & version tools from AI review tools to select a page</li>
      <li>Add handling for changes found in nested ex/hides on web page diff</li>
    </ul>
    <h3 id="0-7-2">Release 0.7.2 (Sept 28, 2026)</h3>
    <h4>Minor updates</h4>
    <ul>
      <li>Limited active project storage to the browser session</li>
      <li>Returning users without an active project are redirected from landing page to "Saved projects" view</li>
      <li>Expand all nodes when opening the IA diagram (they can be collapsed from the "Page move" view)</li>
      <li>Added route guard for IA diagram to capture previous page so we don't have to remember to add the function wherever we add a link to the diagram</li>
    </ul>
    <h3 id="0-7-1">Release 0.7.1 (Sept 25, 2026)</h3>
    <h4>Minor updates</h4>
    <ul>
      <li>Make openrouter/free the last option for AI requests since its the most unstable</li>
      <li>Fix bug that blocks page moves and other actions while a view option is set (the view options create a clone and actions need to run on original)</li>
      <li>Adjust max width for source code view</li>
      <li>Keep new page names in sync until the page goes live</li>
    </ul>
    <h3 id="0-7-0">Release 0.7.0 (Sept 24, 2026)</h3>
    <h4>New "Edit pages" and "Compare versions" views</h4>
    <ul>
      <li>View tracked changes for the rendered web page or source code</li>
      <li>
        Switch between any version of any page in the project:
        <ul>
          <li>Canada.ca</li>
          <li>AEM preview</li>
          <li>GitHub</li>
          <li>Local (UT)</li>
          <li>AI suggestions</li>
        </ul>
      </li>
      <li>Changes can be accepted or rejected</li>
      <li>Before & after versions can be edited</li>
      <li>Editing in source view lets the user right click to add snippets of code (and/or pattern, rescue link, list, alert, ex/hide)</li>
      <li>
        "Edit pages" lets users compare their source page with AI assisted edits
        <ul>
          <li>First page-level AI report to change tense between past, present, and future</li>
          <li>More AI reports and the ability to sync changes back to GitHub or local (UT) will be available in a future release</li>
        </ul>
      </li>
    </ul>
    <h4>Other changes</h4>
    <ul>
      <li>Edit page button on content inventory is now a dropdown menu with both edit and open in new tab options</li>
      <li>Add tooltips to side nav in mobile view</li>
      <li>Adjust default inventory view</li>
    </ul>
    <h3 id="0-6-12">Release 0.6.12 (Sept 22, 2026)</h3>
    <h4>Updates to "Find and add pages"</h4>
    <ul>
      <li>Combine "Add pages" and "Find pages" into a single "Find and add pages" tabbed interface</li>
      <li>When adding task or child pages, filter in-scope urls out of the found pages</li>
      <li>Add toast popup when add is complete</li>
      <li>Add GET fallback to last HEAD request to prevent pages being incorrectly flagged as 404 during add</li>
      <li>Add rescue links to this view from all other tasks</li>
    </ul>
    <h4>Minor fixes & improvments</h4>
    <ul>
      <li>Set default org and toolbox values</li>
      <li>Route new users to landing page instead of new project page</li>
      <li>Add image to 404 page</li>
      <li>Allow custom content to be passed into sign-in button so anything can pop up the sign-in dialog</li>
      <li>Add sign-in popup to cloud storage toggle and switch project read-only tag</li>
      <li>Add confirmation dialog when user deletes a cloud project</li>
      <li>Add toast message when cloud project autoconverts to local (collab not signed in, or not a collab)</li>
      <li>Add method to name unamed projects from landing page</li>
      <li>Comment out phase advancer on landing page</li>
      <li>Update character count tooltip to include colour explanation (on inventory page)</li>
      <li>Add filter for h1, double h1 or page path on inventory page</li>
    </ul>
    <h3 id="0-6-11">Release 0.6.11 (Sept 17, 2026)</h3>
    <h4>Minor fixes & improvments</h4>
    <ul>
      <li>Add hover effect to phase cards</li>
      <li>Remove repository setup from new project view</li>
      <li>Add sign-in button under "Save to browser" / "Save to cloud" toggle if user is not signed in</li>
      <li>Surface "How to get a token" tooltip as a label</li>
      <li>Add .html to links if missing when fetching breadcrumb or page links</li>
      <li>Add tooltip to add pages icon on IA diagram</li>
    </ul>
    <h3 id="0-6-10">Release 0.6.10 (Sept 16, 2026)</h3>
    <h4>Minor fixes & improvments</h4>
    <ul>
      <li>Improve latency on manage inventory page</li>
      <li>Add new tooltip directive (fixes squished tooltips on inventory page)</li>
      <li>Add double H1 with project name to views that read project data</li>
    </ul>
    <h4>Updates to saved projects view</h4>
    <ul>
      <li>Pre-filter saved project list to the users projects</li>
      <li>Add buttons to toggle pre-filter list on saved projects page</li>
      <li>Add border and background tint for active project and border for a duplicate cloud/browser version</li>
      <li>Add dialog for uploading projects to the cloud if user has actions to complete first (previously it just hid the upload button)</li>
    </ul>
    <h3 id="0-6-9">Release 0.6.9 (Sept 14, 2026)</h3>
    <h4>Minor fixes & improvments</h4>
    <ul>
      <li>Fix reactivity of collaborators dropdown so it populates if you log in while the tool is visible</li>
      <li>Add global indicator for current project, storage type, and conditional warnings if user is not signed in</li>
      <li>Reorganize project url paths (routes)</li>
      <li>Add breadcrumbs and topic pages for "Project" and "Tasks"</li>
      <li>Extract doormats to reusable template for topic pages</li>
      <li>Add "Hide # level of child pages" option to IA diagram so everything past the 4th level can be hidden (for example)</li>
    </ul>
    <h3 id="0-6-8">Release 0.6.8 (Sept 11, 2026)</h3>
    <h4>Minor fixes</h4>
    <ul>
      <li>Add link to GitHub at end of PAT instructions</li>
      <li>Add error message if PAT is expired or invalid</li>
      <li>Add missing data to inventory csv export (phone numbers, IA orphan status, and original parent urls)</li>
      <li>Fix encoding for tree csv export</li>
      <li>Remove root Canada.ca node from tree csv export</li>
      <li>Add both languages to tree csv export (it previously only used whichever language the project was created in)</li>
      <li>Add description to new/edit project page</li>
    </ul>
    <h3 id="0-6-7">Release 0.6.7 (Sept 10, 2026)</h3>
    <h4>Cloud storage</h4>
    <ul>
      <li>Update cloud storage to handle larger file sizes</li>
    </ul>
    <h4>New data collected</h4>
    <ul>
      <li>Track which pages link to the sign-in page</li>
    </ul>
    <h3 id="0-6-6">Release 0.6.6 (Sept 8, 2026)</h3>
    <h4>Minor improvements</h4>
    <ul>
      <li>Add bulk update buttons to content inventory for in-scope, ROT, archived, and noindex</li>
      <li>Fix issue with undefined notes preventing edit node popup from opening</li>
    </ul>
    <h3 id="0-6-5">Release 0.6.5 (Sept 4, 2026)</h3>
    <h4>Minor improvements</h4>
    <ul>
      <li>Added legend to IA diagram</li>
      <li>Add "View notes" context menu option to IA diagram (if notes exist)</li>
      <li>Added option to edit notes from the edit page popup</li>
      <li>Lowered number of pages needed to trigger pagination on content inventory from 50 to 25</li>
      <li>Added help cursor for content inventory table cells with context menus</li>
      <li>Added bulk status toggles to Actions dropdown on content inventory</li>
      <li>Updated help text</li>
    </ul>
    <h3 id="0-6-4">Release 0.6.4 (August 28, 2026)</h3>
    <h4>Bug fixes</h4>
    <ul>
      <li>Adding a duplicate out-of-scope page will flip its status to in-scope instead of skipping it</li>
      <li>Fix heading logic for subway page exports</li>
      <li>Fix z-index for invalid url dialog</li>
    </ul>
    <h4>Navigation & instructions</h4>
    <ul>
      <li>Add help page with information on getting started</li>
      <li>Add phase-based navigation pages</li>
    </ul>
    <h3 id="0-6-3">Release 0.6.3 (August 13, 2026)</h3>
    <h4>Framework upgrade</h4>
    <ul>
      <li>Upgraded Angular framework from v19 to v21 to ensure we get any security patches</li>
      <li>Updated primeNG component library and icon library to stay current with framework upgrade</li>
      <li>Updated internal build tooling (TypeScript, ngx-translate-extract) to stay current with framework updrade</li>
    </ul>
    <h3 id="0-6-2">Release 0.6.2 (August 11, 2026)</h3>
    <h4>Security & maintenance</h4>
    <ul>
      <li>
        Migrated ngx-translate from v16 to v18 (required for the upcoming Angular 20 upgrade)<br /><strong>note:</strong> ngx-translate-extract-marker can be removed in a future update as marker is
        now part of ngx-translate
      </li>
      <li>Updated Angular framework, AWS SDK, and other dependencies to resolve flagged vulnerabilities</li>
      <li>Removed unused &#64;angular/platform-browser-dynamic dependency</li>
      <li>Updated ESlint rules to warn about more patterns in preparation for Angular 20 upgrade</li>
    </ul>
    <h4>Other updates</h4>
    <ul>
      <li>Added loading spinner during initial app load</li>
      <li>Added new invalid urls component for reviewing urls that don't pass validation during "Add pages"</li>
    </ul>
    <h3 id="0-6-1">Release 0.6.1 (July 30, 2026)</h3>
    <h4>Export improvements</h4>
    <ul>
      <li>Add index page to local exports</li>
      <li>Apply prettier after local html is built</li>
      <li>Add handling for new pages</li>
      <li>Add option to choose which source to use for export (Canada.ca, GitHub, Local)</li>
      <li>Add warning if a local project already exists at chosen location</li>
      <li>Add bookmarklet to toggle between UT and Canada.ca</li>
    </ul>
    <h4>Other improvements</h4>
    <ul>
      <li>Add option to show navigational children to IA diagram</li>
      <li>Fix issue with links in IA diagram</li>
      <li>Fix issue with dates on project load</li>
      <li>When creating new page, pop up the node editor right away</li>
      <li>Add primary border and background to toggle buttons so active state stands out more</li>
      <li>Extract UI selectors to shared component with shared state</li>
      <li>Add UI selectors to URL drawer on "Edit project" page so users can review or copy whichever set they want</li>
      <li>Update inventory & tree CSV exports for new data model</li>
    </ul>
    <h3 id="0-6-0">Release 0.6.0 (July 20, 2026)</h3>
    <h4>Data structure</h4>
    <ul>
      <li>Reorganized data into "baseline", "live", and "prototype" subsections for better tracking and quick comparisons</li>
      <li>
        Users can refresh the "live" data from Canada.ca or the "prototype" data from GitHub ("baseline" doesn't refresh, so changes can be tracked from start of project or from current live state)
      </li>
      <li>Old saved files will be patched to the new structure automatically</li>
      <li>The new structure is used to calculate what actions are needed (Create new page, unpublish from Canada.ca etc.)</li>
    </ul>
    <h4>IA diagram improvements</h4>
    <ul>
      <li>Added drag & drop function for page moves</li>
      <li>Added menu option to reorder sibling pages</li>
      <li>Added menu option and button to find child pages for a specific page</li>
      <li>Added menu option to open a popup for editing page data</li>
      <li>Added toggle for English and French page labels</li>
      <li>The "changes" view will now show the live page title crossed out above the prototype title if they are different</li>
    </ul>
    <h4>Other improvements</h4>
    <ul>
      <li>Content inventory is now separated by English and French instead of primary and opposite language</li>
      <li>Content inventory now includes a menu to any version of a page, vanity urls, chatbot indicator, reading grade level, link count, and phone numbers</li>
      <li>Added an option to export pages to a zip file instead of GitHub</li>
      <li>Exported index pages now open the correct repo link, even if you fork, move, or rename the repo</li>
      <li>Added a "New tab GitHub" bookmarklet to open the other version in a new tab (same as the "Toggle GitHub" bookmarklet but opens in a new tab instead of the same tab)</li>
      <li>Added a "Toggle night mode" bookmarklet so users can darken Canada.ca pages if preferred for reading</li>
    </ul>
    <h3 id="0-5-8">Release 0.5.8 (June 15, 2026)</h3>
    <h4>Content inventory</h4>
    <ul>
      <li>Add notes group with 'issues' and 'solutions' for user to document whatever they wish</li>
    </ul>
    <h3 id="0-5-7">Release 0.5.7 (June 12, 2026)</h3>
    <h4>New IA diagram features</h4>
    <ul>
      <li>Add options to hide or unhide specific pages or all child pages</li>
      <li>Add option to view any page as the root page so users can focus on specific sections of the IA</li>
    </ul>
    <h4>Other improvements</h4>
    <ul>
      <li>Separate "Find pages" options with tabs</li>
      <li>Add monitoring dashboard</li>
      <li>Update project bookmarklet to load index page instead of repo</li>
      <li>Add more padding between items in page move table</li>
    </ul>
    <h3 id="0-5-6">Release 0.5.6 (June 4, 2026)</h3>
    <h4>Content inventory improvement</h4>
    <ul>
      <li>Make more cells editable</li>
    </ul>
    <h3 id="0-5-5">Release 0.5.5 (April 15, 2026)</h3>
    <h4>Feature improvements</h4>
    <ul>
      <li>Strip /content/canadasite from links so we don't mislabel pages as IA orphans</li>
      <li>Update find child pages function to use checkboxes so user can select which to copy to the "Add pages" input</li>
      <li>Prevent fetching cached json data (last modified dates and content owners will be more accurate now)</li>
      <li>Maintain cnt-wdth-lmtd when exporting pages to GitHub</li>
      <li>Fix bug on "Page move" view so navigating away while editing doesn't lock a page from future edits</li>
    </ul>
    <h3 id="0-5-4">Release 0.5.4 (April 10, 2026)</h3>
    <h4>New find child pages feature</h4>
    <ul>
      <li>Add find child pages functionality to the "Find pages" component</li>
      <li>This function crawls your in-scope pages for potential child pages. It can also find IA orphans if they are linked from other in-scope pages</li>
    </ul>
    <h4>Content inventory improvement</h4>
    <ul>
      <li>Add sort function to table</li>
      <li>Add pagination for projects with more than 50 pages</li>
      <li>Improve status filters</li>
    </ul>
    <h4>IA diagram improvement</h4>
    <ul>
      <li>Add toggle to view baseline or final version</li>
    </ul>
    <h3 id="0-5-3">Release 0.5.3 (March 31, 2026)</h3>
    <h4>GitHub export improvements</h4>
    <ul>
      <li>Add option to export English, French or both languages for prototyping</li>
      <li>All pages get robots: "noindex, nofollow" from _config.yml, individual pages may have it listed as well if the live page has it</li>
      <li>Copy everything from core-prototype/_includes instead of specific files</li>
      <li>Add 2s delay before enabling GitHub Pages (preview)</li>
    </ul>
    <h4>UPD integration</h4>
    <ul>
      <li>Content inventory table now links directly to the UPD data for each page (opens UPD in new tab)</li>
    </ul>
    <h4>Update bookmarklets</h4>
    <ul>
      <li>Update "Toggle [repo name] and "Toggle github" to work with new cra-test-arc.canada.ca subdomain</li>
    </ul>
    <h4>Update template detection</h4>
    <ul>
      <li>Add "mwsdoormat-links-container" to topic page template detection logic</li>
      <li>Add additional double H1 detection for &lt;p&gt; elements</li>
    </ul>

    <h3 id="0-5-2">Release 0.5.2 (March 27, 2026)</h3>
    <h4>Add pages improvements</h4>
    <ul>
      <li>Added input validation to enforce single-language page entry</li>
      <li>Automatic URL formatting and normalization</li>
      <li>Removed list of urls undergoing validation (we still show urls with problems and valid or skipped urls)</li>
      <li>Added "View pages" section to the Edit/New project view</li>
    </ul>
    <h4>Github export improvements</h4>
    <ul>
      <li>Improved GitHub index.html to support bilingual sitemap generation with paired English/French URLs</li>
    </ul>

    <h3 id="0-5-1">Release 0.5.1 (March 26, 2026)</h3>
    <h4>New bookmarklet</h4>
    <ul>
      <li>Added project-specific "Toggle [repo name]" bookmarklet to toggle between GitHub preview, edit mode, and Canada.ca.</li>
    </ul>

    <h3 id="0-5-0">Release 0.5.0 (March 25, 2026)</h3>
    <h4>AI-powered metadata generation</h4>
    <ul>
      <li>Generate metadata automatically for selected pages using AI assistance</li>
    </ul>
    <h4>Content inventory improvements</h4>
    <ul>
      <li>Expanded data collection: word count, noindex status, last modified/published dates</li>
      <li>Expanded metadata collection to both languages</li>
      <li>Secondary toolbar for bulk actions on selected pages</li>
      <li>Improved page status filtering</li>
      <li>Added option to refresh the collected page data</li>
      <li>Reorganized IA orphan detection into dedicated problem category</li>
    </ul>
    <h4>Switch project improvements</h4>
    <ul>
      <li>Fixed cloud project upload with GitHub Personal Access Tokens</li>
      <li>Filters on switch project view are now linked to the project files</li>
    </ul>
    <h4>GitHub export improvements</h4>
    <ul>
      <li>Added an index.html page to generate a list of files in your repo and robots.txt</li>
      <li>Breadcrumbs now reflect any changes you've made in AIDA instead of the live page</li>
    </ul>
    <h4>New toolbox view</h4>
    <ul>
      <li>Added bookmarklets, "Open in AIDA", "Toggle GitHub", and "Check links"</li>
      <li>Note: this view will eventually have some standalone tools that aren't linked to project data</li>
    </ul>

    <h3 id="0-4-0">Release 0.4.0 (February 25, 2026)</h3>
    <h4>Initial release - core project management</h4>
    <ul>
      <li>Project dashboard view with high level stats and design phase tracking (discover, assess, design, approve)</li>
      <li>Edit/New project view where you can name your project, associate it with a GitHub repo, add collaborators, add pages, or find pages from the task inventory</li>
      <li>Switch project view where you can switch between your projects, view any cloud project, or mark projects for deletion (they are stored for 30 days before final deletion)</li>
      <li>Manage inventory view where you can see all the data collected for your pages, add brand new pages, or change the IA structure</li>
      <li>IA diagram view where you can see the page hierarchy</li>
      <li>
        Export to GitHub view where you can export your pages in Jekyll format. The file comparison table can detect if you've made changes in GitHub after the export and will automatically skip those
        files on future exports (can be overriden by the user).
      </li>
    </ul>
  </section>
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HelpComponent, { className: "HelpComponent", filePath: "src/app/views/utility/help/help.component.ts", lineNumber: 23 });
})();
export {
  HelpComponent
};
//# sourceMappingURL=chunk-LXIJSGVO.js.map
