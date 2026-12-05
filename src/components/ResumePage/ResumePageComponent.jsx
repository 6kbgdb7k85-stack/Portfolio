import { Download } from "@mui/icons-material";
import {
  Card,
  CardContent,
  IconButton,
  Link,
  Paper,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import ResumeHeaderComponent from "./ResumeHeaderComponent";
import downloadFile from "../../common/utils/downloadFile";
import { EMAIL, RESUME, RESUME_NAME } from "../../common/constants";

export default function ResumePageComponent() {
  return (
    <Card sx={{ padding: ".5rem" }}>
      <CardContent>
        <Toolbar>
          <Typography
            variant="h5"
            align="center"
            color="secondary"
            sx={{ flexGrow: 1, fontFamily: "Bruno Ace" }}
          >
            SENIOR SOFTWARE ENGINEER | FULL-STACK DEVELOPMENT
          </Typography>
          <IconButton
            color="inherit"
            sx={{ ml: "auto" }}
            onClick={() => downloadFile(RESUME, RESUME_NAME)}
          >
            <Download />
          </IconButton>
        </Toolbar>

        <Typography variant="body1" align="center">
          (804) 687-5911 | <Link href={`mailto: ${EMAIL}`}>{EMAIL}</Link> |
          Charlotte, NC 28214 |{" "}
          <Link href="https://www.linkedin.com/in/nathanbaggs/" target="_blank">
            linkedin.com/in/nathanbaggs
          </Link>
        </Typography>
        <ResumeHeaderComponent title={"PROFESSIONAL SUMMARY"} />
        <Typography variant="body1">
          Senior Software Engineer with a decade of experience in enterprise
          technology and financial-services environments, including internal web
          platforms, front-end development, functional testing, and application
          support. Experience reviewing technology solutions, developing and
          debugging web applications, and automating functional tests with
          AccelQ. Full-stack development background spanning JavaScript,
          TypeScript, Python, SQL, React, Angular, and Flask.
        </Typography>
        <ResumeHeaderComponent title={"TECHNICAL SKILLS"} />
        <Typography variant="body1">
          <strong style={{ fontSize: 18 }}>Languages:</strong> JavaScript,
          TypeScript, Python, SQL
        </Typography>
        <Typography variant="body1">
          <strong>Frontend:</strong> React.js, Angular, HTML5, CSS3, Material UI
        </Typography>
        <Typography variant="body1">
          <strong>Backend & APIs:</strong> Flask, RESTful APIs, databases, Ruby
          on Rails
        </Typography>
        <Typography variant="body1">
          <strong>Tools & Practices:</strong> Git, GitHub, Bootstrap, AccelQ
          functional test automation, WCAG
        </Typography>
        <ResumeHeaderComponent title={"EXPERIENCE"} />
        <Typography variant="body1">
          <strong>Software Engineer Senior Analyst</strong> | Wells Fargo
        </Typography>
        <Typography variant="body1">Charlotte, NC | 2019–2026</Typography>
        <ul>
          <li>
            <Typography variant="body1">
              Developed, maintained, and supported internal web platforms for
              mission-critical loan-approval workflows, strengthening
              operational efficiency, security, and risk assessment.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              Designed, built, and documented scalable enterprise front-end
              solutions while independently diagnosing and resolving complex
              application defects efficiently, minimizing workflow disruptions.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              Evaluated enterprise technology solutions against strategic and
              tactical goals to guide technical decision-making.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              Automated functional testing with AccelQ and assisted colleagues
              with debugging, accelerating release and testing workflows.
            </Typography>
          </li>
        </ul>
        <Typography variant="body1">
          <strong>Technology Associate</strong> | Synechron
        </Typography>
        <Typography variant="body1">Charlotte, NC | 2017–2019</Typography>
        <ul>
          <li>
            <Typography variant="body1">
              Contracted to Wells Fargo. Collaborated with client engineering
              teams to build, troubleshoot, and maintain financial-services web
              applications.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              Earned a full-time position at Wells Fargo through strong
              technical performance, effective problem resolution and consistent
              delivery of quality work.{" "}
            </Typography>
          </li>
        </ul>
        <Typography variant="body1">
          <strong>Technology Advisor</strong> | Clergy Image
        </Typography>
        <Typography variant="body1">Charlotte, NC | 2016–2018</Typography>
        <ul>
          <li>
            <Typography variant="body1">
              Partnered with the CEO of a 3-year-old apparel company to launch
              its first e-commerce platform, supporting thousands of custom
              garment variations and generating first month sales three times
              higher than the company’s previous monthly record.
            </Typography>
          </li>
          <li>
            <Typography variant="body1">
              Designed and built the company’s first relational database
              centralizing customer profiles, custom measurements, and order
              histories into a unified data source.
            </Typography>
          </li>
        </ul>
        <ResumeHeaderComponent title={"PROJECTS"} />
        <Typography variant="body1">
          <strong>QuickWeather</strong> | Weather application
        </Typography>
        <ul>
          <li>
            <Typography variant="body1">
              React application using Open-Meteo APIs with dynamic
              condition-based UI themes, temperature gradients, and 5-day
              forecasts.
            </Typography>
          </li>
          <li style={{ listStyle: "none" }}>
            <Typography variant="body1">
              <Link
                href="https://quickweather-t6eq.onrender.com"
                target="_blank"
              >
                Live demo
              </Link>{" "}
              |{" "}
              <Link
                href="https://github.com/6kbgdb7k85-stack/QuickWeather"
                target="_blank"
              >
                Github
              </Link>
            </Typography>
          </li>
        </ul>
        <Typography variant="body1">
          <strong>DIY Tracker</strong> | DIY project management platform
        </Typography>
        <ul>
          <li>
            <Typography variant="body1">
              Full-stack project planner with user authentication and relational
              tracking across projects, tasks, parts, and tool inventories.
            </Typography>
          </li>
          <li style={{ listStyle: "none" }}>
            <Typography variant="body1">
              <Link
                href="https://diy-tracker-6llk.onrender.com"
                target="_blank"
              >
                Live demo
              </Link>{" "}
              |{" "}
              <Link
                href="https://github.com/6kbgdb7k85-stack/DIY-Tracker"
                target="_blank"
              >
                Github
              </Link>
            </Typography>
          </li>
        </ul>
        <Typography variant="body1">
          <strong>Global Cookbook</strong> | Recipe sharing platform
        </Typography>
        <ul>
          <li>
            <Typography variant="body1">
              Full-stack recipe platform with user authentication,
              private/public visibility controls, ingredient search filtering,
              and user blocking.
            </Typography>
          </li>
          <li style={{ listStyle: "none" }}>
            <Typography variant="body1">
              <Link href="https://global-cookbook.onrender.com" target="_blank">
                Live demo
              </Link>{" "}
              |{" "}
              <Link
                href="https://github.com/6kbgdb7k85-stack/Global-Cookbook"
                target="_blank"
              >
                Github
              </Link>
            </Typography>
          </li>
        </ul>
        <ResumeHeaderComponent title={"EDUCATION & PROFESSIONAL DEVELOPMENT"} />
        <Typography variant="body1">
          <strong>Full-Stack Web Development</strong> — University of North
          Carolina at Charlotte
        </Typography>
        <Typography variant="body2">
          Continuing Education | 2026-2026
        </Typography>
        <Typography variant="body1">
          <strong>Front-End Web Development</strong> — Tech Talent South
        </Typography>
        <Typography variant="body2">
          Continuing Education | 2016-2016
        </Typography>
        <Typography variant="body1">
          <strong>Bachelor of Arts, Interactive Media Design</strong> — Becker
          College
        </Typography>
        <Typography variant="body2">
          Game Development and Programming | 2013–2015
        </Typography>
        <Typography variant="body1">
          <strong>
            Associate of Applied Science, Simulation and Game Development
          </strong>{" "}
          — Central Piedmont Community College
        </Typography>
        <Typography variant="body2">
          Simulation and Game Development | 2010–2013
        </Typography>
        <ResumeHeaderComponent title={"ADDITIONAL INTERESTS"} />
        <Typography variant="body1">
          Restoring a 1981 DeLorean; travel and cultural exploration; video game
          mechanics and design.
        </Typography>
      </CardContent>
    </Card>
  );
}
