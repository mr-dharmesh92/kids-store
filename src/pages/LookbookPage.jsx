import { useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../data/products";
import { formatINR } from "../utils/pricing";
import PageContainer from "../components/ui/PageContainer";
import PageHero from "../components/ui/PageHero";
import Button from "../components/ui/Button";

const tabs = [
  { key: "all", label: "All Looks" },
  { key: "girls", label: "Girls" },
  { key: "boys", label: "Boys" },
  { key: "baby", label: "Baby (0–12M)" },
  { key: "winter", label: "Winter Wear" },
];

function LookbookPage() {
  const [activeTab, setActiveTab] = useState("all");

  const items = products.filter((p) => {
    if (activeTab === "all") return true;
    if (activeTab === "girls") return p.gender === "girls";
    if (activeTab === "boys") return p.gender === "boys";
    if (activeTab === "baby") {
      return p.age === "0-6 months" || p.age === "6-12 months";
    }
    if (activeTab === "winter") return p.category === "Winter Wear";
    return true;
  });

  return (
    <PageContainer>
      <PageHero
        eyebrow="Editorial Lookbook"
        title="Closer Look at KidsNest"
        description="Explore real outfits from our catalog styled across ages, seasons, and everyday moments. Tap any look to view sizing, colors, and availability."
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Lookbook" }]}
        actions={
          <Button to="/shop" variant="primary">
            Shop Full Catalog
          </Button>
        }
      >
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              aria-pressed={activeTab === tab.key}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeTab === tab.key
                  ? "bg-[#30205F] text-white"
                  : "border border-[#E9E5EF] bg-white text-[#24202D] hover:border-[#A58BCB]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </PageHero>

      <div className="grid grid-cols-1 gap-5 min-[420px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {items.map((item) => (
          <Link
            key={item.id}
            to={`/product/${item.id}`}
            className="group overflow-hidden rounded-2xl border border-[#E9E5EF] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#A58BCB] hover:shadow-[0_14px_34px_rgba(48,32,95,0.09)]"
          >
            <div className="relative overflow-hidden bg-[#EAE4F5]/40">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#30205F]">
                {item.age}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 p-4">
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#24202D] group-hover:text-[#30205F]">
                  {item.title}
                </p>
                <p className="text-xs text-[#85808F]">{item.subcategory}</p>
              </div>
              <span className="shrink-0 text-sm font-bold text-[#30205F]">
                {formatINR(item.price)}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </PageContainer>
  );
}

export default LookbookPage;
