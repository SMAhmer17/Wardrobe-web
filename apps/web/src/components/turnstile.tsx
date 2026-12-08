"use client";

import * as React from "react";
import Script from "next/script";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        }
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export type TurnstileHandle = {
  reset: () => void;
};

export const Turnstile = React.forwardRef<
  TurnstileHandle,
  { onVerify: (token: string) => void }
>(function Turnstile({ onVerify }, ref) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const widgetId = React.useRef<string | null>(null);
  const [scriptLoaded, setScriptLoaded] = React.useState(false);

  const renderWidget = React.useCallback(() => {
    if (!containerRef.current || !window.turnstile || !SITE_KEY) return;
    widgetId.current = window.turnstile.render(containerRef.current, {
      sitekey: SITE_KEY,
      callback: onVerify,
      "expired-callback": () => onVerify(""),
      "error-callback": () => onVerify(""),
    });
  }, [onVerify]);

  React.useEffect(() => {
    if (scriptLoaded) renderWidget();
  }, [scriptLoaded, renderWidget]);

  React.useImperativeHandle(ref, () => ({
    reset: () => {
      if (widgetId.current && window.turnstile) {
        window.turnstile.reset(widgetId.current);
      }
    },
  }));

  if (!SITE_KEY) {
    // Not configured — fail open in local dev rather than blocking every
    // form; production deploys should always set this env var.
    return null;
  }

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js"
        async
        defer
        onReady={() => setScriptLoaded(true)}
      />
      <div ref={containerRef} />
    </>
  );
});
