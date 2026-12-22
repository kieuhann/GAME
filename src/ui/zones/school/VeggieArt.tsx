import type { VeggieId } from '../../../game/data/schoolRooms'

/**
 * Botanical earth-pastel SVG art for natural crayon ingredients:
 * accurate silhouettes, leafy stems, rhizome rings, gac spines, and cacao flutes.
 */
export function VeggieArt({ veggie, className = 'veggie-art', smiling = true }: {
  veggie: VeggieId
  className?: string
  smiling?: boolean
}) {
  return (
    <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
      {veggie === 'carrot' && (
        <g>
          {/* Feathery pinnate carrot foliage & stems */}
          <path d="M47 29 C41 18 33 13 27 17 M47 28 C44 15 47 8 50 13 M50 29 C57 18 66 14 70 19" fill="none" stroke="#4F8A4D" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M35 16 C31 11 26 14 31 19 M41 19 C36 16 34 22 40 23 M54 17 C57 10 64 13 59 19 M62 20 C67 16 72 21 65 24 M48 14 C44 9 53 7 52 15" fill="#6AA85E" stroke="#365936" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Tapered carrot root with natural horizontal lenticel ridges */}
          <path d="M33 32 C37 25 59 25 63 32 C65 40 55 77 48 87 C41 77 31 40 33 32 Z" fill="#DE7D3B" stroke="#423225" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M39 32 C44 29 52 29 57 32" fill="none" stroke="#6E9955" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M37 42 H46 M50 52 H58 M40 63 H49 M44 74 H51" stroke="#B55B24" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M38 37 C37 48 41 64 45 77" fill="none" stroke="#F4AD74" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
          {smiling && (
            <g>
              <circle cx="42" cy="48" r="2.4" fill="#3A2C21" />
              <circle cx="54" cy="48" r="2.4" fill="#3A2C21" />
              <circle cx="38" cy="52" r="2.8" fill="#E99A88" opacity="0.7" />
              <circle cx="58" cy="52" r="2.8" fill="#E99A88" opacity="0.7" />
              <path d="M44 53 Q48 57 52 53" fill="none" stroke="#3A2C21" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          )}
        </g>
      )}

      {veggie === 'turmeric' && (
        <g>
          {/* Fresh turmeric sprout leaf */}
          <path d="M62 28 C66 15 76 11 79 18 C75 24 68 27 62 28 Z" fill="#6AA85E" stroke="#365936" strokeWidth="2.2" strokeLinejoin="round" />
          {/* Multi-fingered branching turmeric rhizome */}
          <path d="M20 59 C15 49 21 37 33 37 C37 25 51 22 61 29 C70 28 78 36 76 47 C79 56 71 65 62 63 C58 74 44 78 33 74 C23 73 20 66 20 59 Z" fill="#DDA633" stroke="#4A361F" strokeWidth="2.8" strokeLinejoin="round" />
          {/* Characteristic horizontal rhizome rings/nodes (đốt củ nghệ) */}
          <path d="M27 46 C31 53 31 63 28 70" fill="none" stroke="#A67418" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M39 32 C43 44 43 60 39 73" fill="none" stroke="#A67418" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M53 29 C57 42 57 58 53 70" fill="none" stroke="#A67418" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M65 34 C68 42 68 53 64 60" fill="none" stroke="#A67418" strokeWidth="2" strokeLinecap="round" />
          {/* Tiny organic root hairs */}
          <path d="M34 75 L31 82 M46 76 L47 83 M57 71 L61 78" stroke="#9B7240" strokeWidth="1.6" strokeLinecap="round" />
          {/* Warm amber inner glow highlight */}
          <ellipse cx="32" cy="46" rx="5" ry="3" fill="#F6D57E" opacity="0.65" transform="rotate(-20 32 46)" />
          {smiling && (
            <g>
              <circle cx="43" cy="49" r="2.5" fill="#3A2C21" />
              <circle cx="56" cy="49" r="2.5" fill="#3A2C21" />
              <circle cx="38" cy="53" r="2.8" fill="#E89B7C" opacity="0.7" />
              <circle cx="61" cy="53" r="2.8" fill="#E89B7C" opacity="0.7" />
              <path d="M46 54 Q49.5 58 53 54" fill="none" stroke="#3A2C21" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          )}
        </g>
      )}

      {veggie === 'beetroot' && (
        <g>
          {/* Burgundy red stems & veined heart-shaped leaves */}
          <path d="M45 36 C41 26 34 21 29 18 M48 35 V16 M51 36 C56 26 62 21 67 18" fill="none" stroke="#9C314E" strokeWidth="3" strokeLinecap="round" />
          <path d="M29 18 C20 12 18 25 28 29 C34 31 39 27 37 21 Z" fill="#5D9955" stroke="#365936" strokeWidth="2.2" />
          <path d="M48 16 C40 6 56 6 54 18 C52 24 46 24 48 16 Z" fill="#6FAD62" stroke="#365936" strokeWidth="2.2" />
          <path d="M67 18 C76 12 78 25 68 29 C62 31 57 27 59 21 Z" fill="#548E4D" stroke="#365936" strokeWidth="2.2" />
          {/* Leaf red center veins */}
          <path d="M25 22 L33 25 M48 12 L48 21 M71 22 L63 25" stroke="#9C314E" strokeWidth="1.5" strokeLinecap="round" />
          {/* Deep burgundy beetroot bulb & slender taproot tail */}
          <path d="M48 34 C65 34 73 46 71 59 C69 70 57 75 50 81 L48 90 L46 81 C39 75 27 70 25 59 C23 46 31 34 48 34 Z" fill="#9E3150" stroke="#3F212B" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M35 45 C39 42 56 42 61 45" fill="none" stroke="#78223A" strokeWidth="1.8" strokeLinecap="round" />
          <ellipse cx="37" cy="48" rx="5.5" ry="3.5" fill="#CF6B88" opacity="0.5" transform="rotate(-24 37 48)" />
          {smiling && (
            <g>
              <circle cx="40" cy="56" r="2.5" fill="#2F1B22" />
              <circle cx="56" cy="56" r="2.5" fill="#2F1B22" />
              <circle cx="35" cy="60" r="3" fill="#E698AE" opacity="0.7" />
              <circle cx="61" cy="60" r="3" fill="#E698AE" opacity="0.7" />
              <path d="M44 61 Q48 65 52 61" fill="none" stroke="#2F1B22" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          )}
        </g>
      )}

      {veggie === 'gac' && (
        <g>
          {/* Woody vine stem, tendril & lobed leaf */}
          <path d="M48 16 C48 21 48 25 48 27 M48 18 C42 15 39 11 43 9" fill="none" stroke="#5A7A3A" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M49 21 C58 14 67 16 64 24 C59 27 54 25 49 23 Z" fill="#639E54" stroke="#365936" strokeWidth="2" />
          {/* Plump oval spiny gac fruit */}
          <ellipse cx="48" cy="55" rx="26" ry="28" fill="#CF4D32" stroke="#47241A" strokeWidth="2.8" />
          {/* Characteristic conical spines/bumps around edge & surface (gai gấc) */}
          <path d="M23 44 L17 42 L22 49 M22 57 L16 58 L23 62 M28 71 L23 76 L32 75 M73 44 L79 42 L74 49 M74 57 L80 58 L73 62 M68 71 L73 76 L64 75 M41 28 L39 22 L46 27 M55 28 L57 22 L50 27" fill="#E4714A" stroke="#47241A" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M32 39 L35 35 L37 40 M60 39 L63 35 L65 40 M31 66 L34 62 L37 67 M59 66 L62 62 L65 67 M46 75 L48 71 L50 75 M46 35 L48 31 L50 35" fill="#F09464" stroke="#7A2D1A" strokeWidth="1.4" strokeLinejoin="round" />
          {smiling && (
            <g>
              <circle cx="40" cy="53" r="2.5" fill="#3A221B" />
              <circle cx="56" cy="53" r="2.5" fill="#3A221B" />
              <circle cx="35" cy="57" r="2.8" fill="#F2B87E" opacity="0.7" />
              <circle cx="61" cy="57" r="2.8" fill="#F2B87E" opacity="0.7" />
              <path d="M44 58 Q48 62 52 58" fill="none" stroke="#3A221B" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          )}
        </g>
      )}

      {veggie === 'cacao' && (
        <g>
          {/* Woody cacao stem & glossy leaf */}
          <path d="M48 15 V25" stroke="#5A3E28" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M49 20 C59 12 70 16 65 25 C60 28 53 26 49 23 Z" fill="#5D9554" stroke="#365936" strokeWidth="2.1" />
          {/* Elongated cacao pod with tapered tip */}
          <path d="M48 24 C66 26 73 43 70 61 C67 74 56 84 48 87 C40 84 29 74 26 61 C23 43 30 26 48 24 Z" fill="#9A5B36" stroke="#3F2617" strokeWidth="2.8" strokeLinejoin="round" />
          {/* Characteristic longitudinal cacao pod grooves/flutes (rãnh múi dọc) */}
          <path d="M48 25 C48 45 48 67 48 86" fill="none" stroke="#66391F" strokeWidth="2" />
          <path d="M39 27 C34 45 35 66 42 83" fill="none" stroke="#66391F" strokeWidth="2" />
          <path d="M57 27 C62 45 61 66 54 83" fill="none" stroke="#66391F" strokeWidth="2" />
          <ellipse cx="38" cy="43" rx="4" ry="8" fill="#C98A55" opacity="0.45" transform="rotate(-10 38 43)" />
          {smiling && (
            <g>
              <circle cx="41" cy="54" r="2.4" fill="#2E1B10" />
              <circle cx="55" cy="54" r="2.4" fill="#2E1B10" />
              <circle cx="36" cy="58" r="2.7" fill="#DCA078" opacity="0.7" />
              <circle cx="60" cy="58" r="2.7" fill="#DCA078" opacity="0.7" />
              <path d="M44 59 Q48 63 52 59" fill="none" stroke="#2E1B10" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          )}
        </g>
      )}

      {veggie === 'spinach' && (
        <g>
          {/* Crisp bundled stems */}
          <path d="M45 83 L47 56 M48 84 V54 M51 83 L49 56" stroke="#3B7A43" strokeWidth="3.2" strokeLinecap="round" />
          {/* Layered ruffled dark-emerald oval leaves with center veins */}
          <path d="M47 67 C24 63 17 41 29 25 C40 18 51 35 47 67 Z" fill="#468B4E" stroke="#2D5231" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M49 67 C72 63 79 41 67 25 C56 18 45 35 49 67 Z" fill="#5CA45E" stroke="#2D5231" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M48 63 C35 43 38 19 48 14 C58 19 61 43 48 63 Z" fill="#529A56" stroke="#2D5231" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M33 34 L45 55 M63 34 L51 55 M48 22 V56" stroke="#7BC27A" strokeWidth="1.6" strokeLinecap="round" />
          {smiling && (
            <g>
              <circle cx="43" cy="41" r="2.3" fill="#243A26" />
              <circle cx="53" cy="41" r="2.3" fill="#243A26" />
              <path d="M45 46 Q48 50 51 46" fill="none" stroke="#243A26" strokeWidth="2.1" strokeLinecap="round" />
            </g>
          )}
        </g>
      )}

      {veggie === 'sweetpotato' && (
        <g>
          <path d="M66 26 C72 18 81 19 79 27 C75 30 70 29 66 26 Z" fill="#639E54" stroke="#365936" strokeWidth="2" />
          <path d="M21 62 C19 46 39 24 66 25 C77 27 80 41 72 54 C60 72 34 78 23 69 C21 67 21 65 21 62 Z" fill="#7D5A9D" stroke="#3B294A" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M34 44 H42 M54 61 H62" stroke="#5B3F75" strokeWidth="1.9" strokeLinecap="round" />
          <ellipse cx="44" cy="39" rx="6.5" ry="3.5" fill="#B79BD1" opacity="0.5" transform="rotate(-24 44 39)" />
          {smiling && (
            <g>
              <circle cx="43" cy="51" r="2.4" fill="#2C1D38" />
              <circle cx="56" cy="48" r="2.4" fill="#2C1D38" />
              <circle cx="38" cy="55" r="2.7" fill="#E3A5BC" opacity="0.7" />
              <circle cx="61" cy="52" r="2.7" fill="#E3A5BC" opacity="0.7" />
              <path d="M46 55 Q50 59 54 54" fill="none" stroke="#2C1D38" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          )}
        </g>
      )}

      {veggie === 'tomato' && (
        <g>
          {/* Curved green vine stem & 5-pointed leafy calyx */}
          <path d="M48 25 C47 17 51 11 58 12" fill="none" stroke="#4D7E42" strokeWidth="3.2" strokeLinecap="round" />
          {/* Plump glossy round tomato */}
          <path d="M48 27 C67 26 78 39 76 57 C74 74 62 84 48 84 C34 84 22 74 20 57 C18 39 29 26 48 27 Z" fill="#D4473A" stroke="#4B1F1B" strokeWidth="2.8" />
          {/* Natural tomato dimple & star-shaped green calyx */}
          <path d="M48 26 L36 22 L43 31 L30 34 L44 35 L48 42 L52 35 L66 34 L53 31 L60 22 Z" fill="#5A964D" stroke="#31542B" strokeWidth="1.9" strokeLinejoin="round" />
          {/* Soft natural gloss highlight */}
          <ellipse cx="33" cy="46" rx="5.5" ry="9" fill="#F29B8E" opacity="0.55" transform="rotate(-18 33 46)" />
          {smiling && (
            <g>
              <circle cx="40" cy="57" r="2.5" fill="#3B1A17" />
              <circle cx="56" cy="57" r="2.5" fill="#3B1A17" />
              <circle cx="35" cy="61" r="2.9" fill="#F2A499" opacity="0.75" />
              <circle cx="61" cy="61" r="2.9" fill="#F2A499" opacity="0.75" />
              <path d="M44 62 Q48 66 52 62" fill="none" stroke="#3B1A17" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          )}
        </g>
      )}

      {veggie === 'cabbage' && (
        <g>
          {/* Outer ruffled spreading cabbage leaves */}
          <path d="M22 62 C11 50 15 30 30 24 C36 14 58 14 66 24 C81 30 85 50 74 62 C78 76 62 86 48 84 C34 86 18 76 22 62 Z" fill="#5B9B56" stroke="#2D522B" strokeWidth="2.6" strokeLinejoin="round" />
          {/* Middle overlapping cupped cabbage leaves */}
          <path d="M26 56 C22 38 35 24 48 25 C61 24 74 38 70 56 C67 72 58 80 48 80 C38 80 29 72 26 56 Z" fill="#77B56B" stroke="#355E32" strokeWidth="2.3" />
          <path d="M30 42 C38 34 52 38 56 54 C59 66 51 78 39 76 C28 73 24 54 30 42 Z" fill="#8CC77E" stroke="#3C6B38" strokeWidth="2" />
          <path d="M66 42 C58 34 45 39 42 54 C39 67 47 78 58 76 C68 73 72 54 66 42 Z" fill="#9FD490" stroke="#3C6B38" strokeWidth="2" />
          {/* Crisp pale-sage leaf veins */}
          <path d="M48 79 V52 M48 68 L36 58 M48 66 L60 56" fill="none" stroke="#E2F2D5" strokeWidth="2.2" strokeLinecap="round" />
          {smiling && (
            <g>
              <circle cx="41" cy="54" r="2.4" fill="#264024" />
              <circle cx="55" cy="54" r="2.4" fill="#264024" />
              <circle cx="36" cy="58" r="2.6" fill="#E3A5AE" opacity="0.65" />
              <circle cx="60" cy="58" r="2.6" fill="#E3A5AE" opacity="0.65" />
              <path d="M45 59 Q48 63 51 59" fill="none" stroke="#264024" strokeWidth="2.1" strokeLinecap="round" />
            </g>
          )}
        </g>
      )}
    </svg>
  )
}

