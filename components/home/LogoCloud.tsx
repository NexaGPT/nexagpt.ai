const logos = ['Acme Corp', 'Globex', 'Initech', 'Umbrella', 'Stark Inc', 'Waystar'];

export default function LogoCloud() {
  return (
    <section className="bg-gray-50 border-y border-gray-200 py-10 px-4">
      <div className="container-lg">
        <p className="text-center text-sm text-gray-500 mb-8 font-medium uppercase tracking-widest">
          Trusted by 3,000+ teams worldwide
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-8 items-center">
          {logos.map((logo) => (
            <div key={logo} className="flex justify-center">
              <span className="text-gray-400 font-bold text-lg tracking-tight">{logo}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
