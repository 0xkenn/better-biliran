import officials from "@/assets/data/government/officials.json";
import municipalOfficials from "@/assets/data/government/municipal-officials.json";
import contacts from "@/assets/data/government/departments/contacts.json";
import sources from "@/assets/data/sources.json";

export function getSource(id: string) {
  const source = sources.records.find((record) => record.id === id);
  if (!source) throw new Error(`Missing public source: ${id}`);
  return source;
}

export function getContact(id: string) {
  const contact = contacts.records.find((record) => record.id === id);
  if (!contact) throw new Error(`Missing public contact: ${id}`);
  return contact;
}

export function phoneHref(phone: string) {
  const digits = phone.replace(/[^\d+]/g, "");
  return `tel:${digits.startsWith("0") ? `+63${digits.slice(1)}` : digits}`;
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-PH", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

export function formatPesos(value: number) {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 2,
  }).format(value);
}

export const leaders = ["rogelio-espina", "roselyn-espina-paras", "gerardo-espina-jr"].map((id) => {
  const official = officials.records.find((record) => record.id === id);
  if (!official) throw new Error(`Missing provincial official: ${id}`);
  return { ...official, contact: official.contactId ? getContact(official.contactId) : null };
});

export const municipalities = [
  ...new Set(municipalOfficials.records.map((record) => record.municipality)),
]
  .sort()
  .map((name) => ({
    name,
    officials: municipalOfficials.records.filter(
      (record) => record.municipality === name && record.category === "leadership",
    ),
  }));
