import { useEffect, useRef, useState } from 'react'
import { profile, projects } from './data/projects.js'

const FILTERS = [
  { id: 'all', label: '전체 보기' },
  { id: 'live', label: '배포 완료' },
  { id: 'foundation', label: '4~7주차 기초·게임' },
  { id: 'security', label: '8~12주차 웹앱·보안' },
]

function matchesFilter(project, filterId) {
  if (filterId === 'live') return Boolean(project.url)
  if (filterId === 'foundation') return project.week <= 7
  if (filterId === 'security') return project.week >= 8
  return true
}

function App() {
  const [filter, setFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)
  const dialogRef = useRef(null)

  const liveCount = projects.filter((p) => Boolean(p.url)).length
  const filteredProjects = projects.filter((p) => matchesFilter(p, filter))

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (selectedProject) {
      if (!dialog.open) {
        dialog.showModal()
      }
    } else if (dialog.open) {
      dialog.close()
    }
  }, [selectedProject])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return

    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect()
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      )
    }

    let pressedOutside = false
    const onPointerDown = (event) => {
      pressedOutside = isOutside(event)
    }
    const onPointerUp = (event) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close()
      }
      pressedOutside = false
    }

    dialog.addEventListener('pointerdown', onPointerDown)
    dialog.addEventListener('pointerup', onPointerUp)
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown)
      dialog.removeEventListener('pointerup', onPointerUp)
    }
  }, [])

  const handleDialogClose = () => {
    const dialog = dialogRef.current
    if (dialog) {
      dialog.returnValue = ''
    }
    setSelectedProject(null)
  }

  return (
    <div className="page-shell">
      <a href="#main-content" className="skip-link visually-hidden">
        본문으로 건너뛰기
      </a>

      <header className="hero">
        <div className="hero-inner">
          <p className="hero-eyebrow">
            한국폴리텍대학 강서캠퍼스 사이버보안과 · 웹콘텐츠 제작
          </p>
          <h1 className="hero-title">
            {profile.name || '이름을 입력하세요'}
            <span className="hero-subtitle">웹콘텐츠 포트폴리오</span>
          </h1>
          <p className="hero-intro">
            {profile.intro || 'src/data/projects.js에서 한 줄 소개를 입력하세요'}
          </p>

          <div className="hero-actions">
            {profile.github && (
              <a
                className="btn btn-primary"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub 프로필 방문
              </a>
            )}
            <a className="btn btn-secondary" href="#projects-heading">
              결과물 갤러리 보기
            </a>
          </div>

          <dl className="stats-grid" aria-label="한 학기 결과물 요약">
            <div className="stat-item">
              <dt>전체 결과물</dt>
              <dd>{projects.length}개</dd>
            </div>
            <div className="stat-item">
              <dt>라이브 배포</dt>
              <dd>{liveCount}개</dd>
            </div>
            <div className="stat-item">
              <dt>학습 기간</dt>
              <dd>4~13주차</dd>
            </div>
          </dl>
        </div>
      </header>

      <main id="main-content" className="main-content" tabIndex={-1}>
        <section aria-labelledby="projects-heading">
          <div className="section-head">
            <div>
              <h2 id="projects-heading" className="section-title">
                주차별 결과물 아카이브
              </h2>
              <p className="section-desc">
                4주차 기초 웹 페이지부터 12주차 클라이언트 사이드 보안 도구까지 한 학기의 성장 기록입니다.
              </p>
            </div>

            <div className="filter-bar" role="group" aria-label="결과물 분류">
              {FILTERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="filter-btn"
                  aria-pressed={filter === item.id}
                  onClick={() => setFilter(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <p className="filter-status" aria-live="polite">
            현재 <strong>{filteredProjects.length}개</strong>의 결과물을 표시하고 있습니다.
          </p>

          <div className="project-grid">
            {filteredProjects.map((project, index) => {
              const isLive = Boolean(project.url)
              const isPriorityImage = index < 2

              return (
                <article key={project.repo} className="project-card">
                  {project.image ? (
                    <img
                      className="card-media"
                      src={`./screenshots/${project.image}`}
                      alt={`${project.title} 실행 화면 스크린샷`}
                      width={1280}
                      height={800}
                      fetchPriority={isPriorityImage ? 'high' : undefined}
                      loading={isPriorityImage ? undefined : 'lazy'}
                      decoding="async"
                    />
                  ) : (
                    <div className="card-media-placeholder" aria-hidden="true">
                      <span className="placeholder-week">{project.week}주차</span>
                      <span className="placeholder-label">
                        {isLive ? '스크린샷 준비 중' : '배포 준비 중'}
                      </span>
                    </div>
                  )}

                  <header className="card-header">
                    <div className="card-meta">
                      <span className="week-badge">{project.week}주차</span>
                      <span
                        className={`status-badge ${isLive ? 'is-live' : 'is-pending'}`}
                      >
                        <span aria-hidden="true">{isLive ? '●' : '○'}</span>
                        <span>{isLive ? '배포 완료' : '준비 중'}</span>
                      </span>
                    </div>
                    <h3 className="card-title">{project.title}</h3>
                  </header>

                  <div className="card-body">
                    <p className="card-summary">
                      {project.summary || '결과물 설명이 아직 입력되지 않았습니다.'}
                    </p>
                    <p className="card-learned">
                      <span className="learned-label">배운 점</span>
                      <span>
                        {project.learned || '회고 내용이 아직 입력되지 않았습니다.'}
                      </span>
                    </p>
                    <ul className="tool-list" aria-label={`${project.title} 사용 기술`}>
                      {project.tools.map((tool) => (
                        <li key={tool} className="tool-tag">
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <footer className="card-footer">
                    {isLive ? (
                      <a
                        className="btn btn-primary btn-sm"
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} 배포 사이트 열기 (새 창)`}
                      >
                        배포 사이트
                      </a>
                    ) : (
                      <span
                        className="pending-pill"
                        aria-label={`${project.title} 배포 준비 중`}
                      >
                        준비 중
                      </span>
                    )}

                    {project.code && (
                      <a
                        className="btn btn-secondary btn-sm"
                        href={project.code}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} 저장소 열기 (새 창)`}
                      >
                        저장소
                      </a>
                    )}

                    <button
                      type="button"
                      className="btn btn-ghost btn-sm card-detail-btn"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`${project.title} 상세 회고 보기`}
                    >
                      자세히
                    </button>
                  </footer>
                </article>
              )
            })}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <p>
            © {new Date().getFullYear()} {profile.name} ·{' '}
            {profile.github && (
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            )}
          </p>
          <p className="footer-note">
            React + plain CSS · Modern Web Guidance 표준 기반 반응형·접근성 구현
          </p>
        </div>
      </footer>

      <dialog
        ref={dialogRef}
        className="project-dialog"
        closedby="any"
        aria-labelledby="modal-title"
        onClose={handleDialogClose}
      >
        {selectedProject && (
          <div className="dialog-surface">
            <header className="dialog-header">
              <div>
                <div className="card-meta">
                  <span className="week-badge">{selectedProject.week}주차</span>
                  <span
                    className={`status-badge ${
                      selectedProject.url ? 'is-live' : 'is-pending'
                    }`}
                  >
                    <span aria-hidden="true">{selectedProject.url ? '●' : '○'}</span>
                    <span>{selectedProject.url ? '배포 완료' : '준비 중'}</span>
                  </span>
                </div>
                <h1 id="modal-title" className="dialog-title">
                  {selectedProject.title}
                </h1>
              </div>

              <form method="dialog">
                <button
                  type="submit"
                  className="btn btn-secondary btn-sm"
                  autoFocus
                  aria-label="상세 창 닫기"
                >
                  닫기 ✕
                </button>
              </form>
            </header>

            <div className="dialog-body">
              {selectedProject.image ? (
                <img
                  className="dialog-media"
                  src={`./screenshots/${selectedProject.image}`}
                  alt={`${selectedProject.title} 전체 화면 스크린샷`}
                  width={1280}
                  height={800}
                  fetchPriority="low"
                />
              ) : (
                <div className="card-media-placeholder dialog-media" aria-hidden="true">
                  <span className="placeholder-week">{selectedProject.week}주차</span>
                  <span className="placeholder-label">
                    {selectedProject.url ? '스크린샷 준비 중' : '배포 준비 중 (404)'}
                  </span>
                </div>
              )}

              <dl className="dialog-details">
                <div>
                  <dt>저장소</dt>
                  <dd>
                    <code>{selectedProject.repo}</code>
                  </dd>
                </div>
                <div>
                  <dt>한 줄 설명</dt>
                  <dd>{selectedProject.summary}</dd>
                </div>
                <div>
                  <dt>배운 점 & 회고</dt>
                  <dd>{selectedProject.learned}</dd>
                </div>
                <div>
                  <dt>사용 도구·기술</dt>
                  <dd>
                    <ul className="tool-list">
                      {selectedProject.tools.map((tool) => (
                        <li key={tool} className="tool-tag">
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
            </div>

            <footer className="dialog-footer">
              {selectedProject.url ? (
                <a
                  className="btn btn-primary"
                  href={selectedProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  배포 사이트 열기
                </a>
              ) : (
                <span className="pending-pill">GitHub Pages 배포 준비 중</span>
              )}
              {selectedProject.code && (
                <a
                  className="btn btn-secondary"
                  href={selectedProject.code}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub 저장소 보기
                </a>
              )}
            </footer>
          </div>
        )}
      </dialog>
    </div>
  )
}

export default App
