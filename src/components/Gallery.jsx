export default function Gallery() {
  const images = [
    { src: "/gallery1.jpg", alt: "Work Experience 1" },
    { src: "/profile1.jpg", alt: "Work Experience 2" },
    { src: "/profile1.jpg", alt: "Team Event" },
    { src: "/profile1.jpg", alt: "Customer Service Moment" },
    { src: "/gallery4.jpe g", alt: "Hotel Management Training" },
    { src: "/gallery2.JPG", alt: "Certificate Ceremony" },
  ];

  return (
    <section id="gallery" className="py-16 bg-base-200">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-primary mb-10">
          Picture Gallery
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div key={index} className="card bg-base-100 shadow-lg hover:scale-105 transition-transform duration-300">
              <figure>
                <img
                  src={image.src}
                  alt={image.alt}
                  className="rounded-lg w-full h-56 object-cover"
                />
              </figure>
              <div className="card-body p-4">
                <p className="text-center text-sm text-gray-600">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
