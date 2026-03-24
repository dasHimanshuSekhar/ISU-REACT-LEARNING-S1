import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Greeting from './components/Greeting';
import Card from './components/Card';

function App() {
  const [count, setCount] = useState(0)
  const name = 'Himanshu Sekhar Das'
  const fruits = ["🍎 Apple", "🍌 Banana", "🍇 Grapes"];

  return (
    <div>
      <div>
        <h1>My AI Journey Begins</h1>
        <h1>Hello {name}</h1>
      </div>
      <div>
        <ul>
          {fruits.map((fruit, index) => (
            <li key={index}>{fruit}</li>
          ))}
        </ul>
      </div>
      <div>
        <Greeting name="Himanshu" />
        <Greeting name="React Learner" />
        <Greeting name="World" />
      </div>
      <div>
        <h1>React Features</h1>

        <Card
          title="⚡ Component-Based"
          description="Build encapsulated components that manage their own state."
        />
        <Card
          title="🔄 Declarative"
          description="Describe what your UI looks like, React handles the DOM updates."
        />
        <Card
          title="🌍 Learn Once, Write Anywhere"
          description="Use React for web, mobile (React Native), and even desktop apps."
        />
      </div>
    </div>
  )
}

export default App
