import { testSupabaseClient } from "@/test/supabase-mock";
import { test, expect } from "vitest";
import { snapshotTrackingProvider } from "./pix-confirm.server";
import { trackingEmailAction } from "./tracking-email-providers";

test("a paid order keeps the tracking platform active at confirmation, so Trackr BR receives it", async () => {
  const writes: { table: string; value: Record<string, unknown>; filters: unknown[][] }[] = [];
  const client = {
    from(table: string) {
      const filters: unknown[][] = [];
      const chain = {
        select: () => chain,
        eq: (...args: unknown[]) => { filters.push(["eq", ...args]); return chain; },
        maybeSingle: async () => ({ data: { active_provider: "trackr" }, error: null }),
        update: (value: Record<string, unknown>) => { writes.push({ table, value, filters }); return chain; },
        is: async (...args: unknown[]) => { filters.push(["is", ...args]); return { error: null }; },
      };
      return chain;
    },
  };
  await snapshotTrackingProvider(testSupabaseClient(client), "order-1");
  expect(writes).toEqual([{ table: "pix_orders", value: { tracking_email_provider: "trackr" }, filters: [["eq", "id", "order-1"], ["is", "tracking_email_provider", null]] }]);
  expect(trackingEmailAction("trackr", true)).toBe("trackr");
  expect(trackingEmailAction(null, true)).toBeNull();
});
