const OTPAuth = require("otpauth");
const { logger } = require("../src/logger.js");

const locator = async (page, data = {}) => {
  return await page.locator(data.selector).setTimeout(data.timeout || 30000);
};

module.exports = {
  select: async (page, data = {}) => {
    // page.on('console', msg => console.log('Browser log:', msg.text()));
    // console.log(data)
    const elem = await locator(page, data);
    try {
      return await elem.map((e) => e.innerText).wait();
    } catch (error) {
      logger.error("Error while processing elements (ignoring):", error);
    }
  },

  click: async (page, data = {}) => {
    const elem = await locator(page, data);
    await elem.click();
  },

  fill_out: async (page, data = {}) => {
    const elem = await locator(page, data);
    await elem.fill(data.data);
  },

  wait: async (page, data = {}) => {
    const waitTime = parseInt(data.value, 10);
    await new Promise((r) => setTimeout(r, waitTime));
  },

  pollingFor: async (page, data = {}) => {
    logger.debug(`Polling for ${data.selector} to contain ${data.text}`);
    return await page.waitForFunction(
      (data) => {
        const element = document.querySelector(data.selector);
        return element ? element.innerText.includes(data.text) : false;
      },
      { polling: 1000 }, // Poll every second for better logging visibility
      data,
    );
  },

  token: async (page, data = {}) => {
    const secret = data.secret || process.env.PUPPETCHEF_TOTP_SECRET;
    if (!secret) {
      throw new Error(
        "TOTP secret missing: set PUPPETCHEF_TOTP_SECRET or pass 'secret'",
      );
    }
    const totp = new OTPAuth.TOTP({
      secret: OTPAuth.Secret.fromBase32(String(secret).replace(/\s+/g, "")),
      digits: parseInt(data.digits, 10) || 6,
      period: parseInt(data.period, 10) || 30,
      algorithm: data.algorithm || "SHA1",
    });
    // Avoid returning a code that expires before it can be submitted
    const minValidity = parseInt(data.min_validity, 10) || 3000;
    const remaining = totp.remaining();
    if (remaining < minValidity) {
      logger.debug(`Token about to expire, waiting ${remaining}ms`);
      await new Promise((r) => setTimeout(r, remaining));
    }
    logger.debug("Token generated");
    return totp.generate();
  },

  debug: async (page, data = {}) => console.log(data.format),
};
