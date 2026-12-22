export function FairyLights() {
  const bulbs = [
    { color: '#E6BE73', delay: '0s' },
    { color: '#C81D3A', delay: '0.6s' },
    { color: '#FAF4EC', delay: '1.1s' },
    { color: '#2F7D62', delay: '1.6s' },
    { color: '#E6BE73', delay: '0.3s' },
    { color: '#C81D3A', delay: '1.9s' },
    { color: '#FAF4EC', delay: '0.8s' },
    { color: '#2F7D62', delay: '2.2s' },
    { color: '#E6BE73', delay: '1.3s' },
    { color: '#C81D3A', delay: '0.4s' },
    { color: '#FAF4EC', delay: '1.7s' },
    { color: '#2F7D62', delay: '0.9s' },
    { color: '#E6BE73', delay: '2.1s' },
    { color: '#C81D3A', delay: '1.2s' },
    { color: '#FAF4EC', delay: '0.5s' },
    { color: '#2F7D62', delay: '1.8s' },
  ];

  return (
    <div aria-hidden="true" className="pointer-events-none relative w-full overflow-hidden h-9 select-none">
      <svg
        viewBox="0 0 1200 32"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full opacity-45"
      >
        <path
          d="M0,4 Q75,26 150,6 T300,6 T450,6 T600,6 T750,6 T900,6 T1050,6 T1200,6"
          fill="none"
          stroke="rgba(230,190,115,0.45)"
          strokeWidth="1.2"
        />
      </svg>
      <div className="absolute inset-x-0 top-1 flex justify-around items-start px-3">
        {bulbs.map((bulb, i) => (
          <span
            key={i}
            className={`animate-twinkle block rounded-full ${i % 2 === 0 ? 'translate-y-2' : 'translate-y-3.5'} ${i > 9 ? 'hidden sm:block' : ''}`}
            style={{
              width: '7px',
              height: '9px',
              backgroundColor: bulb.color,
              boxShadow: `0 0 10px 2px ${bulb.color}90`,
              animationDelay: bulb.delay,
              borderRadius: '45% 45% 55% 55%',
            }}
          />
        ))}
      </div>
    </div>
  );
}
