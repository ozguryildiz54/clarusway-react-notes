// ============================================================
// LegendContainer.jsx — Liste sayfasının "akıllı" component'i
// Görevleri:
//  1) Arama state'ini tutmak
//  2) Veriyi filtrelemek
//  3) Her item için <LegendCard /> üretmek
// ============================================================

// useState = React hook'u. Component'e "hafıza" verir.
import React, { useState } from "react";

// react-bootstrap'tan layout + form component'leri.
import { Container, Row, Form } from "react-bootstrap";

// Statik veri kaynağı. Gerçek projelerde burası API'den gelir (fetch).
import { data } from "../../helpers/data";

// Kardeş component — tek bir kartı çizen sunucu.
import LegendCard from "./LegendCard";

const LegendContainer = () => {
  // useState("") → başlangıçta boş string olan bir state oluştur.
  // Dizi destructuring: [değer, güncelleyici]
  // search    → mevcut arama metni
  // setSearch → onu güncelleyen fonksiyon (React'e mesaj gönderir)
  const [search, setSearch] = useState("");

  // ⛔ ESKİ HALİ (yanlış kullanım örneği — neden yanlış olduğunu anla):
  // const handleChange=(e)=>{
  //     setSearch(e.target.value)
  //     console.log(search)   // ❌ search HALA eski değer (state-as-snapshot)
  // }

  // ✅ DOĞRU HALİ: Anlık değeri görmek için e.target.value veya yerel
  // değişken kullan. State (search) bu render'da donmuş olduğu için
  // setSearch'ten sonra okumak hep eski değeri verir.
  const handleChange = (e) => {
    const newValue = e.target.value;          // 1️⃣ önce değeri yerel değişkene al
    setSearch(newValue);                       // React'e: "search'ü güncelle"
    console.log("anlık değer:", newValue);     // ✅ yeni değer (sıradan JS değişkeni)
    console.log("state değeri:", search);      // ❌ eski değer (bu render'ın fotoğrafı)
  };

  // ✅ "Türetilmiş veri" — state DEĞİL, sıradan bir hesaplama.
  // Her render'da yeniden çalışır. State yapmaya gerek yok çünkü
  // search + data verildiğinde sonuç deterministik şekilde hesaplanabilir.
  // Akış: tüm data → ismi küçük harfe çevir → arama metnini içeriyor mu?
  // .trim() → kullanıcının yanlışlıkla bastığı boşlukları temizler.
  const filteredData = data.filter((item) =>
    item.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <div>
      {/* Form.Control = react-bootstrap'ın <input> wrapper'ı.
          onChange → her tuş vuruşunda handleChange tetiklenir.
          NOT: value={search} eklenmediği için bu "uncontrolled" input.
          Daha iyisi: value={search} onChange={handleChange} → "controlled". */}
      <Form.Control
        type="text"
        placeholder="Search Legends..."
        className="w-50 mx-auto"
        onChange={handleChange}
      />

      <Container className="my-3 p-3 card-container">
        {/* Responsive grid: xs(mobil)=1, md(tablet)=2, xl(desktop)=3 sütun */}
        <Row xs={1} md={2} xl={3} className="g-3 d-flex justify-content-center">
          {/* .map() → her futbolcu için bir <LegendCard> üret.
              legend={legend} → prop olarak veriyi child'a geçir.
              key={legend.id} → React'in DOM'u doğru güncellemesi için
              BENZERSİZ ve STABİL anahtar. Asla index kullanma! */}
          {filteredData.map((legend) => (
            <LegendCard legend={legend} key={legend.id} />
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default LegendContainer;
