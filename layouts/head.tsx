import React from "react";
import NextHead from "next/head";

import { siteConfig } from "@/config/site";

export const Head = () => {
  return (
    <NextHead>
      <title>{siteConfig.name}</title>
      <meta key="title" content={siteConfig.name} property="og:title" />
      <meta content={siteConfig.description} property="og:description" />
      <meta content={siteConfig.type} property="og:type" />
      <meta content={siteConfig.url} property="og:url" />
      <meta content={siteConfig.language} property="og:locale" />
      <meta content={siteConfig.language} httpEquiv="content-language" />
      <meta content={siteConfig.description} name="description" />
      <meta content={siteConfig.author} name="author" />
      <meta content="index, follow" name="robots" />
      <meta content={siteConfig.keywords} name="keywords" />
      <meta
        key="viewport"
        content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0"
        name="viewport"
      />
      <link href={siteConfig.url} rel="canonical" />
      <link href="/favicon.ico" rel="icon" />
    </NextHead>
  );
};
