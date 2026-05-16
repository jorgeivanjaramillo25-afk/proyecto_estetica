import styles from './MetodosPago.module.css';

const MetodosPago = () => {
  const metodos = [
    { nombre: 'NEQUI', color: '#7e2d96' },
    { nombre: 'DAVIPLATA', color: '#ff0000' },
    { nombre: 'BANCOLOMBIA', color: '#fdca00', textColor: '#000' }
  ];

  return (
    <section id="pagos" className={`${styles.pagos} section`}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Métodos de Pago</h2>
          <p className={styles.subtitle}>Contamos con diversas opciones para tu comodidad.</p>
        </div>

        <div className={styles.grid}>
          {metodos.map((m) => (
            <div 
              key={m.nombre} 
              className={styles.pagoCard} 
              style={{ backgroundColor: m.color, color: m.textColor || '#fff' }}
            >
              <h3 className={styles.pagoNombre}>{m.nombre}</h3>
              <p>Disponible para transferencias rápidas.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MetodosPago;
