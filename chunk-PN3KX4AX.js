import {
  environment
} from "./chunk-N7HZJP7E.js";
import {
  HttpClient,
  HttpParams
} from "./chunk-A3VPUI3Z.js";
import {
  Injectable,
  firstValueFrom,
  inject,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-J3UALXNS.js";
import {
  __async,
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-YCXP4XZS.js";

// src/app/services/data-sources/links.service.ts
function splitByAnchor(row) {
  const byHash = /* @__PURE__ */ new Map();
  for (const { text, hash } of row.links) {
    const key = hash ?? "";
    byHash.set(key, (byHash.get(key) ?? /* @__PURE__ */ new Set()).add(text));
  }
  return [...byHash].map(([hash, texts]) => __spreadProps(__spreadValues({}, row), { hash: hash || void 0, texts: [...texts] }));
}
var BATCH_SIZE = 100;
var LinksService = class _LinksService {
  http = inject(HttpClient);
  FUNCTION_URL = environment.linksFunctionUrl;
  /** Builds query string for various link lookups */
  get(lookup, path, extra = {}) {
    let params = new HttpParams({ fromObject: { lookup } });
    if (path !== void 0)
      params = params.set("path", path);
    for (const [key, value] of Object.entries(extra)) {
      if (value !== void 0)
        params = params.set(key, value);
    }
    return firstValueFrom(this.http.get(this.FUNCTION_URL, { params }));
  }
  /** All pages are fetched consecutively using cursor from the previous response */
  loadAll(getPage, cursor) {
    return __async(this, null, function* () {
      const items = [];
      do {
        const page = yield getPage(cursor);
        items.push(...page.items);
        cursor = page.nextCursor;
      } while (cursor);
      return items;
    });
  }
  /** Returns the opposite-language path, or null if the page or its pair isn't indexed */
  getPair(path) {
    return __async(this, null, function* () {
      const result = yield this.get("pair", path);
      return result.oppPath;
    });
  }
  /** Returns all child pages under the path, including unpublished ones since they impact move references */
  getChildren(path, cursor) {
    return this.get("children", path, { cursor });
  }
  /** Returns all referring links for the path. Defaults to <main> links only but can include breadcrumb or both */
  getReferrers(path, kinds = ["main"], cursor) {
    return this.get("referrers", path, { kinds: kinds.join(","), cursor });
  }
  /** <main> and breadcrumb links on the page, each tagged with its target's state (published, unpublished, notFound, redirected, unexpected, notInSitemap) */
  getOutgoing(path, cursor) {
    return this.get("outgoing", path, { cursor });
  }
  /** Counts only, for one page */
  getCounts(path) {
    return this.get("counts", path);
  }
  /** Counts for many pages, sent in batches of 100. Invalid paths are returned in `invalid`. */
  getCountsBatch(paths) {
    return __async(this, null, function* () {
      const result = { items: [], invalid: [] };
      for (let i = 0; i < paths.length; i += BATCH_SIZE) {
        const batch = yield firstValueFrom(this.http.post(this.FUNCTION_URL, { paths: paths.slice(i, i + BATCH_SIZE) }));
        result.items.push(...batch.items);
        result.invalid.push(...batch.invalid);
      }
      return result;
    });
  }
  /** Every <main> link text with its usage count, most used first. Slow: scans the whole links table. */
  getLinkTextCounts() {
    return __async(this, null, function* () {
      const totals = /* @__PURE__ */ new Map();
      let cursor;
      do {
        const page = yield this.get("linkTextCounts", void 0, { cursor });
        for (const { text, count } of page.items)
          totals.set(text, (totals.get(text) ?? 0) + count);
        cursor = page.nextCursor;
      } while (cursor);
      return [...totals].map(([text, count]) => ({ text, count })).sort((a, b) => b.count - a.count || a.text.localeCompare(b.text));
    });
  }
  /** Returns opposite-language paths for many links (paths or full URLs). */
  getPairs(links) {
    return __async(this, null, function* () {
      const unique = [...new Set(links)];
      const batches = [];
      for (let i = 0; i < unique.length; i += BATCH_SIZE)
        batches.push(unique.slice(i, i + BATCH_SIZE));
      const responses = yield Promise.all(batches.map((paths) => firstValueFrom(this.http.post(this.FUNCTION_URL, { lookup: "pairs", paths }))));
      const pairs = /* @__PURE__ */ new Map();
      for (const { items } of responses) {
        for (const _a of items) {
          const _b = _a, { input } = _b, pair = __objRest(_b, ["input"]);
          pairs.set(input, pair);
        }
      }
      return pairs;
    });
  }
  /** Pages that dropped out of the sitemap, oldest first */
  getUnpublished(cursor) {
    return this.get("unpublished", void 0, { cursor });
  }
  /** Checked link targets (notFound, redirected, unexpected), most referrers first */
  getProblems(cursor) {
    return this.get("problems", void 0, { cursor });
  }
  /** Published pages with no <main> referring links, by path */
  getOrphans(cursor) {
    return this.get("orphans", void 0, { cursor });
  }
  /** Published pages whose breadcrumb parent doesn't link to them, by path */
  getIaOrphans(cursor) {
    return this.get("iaOrphans", void 0, { cursor });
  }
  /** One chunk of a link text search. Pass `nextCursor` back to continue the scan. */
  searchLinkText(q, match, cursor) {
    return this.get("linkText", void 0, { q, match, cursor });
  }
  /** The getAll functions send one request per 2000 items.
   *  Avoid using these until the data is actually needed. Load time will be much slower for top level pages.
   */
  /** All remaining referring links, from `cursor` onward (or from the start). */
  getAllReferrers(path, kinds = ["main"], cursor) {
    return this.loadAll((next) => this.getReferrers(path, kinds, next), cursor);
  }
  /** All remaining outgoing links, from `cursor` onward (or from the start) */
  getAllOutgoing(path, cursor) {
    return this.loadAll((next) => this.getOutgoing(path, next), cursor);
  }
  /** All remaining child pages, from `cursor` onward (or from the start) */
  getAllChildren(path, cursor) {
    return this.loadAll((next) => this.getChildren(path, next), cursor);
  }
  /** All remaining unpublished pages, from `cursor` onward (or from the start) */
  getAllUnpublished(cursor) {
    return this.loadAll((next) => this.getUnpublished(next), cursor);
  }
  /** All remaining problem pages, from `cursor` onward (or from the start) */
  getAllProblems(cursor) {
    return this.loadAll((next) => this.getProblems(next), cursor);
  }
  /** All remaining orphaned pages, from `cursor` onward (or from the start) */
  getAllOrphans(cursor) {
    return this.loadAll((next) => this.getOrphans(next), cursor);
  }
  /** All remaining IA orphaned pages, from `cursor` onward (or from the start) */
  getAllIaOrphans(cursor) {
    return this.loadAll((next) => this.getIaOrphans(next), cursor);
  }
  /** Every match, up to `max`. `truncated` is true when there were more. Slow: scans the whole links table. */
  searchAllLinkText(q, match, max = 1e4) {
    return __async(this, null, function* () {
      const items = [];
      let cursor;
      do {
        const page = yield this.searchLinkText(q, match, cursor);
        items.push(...page.items);
        cursor = page.nextCursor;
      } while (cursor && items.length < max);
      return { items: items.slice(0, max), truncated: !!cursor || items.length > max };
    });
  }
  static \u0275fac = function LinksService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LinksService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _LinksService, factory: _LinksService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LinksService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  splitByAnchor,
  LinksService
};
//# sourceMappingURL=chunk-PN3KX4AX.js.map
