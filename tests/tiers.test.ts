import { test } from "node:test";
import assert from "node:assert/strict";
import { quote, seasonPercent, tierPrice, withPercent } from "../lib/pricing.ts";
import { cars } from "../data/cars.ts";
import { extras } from "../data/extras.ts";
import { places, chargeReturnFee } from "../data/places.ts";

const tiers = [
  { fromDays: 3, price: 330 },
  { fromDays: 7, price: 300 },
  { fromDays: 30, price: 280 },
];

test("daily price follows the rental length", () => {
  assert.equal(tierPrice(tiers, 3), 330);
  assert.equal(tierPrice(tiers, 6), 330);
  assert.equal(tierPrice(tiers, 7), 300);
  assert.equal(tierPrice(tiers, 29), 300);
  assert.equal(tierPrice(tiers, 30), 280);
  assert.equal(tierPrice(tiers, 90), 280);
  assert.equal(tierPrice(tiers, 1), 330, "shorter than the first tier uses the first tier");
  assert.equal(tierPrice([{ fromDays: 3, price: null }], 5), null);
});

test("season increase, including a season across the new year", () => {
  const seasons = [
    { from: "07-01", to: "08-31", increasePercent: 20 },
    { from: "12-20", to: "01-05", increasePercent: 10 },
  ];
  assert.equal(seasonPercent(seasons, "2027-07-15"), 20);
  assert.equal(seasonPercent(seasons, "2027-06-30"), 0);
  assert.equal(seasonPercent(seasons, "2027-12-25"), 10);
  assert.equal(seasonPercent(seasons, "2028-01-03"), 10);
  assert.equal(seasonPercent([], "2027-07-15"), 0);
  assert.equal(withPercent(300, 20), 360);
  assert.equal(withPercent(null, 20), null);
});

// Real data from /data: the totals the booking form shows for 3, 7 and 30 days.
function total(slug: string, days: number, opts: { extras?: Record<string, number>; pickup?: string; ret?: string } = {}) {
  const car = cars.find((c) => c.slug === slug)!;
  const pickup = places.find((p) => p.id === (opts.pickup ?? "airport"))!;
  const ret = places.find((p) => p.id === (opts.ret ?? "airport"))!;
  return quote({
    pricePerDay: tierPrice(car.priceTiers, days),
    deposit: car.deposit,
    days,
    extras: extras.filter((e) => e.price !== null).map((e) => ({ id: e.id, price: e.price, per: e.per, quantity: opts.extras?.[e.id] ?? 0 })),
    pickupFee: pickup.fee,
    returnFee: chargeReturnFee ? ret.fee : 0,
    noDeposit: false,
    noDepositPerDay: car.noDepositPerDay,
  });
}

test("real prices: every car, 3 / 7 / 30 days", () => {
  for (const car of cars) {
    assert.equal(total(car.slug, 3).total, 990, `${car.slug} 3 days = 3 x 330`);
    assert.equal(total(car.slug, 7).total, 2100, `${car.slug} 7 days = 7 x 300`);
    assert.equal(total(car.slug, 30).total, 8400, `${car.slug} 30 days = 30 x 280`);
  }
});

test("real prices: extras and one-way returns", () => {
  // 7 days Logan + 1 child seat (50/day) + second driver (50/day) = 2100 + 350 + 350
  assert.equal(total("dacia-logan-diesel-manual", 7, { extras: { "child-seat": 1, "second-driver": 1 } }).total, 2800);
  // 3 days Sandero, Taghazout pick-up (free), return in Marrakech (900) = 990 + 900
  assert.equal(total("dacia-sandero-stepway", 3, { pickup: "taghazout", ret: "marrakech" }).total, 1890);
  // 30 days Clio, airport to Casablanca (1400) = 8400 + 1400
  assert.equal(total("renault-clio-5", 30, { ret: "casablanca" }).total, 9800);
  // 3 days automatic Logan, 2 child seats = 990 + 2 x 50 x 3
  assert.equal(total("dacia-logan-automatic", 3, { extras: { "child-seat": 2 } }).total, 1290);
});

test("real deposits: none on the two Logans and the Sandero, unknown on the others", () => {
  assert.equal(total("dacia-logan-diesel-manual", 3).deposit, 0);
  assert.equal(total("dacia-logan-automatic", 3).deposit, 0);
  assert.equal(total("dacia-sandero-stepway", 3).deposit, 0);
  assert.equal(total("peugeot-208-style", 3).deposit, null);
  assert.equal(total("renault-clio-5", 3).deposit, null);
});
