import { Card, CardContent, CardMedia, Typography } from "@mui/material";
import image from "/src/assets/DeloreanPic.png";

export default function HeadlineCard() {
  return (
    <Card sx={{ height: "100%", display:"flex",flexDirection: "column", }}>
      <CardMedia
        component={"img"}
        sx={{ height: "15rem", objectPosition:"50% 50%"}}
        image={image}
        title="Nathan image"
      />
      <CardContent
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          pb:"0 !important",
          pt:"0 !important"
        }}
      >
        <Typography sx={{fontFamily:"Bruno Ace"}} variant="h5">
          Senior Software Engineer
        </Typography>
        <Typography sx={{fontFamily:"Bruno Ace"}} variant="h5">
          Full Stack Development
        </Typography>
      </CardContent>
    </Card>
  );
}
