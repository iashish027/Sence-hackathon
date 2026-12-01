import {
  ToastService
} from "./chunk-2WDW2IRU.js";
import {
  ActionsApi
} from "./chunk-6XHDBENQ.js";
import {
  computed,
  inject,
  signal,
  tap,
  ɵɵdefineInjectable
} from "./chunk-7TRY75ZQ.js";

// src/app/core/state/approvals.store.ts
var KIND_LABEL = {
  quote: "Quote",
  referral_note: "Referral note",
  decline_letter: "Decline letter",
  broker_email: "Broker email",
  info_request: "Info request",
  status_update: "Status update"
};
var ApprovalsStore = class _ApprovalsStore {
  constructor() {
    this.api = inject(ActionsApi);
    this.toast = inject(ToastService);
    this.actions = signal([]);
    this.loading = signal(true);
    this.busyId = signal(null);
    this.pending = computed(() => this.actions().filter((a) => a.status === "pending"));
    this.pendingCount = computed(() => this.pending().length);
    this.kindLabel = KIND_LABEL;
  }
  refresh() {
    this.api.list().subscribe((list) => {
      this.actions.set(list);
      this.loading.set(false);
    });
  }
  byId(id) {
    return this.actions().find((a) => a.id === id);
  }
  /** Register an action produced elsewhere (e.g. streamed from the agent). */
  upsert(action) {
    this.actions.update((l) => [action, ...l.filter((a) => a.id !== action.id)]);
  }
  request(kind, submissionId, origin = "web") {
    return this.api.request(kind, submissionId, origin).pipe(tap((a) => this.upsert(a)));
  }
  approve(id) {
    this.busyId.set(id);
    this.api.approve(id).subscribe({
      next: (a) => {
        this.upsert(a);
        this.busyId.set(null);
        this.toast.success(`${KIND_LABEL[a.kind]} approved & sent`, a.effect);
      },
      error: () => {
        this.busyId.set(null);
        this.toast.error("Approval failed", "Nothing was sent. Please retry.");
      }
    });
  }
  reject(id, reason) {
    this.busyId.set(id);
    this.api.reject(id, reason).subscribe((a) => {
      this.upsert(a);
      this.busyId.set(null);
      this.toast.info("Draft rejected", "Sense will learn from this decision.");
    });
  }
  saveDraft(id, draft) {
    this.api.updateDraft(id, draft).subscribe((a) => {
      this.upsert(a);
      this.toast.success("Draft updated");
    });
  }
  static {
    this.\u0275fac = function ApprovalsStore_Factory(t) {
      return new (t || _ApprovalsStore)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ApprovalsStore, factory: _ApprovalsStore.\u0275fac, providedIn: "root" });
  }
};

export {
  ApprovalsStore
};
//# sourceMappingURL=chunk-CUOWKMJZ.js.map
