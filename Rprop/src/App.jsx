import Greet from './Components/Greet';

export default function App() {
 const name = "vaishu"
  return (
    <div>
      <h1>welcome</h1>
      <Greet fname = {name} />
    </div>
  )
}

