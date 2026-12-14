import React from 'react'
import { Grid, Button } from '@mui/material'

export const PAPERS = [
  {
    year: 2026,
    selected: true,
    summary: "we analyzed over 185 million Spotify tracks to see how much AI music is on music streaming platforms (Hint: it's over 50% now!).",
    title: 'An Empirical Analysis of AI Slop in Music Streaming',
    href: 'https://arxiv.org/abs/2606.18052',
    authors: <><b>Stanley Wu</b>, Josephine Passananti, Viresh Mittal, Wenxin Ding, Haitao Zheng, Ben Y. Zhao</>,
    venue: 'preprint',
    links: [
      { type: 'pdf', href: 'https://arxiv.org/pdf/2606.18052' },
    ],
  },
  {
    year: 2026,
    selected: true,
    summary: "using a T2I model's image output distribution to determine whether it is derived from an existing model via fine-tuning.",
    title: 'Identifying Provenance of Generative Text-to-Image Models',
    href: 'https://www.usenix.org/conference/usenixsecurity26/presentation/ha',
    authors: <>Anna Yoo Jeong Ha, Wenxin Ding, <b>Stanley Wu</b>, Shawn Shan, Haitao Zheng, Ben Y. Zhao</>,
    venue: 'Proceedings of USENIX Security Symposium',
    links: [
      { type: 'pdf', href: 'https://www.usenix.org/system/files/usenixsecurity26-ha.pdf' },
      { type: 'code', href: 'https://github.com/annayjha/Model-Provenance' },
    ],
  },
  {
    year: 2025,
    selected: true,
    summary: "T2I model training pipelines can be poisoned via adversarial examples that cause automatic VLM captioning systems to produce wrong text.",
    title: 'On the Feasibility of Poisoning Text-to-Image AI Models via Adversarial Mislabeling',
    href: 'https://arxiv.org/abs/2506.21874',
    authors: <><b>Stanley Wu</b>, Ronik Bhaskar, Anna Yoo Jeong Ha, Shawn Shan, Haitao Zheng, Ben Y. Zhao</>,
    venue: 'Proceedings of ACM Conference on Computer and Communications Security (CCS)',
    links: [
      { type: 'pdf', href: 'https://arxiv.org/pdf/2506.21874' },
      { type: 'code', href: 'https://github.com/stanleykywu/amp' },
    ],
  },
  {
    year: 2024,
    title: 'Disrupting Style Mimicry Attacks on Video Imagery',
    href: 'https://arxiv.org/abs/2405.06865',
    authors: <>Josephine Passananti<sup>*</sup>, <b>Stanley Wu<sup>*</sup></b>, Shawn Shan, Haitao Zheng, Ben Y. Zhao</>,
    venue: 'preprint',
    links: [
      { type: 'pdf', href: 'https://arxiv.org/pdf/2405.06865' },
    ],
  },
  {
    year: 2024,
    selected: true,
    summary: 'widely adopted tool that studies how changes to training images affect what generative models learn and produce.',
    title: 'Nightshade: Prompt-Specific Poisoning Attacks on Text-to-Image Generative Models',
    href: 'https://arxiv.org/abs/2310.13828',
    authors: <>Shawn Shan, Wenxin Ding, Josephine Passananti, <b>Stanley Wu</b>, Haitao Zheng, Ben Y. Zhao</>,
    venue: 'Proceedings of 45th IEEE Symposium on Security and Privacy',
    links: [
      { type: 'pdf', href: 'https://arxiv.org/pdf/2310.13828' },
      { type: 'code', href: 'https://github.com/Shawn-Shan/nightshade-release' },
      { type: 'webpage', href: 'https://nightshade.cs.uchicago.edu/' },
    ],
  },
  {
    year: 2024,
    title: 'TMI! Finetuned Models Leak Private Information from their Pretraining Data',
    href: 'https://arxiv.org/abs/2306.01181',
    authors: <>John Abascal, <b>Stanley Wu</b>, Alina Oprea, Jonathan Ullman</>,
    venue: 'Proceedings of Privacy Enhancing Technologies Symposium (PETS)',
    links: [
      { type: 'pdf', href: 'https://petsymposium.org/popets/2024/popets-2024-0075.pdf' },
      { type: 'code', href: 'https://github.com/johnmath/tmi-pets24' },
    ],
  },
  {
    year: 2023,
    title: 'How to Combine Membership-Inference Attacks on Multiple Updated Models',
    href: 'https://arxiv.org/abs/2205.06369',
    authors: <>Matthew Jagielski<sup>*</sup>, <b>Stanley Wu<sup>*</sup></b>, Alina Oprea, Jonathan Ullman, Roxana Geambasu</>,
    venue: 'Proceedings of Privacy Enhancing Technologies Symposium (PETS)',
    links: [
      { type: 'pdf', href: 'https://petsymposium.org/popets/2023/popets-2023-0078.pdf' },
      { type: 'code', href: 'https://github.com/stanleykywu/model-updates' },
      { type: 'video', href: 'https://www.youtube.com/watch?v=v7owmbTbEvw' },
    ],
  },
]

const LINK_STYLES = {
  pdf: { sx: { backgroundColor: 'gray' }, className: 'slight__pdfhover' },
  code: { sx: { backgroundColor: '#F4cBB2', color: '#000' }, className: 'slight__githubhover' },
  webpage: { sx: { backgroundColor: '#adc3ef', color: '#000', whiteSpace: 'nowrap' }, className: 'slight__webpagehover' },
  video: { sx: { backgroundColor: 'black' }, className: 'slight__videohover' },
}

const PaperLinkButton = ({ type, href }) => {
  const style = LINK_STYLES[type]
  return (
    <Button
      variant='contained'
      disableElevation
      href={href}
      target='_blank'
      rel="noopener noreferrer"
      sx={{ display: 'flex', flexDirection: 'column', marginTop: '10px', marginRight: "10px", padding: '0px 5px', minWidth: 0, textTransform: 'none', ...style.sx }}
      className={style.className}
    >
      {type}
    </Button>
  )
}

const PaperEntry = ({ paper }) => (
  <div>
    <a href={paper.href} target="_blank" rel="noopener noreferrer" className="link-no-underline">
      <strong style={{ color: "#005587", fontWeight: 700 }}>{paper.title}<br /></strong>
    </a>
    {paper.authors}<br />
    <em>{paper.venue}</em><br />
    <div style={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
      {paper.links.map((link) => <PaperLinkButton key={link.type} {...link} />)}
    </div>
  </div>
)

// Renders papers in a year | entry grid, showing each year label once.
export const PaperList = ({ papers, isMobile }) => (
  <>
    {papers.map((paper, i) => {
      const showYear = i === 0 || papers[i - 1].year !== paper.year
      return (
        <Grid key={paper.title} container display={(isMobile) ? 'block' : 'flex'} direction={(isMobile) ? 'column' : "row"} justifyContent="center">
          <Grid item xs={2} md={1} justifyContent="left">
            {showYear && <strong>{paper.year}</strong>}
          </Grid>
          <Grid item xs={10} md={11} style={{ marginBottom: "20px" }}>
            <PaperEntry paper={paper} />
          </Grid>
        </Grid>
      )
    })}
  </>
)
