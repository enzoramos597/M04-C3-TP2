import Footer from "./components/Footer"
import Header2 from "./components/Header2"
import portada from "./assets/Inicio_portada.webp"
import { useState } from "react"
import VerListaModal from "./components/VerListaModal"
import ListaPelicula from "./components/ListaPelicula"

function App() {
 const [isModalOpen, setisModalOpen] = useState(false)
 const [verLista, setverLista] = useState(() => {
  const storedList = localStorage.getItem('verLista')
  return storedList ? JSON.parse(storedList) : []
})

  return (
    <>
     <div
        className="min-h-screen flex flex-col text-neutral-100"
        style={{
          backgroundImage: `url(${portada})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
      {/* Overlay oscuro */}
        <div className="bg-black/50 flex flex-col min-h-screen">
          <Header2 setisModalOpen={setisModalOpen} />    
          <VerListaModal
        isModalOpen={isModalOpen}
        setisModalOpen={setisModalOpen}
        verLista={verLista}
        setverLista={setverLista} 
        />
        <ListaPelicula
        verLista={verLista}
        setverLista={setverLista}
        />
          <Footer />
        </div>      
    </div>
      
      
    </>
  )
}

export default App
