import styles from './Menu.module.css'

const dishes = [
  {
    id: 'scallops',
    image: '/dish2.png',
    alt: 'Pan-seared scallops with pea purée',
    category: 'Starter',
    name: 'Seared Scallops',
    description:
      'Pan-seared king scallops resting on silky pea purée, crispy pancetta, edible flowers and micro herbs.',
    price: '$38',
  },
  {
    id: 'duck',
    image: '/dish1.png',
    alt: 'Seared duck breast with cherry reduction',
    category: 'Main Course',
    name: 'Duck Magret',
    description:
      'Slow-seared duck breast with cherry reduction, roasted heritage carrots, hazelnut cream and fresh thyme.',
    price: '$64',
  },
  {
    id: 'fondant',
    image: '/dish3.png',
    alt: 'Chocolate lava cake with gold leaf',
    category: 'Dessert',
    name: 'Chocolate Fondant',
    description:
      'Warm Valrhona chocolate lava cake with gold leaf, seasonal berry coulis and whipped crème fraîche.',
    price: '$24',
  },
]

export default function Menu() {
  return (
    <section id="menu" className={styles.menu}>
      <div className={styles.header}>
        <span className="section-label reveal">Signature Dishes</span>
        <h2 className="section-title reveal reveal-delay-1">
          A Taste of <em>Impeccable</em>
        </h2>
      </div>

      <div className={styles.grid}>
        {dishes.map(({ id, image, alt, category, name, description, price }, i) => (
          <div
            key={id}
            className={`${styles.card} reveal ${i > 0 ? `reveal-delay-${i}` : ''}`}
          >
            <img src={image} alt={alt} />
            <div className={styles.cardOverlay} />
            <div className={styles.cardContent}>
              <div className={styles.cardCategory}>{category}</div>
              <div className={styles.cardName}>{name}</div>
              <div className={styles.cardDesc}>{description}</div>
              <div className={styles.cardPrice}>{price}</div>
            </div>
          </div>
        ))}
      </div>

      <div className={`${styles.cta} reveal`}>
        <a href="#" className="btn-outline">View Full Menu</a>
      </div>
    </section>
  )
}
