import { GitHub, Language, Web } from "@mui/icons-material";
import {
  Button,
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  CardHeader,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Stack,
  Table,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import handleLinkClick from "../../common/utils/handleLinkClick";
import classifySkills from "../../common/utils/classifySkills";
import CardHeaderWrapper from "../../common/components/CardHeaderWrapper";

export default function ProjectCard({ project }) {
  const { name, description, stack, link, github, demoCreds } = project;
  const { frontend, backend } = classifySkills(stack);
  const skillGroups = [
    { title: "Frontend", skills: frontend },
    { title: "Backend", skills: backend },
  ].filter((group) => group.skills.length > 0);
  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <CardActionArea
        onClick={() => handleLinkClick(link)}
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
        }}
      >
        <CardHeaderWrapper title={name} />
        <CardContent sx={{ pt: ".25rem", flexGrow: 1 }}>
          <Typography variant="body1">
            {description}{" "}
            {demoCreds &&
              "You can create an account or use the demo account provided below."}
          </Typography>
          <Typography
            variant="h6"
            align="center"
            sx={{ mb: ".5rem", mt: ".5rem" }}
          >
            Stack
          </Typography>
          <Grid container>
            {skillGroups.map(({ title, skills }, index) => (
              <Grid
                key={title}
                size={12 / skillGroups.length}
                sx={{ display: "flex" }}
              >
                <Stack
                  sx={{
                    flexGrow: 1,
                  }}
                >
                  {skillGroups.length > 1 && (
                    <Typography
                      variant="body1"
                      align="center"
                      sx={{
                        fontWeight: "bold",
                        borderBottom: "1px solid black",
                      }}
                    >
                      {title}
                    </Typography>
                  )}
                  <ul>
                    {skills.map((skill) => (
                      <li key={skill}>
                        <Typography variant="body1">{skill}</Typography>
                      </li>
                    ))}
                  </ul>
                </Stack>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </CardActionArea>
      {demoCreds && (
        <Typography variant="body2" sx={{ pl: "8px", pr: "8px" }}>
          Username: {demoCreds.username} | Password: {demoCreds.password}
        </Typography>
      )}
      <CardActions>
        <Button
          onClick={() => handleLinkClick(github)}
          variant="contained"
          startIcon={<GitHub />}
        >
          Repository
        </Button>
        <Button
          onClick={() => handleLinkClick(link)}
          variant="contained"
          startIcon={<Language />}
        >
          Live
        </Button>
      </CardActions>
    </Card>
  );
}
