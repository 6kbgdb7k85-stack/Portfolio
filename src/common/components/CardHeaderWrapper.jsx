import { CardHeader, Typography } from "@mui/material";

export default function CardHeaderWrapper({title,fontFamily="Bruno Ace"}){

    return <CardHeader title={<Typography variant="h5" sx={{fontFamily}}>{title}</Typography>}/>
}