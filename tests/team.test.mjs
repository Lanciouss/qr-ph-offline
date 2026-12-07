import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { teamRequest } from "../api/team.js";
import { readPayment } from "../src/payment.js";

const fixtures = JSON.parse(readFileSync(new URL("./original-qr-fixtures.json", import.meta.url)));
const recipient = {
  id: "12345678-9012-1234-1234-123456789012",
  name: "Original Account",
  payload: fixtures["merchant-qr"],
};
const env = {
  QR_TEAM_MODE: "live",
  SUPABASE_URL: "https://team.example.invalid",
  SUPABASE_PUBLISHABLE_KEY: "publishable",
  SUPABASE_SECRET_KEY: "secret",
};

test("team actions require membership and enforce recipient approvals", async ({ mock }) => {
  let role = "staff";
  let active = true;
  const history = [];
  mock.method(globalThis, "fetch", async (url, options) => {
    const body = options.body && JSON.parse(options.body);
    const profile = { id: "12345678-9012-1234-1234-123456789034", email: "staff@example.invalid" };
    if (url.pathname === "/auth/v1/user") {
      assert.equal(options.headers.Authorization, "Bearer signed-in");
      return Response.json(profile);
    }
    assert.equal(options.headers.apikey, "secret");
    switch (url.pathname) {
      case "/rest/v1/team_members":
        return Response.json(role ? [{ role }] : []);
      case "/rest/v1/team_recipients":
        if (options.method === "PATCH") {
          active = body.active;
          return new Response(null, { status: 204 });
        }
        return Response.json(active ? [recipient] : []);
      case "/rest/v1/team_qr_history":
        history.push(body);
        return new Response(null, { status: 204 });
      default:
        assert.fail("Unexpected request to " + url.pathname);
    }
  });

  await assert.rejects(teamRequest("history", {}, null, {}), { status: 404 });
  await assert.rejects(teamRequest("history", {}, null, env), { status: 401 });
  await assert.rejects(teamRequest("approve", { payload: recipient.payload }, "signed-in", env), { status: 403 });
  await assert.rejects(teamRequest("generate", { id: recipient.id, amount: "1.234" }, "signed-in", env), { status: 400 });
  const result = await teamRequest("generate", {
    id: recipient.id, amount: "75.5", payload: fixtures["manual-bank"],
  }, "signed-in", env);
  const issued = readPayment(result.payload);
  const original = readPayment(recipient.payload);
  assert.equal(issued.fields.get("27"), original.fields.get("27"));
  assert.equal(issued.fields.get("59"), original.fields.get("59"));
  assert.equal(issued.fields.get("54"), "75.50");
  assert.equal(history[0].amount, "75.50");
  assert.equal(history[0].issuer, "staff@example.invalid");
  assert.equal("payload" in history[0], false);

  role = "admin";
  await teamRequest("disable", { id: recipient.id }, "signed-in", env);
  await assert.rejects(teamRequest("generate", { id: recipient.id, amount: "" }, "signed-in", env), { status: 404 });
  assert.equal(history.length, 1);
  role = null;
  await assert.rejects(teamRequest("recipients", {}, "signed-in", env), { status: 403 });
});
