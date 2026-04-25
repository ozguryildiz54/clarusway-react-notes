// ============================================================
// LegendCard.jsx — Tek bir futbolcu kartı.
// Önemli: Her kart KENDİ "show" state'ini tutar → kartlar bağımsız.
// Eğer "show" state'ini parent'ta tutsaydık, bir kart açılınca
// hepsi açılırdı. State'i ihtiyacı olan yere YAKIN tutmak doğru pattern.
// ============================================================

import React, { useState } from 'react'
import { Row, Col, Card, Button } from "react-bootstrap";

// Props destructuring: { legend } → props.legend yerine direkt legend.
// "legend" parent'tan (LegendContainer) gelen tek bir futbolcu objesi.
const LegendCard = ({ legend }) => {
  // Kart açık mı kapalı mı? Başlangıçta kapalı (false).
  const [show, setShow] = useState(false);

  return (
    <Col>
      {/* Karta tıklayınca → show değerini tersine çevir (toggle).
          !show → mevcut değerin tersini al. */}
      <Card className='player-card' onClick={() => setShow(!show)}>

        {/* CONDITIONAL RENDERING (ternary):
            show === false  →  sadece resim göster
            show === true   →  isim + istatistikler + kariyer yılları */}
        {!show ? (
          <Card.Img variant="top" src={legend.img} />
        ) : (
          // <> </> = Fragment: birden fazla elementi sarmalar (ekstra div'siz)
          <>
            <Card.Header>
              <Card.Title>{legend.name}</Card.Title>
            </Card.Header>

            <ul>
              {/* Statistics dizisini map'le → her item için bir <li>.
                  ⚠️ EKSİK: key prop'u yok. React console'da uyarır.
                  Doğrusu: <li key={item}> ... </li> (item benzersizse) */}
              {legend.statistics.map((item) => (
                <li className="list-unstyled text-start p-1 fw-bold display-6">
                  ⚽ {item}{" "}
                </li>
              ))}
            </ul>
            <p>Carear Years:{legend.official_career}</p>
          </>
        )}

      </Card>
    </Col>
  )
}

export default LegendCard
