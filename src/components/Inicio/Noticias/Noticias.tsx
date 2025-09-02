import Carousel from "react-bootstrap/Carousel";

export const Noticias = ({noticiasJornada}) => {
  // const { noticiasJornada } = NoticiasJornadaHooks();

  // console.log(noticiasJornada);
  

  return (
    <>
      <Carousel data-bs-theme="dark">
        {!noticiasJornada
          ? "no llega noticiasJornada"
          : noticiasJornada.map((item, key) => (
                <Carousel.Item key={key}>
                  <img
                    className="d-block w-100"
                    src={item.resultado.reportaje.img_principal}
                    alt="First slide"
                  />
                  <Carousel.Caption>
                    <h5>{item.resultado.reportaje.titulo}</h5>
                    <p>
                    {item.resultado.reportaje.descripcion}
                    </p>
                  </Carousel.Caption>
                </Carousel.Item>
            ))}
      </Carousel>
    </>
  );
};
