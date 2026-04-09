import React, { useState, useEffect } from "react";
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { ProductCard } from '../../components/ProductCard';
import styled from 'styled-components';
import { toast } from 'react-toastify';

const CategoryContainer = styled.div`
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const Title = styled.h2`
  font-size: 48px;
  text-align: center;
  margin: 60px 0;
  text-transform: uppercase;
  letter-spacing: 3px;

  @media (max-width: 768px) {
    font-size: 32px;
    margin: 40px 0;
  }
`;

const ProductsGrid = styled.div`
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
  padding: 0 40px 100px;
  flex-grow: 1;

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 40px;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
      gap: 30px;
    }
  }
  
  .empty {
    text-align: center;
    color: var(--text-secondary);
    font-style: italic;
    font-size: 18px;
    margin-top: 50px;
  }

  @media (max-width: 768px) {
    padding: 0 20px 60px;
  }
`;

export default function Category() {
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  
  useEffect(() => {
    async function fetchProducts() {
      try {
        const resp = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/products`);
        const filtered = resp.data.filter(p => !id || p.name.toLowerCase().includes(id.toLowerCase()));
        setProducts(filtered.length ? filtered : resp.data); 
      } catch {
        toast.error('Erro ao buscar catálogo');
      }
    }
    fetchProducts();
  }, [id]);

  return (
    <CategoryContainer>
      <Header />
      <Title>{id || 'Categoria'}</Title>
      <ProductsGrid>
        <div className="grid">
          {products.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </ProductsGrid>
      <Footer />
    </CategoryContainer>
  );
}
