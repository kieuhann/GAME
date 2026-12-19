import type { VeggieId } from '../../../game/data/schoolRooms'

/** Hand-crafted colorful storybook SVG art for natural crayon ingredients. */
export function VeggieArt({ veggie, className = 'veggie-art', smiling = true }: {
  veggie: VeggieId
  className?: string
  smiling?: boolean
}) {
  return (
    <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
      {veggie === 'carrot' && (
        <g>
          <path d="M46 25 C40 12 31 11 33 19 C35 23 41 26 46 27 Z" fill="#4CAF50" stroke="#263b2d" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M48 25 C48 10 56 8 56 17 C56 22 52 25 48 27 Z" fill="#63C75A" stroke="#263b2d" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M51 26 C60 15 68 18 62 25 C58 28 54 28 51 28 Z" fill="#3D9947" stroke="#263b2d" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M32 30 C38 22 58 22 64 30 C67 38 56 80 48 86 C40 80 29 38 32 30 Z" fill="#F58220" stroke="#263b2d" strokeWidth="3" strokeLinejoin="round" />
          <path d="M38 40 H47 M49 54 H58 M41 67 H49" stroke="#C95E0E" strokeWidth="2.4" strokeLinecap="round" />
          {smiling && (
            <g>
              <circle cx="42" cy="46" r="2.7" fill="#263b2d" />
              <circle cx="54" cy="46" r="2.7" fill="#263b2d" />
              <circle cx="38" cy="50" r="3" fill="#FFB3A7" opacity="0.8" />
              <circle cx="58" cy="50" r="3" fill="#FFB3A7" opacity="0.8" />
              <path d="M44 51 Q48 56 52 51" fill="none" stroke="#263b2d" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          )}
        </g>
      )}

      {veggie === 'turmeric' && (
        <g>
          <path d="M23 58 C18 44 26 30 39 30 C44 20 58 18 66 28 C76 30 80 43 74 54 C71 65 56 76 41 76 C28 76 24 68 23 58 Z" fill="#F6B81A" stroke="#263b2d" strokeWidth="3" strokeLinejoin="round" />
          <path d="M35 38 Q44 42 52 38 M32 54 Q43 58 55 54 M44 66 Q54 68 62 63" fill="none" stroke="#C98808" strokeWidth="2.3" strokeLinecap="round" />
          <circle cx="66" cy="36" r="4" fill="#FFE680" opacity="0.7" />
          {smiling && (
            <g>
              <circle cx="42" cy="47" r="2.8" fill="#263b2d" />
              <circle cx="56" cy="47" r="2.8" fill="#263b2d" />
              <circle cx="37" cy="51" r="3.2" fill="#FF9278" opacity="0.75" />
              <circle cx="61" cy="51" r="3.2" fill="#FF9278" opacity="0.75" />
              <path d="M45 52 Q49 57 53 52" fill="none" stroke="#263b2d" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          )}
        </g>
      )}

      {veggie === 'beetroot' && (
        <g>
          <path d="M47 32 C41 18 28 14 27 23 C26 30 37 33 45 34 Z" fill="#4CAF50" stroke="#263b2d" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M49 32 C55 18 68 14 69 23 C70 30 59 33 51 34 Z" fill="#63C75A" stroke="#263b2d" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M48 31 C45 14 53 10 52 24 Z" fill="#3D9947" stroke="#263b2d" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M48 31 C65 31 74 44 72 58 C70 70 55 77 48 87 C41 77 26 70 24 58 C22 44 31 31 48 31 Z" fill="#D83B6C" stroke="#263b2d" strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="38" cy="43" rx="6" ry="4" fill="#FF8BB0" opacity="0.55" transform="rotate(-24 38 43)" />
          {smiling && (
            <g>
              <circle cx="40" cy="54" r="2.8" fill="#263b2d" />
              <circle cx="56" cy="54" r="2.8" fill="#263b2d" />
              <circle cx="35" cy="58" r="3.4" fill="#FFA6C1" opacity="0.85" />
              <circle cx="61" cy="58" r="3.4" fill="#FFA6C1" opacity="0.85" />
              <path d="M44 59 Q48 64 52 59" fill="none" stroke="#263b2d" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          )}
        </g>
      )}

      {veggie === 'gac' && (
        <g>
          <path d="M48 16 V26" stroke="#4D7C35" strokeWidth="4" strokeLinecap="round" />
          <path d="M48 22 C56 15 65 18 61 25 C57 27 52 25 48 23 Z" fill="#52B755" stroke="#263b2d" strokeWidth="2.3" />
          <ellipse cx="48" cy="54" rx="27" ry="29" fill="#E6462E" stroke="#263b2d" strokeWidth="3" />
          <circle cx="29" cy="44" r="3.2" fill="#FF8C5A" />
          <circle cx="67" cy="44" r="3.2" fill="#FF8C5A" />
          <circle cx="32" cy="67" r="3.2" fill="#FF8C5A" />
          <circle cx="64" cy="67" r="3.2" fill="#FF8C5A" />
          <circle cx="48" cy="31" r="3" fill="#FF8C5A" />
          <circle cx="48" cy="76" r="3" fill="#FF8C5A" />
          {smiling && (
            <g>
              <circle cx="40" cy="52" r="2.8" fill="#263b2d" />
              <circle cx="56" cy="52" r="2.8" fill="#263b2d" />
              <circle cx="35" cy="56" r="3.2" fill="#FFD175" opacity="0.8" />
              <circle cx="61" cy="56" r="3.2" fill="#FFD175" opacity="0.8" />
              <path d="M43 58 Q48 63 53 58" fill="none" stroke="#263b2d" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          )}
        </g>
      )}

      {veggie === 'spinach' && (
        <g>
          <path d="M48 82 V56" stroke="#2E7D32" strokeWidth="4" strokeLinecap="round" />
          <path d="M48 68 C24 64 16 40 30 24 C42 18 52 34 48 68 Z" fill="#3CA352" stroke="#263b2d" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M48 68 C72 64 80 40 66 24 C54 18 44 34 48 68 Z" fill="#52C462" stroke="#263b2d" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M48 64 C35 42 38 18 48 14 C58 18 61 42 48 64 Z" fill="#46B856" stroke="#263b2d" strokeWidth="2.8" strokeLinejoin="round" />
          {smiling && (
            <g>
              <circle cx="43" cy="40" r="2.6" fill="#263b2d" />
              <circle cx="53" cy="40" r="2.6" fill="#263b2d" />
              <path d="M45 46 Q48 50 51 46" fill="none" stroke="#263b2d" strokeWidth="2.3" strokeLinecap="round" />
            </g>
          )}
        </g>
      )}

      {veggie === 'sweetpotato' && (
        <g>
          <path d="M22 60 C20 42 42 22 68 24 C78 26 80 40 72 54 C60 72 34 78 24 68 C22 66 22 63 22 60 Z" fill="#8B56C9" stroke="#263b2d" strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="44" cy="39" rx="7" ry="4" fill="#C49CFF" opacity="0.55" transform="rotate(-24 44 39)" />
          {smiling && (
            <g>
              <circle cx="43" cy="50" r="2.8" fill="#263b2d" />
              <circle cx="56" cy="47" r="2.8" fill="#263b2d" />
              <circle cx="38" cy="54" r="3" fill="#FFA6C1" opacity="0.8" />
              <circle cx="61" cy="51" r="3" fill="#FFA6C1" opacity="0.8" />
              <path d="M46 54 Q50 58 54 53" fill="none" stroke="#263b2d" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          )}
        </g>
      )}
    </svg>
  )
}

