import Link from 'next/link';
import styles from './BarraNavegacion.module.css';

const BarraNavegacion = () => {
  return (
    <nav className={styles.navbar}>
      <div className={`${styles.container} container`}>
        <div className={styles.logo}>
          <Link href="/">
            <span className={styles.logoText}>SPA</span>
            <span className={styles.logoSubtext}>Estética</span>
          </Link>
        </div>
        <ul className={styles.navLinks}>
          <li><Link href="#servicios">Servicios</Link></li>
          <li><Link href="#disenos">Diseños</Link></li>
          <li><Link href="#ubicacion">Ubicación</Link></li>
          <li><Link href="#agendar">Agendar Cita</Link></li>
          <li><Link href="#pagos">Métodos de Pago</Link></li>
          <li><Link href="#contacto" className="btn-primary">Contacto</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default BarraNavegacion;
