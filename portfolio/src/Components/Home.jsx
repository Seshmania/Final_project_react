import FrontDetails from './FrontDetails'
import Services  from './Services';
import Portfolio from './Portfolio';
import Blog from './Blog';
import ContactForm from './ContactUs';
import Hire from'../Hire';
import Footer from './Footer';
function Home() {
  return (

    <>
       <FrontDetails/>
       <main>
        <Services />
        <Portfolio />
        <Blog/>
        <ContactForm/>
        <Hire/>
        
       </main>
       

    
   
    
    </>
      
  );
}
export default Home;
