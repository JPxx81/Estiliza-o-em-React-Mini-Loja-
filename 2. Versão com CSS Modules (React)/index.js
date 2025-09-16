import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

// Simulação de CSS Modules
const styles = {
  // src/App.module.css
  app: `
    font-family: 'Inter', sans-serif;
    transition: background-color 200ms, color 200ms;
    padding-top: 64px;
    background-color: #f9fafb;
    color: #1f2937;
  `,
  dark: `
    background-color: #111827;
    color: #f9fafb;
  `,
  productGridContainer: `
    padding: 1rem;
    max-width: 1280px;
    margin: 0 auto;
  `,
  productGrid: `
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(1, minmax(0, 1fr));
  `,
  
  // Breakpoints para o grid de produtos
  'productGrid-sm': `
    @media (min-width: 481px) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  `,
  'productGrid-md': `
    @media (min-width: 769px) {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  `,
  'productGrid-lg': `
    @media (min-width: 1025px) {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  `,

  // src/Navbar.module.css
  navbar: `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    background-color: #ffffff;
    box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.5rem 1rem;
    z-index: 1000;
    transition: background-color 200ms, box-shadow 200ms;
    
    .dark & {
      background-color: #1f2937;
      box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.3), 0 2px 4px -2px rgb(0 0 0 / 0.3);
    }
  `,
  navbarLogo: `
    font-weight: bold;
    font-size: 1.5rem;
    color: #1f2937;
    
    .dark & {
      color: #f9fafb;
    }
  `,
  navbarActions: `
    display: flex;
    align-items: center;
    gap: 1rem;
  `,
  themeToggle: `
    display: flex;
    align-items: center;
    cursor: pointer;
    background: none;
    border: none;
    padding: 0;
  `,
  themeIcon: `
    font-size: 1.5rem;
    color: #1f2937;
    .dark & {
      color: #f9fafb;
    }
  `,
  cartBadge: `
    background-color: #3b82f6;
    color: white;
    padding: 0.25rem 0.5rem;
    border-radius: 9999px;
    font-size: 0.875rem;
    min-width: 2rem;
    text-align: center;
  `,

  // src/ProductCard.module.css
  productCard: `
    background-color: #ffffff;
    border: 1px solid #e5e7eb;
    border-radius: 0.5rem;
    overflow: hidden;
    box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
    transition: transform 200ms, box-shadow 200ms;
    display: flex;
    flex-direction: column;

    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
    }

    &:focus-within {
      outline: 2px solid #3b82f6;
      outline-offset: 2px;
    }
    
    .dark & {
      background-color: #1f2937;
      border-color: #374151;
      box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.3), 0 1px 2px -1px rgb(0 0 0 / 0.3);
      &:hover {
        box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.3), 0 2px 4px -2px rgb(0 0 0 / 0.3);
      }
    }
  `,
  imageContainer: `
    width: 100%;
    padding-top: 100%;
    position: relative;
    background-color: #e5e7eb;
  `,
  productImage: `
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-bottom: 1px solid #e5e7eb;
    .dark & {
      border-color: #374151;
    }
  `,
  productContent: `
    padding: 1rem;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
  `,
  productTitle: `
    font-weight: 600;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    line-height: 1.4em;
    height: 2.8em;
    margin-bottom: 0.5rem;
    color: #1f2937;
    .dark & {
      color: #f9fafb;
    }
  `,
  productDetails: `
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;
  `,
  productPrice: `
    font-weight: bold;
    font-size: 1.125rem;
  `,
  productRating: `
    color: orange;
  `,
  productTag: `
    font-size: 0.75rem;
    font-weight: bold;
    padding: 0.25rem 0.5rem;
    border-radius: 9999px;
    color: white;
    text-transform: uppercase;
  `,
  tagNew: `
    background-color: #10b981;
  `,
  tagPromo: `
    background-color: #f59e0b;
  `,

  // src/Button.module.css
  button: `
    padding: 0.75rem 1rem;
    border: 1px solid transparent;
    border-radius: 0.5rem;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 200ms, border-color 200ms, opacity 200ms;
    text-align: center;
    width: 100%;
  `,
  buttonSolid: `
    background-color: #3b82f6;
    color: white;
    &:hover {
      background-color: #2563eb;
    }
  `,
  buttonOutline: `
    background-color: transparent;
    border-color: #3b82f6;
    color: #3b82f6;
    &:hover {
      background-color: rgba(60, 165, 250, 0.1);
    }
    .dark & {
      border-color: #60a5fa;
      color: #60a5fa;
      &:hover {
        background-color: rgba(96, 165, 250, 0.1);
      }
    }
  `,
  buttonGhost: `
    background-color: transparent;
    color: #3b82f6;
    &:hover {
      background-color: rgba(60, 165, 250, 0.1);
    }
    .dark & {
      color: #60a5fa;
      &:hover {
        background-color: rgba(96, 165, 250, 0.1);
      }
    }
  `,
  buttonDisabled: `
    opacity: 0.5;
    cursor: not-allowed;
  `,

  // src/Skeleton.module.css
  skeleton: `
    animation: pulse 1.5s infinite;
    background-color: #e5e7eb;
    border-radius: 0.25rem;
    height: 1.25rem;
    .dark & {
      background-color: #374151;
    }
  `,
  skeletonImage: `
    height: 100%;
    width: 100%;
  `,
  
  // Animação de pulso
  pulse: `
    @keyframes pulse {
      0%, 100% {
        opacity: 1;
      }
      50% {
        opacity: 0.5;
      }
    }
  `
};

