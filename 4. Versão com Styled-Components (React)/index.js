import React, { useState, useEffect, createContext, useContext } from 'react';
import { createRoot } from 'react-dom/client';
import styled from 'styled-components';

// Simulação da biblioteca styled-components e theme-provider
const styledWrapper = (css) => {
  return (props) => (
    <div {...props} style={Object.fromEntries(css.match(/([\w-]+):\s*([^;]+);/g).map(s => {
      const parts = s.split(':');
      const propName = parts[0].trim().replace(/-(\w)/g, (match, p1) => p1.toUpperCase());
      const propValue = parts[1].trim();
      return [propName, propValue];
    }))}>
      {props.children}
    </div>
  );
};

// Dados de simulação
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

// Tokens de design para o tema
const theme = {
    light: {
        textPrimary: '#1f2937',
        textSecondary: '#4b5563',
        background: '#f9fafb',
        surface: '#ffffff',
        border: '#e5e7eb',
        accent: '#3b82f6',
        accentHover: '#2563eb',
        shadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
        skeletonBg: '#e5e7eb',
        skeletonShine: 'rgba(255, 255, 255, 0.6)',
    },
    dark: {
        textPrimary: '#f9fafb',
        textSecondary: '#d1d5db',
        background: '#111827',
        surface: '#1f2937',
        border: '#374151',
        accent: '#60a5fa',
        accentHover: '#3b82f6',
        shadow: '0 4px 6px -1px rgb(0 0 0 / 0.3), 0 2px 4px -2px rgb(0 0 0 / 0.3)',
        skeletonBg: '#374151',
        skeletonShine: 'rgba(255, 255, 255, 0.1)',
    },
    transition: '200ms',
};

const ThemeContext = createContext();

const ThemeProvider = ({ children }) => {
    const [currentTheme, setCurrentTheme] = useState(() => {
        const savedTheme = localStorage.getItem('theme');
        return savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    });

    useEffect(() => {
        const styleTag = document.getElementById('styled-components-theme');
        if (styleTag) {
            styleTag.innerHTML = `
                body {
                    font-family: 'Inter', sans-serif;
                    background-color: ${theme[currentTheme].background};
                    color: ${theme[currentTheme].textPrimary};
                    transition: background-color ${theme.transition}, color ${theme.transition};
                    margin: 0;
                    padding-top: 64px;
                }
            `;
        }
    }, [currentTheme]);

    return (
        <ThemeContext.Provider value={{ theme: theme[currentTheme], toggleTheme: () => setCurrentTheme(currentTheme === 'light' ? 'dark' : 'light') }}>
            {children}
        </ThemeContext.Provider>
    );
};

const useTheme = () => useContext(ThemeContext);

const StyledNavbar = styled.nav`
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    background-color: ${props => props.theme.surface};
    box-shadow: ${props => props.theme.shadow};
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.5rem 1rem;
    z-index: 1000;
    transition: background-color ${props => theme.transition}, box-shadow ${props => theme.transition};
`;

const StyledButton = styled.button`
    padding: 0.75rem 1rem;
    border: 1px solid transparent;
    border-radius: 0.5rem;
    font-weight: 600;
    cursor: pointer;
    transition: background-color ${props => theme.transition}, border-color ${props => theme.transition}, opacity ${props => theme.transition};
    text-align: center;
    width: 100%;

    &:focus-visible {
        outline: 2px solid ${props => props.theme.accent};
        outline-offset: 2px;
    }
    
    // Variante sólida
    ${props => props.$variant === 'solid' && `
        background-color: ${props.theme.accent};
        color: white;
        &:hover {
            background-color: ${props.theme.accentHover};
        }
    `}

    // Variante outline
    ${props => props.$variant === 'outline' && `
        background-color: transparent;
        border-color: ${props.theme.accent};
        color: ${props.theme.accent};
        &:hover {
            background-color: ${props.theme.accent}1A; /* Adiciona transparência */
        }
    `}

    // Variante ghost
    ${props => props.$variant === 'ghost' && `
        background-color: transparent;
        color: ${props.theme.accent};
        &:hover {
            background-color: ${props.theme.accent}1A; /* Adiciona transparência */
        }
    `}

    // Estado desabilitado
    ${props => props.disabled && `
        opacity: 0.5;
        cursor: not-allowed;
    `}
`;

const StyledProductCard = styled.div`
    background-color: ${props => props.theme.surface};
    border: 1px solid ${props => props.theme.border};
    border-radius: 0.5rem;
    overflow: hidden;
    box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
    transition: transform ${props => theme.transition}, box-shadow ${props => theme.transition};
    display: flex;
    flex-direction: column;

    &:hover {
        transform: translateY(-5px);
        box-shadow: ${props => props.theme.shadow};
    }

    &:focus-within {
        outline: 2px solid ${props => props.theme.accent};
        outline-offset: 2px;
    }
`;

const StyledSkeleton = styled.div`
    animation: pulse 1.5s infinite;
    background-color: ${props => props.theme.skeletonBg};
    border-radius: 0.25rem;
    height: 1.25rem;
`;

