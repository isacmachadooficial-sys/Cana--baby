/* DADOS EDITÁVEIS DA LOJA */
const CONFIG = {
  whatsapp: "",   // confirmar com a loja. Somente números: 55 + DDD + número
  instagram: "",  // link completo do perfil oficial
  youtubeId: "",  // código de um vídeo autorizado (o que vem depois de v=). Troca a foto do banner especial
  parcelamento: "Parcelamento a confirmar",
  entrega: "Retirada e entrega local a confirmar",
  pagamentos: "Formas de pagamento a confirmar com a loja.",
  avaliacoes: [], // somente depoimentos reais autorizados: ["Nome", "Texto"]
  fotosDaLoja: [] // ex.: ["midia/fachada.jpg", "Fachada da loja"]
};
const CATEGORIAS = [["roupas","Roupas"],["acessorios","Acessórios"],["enxoval","Enxoval"],["alimentacao","Alimentação"],["higiene","Higiene"],["brinquedos","Brinquedos"]];
/* [categoria, nome, descrição, preço DEMONSTRATIVO, novidade] */
const PRODUTOS = [
  ["roupas","Conjunto de tricô","Macio para os dias mais frescos.","89,90",true],
  ["acessorios","Sapatinho de bebê","Delicado para passeios e ocasiões especiais.","49,90",false],
  ["enxoval","Móbile de berço","Um detalhe lúdico para o quartinho.","119,90",true],
  ["alimentacao","Kit com duas mamadeiras","Para a rotina de casa e dos passeios.","59,90",false],
  ["higiene","Toalha de banho infantil","Aconchego na hora de secar.","54,90",false],
  ["brinquedos","Brinquedos para descobrir","Estímulo para a imaginação.","69,90",true]
];
