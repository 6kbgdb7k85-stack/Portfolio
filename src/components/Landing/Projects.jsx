import { Grid, Typography } from "@mui/material";
import { PROJECTS } from "../../common/constants";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <>
      <Grid container spacing={1}>
        {PROJECTS.map((project) => (
          <Grid key={`${project.name}-card`} size={{xs:12,md:6,lg:4}}>
            <ProjectCard project={project} />
          </Grid>
        ))}
      </Grid>
    </>
  );
}
