import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Grid,
  Paper,
  Typography,
} from "@mui/material";
import { red } from "@mui/material/colors";

export const PortadaResultados = ({ ResultadosJornada }) => {
  const color = red[500];

  return (
    <>
      {!ResultadosJornada ? (
        "no llega ResultadosJornada"
      ) : (
        <>
          <Box>
            <Paper elevation={12} square={false}>
              <Grid
                container
                spacing={{ xs: 2, md: 3 }}
                columns={{ xs: 12, sm: 12, md: 12 }}
                sx={{ p: { xs: 2, md: 2 }, }}
              >
                <Grid item xs={12}>
                  <Typography
                    component="h2"
                    variant="h4"
                    sx={{
                      color: "#fff",
                      bgcolor:"#00adef",
                      fontWeight: "bold",
                      fontSize: {
                        lg: 'h4.fontSize',
                        xs: 'h5.fontSize',
                      },
                    }}
                  >
                    Resultados de la jornada {ResultadosJornada.jornada_id}
                  </Typography>
                </Grid>
                {ResultadosJornada.map((item, key) => (
                  <Grid item md={6}>
                    <CardActionArea component="a" href="#">
                      <Card sx={{ display: "flex" }}>
                        <CardContent sx={{ flex: 1 }}>
                          <Typography component="h6" variant="h6">
                            {item.reportaje.titulo}
                          </Typography>

                          <Typography variant="subtitle1" color="primary">
                            Continue reading...
                          </Typography>
                        </CardContent>
                        <CardMedia
                          component="img"
                          sx={{
                            width: 160,
                            display: { xs: "none", sm: "block" },
                          }}
                          image={item.reportaje.img_principal}
                          alt={item.reportaje.titulo}
                        />
                      </Card>
                    </CardActionArea>
                  </Grid>
                ))}
              </Grid>
            </Paper>
          </Box>

          {/* <Grid container spacing={2}>
          <Grid item xs={12} >
          <Typography component="h2" variant="h4">
            Resultados de la jornada {ResultadosJornada.jornada_id}
          </Typography>
          </Grid>
          {ResultadosJornada.map((item, key) => (
            <Grid
              item
              xs={6}
              key={key}
              style={{ paddingTop: 12, paddingBottom: 12 }}
            >
              <CardActionArea component="a" href="#">
                <Card sx={{ display: "flex" }}>
                  <CardContent sx={{ flex: 1 }}>
                    <Typography component="h6" variant="h6">
                      {item.reportaje.titulo}
                    </Typography>

                    <Typography variant="subtitle1" color="primary">
                      Continue reading...
                    </Typography>
                  </CardContent>
                  <CardMedia
                    component="img"
                    sx={{ width: 160, display: { xs: "none", sm: "block" } }}
                    image={item.reportaje.img_principal}
                    alt={item.reportaje.titulo}
                  />
                </Card>
              </CardActionArea>
            </Grid>
          ))}
        </Grid> */}
        </>
      )}
    </>
  );
};
