export const pointTypes = {
  donacion: {
    label: 'Donación',
    mapLabel: 'Punto de donación',
    markerClass: 'donation',
  },
  ayuda: {
    label: 'Ayuda',
    mapLabel: 'Lugar que necesita ayuda',
    markerClass: 'need',
  },
  persona: {
    label: 'Persona',
    mapLabel: 'Persona que necesita ayuda',
    markerClass: 'person',
  },
}

export function getPointType(type) {
  return pointTypes[type] ?? pointTypes.ayuda
}
