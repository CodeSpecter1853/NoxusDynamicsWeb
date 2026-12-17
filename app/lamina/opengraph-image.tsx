import { ImageResponse } from 'next/og';

export const alt = 'LAMINA by NoxusDynamics — Autonomous modular microgreen systems';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#f0f0f0',
          color: '#1a1c1c',
          padding: '64px',
          border: '16px solid #1a1c1c',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '20px',
              height: '48px',
              backgroundColor: '#15803d',
            }}
          />
          <div style={{ fontSize: '28px', fontWeight: 800, letterSpacing: '-0.03em' }}>
            LAMINA BY NOXUSDYNAMICS
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '960px' }}>
          <div
            style={{
              fontSize: '68px',
              fontWeight: 900,
              lineHeight: 1.0,
              letterSpacing: '-0.04em',
            }}
          >
            Autonomous modular microgreen systems
          </div>
          <div style={{ fontSize: '28px', lineHeight: 1.35, color: '#374151' }}>
            Climate, light and irrigation control for commercial kitchens and vertical farms, running on the device.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '3px solid #1a1c1c',
            paddingTop: '24px',
            fontSize: '20px',
            fontWeight: 700,
          }}
        >
          <span style={{ color: '#14532d' }}>PROTOTYPE STAGE · PILOT UNITS IN DEVELOPMENT</span>
          <span>lamina.noxusdynamics.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
