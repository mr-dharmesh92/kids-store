const blogs = [
  {
    title: "How to build a gentle nursery",
    description:
      "Simple ways to design a calm, cozy and practical baby room.",
    image:
      "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=900&q=80",
    date: "15 July 2026",
  },
  {
    title: "Back-to-school essentials",
    description:
      "Everything your child needs before starting a new school year.",
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80",
    date: "12 July 2026",
  },
  {
    title: "Choosing toys that encourage growth",
    description:
      "The best educational toys for every age group.",
    image:
      "https://images.unsplash.com/photo-1503457574462-bd27054394c1?auto=format&fit=crop&w=900&q=80",
    date: "08 July 2026",
  },
];

function BlogSection() {
  return (
    <section className="bg-pink-50 py-20">
      <div className="mx-auto max-w-7xl px-4">

        <div className="mb-14 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-pink-500">
            Parenting Blog
          </p>

          <h2 className="mt-3 text-4xl font-black text-slate-900">
            Helpful Reads for Modern Parents
          </h2>

          <p className="mt-4 text-slate-500">
            Parenting tips, product guides and everyday inspiration.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-3xl bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <img
                src={blog.image}
                alt={blog.title}
                className="h-60 w-full object-cover transition duration-500 hover:scale-110"
              />

              <div className="p-6">
                <p className="text-sm text-pink-500 font-semibold">
                  {blog.date}
                </p>

                <h3 className="mt-3 text-2xl font-black text-slate-900">
                  {blog.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-500">
                  {blog.description}
                </p>

                <button className="mt-6 rounded-full bg-pink-600 px-5 py-2 font-semibold text-white transition hover:bg-pink-700">
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default BlogSection;