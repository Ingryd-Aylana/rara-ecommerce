import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="container">
        <div className="ftr__grid">
          <div>
            <h3 className="ftr__title">Rara Shop</h3>
            <p className="muted">Moda que inspira e transforma seu estilo.</p>
            <img className='brand__img' src="../../public/logo-rara.jpeg" alt="" />
          </div>
          <div>
            <h4 className="ftr__subtitle">Links Úteis</h4>
            <ul className="ftr__links">
              <li><a href="#" className="ftr__link">Sobre</a></li>
              <li><a href="#" className="ftr__link">Contato</a></li>
              <li><a href="#" className="ftr__link">Política de Privacidade</a></li>
            </ul>
          </div>
          <div>
            <h4 className="ftr__subtitle">Redes Sociais</h4>
            <div className="socials">
              <a href="#" className="socials__btn"><Facebook size={20} /></a>
              <a href="#" className="socials__btn"><Instagram size={20} /></a>
              <a href="#" className="socials__btn"><Twitter size={20} /></a>
            </div>
          </div>
        </div>
        <div className="ftr__bottom">
          <p className="muted">© 2025 StyleShop. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
