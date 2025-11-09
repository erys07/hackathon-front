import './App.css'

function App() {
  const analytics = [
    {
      level: 'Aluno',
      title: 'Ana Silva',
      subtitle: 'Turma 7B • Ensino Fundamental II',
      quantitative: {
        interactions: 128,
        interactionsLabel: 'Interações no mês',
        topicsReviewed: [
          { name: 'Frações', value: 38 },
          { name: 'Geometria', value: 32 },
          { name: 'Equações', value: 28 },
          { name: 'Porcentagem', value: 22 },
        ],
      },
      qualitative: {
        accuracy: 82,
        growth: 12,
        strengths: ['Resolução de problemas', 'Aplicação de fórmulas'],
        improvements: ['Interpretação de textos matemáticos'],
      },
      profile: {
        totalHours: 18.5,
        avgSession: 42,
        consistency: 92,
        weeklyActivity: [3, 4, 2, 5, 3, 1, 0],
      },
    },
    {
      level: 'Turma',
      title: 'Turma 7B',
      subtitle: '28 estudantes • Prof.ª Maria Fernandes',
      quantitative: {
        interactions: 2360,
        interactionsLabel: 'Interações no mês',
        topicsReviewed: [
          { name: 'Frações', value: 86 },
          { name: 'Geometria', value: 72 },
          { name: 'Equações', value: 61 },
          { name: 'Porcentagem', value: 54 },
        ],
      },
      qualitative: {
        accuracy: 75,
        growth: 8,
        strengths: ['Colaboração entre pares', 'Interesse em desafios'],
        improvements: ['Consolidação de conceitos básicos'],
      },
      profile: {
        totalHours: 412,
        avgSession: 37,
        consistency: 84,
        weeklyActivity: [22, 26, 19, 28, 24, 14, 6],
      },
    },
    {
      level: 'Escola',
      title: 'Escola Horizonte',
      subtitle: 'Ensino Fundamental II • 12 turmas',
      quantitative: {
        interactions: 12840,
        interactionsLabel: 'Interações no mês',
        topicsReviewed: [
          { name: 'Frações', value: 312 },
          { name: 'Geometria', value: 298 },
          { name: 'Equações', value: 274 },
          { name: 'Porcentagem', value: 245 },
        ],
      },
      qualitative: {
        accuracy: 68,
        growth: 6,
        strengths: ['Uso da plataforma nas aulas', 'Projetos interdisciplinares'],
        improvements: ['Formação docente contínua', 'Monitoramento de avanços'],
      },
      profile: {
        totalHours: 1860,
        avgSession: 34,
        consistency: 78,
        weeklyActivity: [162, 174, 148, 182, 171, 120, 90],
      },
    },
  ]

  return (
    <div className="dashboard">
      <header className="dashboard__header">
        <div>
          <h1>Painel de Aprendizagem</h1>
          <p>
            Acompanhe indicadores quantitativos, qualitativos e de perfil por
            aluno, turma e escola.
          </p>
        </div>
        <button className="dashboard__action">Exportar relatório</button>
      </header>

      {analytics.map((entry) => (
        <section key={entry.level} className="analytics-section">
          <div className="section-header">
            <span className="section-header__badge">{entry.level}</span>
            <div>
              <h2>{entry.title}</h2>
              <p>{entry.subtitle}</p>
            </div>
          </div>

          <div className="cards-grid">
            <article className="metric-card metric-card--quantitative">
              <div className="metric-card__header">
                <h3>Quantitativo</h3>
                <span className="metric-card__pill">Interações & Assuntos</span>
              </div>
              <div className="metric-card__body">
                <div className="metric-card__highlight">
                  <span>{entry.quantitative.interactionsLabel}</span>
                  <strong>{entry.quantitative.interactions.toLocaleString('pt-BR')}</strong>
                </div>
                <ul className="metric-list">
                  {entry.quantitative.topicsReviewed.map((topic) => (
                    <li key={topic.name}>
                      <div className="metric-list__label">
                        <span>{topic.name}</span>
                        <span>{topic.value}</span>
                      </div>
                      <div className="progress">
                        <div
                          className="progress__value"
                          style={{ width: `${Math.min(topic.value, 100)}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <article className="metric-card metric-card--qualitative">
              <div className="metric-card__header">
                <h3>Qualitativo</h3>
                <span className="metric-card__pill">Desempenho</span>
              </div>
              <div className="metric-card__body metric-card__body--split">
                <div className="score-block">
                  <strong>{entry.qualitative.accuracy}%</strong>
                  <span>Taxa de acerto</span>
                </div>
                <div className="score-block score-block--accent">
                  <strong>+{entry.qualitative.growth}%</strong>
                  <span>Evolução no período</span>
                </div>
              </div>
              <div className="metric-card__body">
                <div className="chip-group">
                  <span className="chip-group__title">Pontos fortes</span>
                  {entry.qualitative.strengths.map((item) => (
                    <span key={item} className="chip chip--positive">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="chip-group">
                  <span className="chip-group__title">Oportunidades</span>
                  {entry.qualitative.improvements.map((item) => (
                    <span key={item} className="chip chip--neutral">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </article>

            <article className="metric-card metric-card--profile">
              <div className="metric-card__header">
                <h3>Perfil</h3>
                <span className="metric-card__pill">Engajamento</span>
              </div>
              <div className="metric-card__body profile-grid">
                <div className="profile-stat">
                  <span>Total de horas</span>
                  <strong>{entry.profile.totalHours.toLocaleString('pt-BR')}h</strong>
                </div>
                <div className="profile-stat">
                  <span>Média por sessão</span>
                  <strong>{entry.profile.avgSession} min</strong>
                </div>
                <div className="profile-stat">
                  <span>Consistência</span>
                  <strong>{entry.profile.consistency}%</strong>
                </div>
              </div>
              <div className="metric-card__body">
                <span className="chip-group__title">Atividade semanal</span>
                <div className="bar-chart">
                  {entry.profile.weeklyActivity.map((value, index) => (
                    <div key={index} className="bar-chart__item">
                      <div
                        className="bar-chart__bar"
                        style={{ height: `${Math.min(value * 4, 160)}px` }}
                      />
                      <span className="bar-chart__label">
                        {['S', 'T', 'Q', 'Q', 'S', 'S', 'D'][index]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </section>
      ))}
    </div>
  )
}

export default App
