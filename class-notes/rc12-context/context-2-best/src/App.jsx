
import KullaniciProvider from "./context/KullaniciProvider";
import GosterUsers from "./pages/GosterUsers";
function App() {

  return (

    //! 2- çocukları context açtığımız sayfayla sarmalladık
    <KullaniciProvider>
       
        
       <GosterUsers/>
    </KullaniciProvider>
  )
}

export default App
