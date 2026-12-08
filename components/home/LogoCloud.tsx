const platforms = [
  {
    name: 'G2',
    score: '4.8',
    count: '124 reviews',
    bg: 'bg-[#FF492C]',
    label: 'G2',
  },
  {
    name: 'Capterra',
    score: '4.9',
    count: '89 reviews',
    bg: 'bg-[#00A6DF]',
    label: 'CA',
  },
  {
    name: 'Product Hunt',
    score: '5.0',
    count: '#1 Product of the Day',
    bg: 'bg-[#DA552F]',
    label: 'PH',
  },
];

const stats = [
  {
    value: '3,000+',
    label: 'Teams using NexaGPT',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    value: '12M+',
    label: 'Messages answered',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    value: '98%',
    label: 'Customer satisfaction',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    value: '< 5 min',
    label: 'Average setup time',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

function StarRow({ score }: { score: string }) {
  const full = Math.floor(parseFloat(score));
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} className={`w-3.5 h-3.5 ${s <= full ? 'text-amber-400' : 'text-amber-200'} fill-current`} viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function LogoCloud() {
  return (
    <section className="bg-white border-y border-gray-100 py-14 px-4">
      <div className="container-lg">
        <p className="text-center text-xs text-gray-400 mb-10 font-semibold uppercase tracking-widest">
          Rated highly on
        </p>

        <div className="flex flex-wrap justify-center gap-6 sm:gap-10 mb-14">
          {platforms.map((p) => (
            <div key={p.name} className="flex items-center gap-3.5">
              <div className={`w-10 h-10 rounded-xl ${p.bg} flex items-center justify-center shrink-0`}>
                <span className="text-white text-xs font-black tracking-tight">{p.label}</span>
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900">{p.name}</p>
                <StarRow score={p.score} />
                <p className="text-xs text-gray-400 mt-0.5">{p.score} · {p.count}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-gray-100 pt-10">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="flex justify-center mb-2 text-primary">{s.icon}</div>
              <div className="text-3xl font-extrabold text-gray-900 mb-1">{s.value}</div>
              <div className="text-sm text-gray-500">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
