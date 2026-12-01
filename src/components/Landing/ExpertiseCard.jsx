import { Card, CardContent, CardHeader, Chip, Grid } from "@mui/material";
import { SKILL_LIST } from "../../common/constants";
import CardHeaderWrapper from "../../common/components/CardHeaderWrapper";

export default function ExpertiseCard() {
  return (
    <Card>
      <CardHeaderWrapper title="Key Skills" />
      <CardContent sx={{padding:"8px !important"}}>
        <Grid container spacing={1}>
          {SKILL_LIST.map((skill) => (
            <Grid key={skill} size={"auto"}>
              <Chip color="primary" label={skill} variant="filled" />
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card>
  );
}
