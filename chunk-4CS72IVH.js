import {
  InputFlags,
  __spreadProps,
  __spreadValues,
  computed,
  input,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-7TRY75ZQ.js";

// src/app/shared/ui/charts.component.ts
function ScoreRingComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "text", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275attribute("x", ctx_r0.c())("y", ctx_r0.c() + ctx_r0.size() * 0.19)("font-size", ctx_r0.size() * 0.12);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.label());
  }
}
var _forTrack0 = ($index, $item) => $item.label;
function DonutComponent_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "circle", 3)(1, "title");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r1 = ctx.$implicit;
    \u0275\u0275attribute("stroke", s_r1.color)("stroke-dasharray", s_r1.dash)("stroke-dashoffset", s_r1.offset);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", s_r1.label, ": ", s_r1.value, "");
  }
}
function DonutComponent_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275element(1, "span", 7);
    \u0275\u0275elementStart(2, "span", 8);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 9);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 10);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", s_r2.color);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r2.label);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r2.value);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", s_r2.pct, "%");
  }
}
var _forTrack1 = ($index, $item) => $item.key;
var _forTrack2 = ($index, $item) => $item.y;
var _forTrack3 = ($index, $item) => $item.text;
function BarChartComponent_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275element(1, "i");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", s_r1.color);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r1.label);
  }
}
function BarChartComponent_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "line", 4);
    \u0275\u0275elementStart(1, "text", 5);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const g_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275attribute("x2", ctx_r2.W)("y1", g_r2.y)("y2", g_r2.y);
    \u0275\u0275advance();
    \u0275\u0275attribute("y", g_r2.y + 3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(g_r2.v);
  }
}
function BarChartComponent_For_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "rect", 2)(1, "title");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const b_r4 = ctx.$implicit;
    \u0275\u0275attribute("x", b_r4.x)("y", b_r4.y)("width", b_r4.w)("height", b_r4.h)("fill", b_r4.color);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(b_r4.title);
  }
}
function BarChartComponent_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(0, "text", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275attribute("x", l_r5.x)("y", ctx_r2.H - 2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(l_r5.text);
  }
}
var _forTrack4 = ($index, $item) => $item.stage;
function FunnelComponent_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 2)(4, "div", 3)(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "div", 4);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r1 = ctx.$implicit;
    const i_r2 = ctx.$index;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r1.stage);
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("width", s_r1.pct, "%")("opacity", 1 - i_r2 * 0.16);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r1.count);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(i_r2 === 0 ? "" : s_r1.conv + "%");
  }
}
var ScoreRingComponent = class _ScoreRingComponent {
  constructor() {
    this.value = input.required();
    this.size = input(64);
    this.color = input("var(--primary)");
    this.label = input("");
    this.stroke = computed(() => Math.max(4, this.size() / 11));
    this.c = computed(() => this.size() / 2);
    this.r = computed(() => this.size() / 2 - this.stroke() / 2 - 1);
    this.dash = computed(() => {
      const circ = 2 * Math.PI * this.r();
      return `${circ * Math.min(100, Math.max(0, this.value())) / 100} ${circ}`;
    });
  }
  static {
    this.\u0275fac = function ScoreRingComponent_Factory(t) {
      return new (t || _ScoreRingComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ScoreRingComponent, selectors: [["sense-score-ring"]], inputs: { value: [InputFlags.SignalBased, "value"], size: [InputFlags.SignalBased, "size"], color: [InputFlags.SignalBased, "color"], label: [InputFlags.SignalBased, "label"] }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 6, vars: 20, consts: [["role", "img"], ["fill", "none", "stroke", "var(--surface-3)"], ["fill", "none", "stroke-linecap", "round", 2, "transition", "stroke-dasharray .6s ease"], ["text-anchor", "middle", "font-weight", "700", "fill", "var(--text)"], ["text-anchor", "middle", "fill", "var(--text-3)", "font-weight", "600"]], template: function ScoreRingComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(0, "svg", 0);
        \u0275\u0275element(1, "circle", 1)(2, "circle", 2);
        \u0275\u0275elementStart(3, "text", 3);
        \u0275\u0275text(4);
        \u0275\u0275elementEnd();
        \u0275\u0275template(5, ScoreRingComponent_Conditional_5_Template, 2, 4, ":svg:text", 4);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275attribute("width", ctx.size())("height", ctx.size())("viewBox", "0 0 " + ctx.size() + " " + ctx.size())("aria-label", ctx.label() + " " + ctx.value());
        \u0275\u0275advance();
        \u0275\u0275attribute("cx", ctx.c())("cy", ctx.c())("r", ctx.r())("stroke-width", ctx.stroke());
        \u0275\u0275advance();
        \u0275\u0275attribute("cx", ctx.c())("cy", ctx.c())("r", ctx.r())("stroke", ctx.color())("stroke-width", ctx.stroke())("stroke-dasharray", ctx.dash())("transform", "rotate(-90 " + ctx.c() + " " + ctx.c() + ")");
        \u0275\u0275advance();
        \u0275\u0275attribute("x", ctx.c())("y", ctx.c() + (ctx.label() ? -1 : 4))("font-size", ctx.size() * 0.27);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx.value());
        \u0275\u0275advance();
        \u0275\u0275conditional(5, ctx.label() ? 5 : -1);
      }
    }, styles: ["\n\n[_nghost-%COMP%] {\n  display: inline-flex;\n}\n/*# sourceMappingURL=charts.component-XLZM3BWR.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ScoreRingComponent, { className: "ScoreRingComponent", filePath: "src/app/shared/ui/charts.component.ts", lineNumber: 23 });
})();
var SparklineComponent = class _SparklineComponent {
  constructor() {
    this.data = input.required();
    this.color = input("var(--primary)");
    this.width = input(120);
    this.height = input(36);
    this.gid = "sg" + Math.random().toString(36).slice(2, 8);
    this.pts = computed(() => {
      const d = this.data();
      const min = Math.min(...d), max = Math.max(...d);
      const span = max - min || 1;
      return d.map((v, i) => [i / (d.length - 1) * this.width(), this.height() - 3 - (v - min) / span * (this.height() - 6)]);
    });
    this.line = computed(() => this.pts().map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" "));
    this.area = computed(() => `${this.line()} L${this.width()},${this.height()} L0,${this.height()} Z`);
  }
  static {
    this.\u0275fac = function SparklineComponent_Factory(t) {
      return new (t || _SparklineComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SparklineComponent, selectors: [["sense-sparkline"]], inputs: { data: [InputFlags.SignalBased, "data"], color: [InputFlags.SignalBased, "color"], width: [InputFlags.SignalBased, "width"], height: [InputFlags.SignalBased, "height"] }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 7, vars: 10, consts: [["preserveAspectRatio", "none"], ["x1", "0", "x2", "0", "y1", "0", "y2", "1"], ["offset", "0%", "stop-opacity", "0.22"], ["offset", "100%", "stop-opacity", "0"], ["fill", "none", "stroke-width", "2", "stroke-linejoin", "round", "stroke-linecap", "round"]], template: function SparklineComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(0, "svg", 0)(1, "defs")(2, "linearGradient", 1);
        \u0275\u0275element(3, "stop", 2)(4, "stop", 3);
        \u0275\u0275elementEnd()();
        \u0275\u0275element(5, "path")(6, "path", 4);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275attribute("width", ctx.width())("height", ctx.height())("viewBox", "0 0 " + ctx.width() + " " + ctx.height());
        \u0275\u0275advance(2);
        \u0275\u0275attribute("id", ctx.gid);
        \u0275\u0275advance();
        \u0275\u0275attribute("stop-color", ctx.color());
        \u0275\u0275advance();
        \u0275\u0275attribute("stop-color", ctx.color());
        \u0275\u0275advance();
        \u0275\u0275attribute("d", ctx.area())("fill", "url(#" + ctx.gid + ")");
        \u0275\u0275advance();
        \u0275\u0275attribute("d", ctx.line())("stroke", ctx.color());
      }
    }, styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=charts.component-LASPZE6G.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SparklineComponent, { className: "SparklineComponent", filePath: "src/app/shared/ui/charts.component.ts", lineNumber: 55 });
})();
var DonutComponent = class _DonutComponent {
  constructor() {
    this.segments = input.required();
    this.size = input(128);
    this.centerLabel = input("total");
    this.total = computed(() => this.segments().reduce((a, s) => a + s.value, 0));
    this.arcs = computed(() => {
      const circ = 2 * Math.PI * 38;
      const total = this.total() || 1;
      let acc = 0;
      return this.segments().map((s) => {
        const len = s.value / total * circ;
        const arc = __spreadProps(__spreadValues({}, s), { dash: `${Math.max(0, len - 1.5)} ${circ}`, offset: -acc, pct: Math.round(s.value / total * 100) });
        acc += len;
        return arc;
      });
    });
  }
  static {
    this.\u0275fac = function DonutComponent_Factory(t) {
      return new (t || _DonutComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DonutComponent, selectors: [["sense-donut"]], inputs: { segments: [InputFlags.SignalBased, "segments"], size: [InputFlags.SignalBased, "size"], centerLabel: [InputFlags.SignalBased, "centerLabel"] }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 12, vars: 4, consts: [[1, "donut"], ["viewBox", "0 0 100 100"], ["cx", "50", "cy", "50", "r", "38", "fill", "none", "stroke", "var(--surface-3)", "stroke-width", "14"], ["cx", "50", "cy", "50", "r", "38", "fill", "none", "stroke-width", "14", "transform", "rotate(-90 50 50)"], ["x", "50", "y", "49", "text-anchor", "middle", "font-size", "17", "font-weight", "700", "fill", "var(--text)"], ["x", "50", "y", "62", "text-anchor", "middle", "font-size", "8", "fill", "var(--text-3)", "font-weight", "600"], [1, "legend"], [1, "sw"], [1, "grow"], [1, "strong", "num"], [1, "faint", "num", "pct"]], template: function DonutComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(1, "svg", 1);
        \u0275\u0275element(2, "circle", 2);
        \u0275\u0275repeaterCreate(3, DonutComponent_For_4_Template, 3, 5, ":svg:circle", 3, _forTrack0);
        \u0275\u0275elementStart(5, "text", 4);
        \u0275\u0275text(6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "text", 5);
        \u0275\u0275text(8);
        \u0275\u0275elementEnd()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(9, "ul", 6);
        \u0275\u0275repeaterCreate(10, DonutComponent_For_11_Template, 8, 5, "li", null, _forTrack0);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275attribute("width", ctx.size())("height", ctx.size());
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.arcs());
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.total());
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.centerLabel());
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.arcs());
      }
    }, styles: ["\n\n.donut[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n}\n.legend[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  flex: 1;\n  min-width: 0;\n  font-size: 13px;\n}\n.legend[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n.sw[_ngcontent-%COMP%] {\n  width: 10px;\n  height: 10px;\n  border-radius: 3px;\n  flex-shrink: 0;\n}\n.pct[_ngcontent-%COMP%] {\n  width: 36px;\n  text-align: right;\n  font-size: 12px;\n}\n/*# sourceMappingURL=charts.component-RNOETOGK.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DonutComponent, { className: "DonutComponent", filePath: "src/app/shared/ui/charts.component.ts", lineNumber: 114 });
})();
var BarChartComponent = class _BarChartComponent {
  constructor() {
    this.data = input.required();
    this.series = input.required();
    this.labelKey = input("label");
    this.W = 520;
    this.H = 200;
    this.max = computed(() => {
      const m = Math.max(...this.data().flatMap((d) => this.series().map((s) => Number(d[s.key]) || 0)));
      const step = Math.pow(10, Math.floor(Math.log10(m || 1)));
      return Math.ceil(m / step) * step || 1;
    });
    this.gridLines = computed(() => [0, 0.25, 0.5, 0.75, 1].map((f) => ({ y: 8 + (1 - f) * (this.H - 30), v: Math.round(this.max() * f) })));
    this.bars = computed(() => {
      const groups = this.data().length;
      const gw = (this.W - 36) / groups;
      const ns = this.series().length;
      const bw = Math.min(18, (gw - 10) / ns);
      const plotH = this.H - 30;
      return this.data().flatMap((d, gi) => this.series().map((s, si) => {
        const v = Number(d[s.key]) || 0;
        const h = v / this.max() * plotH;
        return {
          x: 36 + gi * gw + (gw - bw * ns - (ns - 1) * 3) / 2 + si * (bw + 3),
          y: 8 + plotH - h,
          w: bw,
          h,
          color: s.color,
          title: `${d[this.labelKey()]} \xB7 ${s.label}: ${v}`
        };
      }));
    });
    this.labels = computed(() => {
      const gw = (this.W - 36) / this.data().length;
      return this.data().map((d, i) => ({ x: 36 + i * gw + gw / 2, text: String(d[this.labelKey()]) }));
    });
  }
  static {
    this.\u0275fac = function BarChartComponent_Factory(t) {
      return new (t || _BarChartComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BarChartComponent, selectors: [["sense-bar-chart"]], inputs: { data: [InputFlags.SignalBased, "data"], series: [InputFlags.SignalBased, "series"], labelKey: [InputFlags.SignalBased, "labelKey"] }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 10, vars: 1, consts: [[1, "legend"], ["preserveAspectRatio", "none", 1, "chart"], ["rx", "3"], ["font-size", "9.5", "text-anchor", "middle", "fill", "var(--text-3)"], ["x1", "28", "stroke", "var(--border)", "stroke-dasharray", "3 3"], ["x", "0", "font-size", "9", "fill", "var(--text-3)"]], template: function BarChartComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275repeaterCreate(1, BarChartComponent_For_2_Template, 3, 3, "span", null, _forTrack1);
        \u0275\u0275elementEnd();
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(3, "svg", 1);
        \u0275\u0275repeaterCreate(4, BarChartComponent_For_5_Template, 3, 5, null, null, _forTrack2);
        \u0275\u0275repeaterCreate(6, BarChartComponent_For_7_Template, 3, 6, ":svg:rect", 2, \u0275\u0275repeaterTrackByIndex);
        \u0275\u0275repeaterCreate(8, BarChartComponent_For_9_Template, 2, 3, ":svg:text", 3, _forTrack3);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.series());
        \u0275\u0275advance(2);
        \u0275\u0275attribute("viewBox", "0 0 " + ctx.W + " " + ctx.H);
        \u0275\u0275advance();
        \u0275\u0275repeater(ctx.gridLines());
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.bars());
        \u0275\u0275advance(2);
        \u0275\u0275repeater(ctx.labels());
      }
    }, styles: ["\n\n[_nghost-%COMP%] {\n  display: block;\n}\n.chart[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 200px;\n  display: block;\n}\n.legend[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 14px;\n  font-size: 12px;\n  color: var(--text-2);\n  margin-bottom: 8px;\n}\n.legend[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  display: inline-block;\n  width: 10px;\n  height: 10px;\n  border-radius: 3px;\n  margin-right: 6px;\n  vertical-align: -1px;\n}\n/*# sourceMappingURL=charts.component-VXK34I5Z.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BarChartComponent, { className: "BarChartComponent", filePath: "src/app/shared/ui/charts.component.ts", lineNumber: 164 });
})();
var FunnelComponent = class _FunnelComponent {
  constructor() {
    this.data = input.required();
    this.rows = computed(() => {
      const d = this.data();
      const max = d[0]?.count || 1;
      return d.map((s, i) => __spreadProps(__spreadValues({}, s), { pct: s.count / max * 100, conv: i ? Math.round(s.count / (d[i - 1].count || 1) * 100) : 100 }));
    });
  }
  static {
    this.\u0275fac = function FunnelComponent_Factory(t) {
      return new (t || _FunnelComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FunnelComponent, selectors: [["sense-funnel"]], inputs: { data: [InputFlags.SignalBased, "data"] }, standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 2, vars: 0, consts: [[1, "row-f"], [1, "lbl"], [1, "bar-wrap"], [1, "bar"], [1, "conv", "faint"]], template: function FunnelComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275repeaterCreate(0, FunnelComponent_For_1_Template, 9, 7, "div", 0, _forTrack4);
      }
      if (rf & 2) {
        \u0275\u0275repeater(ctx.rows());
      }
    }, styles: ["\n\n[_nghost-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.row-f[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 90px 1fr 44px;\n  align-items: center;\n  gap: 10px;\n  font-size: 13px;\n}\n.lbl[_ngcontent-%COMP%] {\n  color: var(--text-2);\n}\n.bar-wrap[_ngcontent-%COMP%] {\n  background: var(--surface-3);\n  border-radius: 8px;\n  height: 28px;\n}\n.bar[_ngcontent-%COMP%] {\n  height: 100%;\n  border-radius: 8px;\n  background:\n    linear-gradient(\n      90deg,\n      var(--primary),\n      #7c6ff7);\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  padding-right: 10px;\n  color: #fff;\n  font-weight: 650;\n  font-size: 12px;\n  min-width: 34px;\n  transition: width 0.5s;\n}\n.conv[_ngcontent-%COMP%] {\n  text-align: right;\n  font-size: 12px;\n}\n/*# sourceMappingURL=charts.component-6NLTJ7UX.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FunnelComponent, { className: "FunnelComponent", filePath: "src/app/shared/ui/charts.component.ts", lineNumber: 223 });
})();

export {
  ScoreRingComponent,
  SparklineComponent,
  DonutComponent,
  BarChartComponent,
  FunnelComponent
};
//# sourceMappingURL=chunk-4CS72IVH.js.map
