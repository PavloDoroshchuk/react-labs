import { createContext, useContext, useId, useState } from 'react'

const TabsContext = createContext(null)

function useTabsContext(componentName) {
  const context = useContext(TabsContext)

  if (!context) {
    throw new Error(`${componentName} must be used within <Tabs>.`)
  }

  return context
}

function TabsList({ children, className = '', ...props }) {
  useTabsContext('Tabs.List')

  return (
    <div
      {...props}
      role="tablist"
      className={['tab-list', className].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  )
}

function TabsTab({
  value,
  children,
  className = '',
  onClick,
  onKeyDown,
  ...props
}) {
  const { selectedValue, selectTab, idPrefix } = useTabsContext('Tabs.Tab')
  const selected = selectedValue === value
  const encodedValue = encodeURIComponent(String(value))

  function handleKeyDown(event) {
    onKeyDown?.(event)
    if (event.defaultPrevented) return

    const tabs = Array.from(
      event.currentTarget
        .closest('[role="tablist"]')
        .querySelectorAll('[role="tab"]'),
    )
    const currentIndex = tabs.indexOf(event.currentTarget)
    let nextIndex

    switch (event.key) {
      case 'ArrowRight':
        nextIndex = (currentIndex + 1) % tabs.length
        break
      case 'ArrowLeft':
        nextIndex = (currentIndex - 1 + tabs.length) % tabs.length
        break
      case 'Home':
        nextIndex = 0
        break
      case 'End':
        nextIndex = tabs.length - 1
        break
      default:
        return
    }

    event.preventDefault()
    const nextTab = tabs[nextIndex]
    nextTab.focus()
    nextTab.click()
  }

  return (
    <button
      {...props}
      type="button"
      role="tab"
      id={`${idPrefix}-tab-${encodedValue}`}
      aria-controls={`${idPrefix}-panel-${encodedValue}`}
      aria-selected={selected}
      tabIndex={selected ? 0 : -1}
      className={[className, selected ? 'active' : '']
        .filter(Boolean)
        .join(' ')}
      onClick={(event) => {
        selectTab(value)
        onClick?.(event)
      }}
      onKeyDown={handleKeyDown}
    >
      {children}
    </button>
  )
}

function TabsPanel({ value, children, ...props }) {
  const { selectedValue, idPrefix } = useTabsContext('Tabs.Panel')
  const encodedValue = encodeURIComponent(String(value))

  return (
    <div
      {...props}
      role="tabpanel"
      id={`${idPrefix}-panel-${encodedValue}`}
      aria-labelledby={`${idPrefix}-tab-${encodedValue}`}
      tabIndex={0}
      hidden={selectedValue !== value}
    >
      {children}
    </div>
  )
}

/**
 * Вкладки — складений компонент (compound component): `Tabs` і його частини
 * `Tabs.List`, `Tabs.Tab` і `Tabs.Panel`. Вміст кожної частини приходить між
 * її тегами як `children`, а яка вкладка обрана, частини дізнаються з
 * контексту, який створює `Tabs`.
 *
 * Використання:
 *   <Tabs defaultValue="brew">
 *     <Tabs.List aria-label="Про каву">
 *       <Tabs.Tab value="brew">Заварювання</Tabs.Tab>
 *       <Tabs.Tab value="reviews">Відгуки</Tabs.Tab>
 *     </Tabs.List>
 *     <Tabs.Panel value="brew">…</Tabs.Panel>
 *     <Tabs.Panel value="reviews">…</Tabs.Panel>
 *   </Tabs>
 *
 * Вимоги — у тестах tests/Tabs.children.test.jsx і tests/Tabs.a11y.test.jsx.
 */
function Tabs({ defaultValue, children }) {
  const [selectedValue, setSelectedValue] = useState(defaultValue)
  const idPrefix = useId()

  return (
    <TabsContext.Provider
      value={{ selectedValue, selectTab: setSelectedValue, idPrefix }}
    >
      <div className="tabs">{children}</div>
    </TabsContext.Provider>
  )
}

Tabs.List = TabsList
Tabs.Tab = TabsTab
Tabs.Panel = TabsPanel

export default Tabs
