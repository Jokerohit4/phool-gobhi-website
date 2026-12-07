import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { brandLogo } from '@/lib/brand';

export const shareImageSize = { width: 1200, height: 630 };

/** A branded 1200x630 PNG share card for one journey. Posters are webp, which link previews handle unevenly. */
export async function journeyShareImage(label: string, title: string, line: string) {
  const mascot = await readFile(join(process.cwd(), 'public', brandLogo));
  const mascotSrc = `data:image/png;base64,${mascot.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          padding: '0 90px',
          backgroundColor: '#fbf8f1',
          backgroundImage: 'linear-gradient(135deg, #fbf8f1 0%, #f1ecdd 100%)',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, paddingRight: 40 }}>
          <div style={{ display: 'flex', fontSize: 28, fontWeight: 700, color: '#a8432a', letterSpacing: 2 }}>
            {label.toUpperCase()}
          </div>
          <div style={{ display: 'flex', marginTop: 18, fontSize: 76, fontWeight: 700, lineHeight: 1.05, color: '#23643c' }}>
            {title}
          </div>
          <div style={{ display: 'flex', marginTop: 24, fontSize: 32, lineHeight: 1.3, color: '#4f5f47' }}>
            {line}
          </div>
          <div style={{ display: 'flex', marginTop: 40, fontSize: 30, fontWeight: 700, color: '#23643c' }}>
            Phool Gobhi
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={mascotSrc} width={300} height={300} alt="" />
      </div>
    ),
    { ...shareImageSize },
  );
}
