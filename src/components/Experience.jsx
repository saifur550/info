export default function Experience() {
  const jobs = [
    {
      title: "Customer Service",
      company: "Ankora Surgical",
      period: "Feb 2023 – Present",
      description:
        "Achieved sales goals, built strong customer relations, and resolved issues with effective communication.",
    },
    {
      title: "Sales Assistant",
      company: "iStore by C-Zone",
      period: "2018 – 2021",
      description:
        "Assisted customers with Apple products, supported sales targets, and built lasting relationships.",
    },
    {
      title: "Internship (Food & Beverage & Housekeeping)",
      company: "The Royale Bintang",
      period: "Oct 2016 – Apr 2017",
      description:
        "Delivered VIP-level guest service in housekeeping and dining, assisted in events and banquets.",
    },
    {
      title: "Kitchen Staff",
      company: "The Western - Food Court",
      period: "Jan 2015 – Aug 2015",
      description:
        "Supported daily kitchen operations, ensured hygiene and timely food service.",
    },
  ];

  return (
    <section id="experience" className="py-16 bg-base-200">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-primary mb-10">
          Work Experience
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {jobs.map((job, index) => (
            <div key={index} className="card bg-base-100 shadow-xl p-6">
              <h3 className="text-xl font-bold">{job.title}</h3>
              <p className="text-gray-600">{job.company}</p>
              <p className="text-sm text-gray-500">{job.period}</p>
              <p className="mt-2 text-gray-700">{job.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
