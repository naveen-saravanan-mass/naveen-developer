export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <strong>Naveen S</strong>
          <p>Frontend Developer | React JS Developer | Python Fullstack Developer </p>
        </div>
        <ul>
          <li><a href="https://github.com/naveen-saravanan-mass" target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a href="https://www.linkedin.com/in/naveen-saravanan-6a082a33b/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BffrNdY2oSW6G3LnLA6%2B9JA%3D%3D" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href="www.naveensaravanan508@gmail.com">Email</a></li>
        </ul>
        <small>&copy; {new Date().getFullYear()} Naveen S. All rights reserved.</small>
      </div>
    </footer>
  );
}