const products = [
    { id: 1, title: 'Camiseta Básica de Algodão', price: 'R$ 79,90', rating: 4.5, tag: 'new', imageUrl: 'https://placehold.co/400x400?text=Produto+1' },
    { id: 2, title: 'Calça Jeans Skinny Elegante', price: 'R$ 159,90', rating: 4.8, tag: 'promo', imageUrl: 'https://placehold.co/400x400?text=Produto+2' },
    { id: 3, title: 'Jaqueta de Couro Sintético', price: 'R$ 299,90', rating: 4.2, tag: 'new', imageUrl: 'https://placehold.co/400x400?text=Produto+3' },
    { id: 4, title: 'Tênis Esportivo Pro', price: 'R$ 350,00', rating: 5.0, tag: 'promo', imageUrl: 'https://placehold.co/400x400?text=Produto+4' },
    { id: 5, title: 'Bolsa de Couro Marrom', price: 'R$ 120,50', rating: 4.7, tag: 'new', imageUrl: 'https://placehold.co/400x400?text=Produto+5' },
    { id: 6, title: 'Óculos de Sol Clássicos', price: 'R$ 89,90', rating: 4.6, tag: 'promo', imageUrl: 'https://placehold.co/400x400?text=Produto+6' },
];

const localStorage = {
  getItem: (key) => window.localStorage.getItem(key),
  setItem: (key, value) => window.localStorage.setItem(key, value),
};

