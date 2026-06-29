import { CAMERA_POSITIONS, type CameraPosition } from '../../data/cameraPositions'

interface NavOverlayProps {
  onNavigate: (position: CameraPosition) => void
  activeKey: string
}

function NavOverlay({ onNavigate, activeKey }: NavOverlayProps) {
  return (
    <div style={{
      position: 'absolute',
      bottom: '2rem',
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex',
      gap: '1rem',
      zIndex: 10,
    }}>
      {Object.entries(CAMERA_POSITIONS).map(([key, pos]) => (
        <button
          key={key}
          onClick={() => onNavigate(pos)}
          style={{
            background: activeKey === key ? '#C0392B' : 'rgba(0,0,0,0.6)',
            color: '#E8E8E0',
            border: `1px solid ${activeKey === key ? '#C0392B' : '#2E2E2E'}`,
            padding: '0.6rem 1.4rem',
            fontFamily: 'monospace',
            fontSize: '0.85rem',
            letterSpacing: '0.15em',
            cursor: 'pointer',
            textTransform: 'uppercase',
            transition: 'all 0.2s ease',
          }}
        >
          {pos.label}
        </button>
      ))}
    </div>
  )
}

export default NavOverlay