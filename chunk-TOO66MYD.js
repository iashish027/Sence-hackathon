import {
  ToastService
} from "./chunk-2WDW2IRU.js";
import {
  NudgesApi
} from "./chunk-6XHDBENQ.js";
import {
  DestroyRef,
  Observable,
  __spreadProps,
  __spreadValues,
  assertInInjectionContext,
  computed,
  inject,
  signal,
  takeUntil,
  ɵɵdefineInjectable
} from "./chunk-7TRY75ZQ.js";

// node_modules/@angular/core/fesm2022/rxjs-interop.mjs
function takeUntilDestroyed(destroyRef) {
  if (!destroyRef) {
    assertInInjectionContext(takeUntilDestroyed);
    destroyRef = inject(DestroyRef);
  }
  const destroyed$ = new Observable((observer) => {
    const unregisterFn = destroyRef.onDestroy(observer.next.bind(observer));
    return unregisterFn;
  });
  return (source) => {
    return source.pipe(takeUntil(destroyed$));
  };
}

// src/app/core/state/nudge-center.store.ts
var NudgeCenterStore = class _NudgeCenterStore {
  constructor() {
    this.api = inject(NudgesApi);
    this.toast = inject(ToastService);
    this.destroyRef = inject(DestroyRef);
    this.started = false;
    this.nudges = signal([]);
    this.loading = signal(true);
    this.unreadCount = computed(() => this.nudges().filter((n) => !n.read).length);
  }
  start() {
    if (this.started)
      return;
    this.started = true;
    this.refresh();
    this.api.stream().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((n) => {
      this.nudges.update((list) => [n, ...list.filter((x) => x.id !== n.id)]);
      this.toast.show({
        kind: "nudge",
        title: n.title,
        body: n.body,
        icon: ICONS[n.type] ?? "bi-bell",
        route: n.submissionId ? `/app/submissions/${n.submissionId}` : "/app/nudges",
        channel: n.deliveredVia.includes("teams") ? "teams" : n.deliveredVia.includes("outlook") ? "outlook" : "web"
      }, 8e3);
    });
  }
  refresh() {
    this.api.list().subscribe((list) => {
      this.nudges.set(list);
      this.loading.set(false);
    });
  }
  markRead(id) {
    this.nudges.update((l) => l.map((n) => n.id === id ? __spreadProps(__spreadValues({}, n), { read: true }) : n));
    this.api.markRead(id).subscribe();
  }
  markAllRead() {
    this.nudges.update((l) => l.map((n) => __spreadProps(__spreadValues({}, n), { read: true })));
    this.api.markAllRead().subscribe();
  }
  static {
    this.\u0275fac = function NudgeCenterStore_Factory(t) {
      return new (t || _NudgeCenterStore)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _NudgeCenterStore, factory: _NudgeCenterStore.\u0275fac, providedIn: "root" });
  }
};
var ICONS = {
  sla_breach: "bi-alarm-fill",
  sla_risk: "bi-hourglass-split",
  pending_referral: "bi-person-up",
  broker_follow_up: "bi-reply-fill",
  renewal_reminder: "bi-arrow-repeat",
  status_change: "bi-check2-circle",
  new_submission: "bi-envelope-paper-fill",
  approval_needed: "bi-shield-check"
};

export {
  NudgeCenterStore,
  ICONS
};
/*! Bundled license information:

@angular/core/fesm2022/rxjs-interop.mjs:
  (**
   * @license Angular v17.3.12
   * (c) 2010-2024 Google LLC. https://angular.io/
   * License: MIT
   *)
*/
//# sourceMappingURL=chunk-TOO66MYD.js.map
