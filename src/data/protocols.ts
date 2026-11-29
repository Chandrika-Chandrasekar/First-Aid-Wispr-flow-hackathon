import { PROTOCOLS_GROUP_1 } from './protocols_group1';
import { PROTOCOLS_GROUP_2 } from './protocols_group2';
import { PROTOCOLS_GROUP_3 } from './protocols_group3';
import type { FirstAidProtocol, ProtocolId } from '../types/emergency';

export const ALL_PROTOCOLS: FirstAidProtocol[] = [
  ...PROTOCOLS_GROUP_1,
  ...PROTOCOLS_GROUP_2,
  ...PROTOCOLS_GROUP_3,
];

export const PRIMARY_PROTOCOLS: FirstAidProtocol[] = ALL_PROTOCOLS.filter(
  (p) => p.id !== 'unclear_emergency',
);

export const VALID_PROTOCOL_IDS: ProtocolId[] = ALL_PROTOCOLS.map((p) => p.id);

export function getProtocolById(id: string | null | undefined): FirstAidProtocol {
  const found = ALL_PROTOCOLS.find((p) => p.id === id);
  return found || ALL_PROTOCOLS[ALL_PROTOCOLS.length - 1];
}

export const PROTOCOL_CATALOG_FOR_AI = ALL_PROTOCOLS.map((p) => ({
  id: p.id,
  title: p.title.en,
  severity: p.severity,
  summary: p.shortSummary.en,
}));