/** Expressive storybook mascot for Memory & Story feedback. */
export function MoodMascot({ mood }: { mood: 'idle' | 'happy' | 'oops' | 'win' }) {
  return (
    <svg viewBox="0 0 96 96" className="mood-mascot" data-mood={mood} aria-hidden="true">
      {/* Warm crayon body */}
      <circle cx="48" cy="52" r="31" fill={mood === 'oops' ? '#FFE2A8' : mood === 'happy' || mood === 'win' ? '#FFD54F' : '#FFF0B8'} stroke="#263b2d" strokeWidth="3" />
      {/* Leaf crown */}
      <path d="M48 22 C40 10 30 14 35 23 C39 26 44 25 48 23 Z" fill="#4CAF50" stroke="#263b2d" strokeWidth="2.5" />
      <path d="M48 22 C56 10 66 14 61 23 C57 26 52 25 48 23 Z" fill="#68CC62" stroke="#263b2d" strokeWidth="2.5" />
      {/* Cheeks */}
      <circle cx="31" cy="56" r="5" fill="#FF8FA3" opacity={mood === 'oops' ? '0.45' : '0.8'} />
      <circle cx="65" cy="56" r="5" fill="#FF8FA3" opacity={mood === 'oops' ? '0.45' : '0.8'} />

      {mood === 'idle' && (
        <g>
          <circle cx="38" cy="48" r="3.5" fill="#263b2d" />
          <circle cx="58" cy="48" r="3.5" fill="#263b2d" />
          <path d="M41 58 Q48 64 55 58" fill="none" stroke="#263b2d" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}

      {(mood === 'happy' || mood === 'win') && (
        <g>
          {/* Laughing squinting eyes */}
          <path d="M33 49 Q38 42 43 49" fill="none" stroke="#263b2d" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M53 49 Q58 42 63 49" fill="none" stroke="#263b2d" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M38 56 Q48 69 58 56 Z" fill="#E85A4F" stroke="#263b2d" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M16 32 L19 25 L22 32 L29 35 L22 38 L19 45 L16 38 L9 35 Z" fill="#FFC93C" stroke="#263b2d" strokeWidth="1.6" />
          <path d="M76 26 L78 21 L80 26 L85 28 L80 30 L78 35 L76 30 L71 28 Z" fill="#FF7EA5" stroke="#263b2d" strokeWidth="1.5" />
        </g>
      )}

      {mood === 'oops' && (
        <g>
          {/* Cute scrunched face */}
          <path d="M33 44 L42 49 L33 53" fill="none" stroke="#263b2d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M63 44 L54 49 L63 53" fill="none" stroke="#263b2d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M40 61 Q44 57 48 61 Q52 65 56 61" fill="none" stroke="#263b2d" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      )}
    </svg>
  )
}

/** Cute crayon racing car character for the Speed Race room. */
export function CrayonRacerArt({ jumping }: { jumping: boolean }) {
  return (
    <svg viewBox="0 0 110 74" className="crayon-racer-art" data-jumping={jumping} aria-hidden="true">
      {/* Crayon body horizontal */}
      <rect x="14" y="20" width="60" height="30" rx="10" fill="#F58220" stroke="#263b2d" strokeWidth="3" />
      <rect x="28" y="20" width="26" height="30" fill="#FFC93C" stroke="#263b2d" strokeWidth="2.5" />
      {/* Crayon tip */}
      <path d="M74 21 L98 35 L74 49 Z" fill="#F58220" stroke="#263b2d" strokeWidth="3" strokeLinejoin="round" />
      <path d="M88 29 L98 35 L88 41 Z" fill="#C95E0E" />
      {/* Happy face on crayon */}
      <circle cx="37" cy="33" r="2.6" fill="#263b2d" />
      <circle cx="47" cy="33" r="2.6" fill="#263b2d" />
      <path d="M39 39 Q42 43 45 39" fill="none" stroke="#263b2d" strokeWidth="2.2" strokeLinecap="round" />
      {/* Racing wheels */}
      <circle cx="28" cy="54" r="10" fill="#263b2d" />
      <circle cx="28" cy="54" r="4.5" fill="#FFF8E7" />
      <circle cx="64" cy="54" r="10" fill="#263b2d" />
      <circle cx="64" cy="54" r="4.5" fill="#FFF8E7" />
      {/* Turbo flame */}
      <path d="M13 30 L2 35 L13 40 Z" fill="#4FB3E8" stroke="#263b2d" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  )
}
