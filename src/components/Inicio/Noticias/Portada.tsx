import Slider from "react-slick"
import { Container, Grid } from "@mui/material";
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';

import Typography from '@mui/material/Typography';


export const Portada = ({ noticiasJornada }) => {

  

    const settings = {

        dots: true,
        dotsClass: "slick-dots slick-thumb",
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        pauseOnHover: true
    };
    return (
        <>
        <Grid
        container        
        sx={{ mb: { xs: 6, sm:6} }}
      >
        <Grid item xs>
            
            <Slider {...settings} >
                        {!noticiasJornada
                            ? "no llega noticiasJornada"
                            : noticiasJornada.map((item, key) => (
                                <Grid item xs key={key} >
                                    <Card sx={{ maxWidth: 700 }}>

                                        <CardMedia
                                            component="img"
                                            height="194"
                                            image={item.resultado.reportaje.img_principal}
                                            alt="Paella dish"
                                        />
                                        <CardContent>
                                            <Typography variant="body2" color="text.secondary">
                                                This impressive paella is a perfect party dish and a fun meal to cook
                                                together with your guests. Add 1 cup of frozen peas along with the mussels,
                                                if you like.
                                            </Typography>
                                        </CardContent>


                                    </Card>
                                </Grid>
                            ))}

                 
            </Slider>

            </Grid>
            </Grid>

        </>
    )
}
