import React, { useContext } from 'react';
import styled from 'styled-components';
import { CartContext } from '../../context/CartContext';
import { toast } from 'react-toastify';

const Card = styled.div`
  background: transparent;
  overflow: hidden;
  position: relative;
  cursor: pointer;

  .image-container {
    width: 100%;
    height: 450px;
    overflow: hidden;
    position: relative;
    background: var(--border-color);
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  }

  &:hover {
    img {
      transform: scale(1.05);
    }
    
    .buy-btn-container {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .info {
    padding: 24px 0;
    text-align: center;
  }

  h4 {
    margin: 0 0 10px 0;
    font-size: 15px;
    font-weight: 400;
    color: var(--text-primary);
    text-transform: uppercase;
    letter-spacing: 1px;
    font-family: 'Inter', sans-serif;
  }

  span {
    display: block;
    font-size: 14px;
    color: var(--text-secondary);
    font-family: 'Inter', sans-serif;
  }

  .buy-btn-container {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    padding: 20px;
    background: linear-gradient(to top, rgba(0,0,0,0.4), transparent);
    display: flex;
    justify-content: center;
    opacity: 0;
    transform: translateY(20px);
    transition: all 0.4s ease;
  }

  button {
    background-color: var(--text-primary);
    color: var(--bg-color);
    border: none;
    padding: 12px 30px;
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 2px;
    cursor: pointer;
    transition: background 0.3s;

    &:hover {
      background-color: var(--accent-color);
    }
  }
`;

export const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  const handleBuy = () => {
    addToCart(product);
    toast.success('Adicionado à sacola', { 
      position: "bottom-right",
      style: { background: 'var(--text-primary)', color: '#fff', borderRadius: '0' }
    });
  };

  return (
    <Card>
      <div className="image-container">
        <img src={product.image} alt={product.name} />
        <div className="buy-btn-container">
          <button onClick={handleBuy}>Adicionar</button>
        </div>
      </div>
      <div className="info">
        <h4>{product.name}</h4>
        <span>R$ {product.price.toFixed(2)}</span>
      </div>
    </Card>
  );
};
