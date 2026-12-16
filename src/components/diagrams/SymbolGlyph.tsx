import React from 'react';

export const SymbolGlyph: React.FC<{ id: string; standard: 'ansi' | 'iec' }> = ({ id, standard }) => {
  const stroke = 'var(--svg-wire)';
  const accent = 'var(--accent-cobalt)';
  const copper = 'var(--accent-copper)';

  return (
    <svg viewBox="0 0 120 72" className="w-full h-20">
      {id === 'resistor' &&
        (standard === 'ansi' ? (
          <g stroke={stroke} strokeWidth="2.4" fill="none" strokeLinejoin="round">
            <polyline points="12,36 28,36 33,24 43,48 53,24 63,48 73,24 83,48 88,36 108,36" />
          </g>
        ) : (
          <g stroke={stroke} strokeWidth="2.4" fill="var(--bg-surface)">
            <line x1="12" y1="36" x2="32" y2="36" />
            <rect x="32" y="26" width="56" height="20" />
            <line x1="88" y1="36" x2="108" y2="36" />
          </g>
        ))}

      {id === 'potentiometer' &&
        (standard === 'ansi' ? (
          <g stroke={stroke} strokeWidth="2.2" fill="none" strokeLinejoin="round">
            <polyline points="12,42 28,42 33,30 43,54 53,30 63,54 73,30 83,54 88,42 108,42" />
            <line x1="58" y1="10" x2="58" y2="30" stroke={accent} />
            <polygon points="53,23 63,23 58,31" fill={accent} stroke="none" />
          </g>
        ) : (
          <g stroke={stroke} strokeWidth="2.2" fill="var(--bg-surface)">
            <line x1="12" y1="42" x2="32" y2="42" />
            <rect x="32" y="32" width="56" height="20" />
            <line x1="88" y1="42" x2="108" y2="42" />
            <line x1="60" y1="10" x2="60" y2="31" stroke={accent} />
            <polygon points="55,24 65,24 60,32" fill={accent} stroke="none" />
          </g>
        ))}

      {id === 'capacitor' && (
        <g stroke={stroke} strokeWidth="2.6" fill="none">
          <line x1="16" y1="36" x2="52" y2="36" />
          <line x1="52" y1="16" x2="52" y2="56" />
          <line x1="68" y1="16" x2="68" y2="56" />
          <line x1="68" y1="36" x2="104" y2="36" />
        </g>
      )}

      {id === 'cap_polarized' &&
        (standard === 'ansi' ? (
          <g stroke={stroke} strokeWidth="2.5" fill="none">
            <line x1="16" y1="36" x2="52" y2="36" />
            <line x1="52" y1="16" x2="52" y2="56" />
            <path d="M 70 16 Q 60 36 70 56" />
            <line x1="66" y1="36" x2="104" y2="36" />
            <text x="38" y="24" fontSize="13" fontWeight="700" stroke="none" fill="var(--accent-red)">+</text>
          </g>
        ) : (
          <g stroke={stroke} strokeWidth="2.4" fill="none">
            <line x1="16" y1="36" x2="51" y2="36" />
            <rect x="51" y="16" width="7" height="40" fill="none" />
            <rect x="64" y="16" width="7" height="40" fill={stroke} />
            <line x1="71" y1="36" x2="104" y2="36" />
            <text x="38" y="24" fontSize="13" fontWeight="700" stroke="none" fill="var(--accent-red)">+</text>
          </g>
        ))}

      {id === 'inductor' &&
        (standard === 'ansi' ? (
          <g stroke={stroke} strokeWidth="2.4" fill="none">
            <line x1="12" y1="42" x2="26" y2="42" />
            <path d="M 26 42 A 8.5 11 0 0 1 43 42 A 8.5 11 0 0 1 60 42 A 8.5 11 0 0 1 77 42 A 8.5 11 0 0 1 94 42" />
            <line x1="94" y1="42" x2="108" y2="42" />
            <line x1="28" y1="22" x2="92" y2="22" strokeDasharray="4 2" stroke={accent} />
          </g>
        ) : (
          <g stroke={stroke} strokeWidth="2.4" fill={stroke}>
            <line x1="12" y1="36" x2="30" y2="36" />
            <rect x="30" y="26" width="60" height="20" rx="2" />
            <line x1="90" y1="36" x2="108" y2="36" />
          </g>
        ))}

      {id === 'transformer' && (
        <g stroke={stroke} strokeWidth="2.2" fill="none">
          <path d="M 22 14 L 40 14 A 6 6 0 0 1 40 26 A 6 6 0 0 1 40 38 A 6 6 0 0 1 40 50 A 6 6 0 0 1 40 60 L 22 60" />
          <line x1="56" y1="14" x2="56" y2="60" />
          <line x1="64" y1="14" x2="64" y2="60" />
          <path d="M 98 14 L 80 14 A 6 6 0 0 0 80 26 A 6 6 0 0 0 80 38 A 6 6 0 0 0 80 50 A 6 6 0 0 0 80 60 L 98 60" />
          <circle cx="33" cy="20" r="2.5" fill={copper} stroke="none" />
          <circle cx="87" cy="20" r="2.5" fill={copper} stroke="none" />
        </g>
      )}

      {id === 'diode' && (
        <g stroke={stroke} strokeWidth="2.4" fill="none">
          <line x1="16" y1="36" x2="46" y2="36" />
          <polygon points="46,20 46,52 72,36" fill="var(--bg-surface)" />
          <line x1="72" y1="20" x2="72" y2="52" strokeWidth="2.8" />
          <line x1="72" y1="36" x2="104" y2="36" />
        </g>
      )}

      {id === 'zener' && (
        <g stroke={stroke} strokeWidth="2.4" fill="none">
          <line x1="16" y1="36" x2="46" y2="36" />
          <polygon points="46,20 46,52 72,36" fill="var(--bg-surface)" />
          <polyline points="64,17 72,21 72,51 80,55" />
          <line x1="72" y1="36" x2="104" y2="36" />
        </g>
      )}

      {id === 'schottky' && (
        <g stroke={stroke} strokeWidth="2.4" fill="none">
          <line x1="16" y1="36" x2="46" y2="36" />
          <polygon points="46,20 46,52 72,36" fill="var(--bg-surface)" />
          <polyline points="65,24 65,18 72,18 72,54 79,54 79,48" />
          <line x1="72" y1="36" x2="104" y2="36" />
        </g>
      )}

      {id === 'led' && (
        <g stroke={stroke} strokeWidth="2.4" fill="none">
          <line x1="16" y1="40" x2="44" y2="40" />
          <polygon points="44,24 44,56 70,40" fill="var(--accent-copper-soft)" />
          <line x1="70" y1="24" x2="70" y2="56" strokeWidth="2.8" />
          <line x1="70" y1="40" x2="104" y2="40" />
          <path d="M 65 18 L 78 6 M 72 6 L 78 6 L 78 12" stroke={copper} strokeWidth="2" />
          <path d="M 76 24 L 89 12 M 83 12 L 89 12 L 89 18" stroke={copper} strokeWidth="2" />
        </g>
      )}

      {id === 'bjt_npn' && (
        <g stroke={stroke} strokeWidth="2.2" fill="none">
          <circle cx="63" cy="36" r="24" stroke="var(--border-strong)" strokeWidth="1.6" />
          <line x1="18" y1="36" x2="53" y2="36" />
          <line x1="53" y1="20" x2="53" y2="52" strokeWidth="3" />
          <line x1="53" y1="28" x2="77" y2="12" />
          <line x1="77" y1="6" x2="77" y2="12" />
          <line x1="53" y1="44" x2="77" y2="60" />
          <line x1="77" y1="60" x2="77" y2="66" />
          <polygon points="75,58 67,56 71,49" fill={accent} stroke="none" />
          <text x="15" y="30" fontSize="9" className="font-mono-tech" stroke="none" fill={accent}>B</text>
          <text x="84" y="14" fontSize="9" className="font-mono-tech" stroke="none" fill={accent}>C</text>
          <text x="84" y="64" fontSize="9" className="font-mono-tech" stroke="none" fill={accent}>E</text>
        </g>
      )}

      {id === 'mosfet_n' && (
        <g stroke={stroke} strokeWidth="2.1" fill="none">
          <circle cx="64" cy="36" r="24" stroke="var(--border-strong)" strokeWidth="1.6" />
          <line x1="18" y1="48" x2="49" y2="48" />
          <line x1="49" y1="22" x2="49" y2="50" />
          <line x1="56" y1="20" x2="56" y2="28" strokeWidth="2.8" />
          <line x1="56" y1="32" x2="56" y2="40" strokeWidth="2.8" />
          <line x1="56" y1="44" x2="56" y2="52" strokeWidth="2.8" />
          <polyline points="56,24 77,24 77,8" />
          <polyline points="56,36 77,36 77,64" />
          <line x1="56" y1="48" x2="77" y2="48" />
          <polygon points="58,36 66,32 66,40" fill={accent} stroke="none" />
          <text x="16" y="42" fontSize="9" className="font-mono-tech" stroke="none" fill={accent}>G</text>
          <text x="84" y="14" fontSize="9" className="font-mono-tech" stroke="none" fill={accent}>D</text>
          <text x="84" y="64" fontSize="9" className="font-mono-tech" stroke="none" fill={accent}>S</text>
        </g>
      )}

      {id === 'switch_spdt' && (
        <g stroke={stroke} strokeWidth="2.3" fill="none">
          <line x1="16" y1="38" x2="40" y2="38" />
          <circle cx="43" cy="38" r="3" fill="var(--bg-surface)" />
          <line x1="45" y1="36" x2="76" y2="20" stroke={accent} strokeWidth="2.5" />
          <circle cx="80" cy="22" r="3" fill="var(--bg-surface)" />
          <line x1="83" y1="22" x2="104" y2="22" />
          <circle cx="80" cy="52" r="3" fill="var(--bg-surface)" />
          <line x1="83" y1="52" x2="104" y2="52" />
        </g>
      )}

      {id === 'relay' && (
        <g stroke={stroke} strokeWidth="2" fill="none">
          <rect x="20" y="10" width="80" height="52" rx="4" strokeDasharray="4 3" stroke="var(--border-strong)" />
          <rect x="30" y="20" width="16" height="32" fill="var(--bg-surface)" />
          <line x1="30" y1="52" x2="46" y2="20" />
          <line x1="38" y1="10" x2="38" y2="20" />
          <line x1="38" y1="52" x2="38" y2="62" />
          <line x1="46" y1="36" x2="64" y2="36" strokeDasharray="3 2" stroke={accent} />
          <line x1="68" y1="54" x2="68" y2="38" />
          <line x1="68" y1="38" x2="84" y2="22" stroke={copper} strokeWidth="2.4" />
          <circle cx="86" cy="22" r="2.5" />
          <circle cx="86" cy="48" r="2.5" />
        </g>
      )}

      {id === 'fuse' &&
        (standard === 'ansi' ? (
          <g stroke={stroke} strokeWidth="2.4" fill="none">
            <line x1="14" y1="36" x2="34" y2="36" />
            <path d="M 34 36 Q 47 18 60 36 T 86 36" />
            <line x1="86" y1="36" x2="106" y2="36" />
          </g>
        ) : (
          <g stroke={stroke} strokeWidth="2.4" fill="var(--bg-surface)">
            <rect x="34" y="26" width="52" height="20" />
            <line x1="14" y1="36" x2="106" y2="36" />
          </g>
        ))}

      {id === 'opamp' && (
        <g stroke={stroke} strokeWidth="2.2" fill="none">
          <polygon points="35,12 35,60 88,36" fill="var(--bg-surface)" />
          <line x1="14" y1="24" x2="35" y2="24" />
          <line x1="14" y1="48" x2="35" y2="48" />
          <line x1="88" y1="36" x2="108" y2="36" />
          <line x1="56" y1="6" x2="56" y2="21" stroke="var(--accent-red)" />
          <line x1="56" y1="51" x2="56" y2="66" stroke={accent} />
          <text x="41" y="28" fontSize="11" fontWeight="700" stroke="none" fill={stroke}>+</text>
          <text x="42" y="51" fontSize="13" fontWeight="700" stroke="none" fill={stroke}>-</text>
        </g>
      )}

      {id === 'logic_nand' &&
        (standard === 'ansi' ? (
          <g stroke={stroke} strokeWidth="2.3" fill="var(--bg-surface)">
            <line x1="14" y1="24" x2="36" y2="24" />
            <line x1="14" y1="48" x2="36" y2="48" />
            <path d="M 36 14 L 58 14 A 22 22 0 0 1 58 58 L 36 58 Z" />
            <circle cx="85" cy="36" r="4.5" />
            <line x1="90" y1="36" x2="108" y2="36" />
          </g>
        ) : (
          <g stroke={stroke} strokeWidth="2.3" fill="var(--bg-surface)">
            <line x1="14" y1="24" x2="38" y2="24" />
            <line x1="14" y1="48" x2="38" y2="48" />
            <rect x="38" y="14" width="44" height="44" />
            <text x="60" y="42" textAnchor="middle" fontSize="18" fontWeight="700" stroke="none" fill={stroke}>&amp;</text>
            <circle cx="87" cy="36" r="4.5" />
            <line x1="92" y1="36" x2="108" y2="36" />
          </g>
        ))}

      {id === 'power_gnd' && (
        <g stroke={stroke} strokeWidth="2.3" fill="none">
          {/* VCC */}
          <line x1="35" y1="24" x2="35" y2="56" stroke="var(--accent-red)" />
          <line x1="23" y1="24" x2="47" y2="24" stroke="var(--accent-red)" strokeWidth="2.8" />
          <text x="35" y="16" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono-tech" stroke="none" fill="var(--accent-red)">
            +3V3
          </text>
          {/* GND */}
          <line x1="85" y1="18" x2="85" y2="42" />
          <polygon points="71,42 99,42 85,60" fill="var(--accent-cobalt-soft)" />
          <text x="85" y="13" textAnchor="middle" fontSize="10" className="font-mono-tech" stroke="none" fill={accent}>
            GND
          </text>
        </g>
      )}
    </svg>
  );
};
