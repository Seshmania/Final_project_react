import profile from "../assets/profilepic.png";

function Front() {
  return (
    <div className="curved-container">
       <section className="front-section">
      <div className="front-text">
        <p>Hello Am</p>
        <p>Sandip Kalathoki</p>
        <h1>UI/UX Designer</h1>
        <button className="play-btn">▶</button>
      </div>
      <div className="front-image">
        <img src={profile} height="145px" width="150px" alt="profile" />
      </div>
       <ul className="social-icons">
        <li><a href="https://facebook.com"><i className="fab fa-facebook-f"></i></a></li>
        <li><a href="https://twitter.com"><i className="fab fa-twitter"></i></a></li>
        <li><a href="https://linkedin.com"><i className="fab fa-linkedin-in"></i></a></li>
        <li><a href="https://instagram.com"><i className="fab fa-instagram"></i></a></li>
      </ul>
    </section>
    


    </div>
   
  );
}

export default Front;









