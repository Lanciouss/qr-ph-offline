import { editPayment, normalizeAmount, readPayment } from "./payment.js";

export function paymentAmount(value) {
  if (typeof value !== "string") throw new Error("Enter a valid peso amount.");
  return normalizeAmount(value);
}

export function generateTeamPayment(recipient, amount) {
  const source = readPayment(recipient.payload);
  const payload = editPayment(source, {
    amount: paymentAmount(amount),
    name: "",
    reference: null,
    keepInitiation: false,
    cardOnly: true,
  });
  return { payload, network: source.network };
}
