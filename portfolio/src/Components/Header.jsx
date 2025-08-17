import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  return (
    <>
    
      <header>
        <div className="Title"></div>
        <div className="logo">
          <h1>
            SANDIP <span>KALATHOKI</span>
          </h1>
        </div>
        <div className="menu">
          <a onClick={() => navigate("/")}>HOME</a>
          <a onClick={() => navigate("/blog")}>BLOG</a>
          <a onClick={() => navigate("/portfolio")}>PORTFOLIO</a>
          <a onClick={() => navigate("/services")}>SERVICES</a>
          <a onClick={() => navigate("/about")}>ABOUT US</a>
          <a onClick={() => navigate("/contact")}>CONTACT US</a>
        </div>
      </header>
     
    </>
  );
}

export default Header;
