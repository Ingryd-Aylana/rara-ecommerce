// src/data/products.js
import vestidoFloral from '../assets/products/vestido-floral.jpg'
import blusaCropped from '../assets/products/cropped.jpg'
import calcaFeminina from '../assets/products/jeans-feminino.jpg'
import conjuntoEsportivo from '../assets/products/conjunto-esportivo.jpg';

import camisaSocial      from '../assets/products/camisa-social.jpg';
import camisetaBasica    from '../assets/products/camisa-basica.jpg';
import calcaMasculina    from '../assets/products/calca-masculina.jpg';
import jaquetaJeans      from '../assets/products/jaqueta-jeans.jpg';
import moletom           from '../assets/products/moletom.jpg';

export const products = [
  // Feminino (4)
  {
    id: 1,
    name: 'Vestido Floral Verão',
    price: 189.90,
    category: 'feminino',
    image: vestidoFloral,
    description: 'Vestido leve e elegante, perfeito para dias quentes. Tecido respirável com estampa floral moderna.',
    featured: true
  },
  {
    id: 2,
    name: 'Blusa Cropped Premium',
    price: 79.90,
    category: 'feminino',
    image: blusaCropped,
    description: 'Blusa cropped estilosa em algodão de alta qualidade. Ideal para looks casuais e modernos.',
    featured: false
  },
  {
    id: 3,
    name: 'Calça Jeans Skinny',
    price: 149.90,
    category: 'feminino',
    image: calcaFeminina,
    description: 'Calça jeans com modelagem skinny que valoriza o corpo. Confortável e versátil para o dia a dia.',
    featured: true
  },
  {
    id: 4,
    name: 'Conjunto Esportivo',
    price: 159.90,
    category: 'feminino',
    image: conjuntoEsportivo,
    description: 'Conjunto fitness completo com top e legging. Material tecnológico que absorve suor.',
    featured: false
  },

  // Masculino (5)
  {
    id: 5,
    name: 'Camisa Social Slim',
    price: 139.90,
    category: 'masculino',
    image: camisaSocial,
    description: 'Camisa social de corte slim em tecido premium. Perfeita para ambientes corporativos.',
    featured: true
  },
  {
    id: 6,
    name: 'Camiseta Básica Premium',
    price: 49.90,
    category: 'masculino',
    image: camisetaBasica,
    description: 'Camiseta básica de algodão 100%. Confortável, durável e essencial no guarda-roupa.',
    featured: false
  },
  {
    id: 7,
    name: 'Calça Jeans Slim Fit',
    price: 179.90,
    category: 'masculino',
    image: calcaMasculina,
    description: 'Calça jeans masculina com modelagem slim fit. Design moderno e confortável.',
    featured: true
  },
  {
    id: 8,
    name: 'Jaqueta Jeans Classic',
    price: 229.90,
    category: 'masculino',
    image: jaquetaJeans,
    description: 'Jaqueta jeans clássica que nunca sai de moda. Versátil para diversas ocasiões.',
    featured: false
  },
  {
    id: 9,
    name: 'Moletom Comfort',
    price: 159.90,
    category: 'masculino',
    image: moletom,
    description: 'Moletom confortável com forro interno macio. Ideal para dias frios e looks casuais.',
    featured: false
  },
];
