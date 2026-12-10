import assert from "node:assert/strict";
import test from "node:test";
import { participantSubmission } from "../src/lib/participant-submission.ts";

function record(skills, roles) {
  return participantSubmission({ first_name: "  Test  ", skills, experience: "Huertos" },
    roles, "Cuba", "es", "cuba-participant", "/cuba");
}
test("preserve user-entered skills separately from one or more roles", () => {
  for (const roles of [[], ["farmer"], ["farmer", "driver"]]) {
    const row = record("  Riego y reparación de máquinas  ", roles);
    assert.equal(row.skills, "Riego y reparación de máquinas");
    assert.equal(row.first_name, "Test");
    assert.equal(row.participant_type, roles[0] ?? "cuba-participant");
    assert.equal(row.agricultural_experience, "Huertos");
    assert.deepEqual(row.contribution_types, roles);
  }
});
test("empty skills must not be inferred from a person's selected roles", () => {
  for (const skills of ["", "  ", undefined]) assert.equal(record(skills, ["farmer"]).skills, undefined);
});
