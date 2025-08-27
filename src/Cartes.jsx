import "./Cartes.css";
function Cartes({ image, titre, description }) {
  return (
    <>
      <div className="div_cartes">
        <img
          src={image}
          alt="image en liaison avec le recrutement"
          width="150px"
          height="150px"
        />
        <h1>{titre}</h1>
        <p>{description}</p>
      </div>
    </>
  );
}
export default Cartes;
