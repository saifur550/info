export default function Education() {
  const schools = [
    {
      degree: "Diploma in Hotel Management",
      school: "Travex International College, Malaysia",
      period: "2014 – 2017 | CGPA: 3.47",
    },
    {
      degree: "Higher Secondary Certificate (Business Studies)",
      school: "Shashidal Alhaj Muhammad Abu Taher College, Bangladesh",
      period: "2010 – 2012 | GPA: 4.70",
    },
  ];

  return (
    <section id="education" className="py-16 bg-base-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-primary mb-10">
          Education
        </h2>
        <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
          {schools.map((item, index) => (
            <div key={index} className="card bg-base-200 shadow-md p-6">
              <h3 className="text-xl font-semibold">{item.degree}</h3>
              <p className="text-gray-700">{item.school}</p>
              <p className="text-sm text-gray-500">{item.period}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
