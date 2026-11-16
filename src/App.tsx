import { useState } from 'react'
import './App.css'

const projectImages = [
  '/project-img/일상 속 심리상담 플랫폼 기술 문서.png',
  '/project-img/일상 속 심리상담 플랫폼 기술 문서 (1).png',
  '/project-img/일상 속 심리상담 플랫폼 기술 문서 (2).png',
  '/project-img/일상 속 심리상담 플랫폼 기술 문서 (3).png',
  '/project-img/일상 속 심리상담 플랫폼 기술 문서 (4).png',
  '/project-img/일상 속 심리상담 플랫폼 기술 문서 (5).png',
  '/project-img/일상 속 심리상담 플랫폼 기술 문서 (6).png',
  '/project-img/일상 속 심리상담 플랫폼 기술 문서 (7).png',
]

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0)

  const goToPreviousProject = () => {
    setCurrentProjectIndex((previousIndex) =>
      previousIndex === 0 ? projectImages.length - 1 : previousIndex - 1,
    )
  }

  const goToNextProject = () => {
    setCurrentProjectIndex((previousIndex) =>
      previousIndex === projectImages.length - 1 ? 0 : previousIndex + 1,
    )
  }

  const handleLogin = () => {
    if (email.includes('@') && password.length >= 4) {
      setIsLoggedIn(true)
      return
    }

    alert('아이디 비밀번호가 틀렸습니다')
  }

  const handleGuestLogin = () => {
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setEmail('')
    setPassword('')
  }

  if (!isLoggedIn) {
    return (
      <main className="login-screen">
        <div className="login-card">
          <p className="eyebrow">WELCOME</p>
          <h1>LOGIN</h1>

          <div className="login-form">
            <input
              type="text"
              placeholder="이메일 형식으로 작성해주세요"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <input
              type="password"
              placeholder="4자리 이상 비밀번호를 입력해주세요"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <button type="button" className="login-button" onClick={handleLogin}>
              로그인
            </button>
            <button type="button" className="guest-button" onClick={handleGuestLogin}>
              비회원으로 둘러보기
            </button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="home">
      <header className="header">
        <div className="logo">J.</div>

        <nav>
          <a href="#home">Home</a>
          <a href="#profile">My Profile</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <button type="button" className="header-logout" onClick={handleLogout}>
            Logout
          </button>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-text">
          <p className="eyebrow">WELCOME TO MY PORTFOLIO</p>
          <h1>Hello, World!</h1>
          <p className="subtitle">Turning ideas into reality.</p>
          <a href="#projects" className="project-button">
            View Projects →
          </a>
        </div>

        <div className="terminal">
          <div className="terminal-header">
            <div className="terminal-buttons">
              <span className="red"></span>
              <span className="yellow"></span>
              <span className="green"></span>
            </div>
            <span>jieun@portfolio ~ terminal</span>
          </div>

          <div className="terminal-body">
            <p>
              <span className="orange">visitor@jieun</span>:~$ whoami
            </p>
            <p className="output">A Developer in Progress.</p>

            <p>
              <span className="orange">visitor@jieun</span>:~$ skills
            </p>
            <p className="output">HTML · CSS · JavaScript · Python</p>

            <p>
              <span className="orange">visitor@jieun</span>:~$ echo "Hello, World!"
            </p>
            <p className="output">Welcome to my portfolio.</p>

            <p>
              <span className="orange">visitor@jieun</span>:~$ <span className="cursor">|</span>
            </p>
          </div>
        </div>
      </section>

      <section className="profile" id="profile">
        <div className="profile-card">
          <div className="profile-image" aria-label="Profile placeholder" />
          <div className="profile-info">
            <p className="eyebrow">MY PROFILE</p>
            <h2>박지은</h2>
            <p>1999.10.07</p>
            <p>parkjieun3052@gmail.com</p>
            <p>010-1234-5678</p>
            <p className="profile-intro">
              안녕하세요. 저는 박지은입니다. 자기소개를 작성하는 공간입니다.
            </p>
          </div>
        </div>
      </section>

      <section className="projects" id="projects">
        <p className="eyebrow">MY WORK</p>
        <h2>Featured Projects</h2>
        <p>배우고 경험한 내용을 프로젝트로 만들어가고 있습니다.</p>

        <div className="project-slider">
          <button type="button" className="slider-arrow" onClick={goToPreviousProject} aria-label="Previous project document">
            ‹
          </button>

          <div className="project-slide-frame">
            <img
              src={projectImages[currentProjectIndex]}
              alt={`Project document ${currentProjectIndex + 1}`}
            />
          </div>

          <button type="button" className="slider-arrow" onClick={goToNextProject} aria-label="Next project document">
            ›
          </button>
        </div>

        <div className="slider-dots" aria-label="Project document navigation">
          {projectImages.map((image, index) => (
            <button
              key={image}
              type="button"
              className={index === currentProjectIndex ? 'dot active' : 'dot'}
              onClick={() => setCurrentProjectIndex(index)}
              aria-label={`Go to document ${index + 1}`}
            />
          ))}
        </div>

        <button
          type="button"
          className="github-button"
          onClick={() => window.open('https://project.parkjieun3052.workers.dev/', '_blank', 'noopener,noreferrer')}
        >
          Visit Project
        </button>
      </section>

      <section className="contact" id="contact">
        <p className="eyebrow">CONTACT</p>
        <button
          type="button"
          className="github-button"
          onClick={() => window.open('https://github.com/parkjieun3052', '_blank', 'noopener,noreferrer')}
        >
          GitHub
        </button>
        <p>email: parkjieun3052@gmail.com</p>
      </section>
    </main>
  )
}

export default App
