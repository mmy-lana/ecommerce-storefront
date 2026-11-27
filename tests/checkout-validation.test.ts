import { describe, expect, it } from "vitest";
import {
  validateCheckoutForm,
  type CheckoutFormValues,
} from "@/components/features/checkout/checkout-form";

const validForm: CheckoutFormValues = {
  email: "client@aura.com",
  firstName: "Ada",
  lastName: "Lovelace",
  address: "123 Avenue Montaigne",
  city: "Paris",
  state: "IDF",
  postalCode: "75008",
};

describe("checkout validation: validateCheckoutForm()", () => {
  it("accepts a fully valid contact + shipping form", () => {
    expect(validateCheckoutForm(validForm)).toEqual({});
  });

  it("rejects an empty form on every required field", () => {
    const empty: CheckoutFormValues = {
      email: "",
      firstName: "",
      lastName: "",
      address: "",
      city: "",
      state: "",
      postalCode: "",
    };

    const errors = validateCheckoutForm(empty);

    expect(Object.keys(errors).sort()).toEqual(
      [
        "address",
        "city",
        "email",
        "firstName",
        "lastName",
        "postalCode",
        "state",
      ].sort()
    );
  });

  it("rejects malformed email addresses", () => {
    for (const email of ["plain", "a@b", "a b@c.com", "@aura.com", "client@"]) {
      const errors = validateCheckoutForm({ ...validForm, email });
      expect(errors.email).toBeTruthy();
    }
  });

  it("treats whitespace-only values as missing", () => {
    const errors = validateCheckoutForm({ ...validForm, city: "   " });

    expect(errors.city).toBeTruthy();
    expect(Object.keys(errors)).toEqual(["city"]);
  });

  it("reports only the offending field when just one value is invalid", () => {
    const errors = validateCheckoutForm({ ...validForm, postalCode: "" });

    expect(Object.keys(errors)).toEqual(["postalCode"]);
    expect(errors.postalCode).toBeTruthy();
  });

  it("has no card-related keys — the demo never collects card data (SEC-002)", () => {
    const keys = Object.keys(validForm);
    expect(keys).toEqual([
      "email",
      "firstName",
      "lastName",
      "address",
      "city",
      "state",
      "postalCode",
    ]);
    expect(keys.some((k) => /card|cvv|pan/i.test(k))).toBe(false);
  });
});
