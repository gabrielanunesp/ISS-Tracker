# ISS Tracker

Projeto React para acompanhar a Estação Espacial Internacional (ISS) em tempo real, mostrar curiosidades e listar os astronautas atualmente a bordo da ISS.

## 🚀 Funcionalidades

- **Mapa interativo:** mostra a posição atual da ISS no globo usando Leaflet.
- **Astronautas a bordo:** lista os astronautas na ISS com seus nomes e bandeiras dos países.
- **Curiosidades:** seção com fatos interessantes sobre a ISS.
- **Responsividade:** funciona bem em dispositivos desktop e mobile.
- **Proxy local para APIs:** evita erros de CORS usando JSON mock local.

## 🛠 Tecnologias

- React (v18)
- Tailwind CSS 
- Leaflet + React-Leaflet (mapas interativos)
- Fetch API para consumo de dados (mock local para evitar CORS)
  

#📬 Contato
- Gabriela Nunes – Dev
- Email: gabinpaiva67@gmail.com

  

  ## 📌 Limitações

- A API de rastreamento da ISS (`wheretheiss.at`) possui limites de requisições por minuto, o que pode causar erros se for chamada com muita frequência.
- As bandeiras exibidas atualmente são estáticas e não representam os países dos astronautas em tempo real.
- O projeto não possui autenticação ou banco de dados (foco em front-end visual).

---

## 🌱 Melhorias Futuras

- Integrar uma API de astronautas com bandeiras reais e atualizações em tempo real.
- Adicionar um painel com dados históricos de missões da ISS.
- Implementar um quiz interativo com pontuação e perguntas aleatórias sobre o espaço.
- Permitir troca de idioma (internacionalização).
- Adicionar áudio narrando curiosidades (modo acessível).
- Criar uma animação da órbita da ISS ao redor da Terra.
- Melhorar a acessibilidade (teclado, contraste, etc.).

---

## 🛰️ Curiosidades sobre a ISS

- A Estação Espacial Internacional (ISS) orbita a Terra a aproximadamente **28.000 km/h**, completando uma volta a cada **90 minutos**.
- Ela foi lançada em **1998** e é um dos maiores projetos de colaboração internacional da história.
- Astronautas na ISS experimentam **16 nasceres e pores do sol** por dia!
- A estação pesa mais de **400 toneladas** e tem o tamanho de um **campo de futebol**.
- A ISS serve como **laboratório de pesquisas** em microgravidade nas áreas de biologia, física, astronomia e muito mais.

---



## ⚙️ Como rodar localmente

1. Clone este repositório:

```bash
git clone https://github.com/seu-usuario/iss-tracker.git
cd iss-tracker
