/* TROCA DE FOTOS: substitua o endereço por um arquivo desta pasta, ex.: "midia/roupas.jpg".
   "real: true" remove o selo "Imagem ilustrativa" (use só para fotos da própria loja).
   Fonte atual: Unsplash (licença gratuita). Página de cada foto: https://unsplash.com/photos/<pagina> */
const U = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=72`;
const FOTOS = {
  bebe:        { src: U("1608365151231-7dbed3034787"), pagina: "_tYNzEqehMk", alt: "Bebê sorrindo sobre tecido claro" },
  roupas:      { src: U("1583007109931-cdf68cdc4f4d"), pagina: "oGpq2fZ4qTI", alt: "Bebê com roupa de tricô e ursinho" },
  acessorios:  { src: U("1517236703105-9ec38fec32a3"), pagina: "yCHR4I2eqFs", alt: "Sapatinhos brancos de bebê nas mãos" },
  enxoval:     { src: U("1505043203398-7e4c111acbfa"), pagina: "iioAHjNYA_o", alt: "Móbile sobre o berço" },
  alimentacao: { src: U("1623707430616-d9f956bcac2b"), pagina: "vaozLvtSHok", alt: "Duas mamadeiras" },
  higiene:     { src: U("1630305130592-210da48f151e"), pagina: "M5aSbOXeDyo", alt: "Bebê enrolado em toalha branca" },
  brinquedos:  { src: U("1761682753495-353db742860f"), pagina: "6SfykQC7QeY", alt: "Brinquedos em prateleiras de madeira" },
  quarto:      { src: U("1505043203398-7e4c111acbfa"), pagina: "iioAHjNYA_o", alt: "Móbile em um quarto de bebê" }
};
