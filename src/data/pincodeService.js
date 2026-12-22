// [DEMO] Client-side Indian pincode serviceability estimator.
// Replaced by real courier API / backend table in Phase 4.

export function checkPincodeServiceability(rawPincode) {
  const code = String(rawPincode || "").trim();
  if (!/^\d{6}$/.test(code)) {
    return {
      valid: false,
      message: "Please enter a valid 6-digit Indian pincode.",
    };
  }

  // Indian pincodes start with 1-8 for geographic regions (9 is Army Postal Service)
  const firstDigit = code[0];
  if (firstDigit === "0") {
    return {
      valid: true,
      serviceable: false,
      message: "Sorry, delivery is currently unavailable for this pincode.",
    };
  }

  // Local Punjab region (14xxxx - 16xxxx) gets faster demo estimate
  const isLocal = /^1[4-6]/.test(code);
  const estimate = isLocal ? "2–4 business days" : "4–7 business days";

  return {
    valid: true,
    serviceable: true,
    codAvailable: firstDigit !== "9",
    estimate,
    message: `Demo estimate: delivery in ${estimate} to ${code}${
      firstDigit !== "9" ? " · COD available" : " · Prepaid only"
    }.`,
  };
}
