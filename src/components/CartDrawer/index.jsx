import React, { useContext } from 'react';
import styled from 'styled-components';
import { CartContext } from '../../context/CartContext';
import { CustomerAuthContext } from '../../context/CustomerAuthContext';
import { useNavigate } from 'react-router-dom';

const Overlay = styled.div`
  position: fixed;
  top: 0; left: 0; width: 100vw; height: 100vh;
  background: rgba(0,0,0,0.4);
  z-index: 10000;
  display: ${({ $isOpen }) => ($isOpen ? 'block' : 'none')};
  transition: opacity 0.3s;
`;

const Drawer = styled.div`
  position: fixed;
  top: 0; right: 0;
  width: 400px;
  height: 100vh;
  background: #FFF;
  z-index: 10001;
  box-shadow: -4px 0 20px rgba(0,0,0,0.05);
  transform: ${({ $isOpen }) => ($isOpen ? 'translateX(0)' : 'translateX(100%)')};
  transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  display: flex;
  flex-direction: column;
  padding: 30px;

  h2 {
    font-family: 'Bodoni Moda', serif;
    text-transform: uppercase;
    font-size: 24px;
    letter-spacing: 2px;
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 20px;
    margin-bottom: 20px;
    display: flex;
    justify-content: space-between;

    button {
      background: none; border: none; font-size: 24px; cursor: pointer; color: var(--text-primary);
    }
  }
`;

const CartItems = styled.div`
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const Item = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;

  img {
    width: 60px; height: 80px; object-fit: cover;
  }

  .details {
    flex: 1;
    h4 { font-size: 13px; text-transform: uppercase; font-family: 'Inter'; font-weight: 500; }
    p { font-size: 13px; color: var(--text-secondary); margin-top: 5px; }
  }

  .remove {
    cursor: pointer;
    font-size: 11px;
    color: red;
    text-transform: uppercase;
  }
`;

const Footer = styled.div`
  border-top: 1px solid var(--border-color);
  padding-top: 20px;
  margin-top: 20px;

  .total {
    display: flex; justify-content: space-between; font-weight: 600; font-size: 18px; margin-bottom: 20px;
    text-transform: uppercase;
  }

  button {
    width: 100%;
    padding: 16px;
    background: var(--text-primary);
    color: var(--bg-color);
    border: none;
    text-transform: uppercase;
    letter-spacing: 2px;
    cursor: pointer;
    font-weight: 500;
  }
`;

export const CartDrawer = ({ isOpen, onClose }) => {
  const { cartItems, removeFromCart, cartTotal } = useContext(CartContext);
  const { isCustomerAuthenticated } = useContext(CustomerAuthContext);
  const navigate = useNavigate();

  const handleCheckout = () => {
    onClose();
    if (isCustomerAuthenticated) {
      alert("Sucesso! Compra finalizada com segurança.");
      // Logic for actual checkout here
    } else {
      navigate('/login');
    }
  };

  return (
    <>
      <Overlay $isOpen={isOpen} onClick={onClose} />
      <Drawer $isOpen={isOpen}>
        <h2>
          Sua Sacola
          <button onClick={onClose}>&times;</button>
        </h2>

        <CartItems>
          {cartItems.length === 0 ? <p style={{textAlign: 'center', opacity: 0.5}}>Sua sacola está vazia.</p> : null}
          {cartItems.map(item => (
            <Item key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="details">
                <h4>{item.name}</h4>
                <p>R$ {item.price.toFixed(2)} (x{item.quantity})</p>
              </div>
              <div className="remove" onClick={() => removeFromCart(item.id)}>Remover</div>
            </Item>
          ))}
        </CartItems>

        <Footer>
          <div className="total">
            <span>Subtotal</span>
            <span>R$ {cartTotal.toFixed(2)}</span>
          </div>
          <button onClick={handleCheckout}>Finalizar Compra</button>
        </Footer>
      </Drawer>
    </>
  );
};
