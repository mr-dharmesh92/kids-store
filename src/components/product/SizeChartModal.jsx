import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiX } from "react-icons/fi";
import { sizeChartNote, sizeChartRows } from "../../data/sizeChart";

function toInches(rangeCm) {
  return rangeCm
    .split("–")
    .map((n) => (Number(n) / 2.54).toFixed(1))
    .join("–");
}

function SizeChartModal({ isOpen, onClose }) {
  const [unit, setUnit] = useState("cm");

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[9600] bg-espresso/50 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Kids size chart"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="fixed left-1/2 top-1/2 z-[9700] max-h-[88vh] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-taupe bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-light">
                  Size Guide
                </p>
                <h2 className="mt-1 text-2xl font-bold text-ink">
                  Kids Clothing Size Chart
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close size chart"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-sand text-brand hover:bg-taupe"
              >
                <FiX size={18} />
              </button>
            </div>

            <div className="mt-5 flex items-center gap-2">
              <span className="text-xs font-semibold text-muted">Units:</span>
              {["cm", "in"].map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setUnit(u)}
                  aria-pressed={unit === u}
                  className={`rounded-full px-3.5 py-1 text-xs font-semibold uppercase transition ${
                    unit === u
                      ? "bg-brand text-white"
                      : "bg-sand text-ink hover:bg-taupe"
                  }`}
                >
                  {u === "cm" ? "Centimeters" : "Inches"}
                </button>
              ))}
            </div>

            <div className="mt-4 overflow-x-auto rounded-2xl border border-taupe">
              <table className="w-full text-left text-sm">
                <thead className="bg-sand text-xs uppercase tracking-wider text-ink">
                  <tr>
                    <th className="px-4 py-3 font-bold">Size</th>
                    <th className="px-4 py-3 font-bold">Age</th>
                    <th className="px-4 py-3 font-bold">
                      Height ({unit})
                    </th>
                    <th className="px-4 py-3 font-bold">Weight (kg)</th>
                    <th className="px-4 py-3 font-bold">
                      Chest ({unit})
                    </th>
                    <th className="px-4 py-3 font-bold">
                      Waist ({unit})
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-taupe">
                  {sizeChartRows.map((row) => (
                    <tr key={row.ageSize} className="hover:bg-cream">
                      <td className="px-4 py-3 font-bold text-brand">
                        {row.ageSize}
                      </td>
                      <td className="px-4 py-3 text-ink">{row.ageLabel}</td>
                      <td className="px-4 py-3 text-muted">
                        {unit === "cm" ? row.heightCm : toInches(row.heightCm)}
                      </td>
                      <td className="px-4 py-3 text-muted">{row.weightKg}</td>
                      <td className="px-4 py-3 text-muted">
                        {unit === "cm" ? row.chestCm : toInches(row.chestCm)}
                      </td>
                      <td className="px-4 py-3 text-muted">
                        {unit === "cm" ? row.waistCm : toInches(row.waistCm)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 rounded-2xl bg-sand/70 p-3.5 text-xs leading-5 text-muted">
              {sizeChartNote}
            </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default SizeChartModal;
