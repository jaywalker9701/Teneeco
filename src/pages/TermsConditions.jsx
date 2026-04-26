import React from 'react';
import { Helmet } from 'react-helmet-async';

const TermsConditions = () => {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.teneeco.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Terms & Conditions",
        "item": "https://www.teneeco.com/terms-conditions"
      }
    ]
  };

  return (
    <div className="legal-page">
      <Helmet>
        <title>Terms & Conditions | Teneeco</title>
        <meta name="description" content="Review the Terms and Conditions for using the Teneeco website and services." />
        <link rel="canonical" href="https://www.teneeco.com/terms-conditions" />
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>
      <section className="contact-hero">
        <div className="container">
          <h1 className="hero-title">TERMS AND CONDITIONS</h1>
        </div>
      </section>

      <section className="legal-content-section">
        <div className="container">
          <div className="legal-text-wrapper">
            <h2>Introduction and Acknowledgment</h2>
            <p>Teneeco Inc. (the "Company") maintains this web site (https://www.teneeco.com) (the "Website") for informational purposes only. Access and use of this Website by you are governed exclusively by these terms and conditions ("Terms and Conditions"). By accessing and using this Website, you acknowledge that you have read, accept, and will be bound by these Terms and Conditions. The Company reserves the right to modify or amend these Terms and Conditions at any time without notice.</p>
            
            <h2>Copyright Notice</h2>
            <p>Copyright ©2024 Teneeco Inc. All rights reserved.</p>
            <p>All materials contained on this site are protected by United States copyright law and may not be reproduced, distributed, transmitted, displayed, published or broadcast without the prior written permission of Teneeco Inc. You may not alter or remove any trademark, copyright or other notice from copies of the content.</p>

            <h2>Trademarks and Other Intellectual Property</h2>
            <p>All trademarks, service marks and logos used in this Site are the trademarks, service marks, or logos of their respective owners. All rights, in the intellectual property contained in this Website including copyright, trademarks, trade secret and patent rights are reserved.</p>

            <h2>License and Site Access</h2>
            <p>The Company grants you a limited license to access and make personal use of this Website and not to download (other than page caching) or modify it, or any portion of it, except with express written consent of the Company. This license does not include any resale or commercial use of this Website or its contents; any collection and use of any product listings or descriptions; any derivative use of this Website or its contents; or any use of data mining, robots, or similar data gathering and extraction tools.</p>

            <h2>Links to Third Party Sites</h2>
            <p>This site may contain links to other websites maintained by parties other than the Company or its affiliates ("Linked Sites"). The Linked Sites are not under the control of the Company and it is not responsible for the content of any Linked Site, including without limitation any link contained in a Linked Site, or any changes or updates to a Linked Site. The Company is providing these links to you only as a convenience, and the inclusion of any link does not imply endorsement by the Company of the site or any association with its operators.</p>

            <h2>Disclaimer of Warranties; Limitation of Liability</h2>
            <p>THIS INFORMATION IN THIS WEB SITE IS PROVIDED "AS IS" WITHOUT WARRANTY OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. NEITHER THE COMPANY NOR ITS AFFILIATES SHALL BE LIABLE FOR ANY DIRECT, INDIRECT, SPECIAL, INCIDENTAL, CONSEQUENTIAL OR PUNITIVE DAMAGES ARISING OUT OF ACCESS TO OR USE OF ANY CONTENT OF THIS SITE OR THE CONTENT OF ANY SITE OR SITES LINKED TO THIS SITE.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsConditions;
