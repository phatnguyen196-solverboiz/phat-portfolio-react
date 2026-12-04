import ThemeToggle from './ThemeToggle.jsx';

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell nav-inner">
        <a className="site-brand" href="#home">Phát<span aria-hidden="true">.</span></a>
        <nav className="site-nav" aria-label="Điều hướng chính">
          <a href="#about">Giới thiệu</a>
          <a href="#projects">Dự án</a>
          <a href="#contact">Liên hệ</a>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
