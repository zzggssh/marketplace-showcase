import styles from './Footer.module.css';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div>
          <div className={styles.brand}>Marketplace</div>
          <p className={styles.text}>Прототип витрины маркетплейса. Подборка популярных товаров и брендов.</p>
        </div>

        <div>
          <div className={styles.sectionTitle}>Контакты</div>
          <a className={styles.link} href="mailto:hello@marketplace.app">
            hello@marketplace.app
          </a>
          <a className={styles.link} href="#">
            Telegram
          </a>
          <a className={styles.link} href="#">
            Instagram
          </a>
        </div>

        <div>
          <div className={styles.sectionTitle}>Информация</div>
          <a className={styles.link} href="#">
            Пользовательское соглашение
          </a>
          <a className={styles.link} href="#">
            Политика конфиденциальности
          </a>
          <a className={styles.link} href="#">
            FAQ
          </a>
        </div>

        <div>
          <div className={styles.sectionTitle}>Сотрудничество</div>
          <a className={styles.link} href="#">
            Стать партнером
          </a>
          <a className={styles.link} href="#">
            Присоединить бренд
          </a>
        </div>
      </div>

      <div className={styles.copyright}>
        © {currentYear} Marketplace. Все права защищены.
      </div>
    </footer>
  );
};

