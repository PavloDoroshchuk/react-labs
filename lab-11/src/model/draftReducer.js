import { produce } from 'immer'
import { defaultMilk } from '../data/menu.js'

/**
 * Чернетка нового замовлення — стан форми «Нове замовлення»:
 *   { customerName: 'Оля', items: [{ id, drink, size, milk, syrups }] }
 * customerName — текст поля «Ім'я гостя», items — додані напої.
 *
 * Порожня чернетка заморожена (Object.freeze), як і її масив items.
 */
export const emptyDraft = Object.freeze({
  customerName: '',
  items: Object.freeze([]),
})

/**
 * Ред'юсер форми «Нове замовлення». Отримує чернетку й дію, повертає нову
 * чернетку.
 *
 * Дії — що зробив бариста:
 *   { type: 'customer_changed', name }
 *       змінив текст поля «Ім'я гостя»
 *   { type: 'drink_added', id, drink }
 *       натиснув «+ Лате». Новий напій — розміру 'M', з молоком, типовим
 *       для нього в меню (defaultMilk у src/data/menu.js), без сиропів.
 *       id напою створює обробник події.
 *   { type: 'size_chosen', itemId, size }
 *       обрав розмір напою: 'S', 'M' чи 'L'
 *   { type: 'milk_chosen', itemId, milk }
 *       обрав молоко
 *   { type: 'syrup_toggled', itemId, syrup }
 *       відмітив сироп або зняв позначку
 *   { type: 'item_removed', itemId }
 *       натиснув «Видалити»
 *   { type: 'draft_cleared' }
 *       надіслав замовлення: форма знову порожня
 *
 * Невідома дія — помилка, у тексті якої є назва дії.
 *
 * Невідома дія кидає помилку з назвою її type.
 */
export const draftReducer = produce((draft, action) => {
  switch (action.type) {
    case 'customer_changed':
      draft.customerName = action.name
      break
    case 'drink_added':
      draft.items.push({
        id: action.id,
        drink: action.drink,
        size: 'M',
        milk: defaultMilk(action.drink),
        syrups: [],
      })
      break
    case 'size_chosen': {
      const item = draft.items.find((item) => item.id === action.itemId)
      if (item) item.size = action.size
      break
    }
    case 'milk_chosen': {
      const item = draft.items.find((item) => item.id === action.itemId)
      if (item) item.milk = action.milk
      break
    }
    case 'syrup_toggled': {
      const item = draft.items.find((item) => item.id === action.itemId)
      if (!item) break
      item.syrups = item.syrups.includes(action.syrup)
        ? item.syrups.filter((syrup) => syrup !== action.syrup)
        : [...item.syrups, action.syrup]
      break
    }
    case 'item_removed':
      draft.items = draft.items.filter((item) => item.id !== action.itemId)
      break
    case 'draft_cleared':
      draft.customerName = emptyDraft.customerName
      draft.items = []
      break
    default:
      throw new Error(`Unknown draft action: ${action.type}`)
  }
})