/** Expressive warm pastel storybook mascot for Memory & Story feedback. */
export function MoodMascot({ mood }: { mood: 'idle' | 'happy' | 'oops' | 'win' }) {
  return (
    <svg viewBox="0 0 96 96" className="mood-mascot" data-mood={mood} aria-hidden="true">
      <circle cx="48" cy="52" r="31" fill={mood === 'oops' ? '#F3DFBE' : mood === 'happy' || mood === 'win' ? '#F2CE74' : '#F8E9C2'} stroke="#3D3127" strokeWidth="2.8" />
      <path d="M48 22 C40 11 31 15 36 23 C40 26 44 25 48 23 Z" fill="#639E5C" stroke="#3D3127" strokeWidth="2.2" />
      <path d="M48 22 C56 11 65 15 60 23 C56 26 52 25 48 23 Z" fill="#7AB570" stroke="#3D3127" strokeWidth="2.2" />
      <circle cx="31" cy="56" r="4.8" fill="#E3999E" opacity={mood === 'oops' ? '0.45' : '0.75'} />
      <circle cx="65" cy="56" r="4.8" fill="#E3999E" opacity={mood === 'oops' ? '0.45' : '0.75'} />

      {mood === 'idle' && (
        <g>
          <circle cx="38" cy="48" r="3.2" fill="#3D3127" />
          <circle cx="58" cy="48" r="3.2" fill="#3D3127" />
          <path d="M41 58 Q48 64 55 58" fill="none" stroke="#3D3127" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      )}

      {(mood === 'happy' || mood === 'win') && (
        <g>
          <path d="M33 49 Q38 42 43 49" fill="none" stroke="#3D3127" strokeWidth="3" strokeLinecap="round" />
          <path d="M53 49 Q58 42 63 49" fill="none" stroke="#3D3127" strokeWidth="3" strokeLinecap="round" />
          <path d="M38 56 Q48 68 58 56 Z" fill="#C9645A" stroke="#3D3127" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M16 32 L19 25 L22 32 L29 35 L22 38 L19 45 L16 38 L9 35 Z" fill="#E6B94D" stroke="#3D3127" strokeWidth="1.5" />
          <path d="M76 26 L78 21 L80 26 L85 28 L80 30 L78 35 L76 30 L71 28 Z" fill="#DC879A" stroke="#3D3127" strokeWidth="1.5" />
        </g>
      )}

      {mood === 'oops' && (
        <g>
          <path d="M33 44 L42 49 L33 53" fill="none" stroke="#3D3127" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M63 44 L54 49 L63 53" fill="none" stroke="#3D3127" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M40 61 Q44 57 48 61 Q52 65 56 61" fill="none" stroke="#3D3127" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      )}
    </svg>
  )
}

/** Cute earth-pastel crayon racing character. */
export function CrayonRacerArt({ jumping }: { jumping: boolean }) {
  return (
    <svg viewBox="0 0 110 74" className="crayon-racer-art" data-jumping={jumping} aria-hidden="true">
      <rect x="14" y="20" width="60" height="30" rx="10" fill="#DC7D3E" stroke="#3D3127" strokeWidth="2.8" />
      <rect x="28" y="20" width="26" height="30" fill="#ECC059" stroke="#3D3127" strokeWidth="2.3" />
      <path d="M74 21 L98 35 L74 49 Z" fill="#DC7D3E" stroke="#3D3127" strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M88 29 L98 35 L88 41 Z" fill="#B45A24" />
      <circle cx="37" cy="33" r="2.5" fill="#3D3127" />
      <circle cx="47" cy="33" r="2.5" fill="#3D3127" />
      <path d="M39 39 Q42 43 45 39" fill="none" stroke="#3D3127" strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="28" cy="54" r="10" fill="#3D3127" />
      <circle cx="28" cy="54" r="4.5" fill="#FAF3E3" />
      <circle cx="64" cy="54" r="10" fill="#3D3127" />
      <circle cx="64" cy="54" r="4.5" fill="#FAF3E3" />
      <path d="M13 30 L2 35 L13 40 Z" fill="#79B4CE" stroke="#3D3127" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  )
}

/** Animated pointing hand icon for no-text visual guidance. */
export function HandPointerIcon({ className = 'hand-pointer-icon' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        d="M21 8 C19 8 17.5 9.5 17.5 11.5 V25 L14.5 22.5 C12.8 21.2 10.3 21.8 9.5 23.8 C8.8 25.5 9.5 27.3 11 28.4 L19.2 35.8 C21 37.4 23.4 38.5 26 38.5 H29.5 C34.5 38.5 38.5 34.5 38.5 29.5 V22 C38.5 20.1 37 18.6 35.1 18.6 C34.2 18.6 33.4 19 32.8 19.6 C32.3 18.1 30.9 17 29.3 17 C28.4 17 27.5 17.4 26.9 18 C26.4 16.5 25.1 15.5 23.5 15.5 C23.1 15.5 22.8 15.6 22.5 15.7 V11.5 C22.5 9.5 22.8 8 21 8 Z"
        fill="#F6D7AE"
        stroke="#3D3127"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="6" r="2.2" fill="#E6B94D" />
    </svg>
  )
}
