import './App.css'
import Card from "./Card.tsx";

const App = () =>  {
   return (
       <div className={'playingCards faceImages'}>
           <Card rank={"q"} suit={"clubs"}/>
       </div>
   )
}

export default App
