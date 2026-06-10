/*
=========================================================
* Material Kit 2 React - v2.1.0
=========================================================

* Product Page: https://www.creative-tim.com/product/material-kit-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

// @mui material components
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import Icon from "@mui/material/Icon";

// Material Kit 2 React components
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";
import MKSocialButton from "components/MKSocialButton";
import MKButton from "components/MKButton";

// Material Kit 2 React examples
import DefaultNavbar from "examples/Navbars/DefaultNavbar";
import DefaultFooter from "examples/Footers/DefaultFooter";
import FilledInfoCard from "examples/Cards/InfoCards/FilledInfoCard";

// Presentation page sections
import Counters from "pages/Presentation/sections/Counters";
import Information from "pages/Presentation/sections/Information";
import DesignBlocks from "pages/Presentation/sections/DesignBlocks";
import Pages from "pages/Presentation/sections/Pages";
import Testimonials from "pages/Presentation/sections/Testimonials";
import Download from "pages/Presentation/sections/Download";

// Presentation page components
import BuiltByDevelopers from "pages/Presentation/components/BuiltByDevelopers";

// Routes
import routes from "routes";
import footerRoutes from "footer.routes";

// Images
import bgImage from "assets/images/bg-presentation.jpg";

function Presentation() {
  return (
    <>
      <DefaultNavbar
        routes={routes}
        action={{
          type: "external",
          route: "https://www.creative-tim.com/product/material-kit-react",
          label: "free download",
          color: "info",
        }}
        sticky
      />
      <MKBox
        minHeight="80vh"
        width="100%"
        sx={{
          position: "relative",
          overflow: "hidden",
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "top",
          display: "grid",
          placeItems: "center",
          "&:before": {
            content: '""',
            position: "absolute",
            inset: 0,
            background: "linear-gradient(120deg, rgba(47, 84, 235, 0.28), rgba(0,0,0,0.28))",
            mixBlendMode: "overlay",
            zIndex: 1,
            animation: "shift 12s ease-in-out infinite",
          },
          "@keyframes shift": {
            "0%": { transform: "translateX(-10%) scale(1.02)" },
            "50%": { transform: "translateX(6%) scale(1.03)" },
            "100%": { transform: "translateX(-10%) scale(1.02)" },
          },
        }}
      >
        <Container sx={{ position: "relative", zIndex: 2 }}>
          <Grid container item xs={12} lg={7} justifyContent="center" mx="auto">
            <MKTypography
              variant="button"
              color="white"
              textAlign="center"
              mb={2}
              sx={({ borders, palette: { white }, functions: { rgba } }) => ({
                display: "inline-flex",
                px: 2,
                py: 0.5,
                borderRadius: borders.borderRadius.md,
                border: `1px solid ${rgba(white.main, 0.35)}`,
              })}
            >
              <Icon sx={{ fontSize: "1rem", mr: 1 }}>rocket_launch</Icon>
              Built for modern product teams
            </MKTypography>
            <MKTypography
              variant="h1"
              color="white"
              mt={-3}
              mb={1}
              sx={({ breakpoints, typography: { size } }) => ({
                [breakpoints.down("md")]: {
                  fontSize: size["3xl"],
                },
              })}
            >
              MK2 React
            </MKTypography>
            <MKTypography
              variant="h5"
              color="white"
              textAlign="center"
              px={{ xs: 6, lg: 12 }}
              mt={1}
              mb={2}
            >
              A high-performance UI kit for ambitious teams who want polished React apps fast.
            </MKTypography>
            <MKTypography
              variant="body1"
              color="white"
              textAlign="center"
              px={{ xs: 6, lg: 12 }}
              mt={1}
            >
              Free & Open Source Web UI Kit built over ReactJS &amp; MUI. Join over 1.6 million
              developers around the world.
            </MKTypography>
            <MKBox display="flex" justifyContent="center" flexWrap="wrap" gap={1} mt={4}>
              {[
                { icon: "design_services", label: "Design-first" },
                { icon: "bolt", label: "Performance" },
                { icon: "devices", label: "Responsive" },
              ].map(({ icon, label }) => (
                <MKBox
                  key={label}
                  display="inline-flex"
                  alignItems="center"
                  px={2}
                  py={1}
                  borderRadius="xl"
                  sx={({ palette: { white }, functions: { rgba } }) => ({
                    border: `1px solid ${rgba(white.main, 0.25)}`,
                    backgroundColor: rgba(white.main, 0.1),
                  })}
                >
                  <Icon sx={{ color: "white", fontSize: "1rem", mr: 1 }}>{icon}</Icon>
                  <MKTypography variant="button" color="white">
                    {label}
                  </MKTypography>
                </MKBox>
              ))}
            </MKBox>
            <Grid container spacing={2} justifyContent="center" mt={3}>
              <Grid item>
                <MKButton
                  component="a"
                  href="/presentation"
                  variant="gradient"
                  color="info"
                  size="large"
                >
                  Get Started
                </MKButton>
              </Grid>
              <Grid item>
                <MKButton
                  component="a"
                  href="/presentation"
                  variant="outlined"
                  color="white"
                  size="large"
                >
                  View Components
                </MKButton>
              </Grid>
            </Grid>
            <Grid container spacing={2} justifyContent="center" mt={6}>
              {[
                { value: "320+", label: "Prebuilt UI blocks" },
                { value: "12x", label: "Faster prototyping" },
                { value: "98%", label: "Developer satisfaction" },
              ].map(({ value, label }) => (
                <Grid item xs={12} md={4} key={label}>
                  <MKBox
                    p={3}
                    borderRadius="xl"
                    sx={({ palette }) => ({
                      background: "rgba(255,255,255,0.14)",
                      border: `1px solid ${palette.white.main}`,
                      backdropFilter: "blur(16px)",
                      minHeight: "140px",
                    })}
                  >
                    <MKBox display="flex" alignItems="center" mb={2}>
                      <MKBox
                        display="inline-flex"
                        alignItems="center"
                        justifyContent="center"
                        width="2.25rem"
                        height="2.25rem"
                        borderRadius="50%"
                        mr={1.5}
                        sx={({ palette: { info } }) => ({
                          background: `linear-gradient(135deg, ${info.main}, ${info.light})`,
                        })}
                      >
                        <Icon sx={{ color: "white", fontSize: "1rem" }}>
                          {label === "Prebuilt UI blocks"
                            ? "widgets"
                            : label === "Faster prototyping"
                            ? "speed"
                            : "thumb_up"}
                        </Icon>
                      </MKBox>
                      <MKTypography variant="button" color="white">
                        {label}
                      </MKTypography>
                    </MKBox>
                    <MKTypography variant="h3" color="white" fontWeight="bold" mb={1}>
                      {value}
                    </MKTypography>
                    <MKTypography variant="body2" color="white" opacity={0.85}>
                      {label}
                    </MKTypography>
                  </MKBox>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Container>
      </MKBox>
      <Card
        sx={{
          p: 2,
          mx: { xs: 2, lg: 3 },
          mt: -8,
          mb: 4,
          backgroundColor: ({ palette: { white }, functions: { rgba } }) => rgba(white.main, 0.8),
          backdropFilter: "saturate(200%) blur(30px)",
          boxShadow: ({ boxShadows: { xxl } }) => xxl,
        }}
      >
        <Counters />
        <Information />
        <DesignBlocks />
        <Pages />
        <Container sx={{ mt: 6 }}>
          <BuiltByDevelopers />
        </Container>
        <Container>
          <Grid container spacing={3}>
            <Grid item xs={12} lg={4}>
              <FilledInfoCard
                variant="gradient"
                color="info"
                icon="flag"
                title="Getting Started"
                description="Check the possible ways of working with our product and the necessary files for building your own project."
                action={{
                  type: "external",
                  route: "https://www.creative-tim.com/learning-lab/react/overview/material-kit/",
                  label: "Let's start",
                }}
              />
            </Grid>
            <Grid item xs={12} lg={4}>
              <FilledInfoCard
                color="info"
                icon="precision_manufacturing"
                title="Plugins"
                description="Get inspiration and have an overview about the plugins that we used to create the Material Kit."
                action={{
                  type: "external",
                  route: "https://www.creative-tim.com/learning-lab/react/overview/datepicker/",
                  label: "Read more",
                }}
              />
            </Grid>
            <Grid item xs={12} lg={4}>
              <FilledInfoCard
                color="info"
                icon="apps"
                title="Components"
                description="Material Kit is giving you a lot of pre-made components, that will help you to build UI's faster."
                action={{
                  type: "external",
                  route: "https://www.creative-tim.com/learning-lab/react/alerts/material-kit/",
                  label: "Read more",
                }}
              />
            </Grid>
          </Grid>
        </Container>
        <Testimonials />
        <Download />
        <MKBox pt={18} pb={6}>
          <Container>
            <Grid container spacing={3}>
              <Grid item xs={12} lg={5} ml="auto" sx={{ textAlign: { xs: "center", lg: "left" } }}>
                <MKTypography variant="h4" fontWeight="bold" mb={0.5}>
                  Thank you for your support!
                </MKTypography>
                <MKTypography variant="body1" color="text">
                  We deliver the best web products
                </MKTypography>
              </Grid>
              <Grid
                item
                xs={12}
                lg={5}
                my={{ xs: 5, lg: "auto" }}
                mr={{ xs: 0, lg: "auto" }}
                sx={{ textAlign: { xs: "center", lg: "right" } }}
              >
                <MKSocialButton
                  component="a"
                  href="https://twitter.com/intent/tweet?text=Check%20Material%20Design%20System%20made%20by%20%40CreativeTim%20%23webdesign%20%23designsystem%20%23mui5&amp;url=https%3A%2F%2Fwww.creative-tim.com%2Fproduct%2Fmaterial-kit-react"
                  target="_blank"
                  color="twitter"
                  sx={{ mr: 1 }}
                >
                  <i className="fab fa-twitter" />
                  &nbsp;Tweet
                </MKSocialButton>
                <MKSocialButton
                  component="a"
                  href="https://www.facebook.com/sharer/sharer.php?u=https://www.creative-tim.com/product/material-kit-react"
                  target="_blank"
                  color="facebook"
                  sx={{ mr: 1 }}
                >
                  <i className="fab fa-facebook" />
                  &nbsp;Share
                </MKSocialButton>
                <MKSocialButton
                  component="a"
                  href="https://www.pinterest.com/pin/create/button/?url=https://www.creative-tim.com/product/material-kit-react"
                  target="_blank"
                  color="pinterest"
                >
                  <i className="fab fa-pinterest" />
                  &nbsp;Pin it
                </MKSocialButton>
              </Grid>
            </Grid>
          </Container>
        </MKBox>
      </Card>
      <MKBox pt={6} px={1} mt={6}>
        <DefaultFooter content={footerRoutes} />
      </MKBox>
    </>
  );
}

export default Presentation;
