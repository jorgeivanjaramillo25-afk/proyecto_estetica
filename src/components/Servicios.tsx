import styles from './Servicios.module.css';

const Servicios = () => {
  const faciales = [
    'Limpieza profunda',
    'Tratamiento de rejuvenecimiento y activación de colágeno',
    'Hidratación facial',
    'Peeling con ácido glicólico',
    'Peeling cóctel de ácidos',
    'Porcelanización y spa facial',
    'Despigmentación de axilas'
  ];

  const manicuraPedicura = [
    { nombre: 'Tradicional dama', detalle: 'Manos y pies' },
    { nombre: 'Tradicional caballero', detalle: 'Solo manos' },
    { nombre: 'Semipermanente dama', detalle: 'Manos y pies' },
    { nombre: 'Semipermanente caballero', detalle: 'Solo manos' },
    { nombre: 'Recubrimiento en uña natural', detalle: 'Builder gel, polygel, Acrygel, dipping, nivelación rubber' },
    { nombre: 'Press on', detalle: '' },
    { nombre: 'Uñas con cánula', detalle: '' },
    { nombre: 'Esculpidas', detalle: 'Acrigel o builder gel' }
  ];

  const otros = [
    'Retiros',
    'Retoques',
    'Reparación de uña',
    'Uñas artificiales adicionales'
  ];

  return (
    <section id="servicios" className={`${styles.servicios} section`}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Nuestros Servicios</h2>
          <p className={styles.subtitle}>Experiencias diseñadas para resaltar tu mejor versión.</p>
        </div>

        <div className={styles.grid}>
          {/* Faciales */}
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Tratamientos Faciales</h3>
            <ul className={styles.list}>
              {faciales.map((item, index) => (
                <li key={index} className={styles.listItem}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Manicura */}
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Manicura y Pedicura</h3>
            <ul className={styles.list}>
              {manicuraPedicura.map((item, index) => (
                <li key={index} className={styles.listItem}>
                  <strong>{item.nombre}</strong>
                  {item.detalle && <span className={styles.detail}> - {item.detalle}</span>}
                </li>
              ))}
            </ul>
          </div>

          {/* Otros */}
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Otros Servicios</h3>
            <ul className={styles.list}>
              {otros.map((item, index) => (
                <li key={index} className={styles.listItem}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Servicios;
