
import './App.css'
import { Heading } from './components/Heading'
import Button from './components/Button'

function App() {


  return (
    <>
    
<Heading name={"My name is Rakibul"} />
<Heading name={"React Into start"} />
<Heading name={"My name is Rockc"} />

<Button btnText={"frist btn"}/>
<Button className={`bg-amber-300 text-4xl`} btnText={"Hiiii"}></Button>
<Button btnText={"third btn"}></Button>

 </>
  )
}

export default App
