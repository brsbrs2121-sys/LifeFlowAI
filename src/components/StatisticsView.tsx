import type { Task } from '../types/task.ts'

type StatisticsViewProps = {
  tasks: Task[]
}

function StatisticsView({ tasks }: StatisticsViewProps) {
  const completedCount = tasks.filter((task) => task.completed).length
  const activeCount = tasks.length - completedCount
  const completionRate =
    tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100)

  const statistics = [
    { label: 'Toplam görev', value: tasks.length },
    { label: 'Aktif görev', value: activeCount },
    { label: 'Tamamlanan', value: completedCount },
    { label: 'Tamamlanma oranı', value: `%${completionRate}` },
  ]

  return (
    <section aria-labelledby="statistics-title">
      <div className="content-header">
        <div>
          <h2 id="statistics-title">İstatistikler</h2>
          <p>Görev ilerlemenin genel özeti.</p>
        </div>
      </div>

      <dl className="statistics-grid">
        {statistics.map((statistic) => (
          <div className="statistic-card" key={statistic.label}>
            <dt>{statistic.label}</dt>
            <dd>{statistic.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default StatisticsView
