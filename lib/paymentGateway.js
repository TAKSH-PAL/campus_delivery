import PayU from "payu-websdk";

export function getPayUClient() {
  const key = process.env.PAYU_KEY;
  const salt = process.env.PAYU_SALT;

  if (!key || !salt) {
    throw new Error("PAYU_KEY or PAYU_SALT is missing");
  }

  return new PayU(
    {
      key,
      salt,
    },
    process.env.NODE_ENV === "development" ? "TEST" : "LIVE"
  );
}
