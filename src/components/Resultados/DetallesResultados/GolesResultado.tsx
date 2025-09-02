import { Grid, Typography } from "@mui/material";

export const GolesResultado = ({
  golesEqLocal,
  min_goles_eq_local,
  min_goles_eq_visit,
  golesEqVisit,
}) => {
  // console.log(min_goles_eq_local);

  return (
    <>
      <Grid
        item
        md={5}
        xs={4}
        sx={{
          paddingRight: {
            md: "1%",
            xs: "1%",
          },
          fontSize: {
            // color: "#fff",
            md: "h3.fontSize",
            xs: "12px",
          },
          textAlign: {
            xs: "justify",
            md: "right",
          },
        }}
      >
        {golesEqLocal.map((golEqLocal, idGol) => (
          <Typography key={idGol}>
            {golEqLocal.nombre} ({min_goles_eq_local[idGol]}')
          </Typography>
        ))}
      </Grid>
      <Grid
        item
        md={2}
        xs={3}
        padding={2}
        sx={{
          textAlign: "center",
          //   color: "#fff",
          // bgcolor: "#C0C0C0",
          fontWeight: {
            md: "bold",
          },
          fontSize: {
            color: "#fff",
            md: "h3.fontSize",
            xs: "h5.fontSize",
          },
        }}
      ></Grid>
      <Grid item md={5} xs={5}>
        {golesEqVisit.map((golEqVisit, idGol) => (
          <Typography key={idGol}
            sx={{
              textAlign: {
                xs: "left",
                md: "left",
              },
              //   color: "#fff",
              bgcolor: "",
              fontWeight: "auto",
              fontSize: {
                lg: "1rem",
                xs: "0.9rem",
              },
            }}
          >
            ({min_goles_eq_visit[idGol]}') {golEqVisit.nombre}
          </Typography>
        ))}
      </Grid>
    </>
  );
};
