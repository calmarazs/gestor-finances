import { NavBar } from './components/NavBar';
import { GestorRoutes } from './routes/GestorRoutes';

function App() {

  return (
    <>
      <NavBar />
      <div className="container my-4">
        <GestorRoutes />
      </div>
    </>
  )
}

export default App
