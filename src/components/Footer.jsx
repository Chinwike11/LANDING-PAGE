export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div>
        <h2>Ready to move?</h2>
        <a className="btn btn--solid" href="#pricing">See pricing</a>
      </div>
      <p>© {new Date().getFullYear()} FITabs. All rights reserved.</p>
    </footer>
  );
}
