import styles from './Galeria.module.css';

const Galeria = () => {
  const disenos = [
    { id: 1, title: 'Manicura Artística', category: 'Uñas', img: '/images/nails1.png' },
    { id: 2, title: 'Limpieza Facial Profunda', category: 'Facial', img: 'https://placehold.co/600x600/C5A059/FFF?text=Facial+1' },
    { id: 3, title: 'Diseño Minimalista', category: 'Uñas', img: 'https://placehold.co/600x600/A67C52/FFF?text=Uñas+2' },
    { id: 4, title: 'Hidratación y Brillo', category: 'Facial', img: 'https://placehold.co/600x600/C5A059/FFF?text=Facial+2' },
    { id: 5, title: 'Efecto Espejo', category: 'Uñas', img: 'https://placehold.co/600x600/A67C52/FFF?text=Uñas+3' },
    { id: 6, title: 'Tratamiento Anti-edad', category: 'Facial', img: 'https://placehold.co/600x600/C5A059/FFF?text=Facial+3' },
  ];

  return (
    <section id="disenos" className={`${styles.galeria} section`}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Diseños e Imágenes</h2>
          <p className={styles.subtitle}>Echa un vistazo a nuestros trabajos más recientes.</p>
        </div>

        <div className={styles.grid}>
          {disenos.map((item) => (
            <div key={item.id} className={styles.item}>
              <div className={styles.imageWrapper}>
                <img src={item.img} alt={item.title} className={styles.image} />
                <div className={styles.overlay}>
                  <span className={styles.category}>{item.category}</span>
                  <h3 className={styles.itemTitle}>{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Galeria;