const SkeletonCard = () => {
    const { theme } = useTheme();
    return (
        <StyledProductCard theme={theme}>
            <div style={{ width: '100%', paddingTop: '100%', position: 'relative', backgroundColor: theme.skeletonBg }} className="animate-pulse"></div>
            <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <StyledSkeleton theme={theme} style={{ width: '80%', height: '1.4rem' }} />
                <div style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <StyledSkeleton theme={theme} style={{ width: '40%' }} />
                    <StyledSkeleton theme={theme} style={{ width: '20%' }} />
                </div>
                <StyledSkeleton theme={theme} style={{ width: '60%', marginTop: '1rem' }} />
                <StyledSkeleton theme={theme} style={{ width: '100%', marginTop: '0.5rem' }} />
            </div>
        </StyledProductCard>
    );
};

const ProductCard = ({ product, onAddToCart }) => {
    const { theme } = useTheme();
    const isPromo = product.tag === 'promo';
    const tagColor = isPromo ? '#f59e0b' : '#10b981';
    const tagText = isPromo ? 'Promo' : 'Novo';
    const buttonVariant = product.id % 3 === 0 ? 'ghost' : (product.id % 2 === 0 ? 'outline' : 'solid');

    return (
        <StyledProductCard theme={theme} aria-label={`Produto: ${product.title}`}>
            <div style={{ width: '100%', paddingTop: '100%', position: 'relative', backgroundColor: theme.border }}>
                <img
                    src={product.imageUrl}
                    alt={`Imagem do produto: ${product.title}`}
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', borderBottom: `1px solid ${theme.border}` }}
                    loading="lazy"
                />
            </div>
            <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                        <h3 style={{ fontWeight: 600, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', lineHeight: '1.4em', height: '2.8em', marginBottom: '0.5rem' }}>
                            {product.title}
                        </h3>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                            <span style={{ fontWeight: 'bold', fontSize: '1.125rem' }}>{product.price}</span>
                            <div style={{ color: 'orange' }}>
                                <span style={{ color: 'yellow' }} aria-hidden="true">★</span> {product.rating}
                            </div>
                        </div>
                        <span style={{ fontSize: '0.75rem', fontWeight: 'bold', padding: '0.25rem 0.5rem', borderRadius: '9999px', color: 'white', textTransform: 'uppercase', backgroundColor: tagColor }}>{tagText}</span>
                    </div>
                    <div style={{ marginTop: '1rem' }}>
                        <StyledButton
                            theme={theme}
                            $variant={buttonVariant}
                            onClick={() => onAddToCart(product.id)}
                            aria-label={`Adicionar ${product.title} ao carrinho`}
                        >
                            Adicionar
                        </StyledButton>
                    </div>
                </div>
            </div>
        </StyledProductCard>
    );
};

const Navbar = ({ cartCount }) => {
    const { theme, toggleTheme } = useTheme();
    const isDarkMode = theme.background === '#111827';
    return (
        <StyledNavbar theme={theme} aria-label="Navegação Principal">
            <a href="#" style={{ fontWeight: 'bold', fontSize: '1.5rem', color: theme.textPrimary }} aria-label="Página Inicial">Loja.com</a>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: theme.textPrimary }} onClick={() => { toggleTheme(); localStorage.setItem('theme', isDarkMode ? 'light' : 'dark'); }} aria-label="Alternar Tema Claro/Escuro">
                    {isDarkMode ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ height: '24px', width: '24px' }}>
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
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ height: '24px', width: '24px' }}>
                            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                        </svg>
                    )}
                </button>
                <a href="#" aria-label="Ver Carrinho de Compras">
                    <span style={{ backgroundColor: theme.accent, color: 'white', padding: '0.25rem 0.5rem', borderRadius: '9999px', fontSize: '0.875rem', minWidth: '2rem', textAlign: 'center' }} aria-live="polite" aria-label={`Número de itens no carrinho: ${cartCount}`}>{cartCount}</span>
                </a>
            </div>
        </StyledNavbar>
    );
};

const StyledProductGrid = styled.div`
    display: grid;
    gap: 1rem;
    padding: 1rem;
    
    @media (min-width: 481px) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    @media (min-width: 769px) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    @media (min-width: 1025px) {
        grid-template-columns: repeat(4, minmax(0, 1fr));
    }
`;

const App = () => {
    const { theme } = useTheme();
    const [cartCount, setCartCount] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simular um atraso de 2 segundos para o loading
        const timer = setTimeout(() => {
            setLoading(false);
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    const handleAddToCart = () => {
        setCartCount(prevCount => prevCount + 1);
    };

    return (
        <>
            <style id="styled-components-theme"></style>
            <Navbar cartCount={cartCount} />
            <main>
                <StyledProductGrid>
                    {loading
                        ? products.map(product => <SkeletonCard key={product.id} />)
                        : products.map(product => <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />)}
                </StyledProductGrid>
            </main>
        </>
    );
};

export default () => (
    <ThemeProvider>
        <App />
    </ThemeProvider>
);