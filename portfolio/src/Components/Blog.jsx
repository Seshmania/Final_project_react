import Card from './Card.jsx'
function Blog() {
  return (
     <>
      <div className="blog-out">

        <div className="main-content">
           <div className="blog">
          <h1>
            {" "}
            My <span>Blog</span>
          </h1>
          <p>upidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."</p>
        </div>
        <div className="blog-card">
          <Card />
        </div>
          
        </div>
      </div>
    </>
  );
}
export default Blog;
