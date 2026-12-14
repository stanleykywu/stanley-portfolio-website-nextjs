import { Container, Grid } from '@mui/material'
import useMediaQuery from '@mui/material/useMediaQuery';
import CssBaseline from "@mui/material/CssBaseline";
import { createTheme, ThemeProvider } from '@mui/material/styles'
import Head from 'next/head';
import { PAPERS, PaperList } from '../components/papers'
import { CONTENT_MAX_WIDTH } from '../components/constants'

const theme = createTheme({
    palette: {
        background: {
            default: "#ffffff"
        },
        text: {
            primary: "#242526"
        },
    },
    typography: {
        fontFamily: 'Poppins',
        fontWeightLight: 300,
        fontWeightRegular: 400,
        fontWeightMedium: 500,
        fontWeightBold: 600,
    },
});

export default function Publications() {
    const isMobile = useMediaQuery(theme.breakpoints.down('xs'));

    return <>
        <Head>
            <title>Publications | Stanley Wu</title>
            <meta charset="UTF-8" />
            <meta http-equiv="X-UA-Compatible" content="IE=edge" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        </Head>
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Container id='publications' align='center' maxWidth={false} sx={{ overflow: 'auto', maxWidth: CONTENT_MAX_WIDTH }}>
                <Grid container display={(isMobile) ? 'block' : 'flex'} direction={(isMobile) ? 'column' : "row"} justifyContent="center">
                    <Grid item xs={12}>
                        <div align="left">
                            <h2 style={{ paddingTop: 70, marginBottom: 30 }}>Publications</h2>
                        </div>
                        <Container align="left" style={{ padding: 0, marginBottom: 50 }}>
                            <PaperList papers={PAPERS} isMobile={isMobile} />
                        </Container>
                    </Grid>
                </Grid>
            </Container>
        </ThemeProvider>
    </>
}
