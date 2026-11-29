import type { PersonalEmergencyContact } from '../types/emergency';

const STORAGE_KEY = 'pranavoice_emergency_contacts_v1';

export function loadEmergencyContacts(): PersonalEmergencyContact[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is PersonalEmergencyContact =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as PersonalEmergencyContact).id === 'string' &&
        typeof (item as PersonalEmergencyContact).name === 'string' &&
        typeof (item as PersonalEmergencyContact).phone === 'string',
    );
  } catch {
    return [];
  }
}

export function saveEmergencyContacts(contacts: PersonalEmergencyContact[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
  } catch {
    // Ignore storage quota errors
  }
}
