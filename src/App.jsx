import Footer from "./Footer";
import Header from "./Header";
import Body from "./Body";
import Careau from "./Careau";
import "./App.css";
function App() {
  let box = [
    [
      {
        image:
          "https://topexemples.fr/wp-content/uploads/2025/01/appel-doffres.jpg",
        titre: "Appel d'offres",
        description:
          "Un appel d’offre Full Stack invite des développeurs à proposer des solutions techniques et financières pour un projet.",
      },

      {
        image:
          "https://www.bing.com/th/id/OIP.t8-2iWzqRS1TAgSbZF5k0gHaDt?w=271&h=211&c=8&rs=1&qlt=70&o=7&cb=thws4&dpr=1.5&pid=3.1&rm=3",
        titre: "freelance",
        description:
          "Un développeur  freelance est un professionnel indépendant spécialisé dans le développement .",
      },

      {
        image:
          "https://cabinet-coudray.fr/wp-content/uploads/2023/02/actu-ge.png",
        titre: "Marchés publics et privés",
        description:
          "Un marché public lie un développeur à une entité publique , un marché privé  avec une entité privé.",
      },
    ],

    [
      {
        image:
          "https://marketing-bienveillant.com/wp-content/uploads/2018/09/formateur-en-presentiel-1.jpg",
        titre: "Un formateur développeur",
        description:
          "Un formateur développeur est un professionnel qui  anime des formations .",
      },

      {
        image:
          "https://autoentrepreneur.net/uploads/two-women-looking-at-the-code-at-laptop-1181263jpg5e2adb09511a1-original.jpg",
        titre: "Un développeur entrepreneur",
        description:
          "Un développeur entrepreneur est un professionnel du développement ",
      },

      {
        image:
          "https://odyssee-creation.coop/wp-content/uploads/2021/03/huumans3-1024x819.png",
        titre: "Une coopérative d’entrepreneurs",
        description:
          "Une coopérative d’entrepreneurs développeurs est un regroupement d’indépendants du développement .",
      },
    ],
  ];
  return (
    <>
      <Header />
      <Body />
      {box.map((carrer) => (
        <Careau carrer={carrer} />
      ))}
      <Footer />
    </>
  );
}
export default App;
