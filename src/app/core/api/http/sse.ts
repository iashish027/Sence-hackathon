import { Observable } from 'rxjs';

/**
 * Minimal Server-Sent-Events client built on fetch() so it supports POST bodies
 * and Authorization headers (EventSource supports neither).
 *
 * Expected wire format from the backend:
 *   event: <ignored>\n
 *   data: {"type":"token","text":"Hello"}\n\n
 */
export function sseStream<T>(url: string, init: { method?: string; body?: unknown; headers?: Record<string, string> } = {}): Observable<T> {
  return new Observable<T>((subscriber) => {
    const controller = new AbortController();

    (async () => {
      try {
        const res = await fetch(url, {
          method: init.method ?? 'GET',
          headers: { Accept: 'text/event-stream', 'Content-Type': 'application/json', ...init.headers },
          body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
          signal: controller.signal,
        });
        if (!res.ok || !res.body) throw new Error(`SSE request failed: ${res.status}`);

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          let idx: number;
          while ((idx = buffer.indexOf('\n\n')) >= 0) {
            const frame = buffer.slice(0, idx);
            buffer = buffer.slice(idx + 2);
            const data = frame
              .split('\n')
              .filter((l) => l.startsWith('data:'))
              .map((l) => l.slice(5).trim())
              .join('\n');
            if (data && data !== '[DONE]') subscriber.next(JSON.parse(data) as T);
          }
        }
        subscriber.complete();
      } catch (err) {
        if (!controller.signal.aborted) subscriber.error(err);
      }
    })();

    return () => controller.abort();
  });
}
