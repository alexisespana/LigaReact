import { useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";

import { styled } from "@mui/material/styles";

// import Grid from '@mui/material/Grid'; // Grid version 1
import Grid from "@mui/material/Unstable_Grid2";
import { Button, CardActions } from "@mui/material";
const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: theme.palette.text.secondary,
}));

export const JugadorSemana = ({ jugadorSemana }) => {
  // console.log(jugadorSemana);
  // const theme = useTheme();
  return (
    <>
      <Grid>
        {!jugadorSemana ? (
          "no llega jugadorSemana"
        ) : (
          <Card sx={{ maxWidth: 345 }}>
            <Box sx={{ display: "flex", flexDirection: "column" }}>
            <CardMedia
                component="img"
                alt="green iguana"
                height="140"
                image={jugadorSemana.imagen}
              />
              <CardContent sx={{ flex: "1 0 auto" }}>
                <Typography component="div" variant="h5">
                {jugadorSemana.equipo[0].nombre}
                </Typography>
                <Typography
                  variant="subtitle1"
                  color="text.secondary"
                  component="div"
                >

                </Typography>

              </CardContent>
              <CardActions>
              <Typography component="div" variant="h5">
              {jugadorSemana.nombre}
                </Typography>
            </CardActions>
            </Box>
            <CardActions>
              <Button size="small">Share</Button>
              <Button size="small">Learn More</Button>
            </CardActions>
          </Card>

          // <Card sx={{ display: "flex" }} elevation={12} square={false}>
          //   <Box sx={{ display: "flex", flexDirection: "column" }}>
          //     <CardContent sx={{ flex: "1 0 auto" }}>
          //       <Typography component="div" variant="h5">
          //       {jugadorSemana.equipo[0].nombre}
          //       </Typography>
          //       <Typography
          //         variant="subtitle1"
          //         color="text.secondary"
          //         component="div"
          //       >

          //       </Typography>

          //     </CardContent>
          //     <CardActions>
          //     <Typography component="div" variant="h5">
          //     {jugadorSemana.nombre}
          //       </Typography>
          //   </CardActions>
          //   </Box>
          //   <CardMedia
          //     component="img"
          //     sx={{ width: "100%" }}
          //     image={jugadorSemana.imagen}
          //     alt="Live from space album cover"
          //   />

          // </Card>
        )}
      </Grid>
    </>
  );
};
