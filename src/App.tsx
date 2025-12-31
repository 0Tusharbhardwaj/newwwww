import HeartCursor from "./components/HeartCursor";
import Gallery from "./components/Gallery";
import MusicPlayer from "./components/MusicPlayer";
import Quiz from "./components/Quiz";
import SpecialDay from "./components/SpecialDay";
import Footer from "./components/Footer";

export default function App(){
 return(
  <div>
   <HeartCursor/>
   <h1 style={{textAlign:"center"}}>Something Beautiful Awaits 💖</h1>
   <Gallery/>
   <MusicPlayer/>
   <Quiz/>
   <SpecialDay/>
   <Footer/>
  </div>
 );
}
