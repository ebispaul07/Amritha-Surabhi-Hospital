import React from 'react';

// ─── Reusable SVG Figures ───────────────────────────────────────────────────
const PersonSitting = ({ color = '#4A5568', sad = false }) => (
  <g>
    <circle cx="100" cy="55" r="22" fill={color} opacity="0.9" />
    <rect x="93" y="75" width="14" height="12" fill={color} opacity="0.85" />
    <rect x="70" y="85" width="60" height="50" rx="8" fill={color} opacity="0.8" />
    <rect x="45" y="85" width="26" height="14" rx="7" fill={color} opacity="0.75" />
    <rect x="129" y="85" width="26" height="14" rx="7" fill={color} opacity="0.75" />
    <rect x="73" y="133" width="22" height="45" rx="8" fill={color} opacity="0.75" />
    <rect x="103" y="133" width="22" height="45" rx="8" fill={color} opacity="0.75" />
    {sad ? (
      <path d="M90 63 Q100 57 110 63" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    ) : (
      <path d="M90 60 Q100 68 110 60" stroke="white" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    )}
    <circle cx="92" cy="52" r="2.5" fill="white" />
    <circle cx="108" cy="52" r="2.5" fill="white" />
  </g>
);

// ─── Generic Before/After for fallbacks ──────────────────────────
export const GenericBefore = ({ color, label, icon, bgColor }) => (
  <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <rect width="200" height="200" fill={bgColor || '#FEE2E2'} />
    <circle cx="160" cy="40" r="30" fill={color} opacity="0.15" />
    <circle cx="40" cy="160" r="25" fill={color} opacity="0.1" />
    <PersonSitting color={color} sad={true} />
    <text x="100" y="175" textAnchor="middle" fontSize="24">{icon}</text>
    <text x="100" y="195" textAnchor="middle" fontSize="10" fill={color} fontWeight="bold" fontFamily="sans-serif">{label}</text>
  </svg>
);

export const GenericAfter = ({ color, label, icon, bgColor }) => (
  <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <rect width="200" height="200" fill={bgColor || '#DCFCE7'} />
    <circle cx="160" cy="40" r="30" fill={color} opacity="0.2" />
    <circle cx="40" cy="160" r="25" fill={color} opacity="0.15" />
    <PersonSitting color={color} sad={false} />
    {[0,60,120,180,240,300].map((angle, i) => {
      const rad = (angle * Math.PI) / 180;
      return <line key={i} x1={100 + 18 * Math.cos(rad)} y1={55 + 18 * Math.sin(rad)} x2={100 + 28 * Math.cos(rad)} y2={55 + 28 * Math.sin(rad)} stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.5" />;
    })}
    <text x="100" y="175" textAnchor="middle" fontSize="24">{icon}</text>
    <text x="100" y="195" textAnchor="middle" fontSize="10" fill={color} fontWeight="bold" fontFamily="sans-serif">{label}</text>
  </svg>
);

// ─── Treatment Gallery Cards ─────────────────────────────────────────────────
export const GalleryCard = ({ index, color, icon, label }) => {
  const designs = [
    (
      <svg key="0" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="200" height="200" fill={`${color}18`} />
        <circle cx="100" cy="80" r="50" fill={`${color}25`} />
        <text x="100" y="102" textAnchor="middle" fontSize="55">🌿</text>
        <rect x="40" y="138" width="120" height="28" rx="8" fill={color} opacity="0.15" />
        <text x="100" y="158" textAnchor="middle" fontSize="11" fill={color} fontWeight="bold" fontFamily="sans-serif">Herbal Treatment</text>
      </svg>
    ),
    (
      <svg key="1" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="200" height="200" fill={`${color}18`} />
        <circle cx="100" cy="80" r="50" fill={`${color}25`} />
        <text x="100" y="102" textAnchor="middle" fontSize="55">🏥</text>
        <rect x="40" y="138" width="120" height="28" rx="8" fill={color} opacity="0.15" />
        <text x="100" y="158" textAnchor="middle" fontSize="11" fill={color} fontWeight="bold" fontFamily="sans-serif">Doctor Consultation</text>
      </svg>
    ),
    (
      <svg key="2" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="200" height="200" fill={`${color}18`} />
        <circle cx="100" cy="80" r="50" fill={`${color}25`} />
        <text x="100" y="102" textAnchor="middle" fontSize="55">💆</text>
        <rect x="40" y="138" width="120" height="28" rx="8" fill={color} opacity="0.15" />
        <text x="100" y="158" textAnchor="middle" fontSize="11" fill={color} fontWeight="bold" fontFamily="sans-serif">Ayurvedic Therapy</text>
      </svg>
    ),
    (
      <svg key="3" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="200" height="200" fill={`${color}18`} />
        <circle cx="100" cy="80" r="50" fill={`${color}25`} />
        <text x="100" y="102" textAnchor="middle" fontSize="55">❤️‍🩹</text>
        <rect x="40" y="138" width="120" height="28" rx="8" fill={color} opacity="0.15" />
        <text x="100" y="158" textAnchor="middle" fontSize="11" fill={color} fontWeight="bold" fontFamily="sans-serif">Recovery & Care</text>
      </svg>
    ),
  ];
  return designs[index % 4];
};

