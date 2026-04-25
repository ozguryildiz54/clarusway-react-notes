// ============================================================
// Header.jsx — Üst kısımdaki logo ve başlık.
// State'siz, prop'suz "presentational" (sunum amaçlı) component örneği.
// ============================================================

// Container = bootstrap kapsayıcı, Image = <img> wrapper'ı.
import { Container, Image } from "react-bootstrap";

// Logo dosyasını import etmek = Vite'ın bunu bundle'a dahil etmesi.
// Direkt URL yazmak yerine import edilir → build'de path doğru çözülür.
import logo from "../../assets/logo.png";

// Arrow function component — function component'in modern yazım şekli.
const Header = () => {
  return (
    <Container>
      {/* src={logo}: import edilen path. width="200px": stil. */}
      <Image src={logo} width="200px" />
      {/* my-2: margin top+bottom, text-uppercase: BÜYÜK HARF, title: kendi class'ımız */}
      <h1 className="my-2 text-uppercase title">Football Legends</h1>
    </Container>
  );
};

export default Header;
