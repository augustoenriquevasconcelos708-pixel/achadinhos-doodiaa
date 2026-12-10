import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

/** Every storefront, funnel and checkout page; only the panel and sign-in stay out. */
const PRIVATE_PATH = /^\/(admin|auth|lovable)(\/|$)/;
export function FunnelTracker() {
  const pathname = useRouterState({ select: state => state.location.pathname });
  const enabled = !PRIVATE_PATH.test(pathname);
  useEffect(() => {
    if (!enabled || document.getElementById("vantra-funnel-tracker")) return;
    const script = document.createElement("script");
    script.id = "vantra-funnel-tracker";
    script.async = true;
    script.src = "https://vantratrack.com/tracker.js";
    script.dataset["project"] = "vp_c807ab5d80dc4996839753c96f3966dc609320b2";
    document.head.appendChild(script);
    // Removing the tag cannot undo third-party listeners. Private tracking uses full-page navigation.
    return () => { script.remove(); };
  }, [enabled]);
  return null;
}