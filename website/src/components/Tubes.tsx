import { cx } from './ui'

export type TubeVariant = 'hero' | 'about' | 'reach' | 'dark' | 'contact'

/**
 * Simple, minimal curved ribbons and hollow tube lines inspired by PATTERN.jpeg.
 * Pure vector on a transparent background so every section stays crisp pure white
 * (or deep charcoal on dark sections) with no dots or stars.
 */
export function Tubes({
  variant,
  inner,
  className,
}: {
  variant: TubeVariant
  /** colour of the hollow centre when using dark/non-white backgrounds */
  inner?: string
  className?: string
}) {
  const hole = inner ?? (variant === 'dark' ? '#262626' : '#FFFFFF')
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 820"
      preserveAspectRatio="xMidYMid slice"
      className={cx('pointer-events-none absolute inset-0 h-full w-full', className)}
      fill="none"
    >
      {variant === 'hero' && (
        <>
          {/* Top-right layered coral/orange sweeping waves */}
          <path d="M980 -20 C 1020 150 1160 155 1290 205 C 1380 240 1415 330 1460 400 L 1460 -20 Z" fill="#FF8A57" fillOpacity="0.16" />
          <path d="M1070 -20 C 1105 120 1235 125 1350 185 C 1415 218 1435 280 1460 325 L 1460 -20 Z" fill="#FF6B35" fillOpacity="0.18" />
          <path d="M880 -20 C 930 135 1100 130 1230 185 C 1350 235 1390 355 1460 460 L 1460 410 C 1400 320 1365 215 1245 168 C 1110 115 955 118 920 -20 Z" fill="#FF6B35" fillOpacity="0.09" />

          {/* Bottom-left layered charcoal + muted terracotta wave */}
          <path d="M-20 490 C 60 630 190 660 320 690 C 440 718 520 770 570 840 L -20 840 Z" fill="#FF6B35" fillOpacity="0.11" />
          <path d="M-20 555 C 55 660 180 680 300 710 C 405 736 470 785 510 840 L -20 840 Z" fill="#FF8A57" fillOpacity="0.22" />
          <path d="M-20 620 C 45 695 160 705 265 730 C 350 750 400 790 430 840 L -20 840 Z" fill="#2F3438" fillOpacity="0.12" />

          {/* Delicate top-left tube arc */}
          <path d="M-30 145 C 85 165 155 85 160 -20" stroke="#FF6B35" strokeOpacity="0.28" strokeWidth="1.5" />
          <path d="M-30 122 C 65 140 130 70 135 -20" stroke="#FF6B35" strokeOpacity="0.10" strokeWidth="26" strokeLinecap="round" />

          {/* Minimal bottom-right hollow tube */}
          <path d="M1265 840 C 1270 725 1355 665 1460 665" stroke="#FF6B35" strokeOpacity="0.32" strokeWidth="1.5" />
          <path d="M1292 840 C 1296 742 1368 692 1460 692" stroke="#2F3438" strokeOpacity="0.12" strokeWidth="1.5" />
          <path d="M1325 840 C 1328 765 1385 720 1460 720" stroke="#FF8A57" strokeOpacity="0.18" strokeWidth="14" strokeLinecap="round" />
        </>
      )}

      {variant === 'about' && (
        <>
          <path d="M1120 -20 C 1170 120 1310 130 1460 220" stroke="#FF8A57" strokeOpacity="0.18" strokeWidth="26" strokeLinecap="round" />
          <path d="M1120 -20 C 1170 120 1310 130 1460 220" stroke="#FFFFFF" strokeWidth="20" strokeLinecap="round" />
          <path d="M-30 690 C 90 690 155 745 190 840" stroke="#2F3438" strokeOpacity="0.08" strokeWidth="24" strokeLinecap="round" />
          <path d="M-30 690 C 90 690 155 745 190 840" stroke="#FFFFFF" strokeWidth="18" strokeLinecap="round" />
        </>
      )}

      {variant === 'reach' && (
        <>
          {/* Flowing layered coral wave bottom-right */}
          <path d="M1460 520 C 1330 560 1265 650 1190 730 C 1135 788 1090 815 1030 840 L 1460 840 Z" fill="#FF8A57" fillOpacity="0.14" />
          <path d="M1460 590 C 1355 620 1295 690 1235 760 C 1195 806 1155 825 1110 840 L 1460 840 Z" fill="#FF6B35" fillOpacity="0.12" />
          {/* Simple top-left hollow tube */}
          <path d="M-30 120 H 190 a 70 70 0 0 1 70 70 V 250" stroke="#FF8A57" strokeOpacity="0.30" strokeWidth="26" strokeLinecap="round" />
          <path d="M-30 120 H 190 a 70 70 0 0 1 70 70 V 250" stroke="#FFFFFF" strokeWidth="20" strokeLinecap="round" />
          {/* Minimal bottom-left curve */}
          <path d="M-20 710 C 80 710 140 765 160 840" stroke="#2F3438" strokeOpacity="0.14" strokeWidth="1.5" />
        </>
      )}

      {variant === 'dark' && (
        <>
          {/* Subtle sweeping tubes on charcoal/ink */}
          <path d="M-40 610 C 260 610 380 240 760 240 S 1220 620 1480 560" stroke="#FF8A57" strokeOpacity="0.22" strokeWidth="28" strokeLinecap="round" />
          <path d="M-40 610 C 260 610 380 240 760 240 S 1220 620 1480 560" stroke={hole} strokeWidth="22" strokeLinecap="round" />
          <path d="M1100 -30 V 100 a 70 70 0 0 0 70 70 H 1480" stroke="#FFFFFF" strokeOpacity="0.10" strokeWidth="26" strokeLinecap="round" />
          <path d="M1100 -30 V 100 a 70 70 0 0 0 70 70 H 1480" stroke={hole} strokeWidth="20" strokeLinecap="round" />
        </>
      )}

      {variant === 'contact' && (
        <>
          <path d="M1460 120 H 1220 a 68 68 0 0 0 -68 68 V 440" stroke="#FF8A57" strokeOpacity="0.25" strokeWidth="24" strokeLinecap="round" />
          <path d="M1460 120 H 1220 a 68 68 0 0 0 -68 68 V 440" stroke="#FFFFFF" strokeWidth="18" strokeLinecap="round" />
          <path d="M-20 680 C 120 680 200 740 245 840" stroke="#FF6B35" strokeOpacity="0.12" strokeWidth="2" />
          <path d="M-20 715 C 90 715 155 765 190 840" stroke="#2F3438" strokeOpacity="0.10" strokeWidth="20" strokeLinecap="round" />
        </>
      )}
    </svg>
  )
}
