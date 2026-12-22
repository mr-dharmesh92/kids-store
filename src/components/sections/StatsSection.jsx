import { FiUsers, FiShoppingBag, FiAward, FiTruck } from "react-icons/fi";

const stats = [
  {
    icon: <FiUsers size={40} />,
    number: "20K+",
    title: "Happy Families",
  },
  {
    icon: <FiShoppingBag size={40} />,
    number: "500+",
    title: "Products",
  },
  {
    icon: <FiAward size={40} />,
    number: "50+",
    title: "Top Brands",
  },
  {
    icon: <FiTruck size={40} />,
    number: "24/7",
    title: "Customer Support",
  },
];

function StatsSection() {
  return (
    <section className="bg-pink-50 py-16">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((item, index) => (
          <div
            key={index}
            className="rounded-3xl bg-white p-8 text-center shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="mb-4 flex justify-center text-pink-600">
              {item.icon}
            </div>

            <h2 className="text-4xl font-black text-slate-900">
              {item.number}
            </h2>

            <p className="mt-2 font-semibold text-slate-500">
              {item.title}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default StatsSection;