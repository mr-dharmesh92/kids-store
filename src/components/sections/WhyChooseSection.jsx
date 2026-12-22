import { FiTruck, FiShield, FiRefreshCw, FiHelpCircle } from "react-icons/fi";
import { DELIVERY_SUMMARY } from "../../utils/pricing";
import SectionHeading from "../ui/SectionHeading";

const features = [
  {
    icon: FiTruck,
    title: "Transparent Delivery",
    description: DELIVERY_SUMMARY,
  },
  {
    icon: FiShield,
    title: "Gentle on Kids",
    description:
      "Clothing and essentials focused on everyday comfort. Fabric details added per product in Phase 4.",
  },
  {
    icon: FiRefreshCw,
    title: "Clear Policies",
    description:
      "Draft Shipping, Returns, Privacy, and Terms pages will be published for review in Phase 7.",
  },
  {
    icon: FiHelpCircle,
    title: "Direct Support",
    description:
      "Reach our team via email for sizing or order questions. Hours marked as placeholder.",
  },
];

function WhyChooseSection() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Promise"
          title="Simple, Honest Kids Shopping"
          subtitle="Clear pricing, upfront delivery rules, and zero hidden charges."
          align="center"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E9E5EF] bg-[#FAF9FC] p-6 text-center transition hover:-translate-y-1 hover:border-[#A58BCB]/60 hover:shadow-[0_12px_28px_rgba(48,32,95,0.07)]"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-sand text-brand">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseSection;
