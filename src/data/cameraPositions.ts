export interface CameraPosition {
  position: [number, number, number]
  target: [number, number, number]
  label: string
}

export const CAMERA_POSITIONS: Record<string, CameraPosition> = {
  overview: {
    label: 'Overview',
    position: [0, 12, 28],
    target: [0, 4, 0],
  },
  resume: {
    label: 'Resume',
    position: [-14, 5, -12],
    target: [-14, 3, -20],
  },
  projects: {
    label: 'Projects',
    position: [14, 8, -14],
    target: [14, 6, -29],
  },
}