const Button = ({ variant = 'solid', children, onClick, disabled, ...props }) => {
  const getButtonClass = () => {
    switch (variant) {
      case 'outline': return `${styles.button} ${styles.buttonOutline}`;
      case 'ghost': return `${styles.button} ${styles.buttonGhost}`;
      case 'solid':
      default: return `${styles.button} ${styles.buttonSolid}`;
    }
  };

  return (
    <button
      className={`${getButtonClass()} ${disabled ? styles.buttonDisabled : ''}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

const Skeleton = () => (
  <div className={styles.productCard}>
    <div className={`${styles.imageContainer} ${styles.skeleton} ${styles.skeletonImage}`}></div>
    <div className={styles.productContent}>
      <div className={styles.skeleton} style={{ width: '80%', height: '1.4rem' }}></div>
      <div className={styles.productDetails} style={{ marginTop: '0.5rem' }}>
        <div className={styles.skeleton} style={{ width: '40%' }}></div>
        <div className={styles.skeleton} style={{ width: '20%' }}></div>
      </div>
      <div className={styles.skeleton} style={{ width: '60%', marginTop: '1rem' }}></div>
      <div className={styles.skeleton} style={{ width: '100%', marginTop: '0.5rem' }}></div>
    </div>
  </div>
);

const ProductCard = ({ product, onAddToCart }) => {
    const isPromo = product.tag === 'promo';
    const tagClass = isPromo ? styles.tagPromo : styles.tagNew;
    const tagText = isPromo ? 'Promo' : 'Novo';
    const buttonVariant = product.id % 3 === 0 ? 'ghost' : (product.id % 2 === 0 ? 'outline' : 'solid');

    return (
        <div className={styles.productCard} aria-label={`Produto: ${product.title}`}>
            <div className={styles.imageContainer}>
                <img
                    src={product.imageUrl}
                    alt={`Imagem do produto: ${product.title}`}
                    className={styles.productImage}
                    loading="lazy"
                />
            </div>
            <div className={styles.productContent}>
                <div className="flex-grow flex flex-col justify-between">
                    <div>
                        <h3 className={styles.productTitle} aria-label={`Título do produto: ${product.title}`}>
                            {product.title}
                        </h3>
                        <div className={styles.productDetails}>
                            <span className={styles.productPrice}>{product.price}</span>
                            <div className={styles.productRating} aria-label={`Avaliação: ${product.rating} estrelas`}>
                                <span className="text-yellow-400" aria-hidden="true">★</span> {product.rating}
                            </div>
                        </div>
                        <span className={`${styles.productTag} ${tagClass}`}>{tagText}</span>
                    </div>
                    <div style={{ marginTop: '1rem' }}>
                        <Button
                            variant={buttonVariant}
                            onClick={() => onAddToCart(product.id)}
                            aria-label={`Adicionar ${product.title} ao carrinho`}
                        >
                            Adicionar
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Navbar = ({ theme, onThemeToggle, cartCount }) => (
    <nav className={styles.navbar} aria-label="Navegação Principal">
        <a href="#" className={styles.navbarLogo} aria-label="Página Inicial">Loja.com</a>
        <div className={styles.navbarActions}>
            <button className={styles.themeToggle} onClick={onThemeToggle} aria-label="Alternar Tema Claro/Escuro">
                {theme === 'dark' ? (
                    <svg className={styles.themeIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="5"></circle>
                        <line x1="12" y1="1" x2="12" y2="3"></line>
                        <line x1="12" y1="21" x2="12" y2="23"></line>
                        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                        <line x1="1" y1="12" x2="3" y2="12"></line>
                        <line x1="21" y1="12" x2="23" y2="12"></line>
                        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                    </svg>
                ) : (
                    <svg className={styles.themeIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                    </svg>
                )}
            </button>
            <a href="#" aria-label="Ver Carrinho de Compras">
                <span className={styles.cartBadge} aria-live="polite" aria-label={`Número de itens no carrinho: ${cartCount}`}>{cartCount}</span>
            </a>
        </div>
    </nav>
);

const App = () => {
    const [theme, setTheme] = useState(() => {
        const savedTheme = localStorage.getItem('theme');
        return savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    });
    const [cartCount, setCartCount] = useState(0);
    const [loading, setLoading] = useState(true);

    // useEffect para simular o carregamento de dados e atualizar o tema no body
    useEffect(() => {
        // Simular um atraso de 2 segundos para o loading
        setTimeout(() => {
            setLoading(false);
        }, 2000);

        if (theme === 'dark') {
            document.body.classList.add('dark');
        } else {
            document.body.classList.remove('dark');
        }
    }, [theme]);

    const handleThemeToggle = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
    };

    const handleAddToCart = () => {
        setCartCount(prevCount => prevCount + 1);
    };

    const productGridClasses = [
        styles.productGrid,
        styles['productGrid-sm'],
        styles['productGrid-md'],
        styles['productGrid-lg']
    ].join(' ');

    return (
        <div className={`${styles.app} ${theme === 'dark' ? styles.dark : ''}`}>
            <Navbar theme={theme} onThemeToggle={handleThemeToggle} cartCount={cartCount} />
            <main className={styles.productGridContainer}>
                <div className={productGridClasses} aria-live="polite">
                    {loading
                        ? products.map(product => <Skeleton key={product.id} />)
                        : products.map(product => (
                              <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                          ))}
                </div>
            </main>
        </div>
    );
};

export default App;
