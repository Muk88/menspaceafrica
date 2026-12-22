import { useMemo, useState } from 'react'
import { geoMercator, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import type { Feature, FeatureCollection, Geometry } from 'geojson'
import type { Topology, GeometryCollection } from 'topojson-specification'
import world from 'world-atlas/countries-110m.json'
import { cx } from './ui'

// ISO-3166 numeric codes of every African country / territory in the atlas
const AFRICA = new Set([
  12, 24, 204, 72, 854, 108, 120, 132, 140, 148, 174, 178, 180, 384, 262, 818, 226, 232, 748, 231, 266, 270, 288, 324,
  624, 404, 426, 430, 434, 450, 454, 466, 478, 480, 504, 508, 516, 562, 566, 646, 678, 686, 690, 694, 706, 710, 728, 729,
  834, 768, 788, 800, 894, 716, 732,
])
const KENYA = 404
const NAIROBI: [number, number] = [36.82, -1.29]

type Country = Feature<Geometry, { name: string }>

const topology = world as unknown as Topology
const all = feature(topology, topology.objects.countries as GeometryCollection) as FeatureCollection<Geometry, { name: string }>
const countries = all.features.filter((f) => AFRICA.has(Number(f.id))) as Country[]

const W = 800
const H = 880

export function AfricaMap({
  interactive = false,
  className,
  tone = 'light',
}: {
  interactive?: boolean
  className?: string
  tone?: 'light' | 'dark' | 'brand'
}) {
  const [hover, setHover] = useState<string | null>(null)

  const { paths, nairobi } = useMemo(() => {
    const fc = { type: 'FeatureCollection', features: countries } as FeatureCollection
    const projection = geoMercator().fitExtent(
      [
        [16, 16],
        [W - 16, H - 16],
      ],
      fc,
    )
    const path = geoPath(projection)
    return {
      paths: countries.map((c) => ({ id: Number(c.id), name: c.properties.name, d: path(c) ?? '' })),
      nairobi: projection(NAIROBI) as [number, number],
    }
  }, [])

  const fill = {
    light: { base: '#FFE3D3', hover: '#FFBE9C', stroke: '#FFF9F4' },
    dark: { base: 'rgba(255,255,255,0.09)', hover: 'rgba(255,138,87,0.55)', stroke: '#262626' },
    brand: { base: '#FF8A57', hover: '#FFB08A', stroke: '#FF6B35' },
  }[tone]

  return (
    <div className={cx('relative', className)}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Map of Africa with Nairobi, Kenya marked as our home" className="h-full w-full">
        <g strokeLinejoin="round">
          {paths.map((p) => {
            const isKenya = p.id === KENYA
            const isHover = interactive && hover === p.name
            return (
              <path
                key={p.id}
                d={p.d}
                fill={isKenya ? '#FF6B35' : isHover ? fill.hover : fill.base}
                stroke={fill.stroke}
                strokeWidth={isKenya ? 1.6 : 1.2}
                className={interactive ? 'cursor-pointer transition-colors duration-200' : undefined}
                onMouseEnter={interactive ? () => setHover(p.name) : undefined}
                onMouseLeave={interactive ? () => setHover(null) : undefined}
              >
                {interactive && <title>{p.name}</title>}
              </path>
            )
          })}
        </g>
        {/* Nairobi marker */}
        <g transform={`translate(${nairobi[0]} ${nairobi[1]})`} pointerEvents="none">
          <circle r="14" fill="#FF6B35" className="origin-center animate-pulse-ring" style={{ transformBox: 'fill-box' }} />
          <circle r="9" fill="#fff" />
          <circle r="5.5" fill="#FF6B35" />
        </g>
      </svg>
      {interactive && (
        <div
          aria-live="polite"
          className={cx(
            'pointer-events-none absolute bottom-3 left-3 rounded-full px-4 py-1.5 font-display text-xl font-semibold uppercase tracking-wide transition-opacity',
            tone === 'dark' ? 'bg-white/10 text-white' : 'bg-white text-ink shadow',
            hover ? 'opacity-100' : 'opacity-0',
          )}
        >
          {hover}
        </div>
      )}
    </div>
  )
}
