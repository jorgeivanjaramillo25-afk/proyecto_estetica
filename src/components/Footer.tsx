import Link from 'next/link';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <h2 className={styles.logo}>SPA <span>Estética</span></h2>
            <p>Dedicados a realzar tu belleza natural con tratamientos de vanguardia y un servicio excepcional.</p>
          </div>
          
          <div className={styles.links}>
            <h3>Enlaces Rápidos</h3>
            <ul>
              <li><Link href="#servicios">Servicios</Link></li>
              <li><Link href="#disenos">Diseños</Link></li>
              <li><Link href="#ubicacion">Ubicación</Link></li>
              <li><Link href="#agendar">Agendar Cita</Link></li>
            </ul>
          </div>

          <div className={styles.horarios}>
            <h3>Horarios</h3>
            <p>Lunes - Viernes: 8:00 AM - 7:00 PM</p>
            <p>Sábados: 9:00 AM - 5:00 PM</p>
            <p>Domingos: Cerrado</p>
          </div>

          <div className={styles.social}>
            <h3>Síguenos</h3>
            <div className={styles.socialIcons}>
              <a href="#" aria-label="Instagram">IG</a>
              <a href="#" aria-label="Facebook">FB</a>
              <a href="#" aria-label="WhatsApp">WA</a>
            </div>
          </div>
        </div>
        
        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} Spa Estética. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
