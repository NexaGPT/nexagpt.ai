const logos = ['Acme Corp', 'Globex', 'Initech', 'Umbrella', 'Stark Inc', 'Waystar', 'Hooli', 'Pied Piper'];

const stats = [
  { value: '3,000+', label: 'Teams using NexaGPT' },
  { value: '12M+',   label: 'Messages answered' },
  { value: '98%',    label: 'Customer satisfaction' },
  { value: '5 min',  label: 'Average setup time' },
];

export default function LogoCloud() {
  return (
    <section className="bg-white border-y border-gray-100 py-14 px-4">
      <div className="container-lg">
        <p className="text-center text-xs text-gray-400 mb-8 font-semibold uppercase tracking-widest">
          Trusted by teams at
        </p>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-6 items-center mb-14">
          {logos.map((logo) => (
            <div key={logo} className="flex justify-center">
              <span className="text-gray-300 font-bold text-sm tracking-tight">{logo}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 border-t border-gray-100 pt-10">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-extrabold text-gray-900 mb-1">{s.value}</div>
              <div className="text-sm text-gray-500">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
