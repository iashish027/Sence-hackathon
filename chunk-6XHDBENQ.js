import {
  ɵɵdefinePipe
} from "./chunk-7TRY75ZQ.js";

// src/app/core/api/api.contracts.ts
var SubmissionsApi = class {
};
var MailboxApi = class {
};
var NudgesApi = class {
};
var ActionsApi = class {
};
var AgentApi = class {
};
var TeamsApi = class {
};
var DashboardApi = class {
};
var SettingsApi = class {
};

// src/app/shared/markdown.ts
var esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function inline(s) {
  return esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
}
function renderMarkdown(src) {
  const lines = src.replace(/\r/g, "").split("\n");
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    const h = /^(#{1,4})\s+(.*)$/.exec(line);
    if (h) {
      const lvl = Math.min(h[1].length + 1, 4);
      out.push(`<h${lvl}>${inline(h[2])}</h${lvl}>`);
      i++;
      continue;
    }
    if (line.trim().startsWith("|")) {
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const cells = lines[i].trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
        if (!cells.every((c) => /^:?-{2,}:?$/.test(c) || c === ""))
          rows.push(cells);
        else if (rows.length === 0)
          rows.push([]);
        i++;
      }
      const [head, ...body] = rows;
      const hasHead = head && head.some((c) => c);
      out.push("<table>" + (hasHead ? `<thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead>` : "") + `<tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`);
      continue;
    }
    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i]))
        items.push(lines[i++].replace(/^\s*[-*]\s+/, ""));
      out.push(`<ul>${items.map((x) => `<li>${inline(x)}</li>`).join("")}</ul>`);
      continue;
    }
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i]))
        items.push(lines[i++].replace(/^\s*\d+\.\s+/, ""));
      out.push(`<ol>${items.map((x) => `<li>${inline(x)}</li>`).join("")}</ol>`);
      continue;
    }
    if (line.startsWith(">")) {
      const q = [];
      while (i < lines.length && lines[i].startsWith(">"))
        q.push(lines[i++].replace(/^>\s?/, ""));
      out.push(`<blockquote>${inline(q.join(" "))}</blockquote>`);
      continue;
    }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|\s*[-*]\s|\s*\d+\.\s|\||>)/.test(lines[i]))
      para.push(lines[i++]);
    if (!para.length)
      para.push(lines[i++]);
    out.push(`<p>${para.map(inline).join("<br>")}</p>`);
  }
  return out.join("");
}

// src/app/shared/pipes.ts
var AgoPipe = class _AgoPipe {
  transform(iso) {
    if (!iso)
      return "\u2014";
    const diff = Date.now() - new Date(iso).getTime();
    const future = diff < 0;
    const abs = Math.abs(diff);
    const m = Math.round(abs / 6e4);
    let s;
    if (m < 1)
      return "just now";
    if (m < 60)
      s = `${m}m`;
    else if (m < 60 * 24)
      s = `${Math.round(m / 60)}h`;
    else if (m < 60 * 24 * 30)
      s = `${Math.round(m / 1440)}d`;
    else
      return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
    return future ? `in ${s}` : `${s} ago`;
  }
  static {
    this.\u0275fac = function AgoPipe_Factory(t) {
      return new (t || _AgoPipe)();
    };
  }
  static {
    this.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "ago", type: _AgoPipe, pure: false, standalone: true });
  }
};
var MoneyPipe = class _MoneyPipe {
  transform(v, mode = "full") {
    if (v === void 0 || v === null || isNaN(v))
      return "\u2014";
    if (mode === "compact") {
      if (Math.abs(v) >= 1e9)
        return `$${(v / 1e9).toFixed(1)}B`;
      if (Math.abs(v) >= 1e6)
        return `$${(v / 1e6).toFixed(1)}M`;
      if (Math.abs(v) >= 1e3)
        return `$${Math.round(v / 1e3)}K`;
    }
    return "$" + Math.round(v).toLocaleString("en-US");
  }
  static {
    this.\u0275fac = function MoneyPipe_Factory(t) {
      return new (t || _MoneyPipe)();
    };
  }
  static {
    this.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "money", type: _MoneyPipe, pure: true, standalone: true });
  }
};
var HoursUntilPipe = class _HoursUntilPipe {
  transform(iso) {
    return Math.round((new Date(iso).getTime() - Date.now()) / 36e5);
  }
  static {
    this.\u0275fac = function HoursUntilPipe_Factory(t) {
      return new (t || _HoursUntilPipe)();
    };
  }
  static {
    this.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "hoursUntil", type: _HoursUntilPipe, pure: false, standalone: true });
  }
};
var MarkdownPipe = class _MarkdownPipe {
  transform(src) {
    return renderMarkdown(src ?? "");
  }
  static {
    this.\u0275fac = function MarkdownPipe_Factory(t) {
      return new (t || _MarkdownPipe)();
    };
  }
  static {
    this.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "md", type: _MarkdownPipe, pure: true, standalone: true });
  }
};
var PercentPipe = class _PercentPipe {
  transform(v, digits = 0) {
    if (v === void 0 || v === null)
      return "\u2014";
    return `${(v * 100).toFixed(digits)}%`;
  }
  static {
    this.\u0275fac = function PercentPipe_Factory(t) {
      return new (t || _PercentPipe)();
    };
  }
  static {
    this.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "pct", type: _PercentPipe, pure: true, standalone: true });
  }
};

export {
  SubmissionsApi,
  MailboxApi,
  NudgesApi,
  ActionsApi,
  AgentApi,
  TeamsApi,
  DashboardApi,
  SettingsApi,
  AgoPipe,
  MoneyPipe,
  MarkdownPipe,
  PercentPipe
};
//# sourceMappingURL=chunk-6XHDBENQ.js.map
