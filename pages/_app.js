import { Layout } from "src/components";
import Head from "next/head";
import { FacebookPixel, Webvisor } from "src/components";

import "src/styles/global.scss";

const App = ({ Component, pageProps }) => {
  return (
    <>
      <Head>
        <meta charSet="UTF-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <title>Kerrigan Production - video production in Los Angeles</title>
        <meta
          name="description"
          content="10 years of experience. 500+ completed projects with 100 000 000 total views. Let's create history together!"
        />
        <meta name="viewport" content="initial-scale=1, width=device-width" />
        <FacebookPixel />
        <Webvisor />
      </Head>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </>
  );
};

export default App;
