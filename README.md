# AutoFinance Web 🚀

AutoFinance é uma plataforma premium de curadoria e venda de veículos, desenvolvida com uma estética **Neo-Brutalista** moderna e integrada a um ecossistema robusto de backend.

## 🛠️ Tecnologias Utilizadas

- **Frontend**: Vue.js 3 (Composition API)
- **Linguagem**: TypeScript
- **Estilização**: TailwindCSS (Design Neo-Brutalista)
- **Animações**: GSAP (GreenSock Animation Platform)
- **Ícones**: Lucide Vue Next
- **Requisições**: Axios
- **Build Tool**: Vite

## 🏗️ Estrutura do Projeto

```text
src/
├── assets/             # Estilos globais e imagens
├── components/         # Componentes reutilizáveis (Navbar, Hero, BentoGrid, etc.)
├── services/           # Integração com API (Axios services)
├── App.vue             # Componente principal
└── main.ts             # Ponto de entrada da aplicação
```

## 🔌 Integração com Backend

A aplicação está configurada para se conectar a um backend Spring Boot rodando em `http://localhost:8080/api`.

### Endpoints Consumidos:

- **GET `/vehicles`**: Lista o estoque de veículos.
- **POST `/leads`**: Envia dados de interesse do cliente e recebe um link dinâmico de WhatsApp para redirecionamento via lógica de *Round Robin*.

## 🚀 Como Rodar o Projeto

1. **Instale as dependências**:
   ```bash
   npm install
   ```

2. **Configure o ambiente**:
   Crie ou edite o arquivo `.env` na raiz:
   ```env
   VITE_API_BASE_URL=http://localhost:8080/api
   ```

3. **Inicie o servidor de desenvolvimento**:
   ```bash
   npm run dev
   ```

4. **Build para produção**:
   ```bash
   npm run build
   ```

## 🎨 Estética Visual

O projeto segue a tendência **Neo-Brutalismo**, caracterizada por:
- Sombras fortes e sólidas.
- Bordas pretas acentuadas.
- Cores vibrantes (Brand Red) contrastando com tons de cinza industrial (Zinc).
- Tipografia em itálico e pesos pesados (Black).

---
© 2026 AutoFinance Veículos. Experiência Premium Garantida.
