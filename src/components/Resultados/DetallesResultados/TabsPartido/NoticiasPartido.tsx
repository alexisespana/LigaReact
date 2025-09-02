import { Grid, ImageList, Typography } from "@mui/material";
import ImageListItem from "@mui/material/ImageListItem";
import ImageListItemBar from "@mui/material/ImageListItemBar";
import IconButton from "@mui/material/IconButton";
import InfoIcon from "@mui/icons-material/Info";

export const NoticiasPartido = ({ Noticias }) => {
  return (
    <>
      {!Noticias
        ? "no llega Noticias"
        : Noticias.map((item, key) => (
            <Grid key={key}
              container
              spacing={{ xs: 1, md: 3 }}
              sx={{ p: { xs: 2, md: 2 } }}
            >
              <Grid item md={6} xs={12}>
                <ImageListItem
                  sx={{
                    width: "100%",
                    height: "auto",
                    display: { xs: "none", sm: "block" },
                  }}
                  key={item.img}
                >
                  <img
                    srcSet={item.reportaje.img_principal}
                    src={item.reportaje.img_principal}
                    alt={item.titulo}
                    loading="lazy"
                  />
                  <ImageListItemBar
                    title={item.reportaje.titulo}
                    subtitle={item.reportaje.titulo}
                  />
                </ImageListItem>
              </Grid>
              <Grid
                item
                md={3}
                xs={12}
                sx={{
                  display: { xs: "none", sm: "block" },
                }}
              >
                <ImageList
                  sx={{  p: { xs: 2, md: 2 } }}
                  cols={1}
                  rowHeight={164}
                >
                  <ImageListItem key={item.img}>
                    <img
                      srcSet={item.reportaje.img1}
                      src={item.reportaje.img1}
                      alt={item.title}
                      loading="lazy"
                    />
                  </ImageListItem>
                  <ImageListItem key={item.img}>
                    <img
                      srcSet={item.reportaje.img2}
                      src={item.reportaje.img2}
                      alt={item.title}
                      loading="lazy"
                    />
                  </ImageListItem>
                </ImageList>
              </Grid>
              <Grid item md={12} xs={12}>
                <Typography
                  // variant="h5"
                  sx={{
                    textAlign: {
                      xs: "center",
                      md: "justify",
                    },
                    //   color: "#fff",
                  }}
                >
                  {item.reportaje.descripcion}
                </Typography>
              </Grid>
            </Grid>
          ))}
    </>
  );
};
