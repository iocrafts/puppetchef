const OTPAuth = require("otpauth");
const common = require("../builtin/common.js");

jest.mock("../src/logger.js", () => ({
  logger: { debug: jest.fn(), error: jest.fn() },
}));

const SECRET = "JBSWY3DPEHPK3PXP";

describe("common.token", () => {
  const saved = process.env.PUPPETCHEF_TOTP_SECRET;

  afterEach(() => {
    if (saved === undefined) delete process.env.PUPPETCHEF_TOTP_SECRET;
    else process.env.PUPPETCHEF_TOTP_SECRET = saved;
  });

  test("generates a valid 6-digit code from the env secret", async () => {
    process.env.PUPPETCHEF_TOTP_SECRET = SECRET;
    const code = await common.token(null, { min_validity: 1 });
    expect(code).toMatch(/^\d{6}$/);
    const totp = new OTPAuth.TOTP({
      secret: OTPAuth.Secret.fromBase32(SECRET),
    });
    expect(totp.validate({ token: code, window: 1 })).not.toBeNull();
  });

  test("uses the secret parameter and honors digits", async () => {
    delete process.env.PUPPETCHEF_TOTP_SECRET;
    const code = await common.token(null, {
      secret: "JBSW Y3DP EHPK 3PXP",
      digits: 8,
      min_validity: 1,
    });
    expect(code).toMatch(/^\d{8}$/);
  });

  test("throws a clear error when no secret is configured", async () => {
    delete process.env.PUPPETCHEF_TOTP_SECRET;
    await expect(common.token(null, {})).rejects.toThrow(
      /PUPPETCHEF_TOTP_SECRET/,
    );
  });

  test("waits for the next period when the code is about to expire", async () => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date(29_000)); // 1s before the 30s boundary
    process.env.PUPPETCHEF_TOTP_SECRET = SECRET;
    const p = common.token(null, {});
    await jest.advanceTimersByTimeAsync(1_000);
    const code = await p;
    const totp = new OTPAuth.TOTP({
      secret: OTPAuth.Secret.fromBase32(SECRET),
    });
    expect(code).toBe(totp.generate({ timestamp: 30_000 }));
    jest.useRealTimers();
  });
});
