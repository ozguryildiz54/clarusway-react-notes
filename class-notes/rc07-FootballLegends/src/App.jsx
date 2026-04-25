// ============================================================
// App.jsx — Ana uygulama component'i (LAYOUT / KAPSAYICI)
// State tutmaz. Sadece child component'leri yerleştirir.
// ============================================================

// react-bootstrap'tan named import. Container = ortalanmış genişlik kabı.
// Yorum satırındaki form da geçerli ama tüm kütüphane import edilir.
// import Container  from "react-bootstrap/Container"
import { Container } from "react-bootstrap";

// Kendi component'lerimiz — relative path ile import edilir (./)
import Header from "./components/header/Header";
import LegendContainer from './components/legends/LegendContainer';

// Function component tanımı. "function App()" da geçerli, "const App = () =>" da.
function App() {
  return (
    // <> ... </> = "Fragment". Birden fazla element döndürürken gereksiz
    // <div> sarmalamaktan kurtarır. JSX kuralı: tek bir kök element olmalı.
    <>
      {/* Bootstrap container — text-center: yatay ortala, mt-5: margin-top */}
      <Container className="text-center mt-5 ">
        {/* Üstte logo + başlık */}
        <Header />
        {/* Arama kutusu + futbolcu kartlarının listesi */}
        <LegendContainer/>
      </Container>
    </>
  );
}

// Default export → import App from './App.jsx' şeklinde alınır.
export default App;
