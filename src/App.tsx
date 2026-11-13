import { useState } from 'react'
import './App.css'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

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
            <p>1999.00.00</p>
            <p>example@example.com</p>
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
      </section>

      <section className="contact" id="contact">
        <p className="eyebrow">CONTACT</p>
        <h2>Let’s Connect</h2>
        <p>example@example.com</p>
      </section>
    </main>
  )
}

export default App
