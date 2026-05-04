import { computed, reactive } from 'vue'
import { initialHelpPoints } from '../data/helpPoints'

const state = reactive({
  points: initialHelpPoints.map((point) => ({ ...point })),
})

export function useHelpPoints() {
  const donationPoints = computed(() => state.points.filter((point) => point.type === 'donacion'))
  const needPoints = computed(() => state.points.filter((point) => point.type === 'ayuda'))
  const personPoints = computed(() => state.points.filter((point) => point.type === 'persona'))

  function addPoint(formData) {
    state.points.push({
      id: Date.now(),
      name: formData.name.trim(),
      type: formData.type,
      district: formData.district,
      address: formData.address.trim(),
      description: formData.description.trim(),
      lat: Number(formData.lat),
      lng: Number(formData.lng),
    })
  }

  return {
    points: computed(() => state.points),
    donationPoints,
    needPoints,
    personPoints,
    addPoint,
  }
}
