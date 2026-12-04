// as const: из списка выводится union ContactMethod, а не string
export const contactMethods = ['phone', 'email', 'telegram', 'whatsapp'] as const

export type ContactMethod = (typeof contactMethods)[number]

export const contactMethodLabels: Record<ContactMethod, string> = {
  phone: 'По телефону',
  email: 'По email',
  telegram: 'В Telegram',
  whatsapp: 'В WhatsApp',
}

export function isContactMethod(value: string): value is ContactMethod {
  return contactMethods.some((method) => method === value)
}