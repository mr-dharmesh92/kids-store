import {
  FiTruck,
  FiShield,
  FiRefreshCw,
  FiHeadphones,
} from "react-icons/fi";
import { DELIVERY_SUMMARY } from "../../utils/pricing";

const features = [
  {
    icon: <FiTruck size={40} />,
    title: "Fast Delivery",
    description: DELIVERY_SUMMARY,
  },
  {
    icon: <FiShield size={40} />,
    title: "100% Safe Products",
    description: "Quality checked and child-safe products.",
  },
  {
    icon: <FiRefreshCw size={40} />,
    title: "Easy Returns",
    description: "7-day hassle-free return policy.",
  },
  {
    icon: <FiHeadphones size={40} />,
    title: "24/7 Support",
    description: "Friendly customer support anytime.",
  },
];

function WhyChooseSection() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4">

        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-pink-500">
            Why Choose Us
          </p>

          <h2 className="mt-3 text-4xl font-black text-slate-900">
            Why Parents Love KidsNest
          </h2>

          <p className="mt-4 text-slate-500">
            Everything designed to make shopping easier and safer for your family.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => (
            <div
              key={index}
              className="rounded-3xl border border-pink-100 bg-white p-8 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mb-5 flex justify-center text-pink-600">
                {item.icon}
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-3 text-slate-500">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WhyChooseSection;