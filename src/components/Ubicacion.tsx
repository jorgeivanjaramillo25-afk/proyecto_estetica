import styles from './Ubicacion.module.css';

const Ubicacion = () => {
  return (
    <section id="ubicacion" className={`${styles.ubicacion} section`}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Ubicación e Instalaciones</h2>
          <p className={styles.subtitle}>Visítanos y disfruta de un ambiente diseñado para tu relajación.</p>
        </div>

        <div className={styles.grid}>
          <div className={styles.info}>
            <div className={styles.infoCard}>
              <h3>Nuestra Dirección</h3>
              <p>Calle Principal #123, Sector Belleza</p>
              <p>Ciudad, País</p>
              <div className={styles.mapContainer}>
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15905.867205423681!2d-74.072092!3d4.60971!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNMKwMzYnMzUuMCJOIDc0wrAwNCcxOS41Ilc!5e0!3m2!1ses!2sco!4v1620000000000!5m2!1ses!2sco" 
                  width="100%" 
                  height="300" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy"
                ></iframe>
              </div>
              <a 
                href="https://www.google.com/maps/dir/?api=1&destination=4.60971,-74.072092" 
                target="_blank" 
                rel="noopener noreferrer" 
                className={styles.mapButton}
              >
                Abrir en Google Maps / Iniciar GPS
              </a>
            </div>
            
            <div className={styles.infoCard}>
              <h3>Cómo Llegar / Nuestras Instalaciones</h3>
              <div className={styles.videoContainer}>
                <iframe 
                  width="100%" 
                  height="200" 
                  src="https://www.youtube.com/embed/5m3O6R_31yk" 
                  title="Video Spa" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>

          <div className={styles.photos}>
            <h3>Nuestras Instalaciones</h3>
            <div className={styles.photoGrid}>
              <img src="https://placehold.co/600x400/C5A059/FFF?text=Instalacion+1" alt="Spa 1" />
              <img src="https://placehold.co/600x400/A67C52/FFF?text=Instalacion+2" alt="Spa 2" />
              <img src="https://placehold.co/600x400/C5A059/FFF?text=Instalacion+3" alt="Spa 3" />
              <img src="https://placehold.co/600x400/A67C52/FFF?text=Instalacion+4" alt="Spa 4" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Ubicacion;
