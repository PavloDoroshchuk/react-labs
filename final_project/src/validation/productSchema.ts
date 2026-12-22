import { z } from 'zod'

export const productSchema = z.object({
  title: z.string().trim().min(1, 'Введіть назву товару'),
  description: z.string().trim().min(1, 'Введіть опис товару'),
  price: z.number().positive('Ціна має бути більшою за 0'),
  thumbnail: z
    .string()
    .trim()
    .refine(
      (value) =>
        value === '' ||
        (() => {
          try {
            new URL(value)
            return true
          } catch {
            return false
          }
        })(),
      'Введіть коректну URL-адресу',
    ),
  category: z.string().trim().min(1, 'Введіть категорію'),
  brand: z.string().trim(),
  stock: z.number().int().nonnegative('Кількість не може бути відʼємною'),
})

export type ProductFormValues = z.infer<typeof productSchema>
