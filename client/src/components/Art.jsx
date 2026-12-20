import { useState } from 'react';

// Agar product ki image URL na ho to kapre ki rangeen drawing dikhti hai
const shapes = {
  shirt: 'M35 20 L48 15 Q60 28 72 15 L85 20 L108 42 L93 58 L85 50 V105 H35 V50 L27 58 L12 42 Z',
  frock: 'M45 15 Q60 30 75 15 L90 30 L80 45 L75 40 L78 55 L102 105 H18 L42 55 L45 40 L40 45 L30 30 Z',
  romper: 'M42 15 Q60 30 78 15 L100 35 L88 50 L80 44 V75 L88 108 H68 L60 90 L52 108 H32 L40 75 V44 L32 50 L20 35 Z',
  hoodie: 'M42 28 Q42 5 60 5 Q78 5 78 28 L92 33 L110 85 L93 90 L85 65 V105 H35 V65 L27 90 L10 85 L28 33 Z',
  pants: 'M35 12 H85 L95 108 H70 L60 48 L50 108 H25 Z',
};

export default function Art({ item }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (item.image && !imageFailed) {
    return <img className="art" src={item.image} alt={item.name} onError={() => setImageFailed(true)} />;
  }
  if (item.image === null) return null;

  return (
    <div className="art" style={{ background: `${item.color}26` }}>
      <svg viewBox="0 0 120 120" role="img" aria-label={item.name}>
        <path d={shapes[item.type] || shapes.shirt} fill={item.color} stroke="#2b2250" strokeWidth="3" strokeLinejoin="round" />
        {item.type !== 'pants' && <circle cx="60" cy="60" r="9" fill="#fff" />}
        {item.type !== 'pants' && <path d="M55 61 Q60 67 65 61" stroke="#2b2250" strokeWidth="2" fill="none" />}
      </svg>
    </div>
  );
}
