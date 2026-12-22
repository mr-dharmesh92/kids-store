import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function computeTimeLeft(targetDate) {
  const difference = targetDate - new Date();

  if (difference <= 0) {
    return {
      hours: "00",
      minutes: "00",
      seconds: "00",
    };
  }

  return {
    hours: String(Math.floor((difference / (1000 * 60 * 60)) % 24)).padStart(
      2,
      "0"
    ),
    minutes: String(Math.floor((difference / (1000 * 60)) % 60)).padStart(
      2,
      "0"
    ),
    seconds: String(Math.floor((difference / 1000) % 60)).padStart(2, "0"),
  };
}

function FlashSaleSection() {
  const [targetDate] = useState(() => {
    const date = new Date();
    date.setHours(date.getHours() + 12);
    return date;
  });

  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(targetDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(computeTimeLeft(targetDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="overflow-hidden rounded-[32px] bg-gradient-to-r from-pink-600 via-fuchsia-600 to-purple-600 p-10 text-white shadow-2xl">

        <div className="flex flex-col items-center justify-between gap-10 lg:flex-row">

          <div>
            <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-semibold">
              🔥 Limited Time Offer
            </span>

            <h2 className="mt-5 text-5xl font-black">
              Flash Sale
            </h2>

            <p className="mt-3 max-w-md text-pink-100">
              Up to <b>40% OFF</b> on baby essentials, toys and clothing.
              Grab your favourites before the timer ends.
            </p>

            <Link
              to="/shop"
              className="mt-8 inline-block rounded-full bg-white px-8 py-3 font-bold text-pink-600 transition hover:scale-105"
            >
              Shop Now
            </Link>
          </div>

          <div className="flex gap-5">

            {[
              { label: "Hours", value: timeLeft.hours },
              { label: "Minutes", value: timeLeft.minutes },
              { label: "Seconds", value: timeLeft.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-3xl bg-white/15 px-8 py-6 text-center backdrop-blur-md"
              >
                <p className="text-5xl font-black">
                  {item.value}
                </p>

                <span className="text-sm uppercase tracking-widest text-pink-100">
                  {item.label}
                </span>
              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default FlashSaleSection;