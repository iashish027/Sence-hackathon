import {
  __spreadProps,
  __spreadValues,
  signal,
  ɵɵdefineInjectable
} from "./chunk-7TRY75ZQ.js";

// src/app/core/state/toast.service.ts
var ToastService = class _ToastService {
  constructor() {
    this.seq = 0;
    this.toasts = signal([]);
  }
  show(t, ttl = 5e3) {
    const toast = __spreadProps(__spreadValues({}, t), { id: ++this.seq });
    this.toasts.update((l) => [...l.slice(-3), toast]);
    setTimeout(() => this.dismiss(toast.id), ttl);
  }
  success(title, body) {
    this.show({ kind: "success", title, body, icon: "bi-check-circle-fill" });
  }
  error(title, body) {
    this.show({ kind: "error", title, body, icon: "bi-exclamation-octagon-fill" }, 7e3);
  }
  info(title, body) {
    this.show({ kind: "info", title, body, icon: "bi-info-circle-fill" });
  }
  dismiss(id) {
    this.toasts.update((l) => l.filter((t) => t.id !== id));
  }
  static {
    this.\u0275fac = function ToastService_Factory(t) {
      return new (t || _ToastService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ToastService, factory: _ToastService.\u0275fac, providedIn: "root" });
  }
};

export {
  ToastService
};
//# sourceMappingURL=chunk-2WDW2IRU.js.map
