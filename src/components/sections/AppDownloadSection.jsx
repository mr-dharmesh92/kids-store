import { FiSmartphone } from "react-icons/fi";

function AppDownloadSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="overflow-hidden rounded-[32px] bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-10 text-white shadow-2xl">

        <div className="grid items-center gap-10 lg:grid-cols-2">

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-200">
              Mobile App
            </p>

            <h2 className="mt-4 text-4xl font-black">
              Shop Anytime, Anywhere
            </h2>

            <p className="mt-5 text-lg text-pink-100">
              Download the KidsNest app to discover new arrivals, track
              your orders and enjoy exclusive app-only offers.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">

              <button className="rounded-xl bg-black px-6 py-3 font-semibold">
                📱 Google Play
              </button>

              <button className="rounded-xl bg-black px-6 py-3 font-semibold">
                🍎 App Store
              </button>

            </div>
          </div>

          <div className="flex justify-center">
            <div className="flex h-72 w-56 items-center justify-center rounded-[40px] border-8 border-white bg-white/10 backdrop-blur-md">
              <FiSmartphone size={120} />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default AppDownloadSection;