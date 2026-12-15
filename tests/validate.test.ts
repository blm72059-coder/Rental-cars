import { test } from "node:test";
import assert from "node:assert/strict";
import { isValidEmail, isValidFlight, isValidPhone, parseDateTime, validateBooking, type BookingInput } from "../lib/validate.ts";

const base: BookingInput = {
  pickupPlace: "airport",
  returnPlace: "airport",
  pickupDate: "2027-03-10",
  pickupTime: "10:00",
  returnDate: "2027-03-14",
  returnTime: "10:00",
  car: "car-1",
  extras: {},
  name: "Sarah Jones",
  phone: "+44 7700 900123",
  email: "sarah@example.co.uk",
  flight: "FR1234",
  message: "",
  lang: "en",
  src: "AIRPORT",
};
const opts = { minPickup: parseDateTime("2027-01-01", "00:00")!, placeIds: ["airport", "taghazout"], carSlugs: ["car-1"] };

test("a correct booking has no errors", () => {
  assert.deepEqual(validateBooking(base, opts), {});
});

test("dates: past pick-up, return before pick-up, bad dates", () => {
  assert.ok(validateBooking({ ...base, pickupDate: "2026-12-01" }, opts).pickupDate);
  assert.ok(validateBooking({ ...base, returnDate: "2027-03-09" }, opts).returnDate);
  assert.ok(validateBooking({ ...base, returnDate: "2027-03-10", returnTime: "10:00" }, opts).returnDate);
  assert.ok(validateBooking({ ...base, pickupDate: "2027-02-30" }, opts).pickupDate);
  assert.ok(validateBooking({ ...base, pickupTime: "25:00" }, opts).pickupDate);
});

test("unknown place or car", () => {
  assert.ok(validateBooking({ ...base, pickupPlace: "paris" }, opts).pickupPlace);
  assert.ok(validateBooking({ ...base, car: "ferrari" }, opts).car);
  assert.equal(validateBooking({ ...base, car: "" }, { ...opts, step: 1 }).car, undefined);
});

test("phone numbers", () => {
  for (const ok of ["+44 7700 900123", "+212 6 61 23 45 67", "0661234567", "0033 6 12 34 56 78", "+1 (415) 555-0100"]) assert.ok(isValidPhone(ok), ok);
  for (const bad of ["", "123", "hello", "+44 77", "06 61"]) assert.equal(isValidPhone(bad), false, bad);
});

test("emails", () => {
  for (const ok of ["a@b.co", "first.last@example.co.uk", "name+tag@mail.fr"]) assert.ok(isValidEmail(ok), ok);
  for (const bad of ["", "a@b", "a@b.", "name@", "@example.com", "a b@c.com"]) assert.equal(isValidEmail(bad), false, bad);
});

test("flight numbers are optional but checked", () => {
  for (const ok of ["", "FR1234", "at 1234", "U22345", "TOM123"]) assert.ok(isValidFlight(ok), ok);
  for (const bad of ["1", "FLIGHT", "F1", "FR-1234-XYZ"]) assert.equal(isValidFlight(bad), false, bad);
});

test("contact fields are only checked on step 3", () => {
  const e = validateBooking({ ...base, name: "", phone: "", email: "" }, { ...opts, step: 2 });
  assert.deepEqual(e, {});
  const e3 = validateBooking({ ...base, name: "", phone: "", email: "" }, opts);
  assert.ok(e3.name && e3.phone && e3.email);
});

test("minimum rental length (3 days)", () => {
  const o = { ...opts, minDays: 3 };
  assert.equal(validateBooking({ ...base, returnDate: "2027-03-13", returnTime: "10:00" }, o).duration, undefined, "exactly 3 days is fine");
  assert.ok(validateBooking({ ...base, returnDate: "2027-03-12", returnTime: "10:00" }, o).duration, "2 days is too short");
  assert.equal(validateBooking({ ...base, returnDate: "2027-03-13", returnTime: "09:30" }, o).duration, undefined, "2 days 23.5 hours is billed as 3 days");
  assert.ok(validateBooking({ ...base, returnDate: "2027-03-12", returnTime: "09:00" }, o).duration, "1 day 23 hours is billed as 2 days");
  assert.equal(validateBooking({ ...base, returnDate: "2027-03-13", returnTime: "11:00" }, o).duration, undefined);
});

test("return-only places (one-way) are refused for pick-up", () => {
  const o = { ...opts, returnPlaceIds: ["airport", "taghazout", "marrakech"] };
  assert.equal(validateBooking({ ...base, returnPlace: "marrakech" }, o).returnPlace, undefined);
  assert.ok(validateBooking({ ...base, pickupPlace: "marrakech" }, o).pickupPlace);
});
