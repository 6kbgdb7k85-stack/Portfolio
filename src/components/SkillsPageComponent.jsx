import { Card, CardContent, CardHeader, Grid, Typography } from "@mui/material";
import CardHeaderWrapper from "../common/components/CardHeaderWrapper";

export default function SkillsPageComponent(){
    return (
        <Grid container spacing={1}>
            <Grid size={12}>
                <Card>
                    <CardHeaderWrapper title={"Full Stack Development"}/>
                    <CardContent>
                        <Typography variant="body1"><strong>Languages: </strong>JavaScript, TypeScript, Python, SQL, HTML, CSS</Typography>
                    </CardContent>
                </Card>
            </Grid>
            <Grid size={{xs:12,sm:4}}>
                <Card sx={{height:"100%"}}>
                    <CardHeaderWrapper title={"Frontend"}/>
                    <CardContent>
                        <ul>
                            <li><Typography variant="body1">React.js</Typography></li>
                            <li><Typography variant="body1">Angular</Typography></li>
                            <li><Typography variant="body1">APIs</Typography></li>
                            <li><Typography variant="body1">DOM</Typography></li>
                            <li><Typography variant="body1">Material UI</Typography></li>
                            <li><Typography variant="body1">Bootstrap</Typography></li>
                            <li><Typography variant="body1">Web Applications</Typography></li>
                        </ul>
                    </CardContent>
                </Card>
            </Grid>
            <Grid size={{xs:12,sm:4}}>
                <Card sx={{height:"100%"}}>
                    <CardHeaderWrapper title={"Backend and APIs"}/>
                    <CardContent>
                        <ul>
                            <li><Typography variant="body1">Flask</Typography></li>
                            <li><Typography variant="body1">RESTful APIs</Typography></li>
                            <li><Typography variant="body1">PostgreSQL</Typography></li>
                            <li><Typography variant="body1">SQLAlchemy</Typography></li>
                            <li><Typography variant="body1">Marshmallow</Typography></li>
                            <li><Typography variant="body1">Databases</Typography></li>
                            <li><Typography variant="body1">Ruby on Rails</Typography></li>
                        </ul>
                    </CardContent>
                </Card>
            </Grid>
            <Grid size={{xs:12,sm:4}}>
                <Card sx={{height:"100%"}}>
                    <CardHeaderWrapper title={"Tools and Practices"}/>
                    <CardContent>
                        <ul>
                            <li><Typography variant="body1">AccelQ functional test automation</Typography></li>
                            <li><Typography variant="body1">Git</Typography></li>
                            <li><Typography variant="body1">GitHub</Typography></li>
                            <li><Typography variant="body1">Agile Software Development</Typography></li>
                            <li><Typography variant="body1">WCAG Accessibility Standards</Typography></li>
                            <li><Typography variant="body1">Code Review</Typography></li>
                            <li><Typography variant="body1">Debugging</Typography></li>
                            <li><Typography variant="body1">Report Automation</Typography></li>
                        </ul>
                    </CardContent>
                </Card>
            </Grid>
        </Grid>
    )
}