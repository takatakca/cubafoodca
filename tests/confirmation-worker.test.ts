import { test, expect } from "bun:test";
import { confirmationSender } from "../src/lib/confirmation-worker.server";

const from = "test@example.invalid";
const to = "Receipt@example.invalid";
const id = "dd448042-7910-4c82-827d-000000000001";
const success = { accepted: [to], rejected: [], response: "250 2.0.0 Queued" };
const fail = (error: unknown) => confirmationSender(from, async () => { throw error; })(to, id);

test("the simulated SMTP adapter keeps the event ID and a single recipient across attempts", async () => {
  const messages: unknown[] = [];
  const send = confirmationSender(from, async (mail) => {
    messages.push({ from: mail.from, to: mail.to, messageId: mail.messageId });
    if (messages.length === 1) throw Object.assign(new Error("Deferred"), {
      command: "DATA", responseCode: 451, response: "451-Try again\r\n451 4.3.0 Deferred",
    });
    return success;
  });
  expect(await send(to, id)).toBe("temporary");
  expect(await send(to, id)).toBe("accepted");
  const envelope = { from, to, messageId: "<" + id + "@cubafood.ca>" };
  expect(messages).toEqual([envelope, envelope]);
});

test("the SMTP adapter distinguishes explicit temporary and permanent refusals", async () => {
  for (const command of ["MAIL FROM", "RCPT TO", "DATA"]) {
    for (const responseCode of [400, 450, 499, 500, 550, 599]) {
      const result = await fail({ command, responseCode, response: responseCode + " Refused" });
      expect(result).toBe(responseCode < 500 ? "temporary" : "permanent");
    }
  }
});

test("timeouts, malformed replies and conflicting evidence do not authorize a retry", async () => {
  const error = { command: "DATA", responseCode: 451 };
  for (const failure of [null, new Error("reset"), { code: "ETIMEDOUT" },
    { command: "AUTH LOGIN", responseCode: 535 }, { command: "QUIT", responseCode: 500 },
    { ...error, responseCode: 250 }, { ...error, responseCode: "451" }, { ...error, responseCode: 451.1 },
    { ...error, response: "451-incomplete" }, { ...error, response: "451-Busy\r\n250 Success" },
    { ...error, response: "250 2.0.0 Queued" }, { ...error, accepted: [to] }, { ...error, pending: [to] },
    { ...error, rejected: [to, from] }]) {
    expect(await fail(failure)).toBe("uncertain");
  }
});

test("only a clear success for this mailbox records acceptance", async () => {
  for (const result of [null, {}, { accepted: [], rejected: [to] }, { ...success, accepted: [from] },
    { ...success, rejected: [from] }, { ...success, pending: [to] }, { ...success, accepted: [to, from] },
    { ...success, response: "550 rejected" }, { ...success, response: "2" }]) {
    expect(await confirmationSender(from, async () => result)(to, id)).toBe("uncertain");
  }
  const send = confirmationSender(from, async () => success);
  expect(await send("Receipt@EXAMPLE.invalid", id)).toBe("accepted");
  expect(await send("receipt@example.invalid", id)).toBe("uncertain");
});
