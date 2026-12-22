const images = [
  "https://images.unsplash.com/photo-1491013516836-7db643ee125a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y3V0ZSUyMGtpZHxlbnwwfHwwfHx8MA%3D%3D" ,
  "https://th.bing.com/th/id/OIP.ao-gm3TTGhFPXPIDG734fQHaEO?w=317&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=600&q=80",
  "https://media.istockphoto.com/id/1667682801/photo/happy-cute-little-indian-girl-child-standing-having-fun-at-summer-park-or-garden.webp?a=1&b=1&s=612x612&w=0&k=20&c=jE0jEoNF2flKpzG1To0uFlvj1qqRfQ-nUVxZbrTzpVo=",
  "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80",
];

function InstagramGallerySection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-pink-500">
          Instagram
        </p>

        <h2 className="mt-3 text-4xl font-black text-slate-900">
          Follow @KidsNest
        </h2>

        <p className="mt-3 text-slate-500">
          See our latest products and happy little moments.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
        {images.map((image, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-3xl"
          >
            <img
              src={image}
              alt="KidsNest"
              className="h-72 w-full object-cover transition duration-500 hover:scale-110"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default InstagramGallerySection;