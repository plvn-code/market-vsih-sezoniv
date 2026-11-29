/** Delivery options from the captions («Відправка по Україні: Нова пошта / Укрпошта», «по Україні та Європі»). */
export const DELIVERY: { id: string; label: string; hint: string; place: string; abroad?: boolean }[] = [
  { id: "np-branch", label: "Нова пошта · відділення", hint: "Номер відділення або поштомату", place: "Відділення № 12" },
  { id: "np-courier", label: "Нова пошта · курʼєр", hint: "Адреса: вулиця, будинок, квартира", place: "вул. Січових Стрільців, 10, кв. 4" },
  { id: "ukrposhta", label: "Укрпошта", hint: "Індекс і адреса відділення", place: "01001, вул. Хрещатик, 22" },
  { id: "europe", label: "Європа", hint: "Адреса: вулиця, будинок, індекс", place: "Musterstraße 1, 10115", abroad: true },
];

export const CONTACT: { id: string; label: string }[] = [
  { id: "instagram", label: "Instagram" },
  { id: "telegram", label: "Telegram" },
  { id: "viber", label: "Viber" },
  { id: "whatsapp", label: "WhatsApp" },
  { id: "phone", label: "Дзвінок" },
];

/** «Розмір підберемо» — the size option when the customer wants the manager to pick it. */
export const HELP_SIZE = "Допоможіть підібрати";
