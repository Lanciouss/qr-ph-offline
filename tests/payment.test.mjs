import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createReceivingPayment, editPayment, readPayment } from "../src/payment.js";

// Synthetic payment details were entered into QR Ph Studio and decoded from its canvas.
const samples = JSON.parse(readFileSync(new URL("original-qr-fixtures.json", import.meta.url)));
const imported = readPayment(samples["image-open-import"]);
const fixed = readPayment(samples["raw-fixed-import"]);
const defaults = { amount: "", name: "", reference: null, keepInitiation: false, cardOnly: false };
const edit = (source, changes) => editPayment(source, { ...defaults, ...changes });
const labels = { name: "MiXeD Shop & Café", reference: "ORDER-125" };

test("keeps the original code until its payment details change", () => {
  assert.equal(edit(imported), samples["image-open-import"]);
  assert.equal(edit(fixed, { amount: "22.00" }), samples["raw-fixed-import"]);
});

test("matches the original's amount, recipient, reference, and initiation modes", () => {
  assert.equal(edit(imported, { amount: "125.75" }), samples["entered-fixed"]);
  assert.equal(edit(imported, { amount: "125.75", ...labels }), samples["name-reference-note"]);
  assert.equal(edit(imported, { amount: "125.75", ...labels, keepInitiation: true }), samples["preserve-mode"]);
  assert.equal(edit(imported, labels), samples["cleared-amount"]);
  assert.equal(edit(imported, { ...labels, reference: "" }), samples["cleared-reference"]);
  assert.equal(edit(imported, { ...labels, amount: "125.75", cardOnly: true }), samples["entered-fixed"]);
});

test("changes or removes an imported fixed amount without changing its other fields", () => {
  assert.equal(edit(fixed, { amount: "7.00" }), samples["changed-fixed-import"]);
  assert.equal(edit(fixed), samples["cleared-fixed-import"]);
});

test("creates the same manual bank QR for the supplied receiving details", () => {
  const receiving = createReceivingPayment({ bic: "GOTYPHM2XXX", account: "0000000000", city: "" });
  assert.equal(edit(receiving, { amount: "125.75", name: "SAMPLE SHOP" }), samples["manual-bank"]);
  assert.throws(() => createReceivingPayment({ bic: "INVALID", account: "0000000000", city: "" }), /routing code/);
  assert.throws(() => createReceivingPayment({ bic: "GOTYPHM2XXX", account: "", city: "" }), /account or mobile number/);
});
