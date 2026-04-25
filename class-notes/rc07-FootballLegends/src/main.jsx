// ============================================================
// main.jsx — React'in tarayıcı DOM'una bağlandığı GİRİŞ NOKTASI
// index.html'deki <script src="/src/main.jsx"> bu dosyayı çalıştırır.
// ============================================================

// React'in geliştirici modu sarmalayıcısı. Component'leri 2 kez render
// ederek yan etki / hatalı kullanım yakalar. Production'da etkisiz.
import { StrictMode } from 'react'

// React 18+ ile gelen yeni API. Eski "ReactDOM.render" yerine kullanılır.
// "react-dom/client" → tarayıcı DOM'u için olan render motoru.
import { createRoot } from 'react-dom/client'

// Global CSS dosyamız (kendi yazdıklarımız).
import './index.css'

// Ana uygulama component'imiz.
import App from './App.jsx'

// Bootstrap'ın hazır CSS'i. react-bootstrap component'lerinin görünmesi
// için BU SATIR ŞART. react-bootstrap CSS getirmez, sadece component verir.
import 'bootstrap/dist/css/bootstrap.min.css';

// 1) index.html'deki <div id="root"> elementini bul
// 2) createRoot ile React'in kontrol ettiği bir "kök" oluştur
// 3) içine <App /> component'ini render et
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
