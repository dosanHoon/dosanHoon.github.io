import React from 'react';
import Helmet from 'react-helmet';
import { Location } from '@reach/router';
import siteConfig from '../../../config';
import Header from '../Header';
import Footer from '../Footer';
import styles from './Layout.module.scss';

const siteUrl = siteConfig.url.replace(/\/+$/, '');
const canonicalUrl = (pathname) => siteUrl + pathname.replace(/\/?$/, '/');

const Layout = ({ children, title, description }) => (
  <div className={styles.layout}>
    <Location>
      {({ location }) => (
        <Helmet>
          <link rel="canonical" href={canonicalUrl(location.pathname)} />
        </Helmet>
      )}
    </Location>
    <Helmet>
      <html lang="ko" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="google-site-verification" content="lpAHpWtJQjy1Lhv6UTgNM4hzCePecRn5ixX9OKRalZg" />
      <meta name="naver-site-verification" content="c5a3100ee74684026d3150177a533e4dbe147d6d" />
    </Helmet>
    <Header />
    <main className={styles.layout__main}>
      {children}
    </main>
    <Footer />
  </div>
);

export default Layout;
