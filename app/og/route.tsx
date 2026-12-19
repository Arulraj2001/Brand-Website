import { ImageResponse } from 'next/og';
import type { NextRequest } from 'next/server';
import { getSiteName } from '@/lib/seo';

export const runtime = 'nodejs';

const PAPER = '#FFFFFF';
const INK = '#2A2A2A';
const PURPLE = '#9B59B6';
const AMBER = '#F39C12';
const TEAL = '#1ABC9C';
const MUTED = '#5A626A';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const title = searchParams.get('title') || getSiteName();
  const description = searchParams.get('description') || '';
  const type = searchParams.get('type') || 'website';
  const siteName = getSiteName();

  const parts = title.split(' ');
  const head = parts.slice(0, 3).join(' ');
  const tail = parts.slice(3).join(' ');

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: PAPER,
          backgroundImage:
            'radial-gradient(rgba(149,165,166,0.35) 1.5px, transparent 1.5px)',
          backgroundSize: '28px 28px',
          padding: '56px 68px',
          color: INK,
          fontFamily: 'sans-serif',
          border: `10px solid ${INK}`,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 10,
                backgroundColor: PAPER,
                border: `3px solid ${INK}`,
                boxShadow: `4px 4px 0px ${AMBER}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 22,
                fontWeight: 800,
                color: INK,
              }}
            >
              O
            </div>
            <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: -0.5 }}>
              {siteName}
            </div>
          </div>
          <div
            style={{
              fontSize: 16,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: 2,
              padding: '8px 18px',
              borderRadius: 8,
              border: `2px dashed ${PURPLE}`,
              color: PURPLE,
              backgroundColor: '#F9F3FC',
            }}
          >
            {type}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: '92%' }}>
          <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.15, letterSpacing: -1 }}>
            <span style={{ color: PURPLE }}>{head} </span>
            <span style={{ color: INK }}>{tail}</span>
          </div>
          {description ? (
            <div style={{ fontSize: 24, color: MUTED, lineHeight: 1.4, maxWidth: '88%' }}>
              {description.slice(0, 145)}
            </div>
          ) : null}
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
            borderTop: '2px dashed #D8DFE4',
            paddingTop: 22,
            fontSize: 18,
            fontWeight: 600,
            color: MUTED,
          }}
        >
          <div>Custom Web Engineering • Mobile Apps • Technical SEO</div>
          <div style={{ color: TEAL, fontWeight: 800 }}>ostrune.netlify.app</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
