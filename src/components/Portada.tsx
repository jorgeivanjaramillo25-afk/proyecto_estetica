import styles from './Portada.module.css';

const Portada = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>
      <div className={`${styles.content} container`}>
        <h1 className={styles.title}>Realza tu Belleza Natural</h1>
        <p className={styles.subtitle}>
          Tratamientos faciales y cuidado de uñas con los más altos estándares de calidad y relax.
        </p>
        <div className={styles.actions}>
          <a href="#agendar" className="btn-primary">Agendar Cita Ahora</a>
          <a href="#servicios" className={styles.btnSecondary}>Ver Servicios</a>
        </div>
      </div>
    </section>
  );
};

export default Portada;
