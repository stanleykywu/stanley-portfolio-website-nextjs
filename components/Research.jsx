import React from 'react'
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { Container, Grid } from '@mui/material'
import Link from 'next/link'
import { PAPERS } from './papers'
import { CONTENT_MAX_WIDTH } from './constants'

const Research = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('xs'));

  return (
    <Container id='research' align='center' maxWidth={false} sx={{ overflow: 'auto', maxWidth: CONTENT_MAX_WIDTH }}>
      <Grid container display={(isMobile) ? 'block' : 'flex'} direction={(isMobile) ? 'column' : "row"} justifyContent="center">
        <Grid item xs={12}>
          <hr style={{ border: 'none', borderTop: '1px solid #DDDDDD', margin: '8px 0 0' }} />
          <div align="left">
            <h2 style={{ paddingTop: 16, marginTop: 0, marginBottom: 0 }}>Selected Work</h2>
          </div>
          <Container align="left" style={{ padding: 0, marginBottom: 70 }}>
            <ul style={{ margin: '12px 0', paddingLeft: 36, listStyleType: 'square' }}>
              {PAPERS.filter((p) => p.selected).map((paper) => (
                <li key={paper.title} style={{ marginBottom: 10 }}>
                  <b style={{ color: '#005587', fontWeight: 700 }}>{paper.title}</b>: {paper.summary}
                </li>
              ))}
            </ul>
            <div>
              <Link href="/publications" style={{ textDecoration: 'underline', color: 'black' }}>See all publications →</Link>
            </div>
          </Container>
        </Grid>
      </Grid>
    </Container>
  )
}

export default Research
