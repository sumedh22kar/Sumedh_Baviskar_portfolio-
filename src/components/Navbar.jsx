import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">Skip to content</a>
      <a className="site-name" href="/">Sumedh Baviskar</a>
      <nav aria-label="Main">
        <a href="/#projects">Projects</a>
        <a href="/#about">About</a>
        <a href="/#experience">Experience</a>
        <a href="/#contact">Contact</a>
      </nav>
      <ThemeToggle />
    </header>
  );
}
