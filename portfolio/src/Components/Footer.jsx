function Footer() {
  return (
    <>
      <div className="footer-design">
        <div className="footer-tools">
          <ul>
            <li>
              <a href="#">
                <i class="fa fa-map-marker" aria-hidden="true"></i>
                <i class="fa fa-phone" aria-hidden="true"></i>
                <i class="fa fa-envelope" aria-hidden="true"></i>
              </a>
            </li>
          </ul>
        </div>
        <div className="footer-text">
          <p className="footer">
            {" "}
            &copy; 2025 Sandip Kalathoki | All Rights Reserved.{" "}
          </p>
        </div>
      </div>
    </>
  );
}

export default Footer;
