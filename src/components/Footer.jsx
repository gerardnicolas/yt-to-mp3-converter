function Footer() {
  return (
    <footer className="site-footer">
      <p>© {new Date().getFullYear()} Tube2Audio · Created by Gerard Nicolas</p>
      <p>
        Powered by{' '}
        <a href="https://rapidapi.com/hub" target="_blank" rel="noreferrer">
          RapidAPI
        </a>
      </p>
    </footer>
  );
}

export default Footer;
