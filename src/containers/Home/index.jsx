import React, { useState, useEffect } from "react";
import axios from 'axios';
import { Container, Hero, Button, Products } from "./styles";
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { ProductCard } from '../../components/ProductCard';
import { toast } from 'react-toastify';
import { Carousel } from '../../components/carousel';

export default function Home() {
  const [products, setProducts] = useState([]);
  
  useEffect(() => {
    async function fetchProducts() {
      try {
        const resp = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/products`);
        setProducts(resp.data);
      } catch {
        toast.error('Erro ao conectar ao catálogo');
      }
    }
    fetchProducts();
  }, []);

  return (
    <Container>
      <Header />

      <Hero>
        {products.length > 0 && <Carousel items={products} />}
        
        <div className="hero-text" style={{ position: 'absolute', zIndex: 20, top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '100%', pointerEvents: 'none' }}>
          <h2 style={{ background: 'rgba(255,255,255,0.7)', display: 'inline-block', padding: '10px 40px', pointerEvents: 'auto' }}>Moda com Propósito</h2>
        </div>
      </Hero>

      <Products>
        <h3>Destaques</h3>
        <div className="grid">
          {products.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </Products>

      <Footer />
    </Container>
  );
}
