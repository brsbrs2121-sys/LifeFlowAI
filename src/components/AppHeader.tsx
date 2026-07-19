function AppHeader() {
  const currentDate = new Date()
  const today = new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(currentDate)

  return (
    <header className="app-header">
      <h1>LifeFlow AI</h1>
      <time dateTime={currentDate.toISOString().slice(0, 10)}>{today}</time>
    </header>
  )
}

export default AppHeader
