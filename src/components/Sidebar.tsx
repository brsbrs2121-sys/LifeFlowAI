export type NavigationItem = 'today' | 'calendar' | 'tasks' | 'statistics'

const navigationItems: Array<{ id: NavigationItem; label: string }> = [
  { id: 'today', label: 'Bugün' },
  { id: 'calendar', label: 'Takvim' },
  { id: 'tasks', label: 'Görevler' },
  { id: 'statistics', label: 'İstatistikler' },
]

type SidebarProps = {
  selectedItem: NavigationItem
  onSelect: (item: NavigationItem) => void
}

function Sidebar({ selectedItem, onSelect }: SidebarProps) {
  return (
    <aside className="sidebar">
      <nav aria-label="Ana navigasyon">
        <ul className="sidebar-list">
          {navigationItems.map((item) => (
            <li key={item.id}>
              <button
                className={`sidebar-link${selectedItem === item.id ? ' is-active' : ''}`}
                aria-current={selectedItem === item.id ? 'page' : undefined}
                onClick={() => onSelect(item.id)}
                type="button"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar
