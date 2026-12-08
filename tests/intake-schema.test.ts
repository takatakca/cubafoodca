import { describe, expect, test } from "bun:test";
import { intakeSchemas } from "../src/lib/intake-schema.server";

describe("intake validation", () => {
  test("all five forms reject unknown fields", () => {
    for (const schema of Object.values(intakeSchemas)) {
      expect(schema.safeParse({ unexpected: true }).success).toBe(false);
    }
  });
  test("newsletter rejects invalid email and unexpected fields", () => {
    expect(intakeSchemas.newsletter_subscribers.safeParse({email:"invalid",source_page:"home"}).success).toBe(false);
    expect(intakeSchemas.newsletter_subscribers.safeParse({email:"test@example.invalid",source_page:"home",admin:true}).success).toBe(false);
    expect(intakeSchemas.newsletter_subscribers.safeParse({email:"test@example.invalid",source_page:"home"}).success).toBe(true);
  });
  test("participant rejects oversized input", () => {
    expect(intakeSchemas.participants.safeParse({first_name:"a".repeat(251),source_page:"home"}).success).toBe(false);
  });
});
