"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    $crisp?: unknown[];
    CRISP_WEBSITE_ID?: string;
  }
}

type CrispIdentifyProps = {
  email?: string;
  name?: string;
  postoId?: string;
};

export function CrispIdentify({ email, name, postoId }: CrispIdentifyProps) {
  useEffect(() => {
    if (!email && !name) return;

    let cancelled = false;
    let attempts = 0;

    function push() {
      if (cancelled) return;
      if (typeof window === "undefined") return;
      if (!window.$crisp) {
        if (attempts++ < 20) setTimeout(push, 250);
        return;
      }
      if (email) window.$crisp.push(["set", "user:email", [email]]);
      if (name) window.$crisp.push(["set", "user:nickname", [name]]);
      if (postoId) {
        window.$crisp.push([
          "set",
          "session:data",
          [[["posto_id", postoId], ["app", "posto-web"]]],
        ]);
      }
    }

    push();
    return () => {
      cancelled = true;
    };
  }, [email, name, postoId]);

  return null;
}
