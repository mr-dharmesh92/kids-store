import { FiShoppingBag, FiCalendar, FiTruck, FiTag } from "react-icons/fi";
import { products } from "../../data/products";
import {
  formatINR,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
} from "../../utils/pricing";

const highlights = [
  {
    icon: FiShoppingBag,
    value: `${products.length}`,
    label: "Styles in Catalog",
  },
  {
    icon: FiCalendar,
    value: "0–4 yrs",
    label: "Age Range",
  },
  {
    icon: FiTruck,
    value: formatINR(FREE_SHIPPING_THRESHOLD),
    label: "Free Delivery Above",
  },
  {
    icon: FiTag,
    value: formatINR(STANDARD_SHIPPING_FEE),
    label: "Standard Delivery",
  },
];

function StatsSection() {
  return (
    <section aria-label="Store highlights" className="bg-sand py-14">
      <div className="mx-auto grid max-w-[1400px] gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-2xl border border-[#E9E5EF] bg-white p-6 text-center shadow-[0_4px_16px_rgba(48,32,95,0.04)]"
            >
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-sand text-brand">
                <Icon size={22} aria-hidden="true" />
              </div>
              <p className="font-display text-3xl font-bold text-ink">
                {item.value}
              </p>
              <p className="mt-1 text-sm font-medium text-muted">
                {item.label}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default StatsSection;
