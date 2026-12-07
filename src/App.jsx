
function Header() {
  return (
    <h1>My First React Website</h1>
  )
}

function Home() {
  return (
    <div>
      <Header />
      <p>Welcome! I am learning React.</p>
      <button>Click Me</button>
    </div>
  )
}

function App() {
  return (
    <Home />
  )
}

export default App