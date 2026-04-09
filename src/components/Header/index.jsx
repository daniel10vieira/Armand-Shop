import React, { useContext } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { CartDrawer } from '../CartDrawer';

const HeaderWrapper = styled.header`
  position: sticky;
  top: 0;
  width: 100%;
  z-index: 1000;
  background: var(--bg-color);
  border-bottom: 1px solid var(--border-color);
  box-shadow: 0 4px 20px rgba(0,0,0,0.02);
`;

const AnnouncementBar = styled.div`
  background-color: var(--accent-color);
  color: #fff;
  text-align: center;
  padding: 8px 0;
  font-size: 10px;
  letter-spacing: 3px;
  text-transform: uppercase;
  font-weight: 600;

  @media (max-width: 768px) {
    font-size: 9px;
    letter-spacing: 1px;
    padding: 6px 10px;
  }
`;

const HeaderContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 25px 40px;

  @media (max-width: 768px) {
    flex-direction: column;
    padding: 15px 20px;
    gap: 15px;
  }
`;

const SideNav = styled.nav`
  flex: 1;
  display: flex;
  gap: 35px;
  align-items: center;

  a {
    font-size: 12px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: var(--text-primary);
    position: relative;
    font-weight: 500;
    transition: opacity 0.3s ease;

    &:hover {
      opacity: 0.6;
    }
  }

  @media (max-width: 768px) {
    width: 100%;
    justify-content: center;
    gap: 20px;
    order: 2;
  }
`;

const RightNav = styled(SideNav)`
  justify-content: flex-end;
  
  .cart-btn {
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 1.5px;
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 5px;
    cursor: pointer;
  }

  .admin-link {
    font-size: 10px;
    color: var(--text-secondary);
    border: 1px solid var(--border-color);
    padding: 6px 12px;
    border-radius: 4px;
    margin-left: 20px;
    
    &:hover {
      background: var(--text-primary);
      color: var(--bg-color);
      border-color: var(--text-primary);
    }
  }

  @media (max-width: 768px) {
    order: 3;
    gap: 15px;
    .admin-link {
      margin-left: 0;
    }
  }
`;

const LogoContainer = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;

  .logo {
    font-family: 'Bodoni Moda', serif;
    font-size: 38px;
    font-weight: 600;
    letter-spacing: 6px;
    color: var(--text-primary);
    text-transform: uppercase;
  }

  @media (max-width: 768px) {
    order: 1;
    .logo {
      font-size: 28px;
    }
  }
`;

export const Header = () => {
  const { cartItems } = useContext(CartContext);
  const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const [isCartOpen, setIsCartOpen] = React.useState(false);

  return (
    <HeaderWrapper>
      <AnnouncementBar>
        Frete Grátis para compras acima de R$399
      </AnnouncementBar>
      <HeaderContainer>
        <SideNav>
          <Link to="/categoria/masculino">Masculino</Link>
          <Link to="/categoria/feminino">Feminino</Link>
        </SideNav>

        <LogoContainer>
          <Link to="/" className="logo">Lioness</Link>
        </LogoContainer>

        <RightNav>
          <Link to="/contato">Contato</Link>
          <div className="cart-btn" onClick={() => setIsCartOpen(true)}>
             Sacola ({totalQuantity})
          </div>
          <Link to="/login" className="admin-link">Entrar</Link>
        </RightNav>
      </HeaderContainer>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </HeaderWrapper>
  );
};
