import './Header.css'
import { useTheme } from '../../context/ThemeContext.tsx';
import Logo from '../../assets/Logo.tsx'

export default function Header() {
  const {theme, toggleTheme} = useTheme();

  return (
    <>
      <header className="primary-header">
        <Logo />
        <button className="theme-switcher-btn" onClick={() => toggleTheme()}>
          {theme === 'dark' ? <img srcSet='/icon-sun.svg' /> : <img srcSet='/icon-moon.svg' />}
        </button>
      </header>
    </>
  )
}
