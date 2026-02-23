export function initErrorLogger(): void {
  const sendRuntimeError = (error: string) => {
    window.parent?.document?.dispatchEvent(
      new CustomEvent("NEXT_RUNTIME_ERROR", {
        detail: {
          error,
          timestamp: Date.now(),
        },
      }),
    );
  };

  window.onerror = function (msg, url, lineNo, colNo, error) {
    const payload = error?.stack;
    if (payload) {
      console.log("runtime error=======>", payload);
      sendRuntimeError(payload);
    }
  };

  window.addEventListener("unhandledrejection", (event) => {
    const err = event.reason;
    const payload = err?.stack;
    if (payload) {
      console.log("unhandledrejection error=======>", payload);
      sendRuntimeError(payload);
    }
  });

  const origError = console.error;

  console.error = (...args) => {
    try {
      let payload = "";

      for (const arg of args) {
        if (arg instanceof Error) {
          payload += arg.stack || arg.message;
        } else if (typeof arg === "object") {
          try {
            payload += JSON.stringify(arg);
          } catch {
            payload += String(arg);
          }
        } else {
          payload += String(arg);
        }

        payload += " ";
      }

      if (payload) {
        console.log("hidration error======>", payload.trim());
        sendRuntimeError(payload.trim());
      }
    } catch {}

    origError(...args);
  };
}
