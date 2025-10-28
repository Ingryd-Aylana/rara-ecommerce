🛍️ Rara Store – E-commerce de Roupas

Um projeto de e-commerce simples desenvolvido em React + Vite, ideal para demonstrar habilidades em frontend, context API, componentização e UI moderna.
O foco é exibir produtos, adicionar itens ao carrinho e simular o fluxo básico de compra.

🚀 Tecnologias Utilizadas

React (com Vite)

TypeScript

React Router DOM

Context API (para gerenciamento de estado)

Lucide React (ícones)

CSS Modules / Tailwind (opcional) para estilização

LocalStorage (persistência do carrinho)

📂 Estrutura de Pastas (exemplo)
src/
├── assets/
│   └── products/
│       ├── vestido-floral.jpg
│       └── ...
├── components/
│   ├── Header.tsx
│   ├── ProductCard.tsx
│   └── Footer.tsx
├── context/
│   └── StoreContext.tsx
├── pages/
│   ├── HomePage.tsx
│   ├── CartPage.tsx
│   └── CheckoutPage.tsx
├── App.tsx
└── main.tsx

💡 Funcionalidades

✅ Listagem de produtos
✅ Adição e remoção de itens do carrinho
✅ Cálculo automático de subtotal e total
✅ Simulação de frete grátis
✅ Persistência do carrinho no localStorage
✅ Design responsivo e moderno
✅ Rotas dinâmicas (Home, Carrinho, Checkout)

🧰 Como Rodar o Projeto

Clone o repositório:

git clone https://github.com/seu-usuario/rara-store.git


Acesse a pasta:

cd rara-store


Instale as dependências:

npm install


Rode o servidor de desenvolvimento:

npm run dev


Abra no navegador:

http://localhost:5173

🧵 Boas Práticas e Padrões

Cada componente tem seu próprio arquivo.

As imagens de produtos ficam em src/assets/products ou em public/products.

O contexto StoreContext centraliza o estado global do carrinho.

O código segue o padrão TypeScript + React Hooks.

🧑‍💻 Próximos Passos (para evolução do portfólio)

🧾 Integração com API fake (ex: JSON Server
)

💳 Página de pagamento simulada

🔍 Filtro e busca de produtos

🧍 Login e cadastro de usuário

🌙 Tema claro/escuro


🪪 Licença

Este projeto é de uso livre para fins educacionais e de portfólio.
Feito com ❤️ por Ingryd Aylana.