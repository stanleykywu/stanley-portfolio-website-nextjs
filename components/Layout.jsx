import { Button, Toolbar, Box, AppBar } from "@mui/material";
import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { Component } from 'react';
import { CONTENT_MAX_WIDTH } from './constants';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Publications', href: '/publications' },
  { label: 'CV', href: '/static/cv.pdf', external: true },
];

const navButtonSx = (active) => ({
  color: 'black',
  marginRight: '4px',
  backgroundColor: active ? '#BBD6F5' : 'transparent',
  '&:hover': { backgroundColor: active ? '#BBD6F5' : '#CCE1FA' },
});

const Header = () => {
  const { pathname } = useRouter();

  return (
    <AppBar position="fixed" elevation={0} style={{ background: "#DAEBFE", borderBottom: "1px solid #C8CDD3" }}>
      <Toolbar disableGutters>
        {/* Same max width as the page content, so the nav starts just left of the content's left edge. */}
        <Box display='flex' width='100%' maxWidth={CONTENT_MAX_WIDTH} mx='auto' px={1}>
          {NAV_ITEMS.map(({ label, href, external }) => (
            external
              ? <Button key={label} href={href} target="_blank" rel="noreferrer" sx={navButtonSx(false)}>{label}</Button>
              : <Button key={label} component={Link} href={href} sx={navButtonSx(pathname === href)}>{label}</Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

class Layout extends Component {
  render() {
    const { children } = this.props
    return (
      <div className='layout'>
        <Header />
        {children}
      </div>
    );
  }
}

export default Layout;
