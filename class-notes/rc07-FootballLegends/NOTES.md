# 📘 rc07-FootballLegends — Ders Özeti

Bu projede öğretilen tüm React + Vite kavramlarının **hızlı referans** özeti.

---

## 🎯 Projenin Amacı
Futbol efsaneleri kart listesi. Arama yapılabiliyor, karta tıklayınca istatistikler açılıyor.

## 🛠️ Tech Stack
| Paket | Görevi |
|---|---|
| **vite** | Build tool / dev sunucusu (eski Webpack'in yerine) |
| **react** | Component, state, hook mantığı (beyin) |
| **react-dom** | React'in ürettiğini tarayıcı DOM'una basar (eller) |
| **bootstrap** | Hazır CSS sınıfları |
| **react-bootstrap** | Bootstrap CSS'ini React component'leri olarak sarar (`<Button>`, `<Container>`...) |
| **eslint** | Kod kalitesi denetleyici |

## 📂 Klasör Yapısı
```
index.html              → tarayıcı buradan başlar
└── src/main.jsx        → React'i DOM'a bağlar
    └── App.jsx         → ana layout (Header + LegendContainer)
        ├── Header.jsx              → logo + başlık
        └── LegendContainer.jsx     → arama + filtreleme + liste
            └── LegendCard.jsx      → tek kart (resim ↔ detay toggle)
helpers/data.js         → futbolcu listesi (statik dizi)
```

## 🔗 Akış
1. `index.html` → `<div id="root">` + `main.jsx` script'i
2. `main.jsx` → `createRoot(...).render(<App />)` ile React'i div'e bağlar
3. `<App>` → `<Header>` ve `<LegendContainer>` render eder
4. `<LegendContainer>` → `data`yı filtreler, her item için `<LegendCard>` üretir
5. `<LegendCard>` → tek kart, kendi `show` state'i ile detay açıp kapar

---

## 🧠 Bu Projede Öğretilen React Konseptleri

### 1. **Component Composition**
Küçük component'ler (LegendCard) → büyük component'lere (LegendContainer) → ana uygulamaya (App) yerleştirilir.

### 2. **Props ile Veri Aktarımı**
`<LegendCard legend={legend} />` → parent → child veri taşır. Child değiştiremez (read-only).

### 3. **useState Hook'u**
```jsx
const [search, setSearch] = useState("")
```
- `search` = mevcut değer
- `setSearch` = güncelleyici fonksiyon
- `useState("")` = başlangıç değeri

### 4. **State as a Snapshot** (KRİTİK)
`setSearch(...)` çağırdıktan **hemen sonra** `search` eski değerdir. Yeni değer **sonraki render**'da gelir. State, o render'ın **donmuş fotoğrafı**dır.

### 5. **Event Handling**
```jsx
<input onChange={handleChange} />
<Card onClick={() => setShow(!show)} />
```
Kullanıcı etkileşimleri burada yakalanır.

### 6. **Conditional Rendering**
```jsx
{!show ? <Resim /> : <Detaylar />}
```
Ternary operatörü ile JSX içinde koşullu gösterim.

### 7. **List Rendering (.map + key)**
```jsx
{filteredData.map(legend => <LegendCard key={legend.id} legend={legend} />)}
```
- `.map` her eleman için JSX üretir
- `key` benzersiz ve **stabil** (id) olmalı, asla `index` değil

### 8. **Türetilmiş Veri (state DEĞİL!)**
```jsx
const filteredData = data.filter(...)
```
`filteredData`'yı state yapma — her render'da otomatik hesaplanır. **Kural:** Hesaplanabilen şeyi state yapma.

### 9. **Local State**
Her `<LegendCard>` kendi `show` state'ini taşır → kartlar **birbirinden bağımsız** açılıp kapanır. State ihtiyaca **en yakın** yerde durmalı.

### 10. **StrictMode**
`<StrictMode>` development'ta component'leri 2 kez render eder → yan etkili kötü kodu yakalar. Production'da etkisiz.

### 11. **Render Saflığı (Pure Render)**
Component fonksiyonunun içinde **YASAK**:
- ❌ API isteği (`fetch`)
- ❌ State güncelleme (`setX`)
- ❌ DOM manipülasyonu (`document.title = ...`)
- ❌ Global değişken artırma

Bunlar `useEffect` veya event handler içine girer.

### 12. **Destructuring (Props)**
```jsx
const LegendCard = ({legend}) => { ... }
```
Yerine `props.legend` yazmak yerine direkt `legend` adıyla alır.

### 13. **Vite + JSX**
`vite.config.js`'teki `react()` plugin'i sayesinde JSX → JS dönüşümü otomatik yapılır.

---

## 🎨 react-bootstrap Component Kullanımı

| Component | İşi |
|---|---|
| `<Container>` | Ortalanmış genişlik, padding |
| `<Row xs={1} md={2} xl={3}>` | Responsive grid satırı |
| `<Col>` | Grid sütunu |
| `<Card>` + `<Card.Img>`, `<Card.Title>`, `<Card.Header>` | Kart yapısı |
| `<Form.Control>` | Input |
| `<Image>` | İmaj wrapper |
| `<Button variant="primary">` | Buton |

> ⚠️ react-bootstrap component'leri CSS getirmez. `main.jsx`'te `import 'bootstrap/dist/css/bootstrap.min.css'` ile CSS ayrıca yüklenir.

---

## 🐛 Bu Projedeki Küçük Bug/Anti-Pattern'ler

1. **handleChange'de `console.log(search)`** → eski değeri yazdırır (state-as-snapshot kuralı).
2. **`<li>` içinde `key` yok** → LegendCard'da `legend.statistics.map` üzerinde key eksik, console warning verir.
3. **`onChange` yerine `controlled input` daha iyi olurdu** → input'a `value={search}` da eklenmeliydi (controlled component pattern).

---

## ✅ Kontrol Listesi (kendini test et)

- [ ] `useState` ne döner?
- [ ] `setSearch` çağırınca neden `search` hemen güncellenmez?
- [ ] `filteredData` neden state değil?
- [ ] `key` prop'u neden gerekli?
- [ ] StrictMode neden component'i 2 kez çalıştırır?
- [ ] `react` ile `react-dom` farkı?
- [ ] `bootstrap` ile `react-bootstrap` farkı?
- [ ] `useEffect` ne zaman gerekli?

Hepsine cevap verebiliyorsan bu projeyi öğrendin. ✅
