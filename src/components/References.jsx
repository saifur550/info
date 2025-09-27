export default function References() {
  const refs = [
    {
      name: "Cheah Kar Fai",
      role: "Supervisor, iStore by C-Zone (Digital Mall)",
      phone: "+60 12-303 1894",
    },
    {
      name: "Md Shahadat Hossain",
      role: "Proprietor, Ankora Surgical",
      phone: "+880 1906-682231",
    },
  ];

  return (
    <section id="references" className="py-16 bg-base-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-primary mb-10">
          References
        </h2>
        <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
          {refs.map((ref, index) => (
            <div key={index} className="card bg-base-200 shadow-md p-6">
              <h3 className="text-xl font-semibold">{ref.name}</h3>
              <p className="text-gray-700">{ref.role}</p>
              <p className="text-sm text-gray-600">
                Phone:{" "}
                <a href={`tel:${ref.phone}`} className="text-blue-600">
                  {ref.phone}
                </a>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