// ─── Map specialty id → before/after components ──────────────────────────────
export const getBeforeAfter = (specialtyId) => {
  const specialty_configs = {
    'pain-management':          { color: '#DC2626', icon: '🦵', beforeLabel: 'Joint Pain', afterLabel: 'Pain Free', beforeBg: '#FEE2E2', afterBg: '#DCFCE7' },
    'fertility-gynecology':     { color: '#7C3AED', icon: '💕', beforeLabel: 'Fertility Issues', afterLabel: 'Healthy Family', beforeBg: '#F3E8FF', afterBg: '#FDF4FF' },
    'lifestyle-disorders':      { color: '#059669', icon: '⚡', beforeLabel: 'Metabolic Imbalance', afterLabel: 'Healthy Life', beforeBg: '#ECFDF5', afterBg: '#DCFCE7' },
    'skin-hair-care':           { color: '#EA580C', icon: '✨', beforeLabel: 'Skin Conditions', afterLabel: 'Radiant Skin', beforeBg: '#FFF7ED', afterBg: '#FFF1F2' },
    'cosmetology':              { color: '#D4468A', icon: '💆', beforeLabel: 'Dull & Uneven Skin', afterLabel: 'Radiant Glow', beforeBg: '#FDF2F8', afterBg: '#FDF4FF' },
    'wound-management':         { color: '#2980B9', icon: '🩹', beforeLabel: 'Non-Healing Wound', afterLabel: 'Complete Healing', beforeBg: '#EFF6FF', afterBg: '#ECFDF5' },
    'varicose-veins':           { color: '#16A085', icon: '💉', beforeLabel: 'Varicose Veins', afterLabel: 'Healthy Circulation', beforeBg: '#F0FDFA', afterBg: '#DCFCE7' },
    'neurological-stress':      { color: '#2C3E7A', icon: '🧠', beforeLabel: 'Stress & Headaches', afterLabel: 'Mental Clarity', beforeBg: '#EEF2FF', afterBg: '#F0F9FF' },
    'respiratory-care':         { color: '#1ABC9C', icon: '🫁', beforeLabel: 'Breathing Difficulty', afterLabel: 'Clear Breathing', beforeBg: '#F0FDFA', afterBg: '#DCFCE7' },
    'pediatric-care':           { color: '#F39C12', icon: '👶', beforeLabel: 'Child Illness', afterLabel: 'Healthy & Happy', beforeBg: '#FFFBEB', afterBg: '#ECFDF5' },
    'panchakarma':              { color: '#E74C3C', icon: '🔥', beforeLabel: 'Toxin Build-up', afterLabel: 'Rejuvenated', beforeBg: '#FEF2F2', afterBg: '#FFF7ED' },
    'physiotherapy':            { color: '#3498DB', icon: '🏃', beforeLabel: 'Limited Mobility', afterLabel: 'Full Recovery', beforeBg: '#EFF6FF', afterBg: '#ECFDF5' },
    'pharmacy':                 { color: '#1F5D4E', icon: '💊', beforeLabel: 'Medicine Access', afterLabel: 'Quality Medicines', beforeBg: '#F0FDF4', afterBg: '#ECFDF5' },
    'laboratory':               { color: '#5D6D7E', icon: '🔬', beforeLabel: 'Test Required', afterLabel: 'Accurate Results', beforeBg: '#F8FAFC', afterBg: '#F0F9FF' },
    'ambulance':                { color: '#E74C3C', icon: '🚑', beforeLabel: 'Emergency', afterLabel: 'Safe Transport', beforeBg: '#FEF2F2', afterBg: '#ECFDF5' },
  };

  const cfg = specialty_configs[specialtyId] || { color: '#1F5D4E', icon: '🌿', beforeLabel: 'Before Treatment', afterLabel: 'After Treatment', beforeBg: '#F0FDF4', afterBg: '#DCFCE7' };
  return {
    Before: () => <GenericBefore color={cfg.color} label={cfg.beforeLabel} icon={cfg.icon} bgColor={cfg.beforeBg} />,
    After:  () => <GenericAfter  color={cfg.color} label={cfg.afterLabel}  icon={cfg.icon} bgColor={cfg.afterBg}  />,
  };
};
