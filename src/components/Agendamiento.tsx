'use client';
import styles from './Agendamiento.module.css';

const Agendamiento = () => {
  const setmoreUrl = "https://jorgeivani6og.setmore.com";

  return (
    <section id="agendar" className={`${styles.agendar} section`}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Agendar Cita</h2>
          <p className={styles.subtitle}>Reserva tu espacio de bienestar directamente en nuestro calendario.</p>
        </div>

        <div className={styles.bookingContainer}>
          <iframe 
            src={setmoreUrl}
            scrolling="yes" 
            width="100%" 
            height="100%" 
            frameBorder="0"
            className={styles.iframe}
            allow="web-share; payment"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Agendamiento;
