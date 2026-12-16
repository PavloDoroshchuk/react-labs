/**
 * Ред'юсер черги замовлень.
 *
 * Стан: { orders: { byId, ids }, customers: { byId, ids } }.
 * Замовлення зберігає customerId, а напої лишаються всередині замовлення.
 * status — колонка на дошці: 'new' («Нові»), 'brewing' («Готуються»),
 * 'ready' («Готові») або 'served' («Видані»).
 *
 * Дії — події на сторінці:
 *   { type: 'order_placed', order: { id, customer: { id, name }, items } }
 *       бариста надіслав нове замовлення з форми. Номер і статус 'new'
 *       дає ред'юсер, кожен напій отримує done: false. id замовлення й
 *       гостя створює обробник події.
 *   { type: 'item_toggled', orderId, itemId }
 *       бариста відмітив напій готовим або зняв позначку
 *   { type: 'order_advanced', orderId }
 *       бариста натиснув «Почати», «Готово» чи «Видати»: замовлення
 *       переходить у наступну колонку
 *   { type: 'order_cancelled', orderId }
 *       бариста натиснув «Скасувати замовлення»
 *   { type: 'customer_renamed', customerId, name }
 *       бариста виправив ім'я гостя в «Деталях»
 *
 * Компоненти й тести читають стан лише через selectColumn і selectOrder
 * унизу файлу.
 */

const nextStatus = { new: 'brewing', brewing: 'ready', ready: 'served' }

/** Перетворює вкладені замовлення з loadOrders() на нормалізований стан. */
export function createInitialState(orders) {
  const lastNumber = Math.max(0, ...orders.map((order) => order.number))
  const ordersById = {}
  const orderIds = []
  const customersById = {}
  const customerIds = []

  for (const order of orders) {
    const customer = order.customer
    ordersById[order.id] = {
      id: order.id,
      number: order.number,
      status: order.status,
      customerId: customer.id,
      items: order.items,
    }
    orderIds.push(order.id)

    if (!customersById[customer.id]) {
      customersById[customer.id] = customer
      customerIds.push(customer.id)
    }
  }

  return {
    orders: { byId: ordersById, ids: orderIds },
    customers: { byId: customersById, ids: customerIds },
    lastNumber,
  }
}

export function queueReducer(state, action) {
  switch (action.type) {
    case 'order_placed': {
      const lastNumber =
        state.lastNumber ??
        Math.max(
          0,
          ...state.orders.ids.map((id) => state.orders.byId[id].number),
        )
      const number = lastNumber + 1
      const { customer, ...placedOrder } = action.order
      const order = {
        ...placedOrder,
        number,
        status: 'new',
        items: action.order.items.map((item) => ({ ...item, done: false })),
      }
      const hasCustomer = Boolean(state.customers.byId[customer.id])
      return {
        ...state,
        lastNumber: number,
        orders: {
          byId: {
            ...state.orders.byId,
            [order.id]: { ...order, customerId: customer.id },
          },
          ids: [...state.orders.ids, order.id],
        },
        customers: hasCustomer
          ? state.customers
          : {
              byId: { ...state.customers.byId, [customer.id]: customer },
              ids: [...state.customers.ids, customer.id],
            },
      }
    }
    case 'item_toggled': {
      const order = state.orders.byId[action.orderId]
      if (!order || !order.items.some((item) => item.id === action.itemId)) {
        return state
      }
      return {
        ...state,
        orders: {
          ...state.orders,
          byId: {
            ...state.orders.byId,
            [order.id]: {
              ...order,
              items: order.items.map((item) =>
                item.id === action.itemId
                  ? { ...item, done: !item.done }
                  : item,
              ),
            },
          },
        },
      }
    }
    case 'order_advanced': {
      const order = state.orders.byId[action.orderId]
      if (!order) return state
      return {
        ...state,
        orders: {
          ...state.orders,
          byId: {
            ...state.orders.byId,
            [order.id]: { ...order, status: nextStatus[order.status] },
          },
        },
      }
    }
    case 'order_cancelled': {
      if (!state.orders.byId[action.orderId]) return state
      const ordersById = { ...state.orders.byId }
      delete ordersById[action.orderId]
      return {
        ...state,
        orders: {
          byId: ordersById,
          ids: state.orders.ids.filter((id) => id !== action.orderId),
        },
      }
    }
    case 'customer_renamed': {
      const customer = state.customers.byId[action.customerId]
      if (!customer) return state
      return {
        ...state,
        customers: {
          ...state.customers,
          byId: {
            ...state.customers.byId,
            [customer.id]: { ...customer, name: action.name },
          },
        },
      }
    }
    default:
      throw new Error(`Unknown action: ${action.type}`)
  }
}

/**
 * Замовлення однієї колонки (status) у порядку надходження, кожне разом із
 * гостем і напоями.
 */
export function selectColumn(state, status) {
  return state.orders.ids
    .map((id) => selectOrder(state, id))
    .filter((order) => order.status === status)
}

/** Замовлення за id разом із гостем і напоями; undefined, якщо його немає. */
export function selectOrder(state, id) {
  const order = state.orders.byId[id]
  if (!order) return undefined
  const { customerId, ...orderDetails } = order
  return {
    ...orderDetails,
    customer: state.customers.byId[customerId],
  }
}
