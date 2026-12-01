import {
  InputFlags,
  input,
  output,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-7TRY75ZQ.js";

// src/app/shared/ui/overlay.component.ts
var _c0 = ["*", [["", "modal-footer", ""]]];
var _c1 = ["*", "[modal-footer]"];
function ModalComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 3);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.subtitle());
  }
}
var _c2 = ["*"];
function DrawerComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275listener("click", function DrawerComponent_Conditional_0_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closed.emit());
    });
    \u0275\u0275elementEnd();
  }
}
var ModalComponent = class _ModalComponent {
  constructor() {
    this.title = input("");
    this.subtitle = input("");
    this.width = input(560);
    this.closed = output();
  }
  esc() {
    this.closed.emit();
  }
  static {
    this.\u0275fac = function ModalComponent_Factory(t) {
      return new (t || _ModalComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ModalComponent, selectors: [["sense-modal"]], hostBindings: function ModalComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown.escape", function ModalComponent_keydown_escape_HostBindingHandler() {
          return ctx.esc();
        }, false, \u0275\u0275resolveDocument);
      }
    }, inputs: { title: [InputFlags.SignalBased, "title"], subtitle: [InputFlags.SignalBased, "subtitle"], width: [InputFlags.SignalBased, "width"] }, outputs: { closed: "closed" }, standalone: true, features: [\u0275\u0275StandaloneFeature], ngContentSelectors: _c1, decls: 12, vars: 4, consts: [[1, "overlay", 3, "click"], ["role", "dialog", "aria-modal", "true", 1, "modal"], [1, "grow"], [1, "muted", "small", "mt-4"], ["aria-label", "Close", 1, "btn", "btn-ghost", "btn-icon", 3, "click"], [1, "bi", "bi-x-lg"], [1, "content"]], template: function ModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef(_c0);
        \u0275\u0275elementStart(0, "div", 0);
        \u0275\u0275listener("click", function ModalComponent_Template_div_click_0_listener() {
          return ctx.closed.emit();
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(1, "div", 1)(2, "header")(3, "div", 2)(4, "h2");
        \u0275\u0275text(5);
        \u0275\u0275elementEnd();
        \u0275\u0275template(6, ModalComponent_Conditional_6_Template, 2, 1, "p", 3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "button", 4);
        \u0275\u0275listener("click", function ModalComponent_Template_button_click_7_listener() {
          return ctx.closed.emit();
        });
        \u0275\u0275element(8, "i", 5);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "div", 6);
        \u0275\u0275projection(10);
        \u0275\u0275elementEnd();
        \u0275\u0275projection(11, 1);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275styleProp("width", ctx.width(), "px");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.title());
        \u0275\u0275advance();
        \u0275\u0275conditional(6, ctx.subtitle() ? 6 : -1);
      }
    }, styles: ["\n\n.modal[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  max-width: calc(100vw - 32px);\n  max-height: calc(100vh - 48px);\n  display: flex;\n  flex-direction: column;\n  background: var(--surface);\n  border-radius: var(--radius-lg);\n  box-shadow: var(--shadow-lg);\n  z-index: 1001;\n  animation: _ngcontent-%COMP%_modalIn 0.22s ease both;\n}\n@keyframes _ngcontent-%COMP%_modalIn {\n  from {\n    opacity: 0;\n    transform: translate(-50%, calc(-50% + 8px));\n  }\n  to {\n    opacity: 1;\n    transform: translate(-50%, -50%);\n  }\n}\nheader[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  padding: 18px 20px 12px;\n}\n.content[_ngcontent-%COMP%] {\n  padding: 4px 20px 20px;\n  overflow: auto;\n}\n/*# sourceMappingURL=overlay.component-LMA2ERBC.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ModalComponent, { className: "ModalComponent", filePath: "src/app/shared/ui/overlay.component.ts", lineNumber: 28 });
})();
var DrawerComponent = class _DrawerComponent {
  constructor() {
    this.width = input(460);
    this.backdrop = input(true);
    this.closed = output();
  }
  esc() {
    this.closed.emit();
  }
  static {
    this.\u0275fac = function DrawerComponent_Factory(t) {
      return new (t || _DrawerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DrawerComponent, selectors: [["sense-drawer"]], hostBindings: function DrawerComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown.escape", function DrawerComponent_keydown_escape_HostBindingHandler() {
          return ctx.esc();
        }, false, \u0275\u0275resolveDocument);
      }
    }, inputs: { width: [InputFlags.SignalBased, "width"], backdrop: [InputFlags.SignalBased, "backdrop"] }, outputs: { closed: "closed" }, standalone: true, features: [\u0275\u0275StandaloneFeature], ngContentSelectors: _c2, decls: 3, vars: 3, consts: [[1, "overlay"], [1, "drawer"], [1, "overlay", 3, "click"]], template: function DrawerComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275projectionDef();
        \u0275\u0275template(0, DrawerComponent_Conditional_0_Template, 1, 0, "div", 0);
        \u0275\u0275elementStart(1, "aside", 1);
        \u0275\u0275projection(2);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275conditional(0, ctx.backdrop() ? 0 : -1);
        \u0275\u0275advance();
        \u0275\u0275styleProp("width", ctx.width(), "px");
      }
    }, styles: ["\n\n.drawer[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  right: 0;\n  bottom: 0;\n  max-width: 100vw;\n  background: var(--surface);\n  border-left: 1px solid var(--border);\n  box-shadow: var(--shadow-lg);\n  z-index: 1001;\n  display: flex;\n  flex-direction: column;\n  animation: _ngcontent-%COMP%_slideIn 0.22s ease;\n}\n@keyframes _ngcontent-%COMP%_slideIn {\n  from {\n    transform: translateX(24px);\n    opacity: 0;\n  }\n  to {\n    transform: none;\n    opacity: 1;\n  }\n}\n/*# sourceMappingURL=overlay.component-E6FD6EEI.css.map */"], changeDetection: 0 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DrawerComponent, { className: "DrawerComponent", filePath: "src/app/shared/ui/overlay.component.ts", lineNumber: 53 });
})();

export {
  ModalComponent,
  DrawerComponent
};
//# sourceMappingURL=chunk-CSTGJDDW.js.map
