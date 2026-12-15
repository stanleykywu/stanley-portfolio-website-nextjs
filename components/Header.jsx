import React from 'react'
import CTA from './CTA'
import { CONTENT_MAX_WIDTH } from './constants'
import { Container, Grid, Avatar, ListItem, List } from '@mui/material'
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLinkedin, faGithub, faXTwitter } from '@fortawesome/free-brands-svg-icons';
import { faLocationDot, faGraduationCap, faFilePdf } from '@fortawesome/free-solid-svg-icons'

const Header = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('xs'));

  return (
    <Container id='home' align='center' maxWidth={false} sx={{ maxWidth: CONTENT_MAX_WIDTH }}>
      <Grid container display={(isMobile) ? 'block' : 'flex'} direction={(isMobile) ? 'column' : "row"} justifyContent="center" paddingTop={10}>
        <Grid item md={4} paddingTop={2}>
          <Avatar alt='Stanley Wu' src="/static/headshot-2025.webp" variant='circular' sx={{ width: '300px', height: '300px' }} />
          <CTA />
        </Grid>
        <Grid md={1} />
        <Grid item md={7} textAlign="left">
          <h1 style={{ marginTop: 0, marginBottom: 10, fontSize: 40 }}>Stanley Wu</h1>

          <Grid container spacing={0} alignItems="left" justifyContent="left">
            <Grid item xs={4}>
              <List sx={{ paddingLeft: "0px", marginLeft: "0px" }}>
                <ListItem>
                  <i aria-hidden="true" style={{ display: "inline-block", width: "1.5em" }}>
                    <FontAwesomeIcon icon={faLocationDot} style={{ color: "#005587" }}></FontAwesomeIcon>
                  </i>
                  Chicago, IL
                </ListItem>
                <ListItem>
                  <a href="/static/cv.pdf" target="_blank" rel="noreferrer" style={{ textDecoration: 'underline', color: 'black' }}>
                    <i style={{ display: "inline-block", width: "1.5em" }}>
                      <FontAwesomeIcon icon={faFilePdf} style={{ color: "#005587" }}></FontAwesomeIcon>
                    </i>
                    CV
                  </a>
                </ListItem>
                <ListItem>
                  <a href='https://scholar.google.com/citations?user=wkis3pgAAAAJ&hl=en' target="_blank" rel="noreferrer" style={{ textDecoration: 'underline', color: 'black' }}>
                    <i style={{ display: "inline-block", width: "1.5em" }}>
                      <FontAwesomeIcon icon={faGraduationCap} style={{ color: "#005587" }}></FontAwesomeIcon>
                    </i>
                    Google Scholar
                  </a>
                </ListItem>
              </List>
            </Grid>
            <Grid item xs={4}>
              <List>
                <ListItem>
                  <a href='https://linkedin.com/in/stanleykywu' target="_blank" rel="noreferrer" style={{ textDecoration: 'underline', color: 'black' }}>
                    <i style={{ display: "inline-block", width: "1.5em" }}>
                      <FontAwesomeIcon icon={faLinkedin} style={{ color: "#0077B5" }}></FontAwesomeIcon>
                    </i>
                    LinkedIn
                  </a>
                </ListItem>
                <ListItem>
                  <a href='https://github.com/stanleykywu' target="_blank" rel="noreferrer" style={{ textDecoration: 'underline', color: 'black' }}>
                    <i style={{ display: "inline-block", width: "1.5em" }}>
                      <FontAwesomeIcon icon={faGithub} style={{ color: "black" }}></FontAwesomeIcon>
                    </i>
                    GitHub
                  </a>
                </ListItem>
                <ListItem>
                  <a href='https://twitter.com/the_stanleywu' target="_blank" rel="noreferrer" style={{ textDecoration: 'underline', color: 'black' }}>
                    <i style={{ display: "inline-block", width: "1.5em" }}>
                      <FontAwesomeIcon icon={faXTwitter} style={{ color: "black" }}></FontAwesomeIcon>
                    </i>
                    Twitter
                  </a>
                </ListItem>
              </List>
            </Grid>
          </Grid>
          <p align="left" style={{}}>
            I am a 4th year Ph.D. student at the University of Chicago <a href='https://sandlab.cs.uchicago.edu/' target="_blank" rel="noreferrer" style={{ textDecoration: 'underline', color: 'black' }}>SAND Lab</a>, co-advised by <a href='https://people.cs.uchicago.edu/~ravenben/' target="_blank" rel="noreferrer" style={{ textDecoration: 'underline', color: 'black' }}>Ben Zhao</a> and <a href='https://people.cs.uchicago.edu/~htzheng/' target="_blank" rel="noreferrer" style={{ textDecoration: 'underline', color: 'black' }}>Heather Zheng</a>. My work is supported by the National Science Foundation's Graduate Research Fellowship (GRFP), which I received in 2024.
          </p>
          <p align="left">
            My research uses empirical evaluation and techniques to study security issues with generative AI, and more recently, how generative AI impacts human creatives in online ecosystems. I am currently interested in measurement studies on AI usage/detection on media platforms (like music streaming), and methods to protect humans against intrusive data collection and training.
          </p>
          <p>
            Recently, I spent a summer at Qualcomm researching on-device AI audio detection. In summer 2027, I will be joining YouTube's Trust & Safety team to develop better methods for detecting AI music.
          </p>
          <p><b>Email:</b> stanleywu <b>AT</b> uchicago <b>DOT</b> edu</p>
        </Grid>
      </Grid>
    </Container>
  )
}

export default Header