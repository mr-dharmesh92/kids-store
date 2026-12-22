import { useState } from "react";
import { FiCheckCircle, FiMapPin, FiAlertCircle } from "react-icons/fi";
import { checkPincodeServiceability } from "../../data/pincodeService";

function PincodeChecker() {
  const [pincode, setPincode] = useState("");
  const [result, setResult] = useState(null);

  const handleCheck = (e) => {
    e.preventDefault();
    setResult(checkPincodeServiceability(pincode));
  };

  return (
    <div className="mt-6 rounded-2xl border border-taupe bg-cream p-4">
      <label
        htmlFor="pincode-input"
        className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink"
      >
        <FiMapPin className="text-brand" aria-hidden="true" />
        Check Delivery Pincode
      </label>

      <form onSubmit={handleCheck} className="mt-2.5 flex gap-2">
        <input
          id="pincode-input"
          type="text"
          inputMode="numeric"
          maxLength={6}
          value={pincode}
          onChange={(e) => {
            setPincode(e.target.value.replace(/\D/g, ""));
            if (result) setResult(null);
          }}
          placeholder="Enter 6-digit pincode"
          className="flex-1 rounded-xl border border-taupe bg-white px-3.5 py-2 text-sm text-ink outline-none focus:border-brand"
        />
        <button
          type="submit"
          className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-hover"
        >
          Check
        </button>
      </form>

      {result && (
        <p
          role="status"
          className={`mt-2.5 flex items-start gap-2 text-xs font-medium ${
            !result.valid || !result.serviceable
              ? "text-red-700"
              : "text-green-700"
          }`}
        >
          {result.valid && result.serviceable ? (
            <FiCheckCircle className="mt-0.5 shrink-0" aria-hidden="true" />
          ) : (
            <FiAlertCircle className="mt-0.5 shrink-0" aria-hidden="true" />
          )}
          <span>{result.message}</span>
        </p>
      )}
    </div>
  );
}

export default PincodeChecker;
