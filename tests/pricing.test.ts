import { test } from "node:test";
import assert from "node:assert/strict";
import { quote, rentalDays } from "../lib/pricing.ts";

const d = (s: string) => new Date(s);

test("rental days: every started 24 hours counts", () => {
  assert.equal(rentalDays(d("2027-01-10T10:00Z"), d("2027-01-13T10:00Z")), 3);
  assert.equal(rentalDays(d("2027-01-10T10:00Z"), d("2027-01-13T10:30Z")), 4);
  assert.equal(rentalDays(d("2027-01-10T10:00Z"), d("2027-01-10T12:00Z")), 1);
  assert.equal(rentalDays(d("2027-01-10T10:00Z"), d("2027-01-10T10:00Z")), 0);
  assert.equal(rentalDays(d("2027-01-13T10:00Z"), d("2027-01-10T10:00Z")), 0);
});

test("total = days x price + extras + delivery; deposit apart", () => {
  const q = quote({
    pricePerDay: 30,
    deposit: 500,
    days: 7,
    extras: [
      { id: "child-seat", price: 3, per: "day", quantity: 2 }, // 3 x 2 x 7 = 42
      { id: "surf-rack", price: 15, per: "rental", quantity: 1 }, // 15
      { id: "second-driver", price: 10, per: "rental", quantity: 0 }, // not chosen
    ],
    pickupFee: 10,
    returnFee: 20,
    noDeposit: false,
  });
  assert.equal(q.carTotal, 210);
  assert.equal(q.extrasTotal, 57);
  assert.equal(q.deliveryTotal, 30);
  assert.equal(q.total, 297);
  assert.equal(q.deposit, 500);
  assert.equal(q.complete, true);
});

test("no-deposit supplement sets the deposit to 0 and adds its price per day", () => {
  const q = quote({ pricePerDay: 25, deposit: 400, days: 2, extras: [], pickupFee: 0, returnFee: 0, noDeposit: true, noDepositPerDay: 5 });
  assert.equal(q.deposit, 0);
  assert.equal(q.total, 60);
  const unknown = quote({ pricePerDay: 25, deposit: 400, days: 2, extras: [], pickupFee: 0, returnFee: 0, noDeposit: true, noDepositPerDay: null });
  assert.equal(unknown.total, null);
});

test("a missing price makes the total unknown, never a wrong number", () => {
  const q = quote({ pricePerDay: null, deposit: null, days: 3, extras: [], pickupFee: 0, returnFee: 0, noDeposit: false });
  assert.equal(q.total, null);
  assert.equal(q.complete, false);
  const q2 = quote({ pricePerDay: 20, deposit: 0, days: 3, extras: [{ id: "x", price: null, per: "day", quantity: 1 }], pickupFee: 0, returnFee: 0, noDeposit: false });
  assert.equal(q2.total, null);
  const q3 = quote({ pricePerDay: 20, deposit: 0, days: 3, extras: [], pickupFee: null, returnFee: 0, noDeposit: false });
  assert.equal(q3.total, null);
});

test("an unchosen extra with no price does not block the total", () => {
  const q = quote({ pricePerDay: 20, deposit: 0, days: 3, extras: [{ id: "x", price: null, per: "day", quantity: 0 }], pickupFee: 0, returnFee: 0, noDeposit: false });
  assert.equal(q.total, 60);
});

test("decimals are rounded to cents", () => {
  const q = quote({ pricePerDay: 19.99, deposit: 0, days: 3, extras: [], pickupFee: 0.1, returnFee: 0.2, noDeposit: false });
  assert.equal(q.total, 60.27);
});
