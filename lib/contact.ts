import { getProduct, parseQuantity } from './catalog';

export const contactSubjects = [
  'Offertförfrågan Laddboxar',
  'Kundansökan',
  'Betalhantering via Monta',
  'Bidragshjälp',
  'Laddprojekt',
  'Service & Support',
  'Samarbete / Återförsäljare',
  'Övrigt',
] as const;

export const organizationTypes = ['Företag', 'BRF', 'Samfällighet', 'Fastighetsbolag'] as const;

export type ContactData = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  organization: string;
  organizationNumber: string;
  organizationType: string;
  productId: string;
  quantity: number | null;
  privacyAccepted: true;
};

export function validOrganizationNumber(value: string) {
  if (!/^\d{6}-?\d{4}$/.test(value)) return false;
  const digits = value.replace('-', '');
  // Organisationsnummer, inte personnummer för en enskild näringsidkare.
  if (Number(digits[2]) < 2) return false;
  const sum = [...digits].reduce((total, digit, index) => {
    const value = Number(digit) * (index % 2 === 0 ? 2 : 1);
    return total + (value > 9 ? value - 9 : value);
  }, 0);
  return sum % 10 === 0;
}

type ValidationResult =
  | { ok: true; data: ContactData }
  | { ok: false; field: string; error: string };

export function validateContact(input: unknown): ValidationResult {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { ok: false, field: 'name', error: 'Fyll i kontaktformuläret med giltiga uppgifter.' };
  }
  const body = input as Record<string, unknown>;
  const read = (key: string) => typeof body[key] === 'string' ? (body[key] as string).trim() : '';
  const data = {
    name: read('name'), email: read('email'), phone: read('phone'),
    subject: read('subject'), message: read('message'), organization: read('organization'),
    organizationNumber: read('organizationNumber'), organizationType: read('organizationType'),
    productId: read('productId'),
    quantity: null as number | null,
    privacyAccepted: body.privacyAccepted,
  };
  const invalid = (field: string, error: string): ValidationResult => ({ ok: false, field, error });
  if (data.name.length < 2 || data.name.length > 120 || /[\r\n]/.test(data.name)) return invalid('name', 'Ange ett namn med 2–120 tecken.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || data.email.length > 254) return invalid('email', 'Ange en giltig e-postadress.');
  if (data.phone.length > 40 || (body.phone !== undefined && typeof body.phone !== 'string')) return invalid('phone', 'Ange ett telefonnummer med högst 40 tecken.');
  if (!contactSubjects.some((subject) => subject === data.subject)) return invalid('subject', 'Välj ett av ärendena i listan.');
  if (data.message.length < 5 || data.message.length > 5000) return invalid('message', 'Beskriv ert ärende med 5–5 000 tecken.');
  if (data.organization.length > 160) return invalid('organization', 'Ange ett organisationsnamn med högst 160 tecken.');
  if (data.organizationNumber.length > 11) return invalid('organizationNumber', 'Ange organisationsnumret med 10 siffror.');
  if (data.organizationType && !organizationTypes.some((type) => type === data.organizationType)) return invalid('organizationType', 'Välj organisationstyp i listan.');
  if (data.subject === 'Kundansökan') {
    if (data.organization.length < 2) return invalid('organization', 'Ange organisationens namn.');
    if (!validOrganizationNumber(data.organizationNumber)) return invalid('organizationNumber', 'Ange ett giltigt svenskt organisationsnummer med 10 siffror. För enskild firma eller utländsk organisation: välj Övrigt och kontakta oss utan personnummer.');
    if (!organizationTypes.some((type) => type === data.organizationType)) return invalid('organizationType', 'Välj organisationstyp i listan.');
  }
  const hasProduct = body.productId !== undefined && body.productId !== '';
  const hasQuantity = body.quantity !== undefined && body.quantity !== '';
  if (hasProduct || hasQuantity) {
    if (!getProduct(body.productId)) return invalid('productId', 'Välj en produkt ur sortimentet eller ta bort produktvalet.');
    const quantity = parseQuantity(body.quantity);
    if (quantity === null) return invalid('quantity', 'Ange ett helt antal mellan 1 och 9 999.');
    data.quantity = quantity;
  }
  if (data.privacyAccepted !== true) return invalid('privacyAccepted', 'Bekräfta att du har läst informationen om personuppgifter.');
  return { ok: true, data: { ...data, privacyAccepted: true } };
}
