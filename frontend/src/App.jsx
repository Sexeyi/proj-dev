import Sidebar from "./components/SIdebar";
import Navbar from "./components/Navbar"

function App() {
  return (
    <div className="mx-auto min-h-screen bg-slate-300 text-white">
      <aside className="flex-col w-64 justify-center">
        <Sidebar />
      </aside>
      <nav>
        <Navbar />
      </nav>
    </div>
  )
}

export default App;