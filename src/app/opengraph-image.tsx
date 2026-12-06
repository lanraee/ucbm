import { ImageResponse } from 'next/og'
import { readFile } from 'fs/promises'
import { join } from 'path'

export const alt = 'Universal College of Business and Management — Study in the UK'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OgImage() {
  const logoData = await readFile(join(process.cwd(), 'public/logo-footer.png'))
  const logoSrc = `data:image/png;base64,${logoData.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: 'flex',
          alignItems: 'center',
          background: '#ffffff',
          padding: '48px 72px',
          fontFamily: 'Georgia, serif',
          borderBottom: '14px solid #c9a84c',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} alt="UCBM" width={500} height={309} style={{ objectFit: 'contain' }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginLeft: 56, flex: 1 }}>
          <div style={{ fontSize: 46, fontWeight: 700, color: '#0f2347', lineHeight: 1.15, display: 'flex' }}>
            Study in the UK
          </div>
          <div style={{ fontSize: 24, color: '#9a7a1c', display: 'flex' }}>
            Business · Leadership · Health Care · Hospitality · Entrepreneurship
          </div>
          <div style={{ fontSize: 21, color: '#4b5563', display: 'flex' }}>
            Full-Time, Part-Time, ODL and Online Programmes
          </div>
          <div style={{ fontSize: 19, color: '#6b7280', letterSpacing: '1px', display: 'flex' }}>ucbm.co.uk</div>
        </div>
      </div>
    ),
    { ...size },
  )
}
