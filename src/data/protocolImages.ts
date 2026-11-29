import type { ProtocolId } from '../types/emergency';

export const PROTOCOL_IMAGE_MAP: Record<ProtocolId, string> = {
  severe_bleeding: '/src/assets/images/severe_bleeding_pressure_1795944471808.jpg',
  burns_scalds: '/src/assets/images/burn_cool_water_1795944474591.jpg',
  adult_choking: '/src/assets/images/choking_first_aid_1795944473152.jpg',
  child_infant_choking: '/assets/emergencies/child_infant_choking.svg',
  cardiac_arrest_cpr: '/src/assets/images/cpr_chest_compressions_1795944471657.jpg',
  unconscious_breathing: '/assets/emergencies/unconscious_breathing.svg',
  seizures: '/assets/emergencies/seizures.svg',
  fractures: '/assets/emergencies/fractures.svg',
  spinal_injuries: '/assets/emergencies/spinal_injuries.svg',
  snakebite: '/assets/emergencies/snakebite.svg',
  poisoning: '/assets/emergencies/poisoning.svg',
  severe_allergic_reaction: '/assets/emergencies/severe_allergic_reaction.svg',
  breathing_difficulties: '/assets/emergencies/breathing_difficulties.svg',
  road_accidents: '/assets/emergencies/road_accidents.svg',
  heart_attack: '/src/assets/images/heart_attack_rest_1795944473138.jpg',
  stroke: '/src/assets/images/stroke_fast_signs_1795944474796.jpg',
  unclear_emergency: '/assets/emergencies/unclear_emergency.svg',
};

export function getProtocolImage(protocolId: ProtocolId): string {
  return PROTOCOL_IMAGE_MAP[protocolId] || PROTOCOL_IMAGE_MAP.unclear_emergency;
}
