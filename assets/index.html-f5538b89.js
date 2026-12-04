import{_ as m}from"./eye-bd28630a.js";import{_ as g}from"./bolt-90ed8319.js";import{_ as x}from"./clipboard-notes-eeeedcf5.js";import{_ as z}from"./shield-alert-226df5e9.js";import{_ as h}from"./unlock-alt-12fd40c9.js";import{_ as b}from"./wrench-730959f9.js";import{_ as f,W as n,n as v,p as y,a9 as i,H as r,w as s,t as e,y as o}from"./framework-a8c560b9.js";const C={id:"add-your-tuxcare-credentials"},q={id:"register-the-tuxcare-repository"},_={id:"install-guzzle"},S=`{
  "http-basic": {
    "nexus.repo.tuxcare.com": {
      "username": "USERNAME",
      "password": "PASSWORD"
    }
  }
}`,j=`{
    "repositories": [
        {
        "type": "composer",
        "url": "https://nexus.repo.tuxcare.com/repository/els_php/",
        "options": {
            "http": {
            "verify": true
            }
        }
        }
    ]
}`,k=`composer config repositories.tuxcare '{"type":"composer","url":"https://nexus.repo.tuxcare.com/repository/els_php/","options":{"http":{"verify":true}}}' --json`,T=`{
    "require": {
        "guzzlehttp/guzzle": "6.3.3-p2+tuxcare"
    }
}`,L=`{
    "require": {
        "guzzlehttp/guzzle": "6.0.2-p1+tuxcare"
    }
}`,w=`{
    "require": {
        "guzzlehttp/guzzle": "6.5.8-p1+tuxcare"
    }
}`,E=`{
    "require": {
        "guzzlehttp/guzzle": "7.10.0-p1+tuxcare"
    }
}`,P=`{
    "require": {
        "guzzlehttp/psr7": "1.1.0-p1+tuxcare"
    }
}`,I=`{
    "require": {
        "guzzlehttp/psr7": "1.4.2-p1+tuxcare"
    }
}`,R=`{
    "require": {
        "guzzlehttp/psr7": "1.9.1-p1+tuxcare"
    }
}`,G={__name:"index.html",setup(N){return(A,t)=>{const u=n("ELSPrerequisites"),l=n("CodeTabs"),p=n("TableTabs"),d=n("ELSSteps"),a=n("RouterLink"),c=n("WhatsNext");return v(),y("div",null,[t[23]||(t[23]=i('<h1 id="guzzle" tabindex="-1"><a class="header-anchor" href="#guzzle" aria-hidden="true" tabindex="-1">#</a> Guzzle</h1><div class="page-last-updated">Last updated: <time datetime="2026-11-26">November 26, 2026</time></div><p>Endless Lifecycle Support (ELS) for Guzzle from TuxCare provides security fixes for Guzzle HTTP client library versions that have reached their end-of-life. With ELS, you can continue running your applications without vulnerability concerns, even after official support has ended.</p><h2 id="supported-versions" tabindex="-1"><a class="header-anchor" href="#supported-versions" aria-hidden="true" tabindex="-1">#</a> Supported Versions</h2><ul><li><strong>Guzzle</strong> 6.0.2, 6.3.3, 6.5.8, 7.9.3, 7.10.0</li><li><strong>Guzzle PSR-7</strong> 1.1.0, 1.4.2, 1.9.1</li></ul><p>Other versions upon request.</p><h2 id="installation" tabindex="-1"><a class="header-anchor" href="#installation" aria-hidden="true" tabindex="-1">#</a> Installation</h2>',7)),r(u,null,{default:s(()=>t[0]||(t[0]=[e("ul",null,[e("li",null,[o("Nexus repository access credentials (username and password) — contact "),e("a",{href:"mailto:sales@tuxcare.com"},"sales@tuxcare.com")]),e("li",null,[o("To browse available artifacts, visit TuxCare "),e("a",{href:"https://nexus.repo.tuxcare.com/#browse/browse:els_php",target:"_blank",rel:"noopener noreferrer"},"Nexus"),o(" and click Sign in in the top right corner. You may need to refresh the page after logging in.")])],-1)])),_:1,__:[0]}),r(d,null,{default:s(()=>[e("ol",null,[t[10]||(t[10]=e("li",{id:"locate-the-authjson-file"},[e("p",null,[o("Locate the "),e("code",null,"auth.json"),o(" file")]),e("p",null,[o("Composer reads credentials from a per-user "),e("code",null,"auth.json"),o(". Create or edit the file at:")]),e("ul",null,[e("li",{id:"linuxmacos"},[e("p",null,[e("strong",null,"Linux/macOS"),o(":")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`~/.composer/auth.json
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"})])])]),e("li",{id:"windows"},[e("p",null,[e("strong",null,"Windows"),o(":")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`%APPDATA%\\Composer\\auth.json
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"})])])])])],-1)),e("li",C,[t[1]||(t[1]=e("p",null,"Add your TuxCare credentials",-1)),t[2]||(t[2]=e("p",null,[o("Use either the Composer CLI or edit "),e("code",null,"auth.json"),o(" directly to add credentials for "),e("code",null,"nexus.repo.tuxcare.com"),o(":")],-1)),r(l,{tabs:[{title:"Composer CLI",content:"composer config --global --auth http-basic.nexus.repo.tuxcare.com USERNAME PASSWORD"},{title:"auth.json",content:S}]},null,8,["tabs"]),t[3]||(t[3]=e("p",null,[o("Replace "),e("code",null,"USERNAME"),o(" and "),e("code",null,"PASSWORD"),o(" with your TuxCare credentials (see "),e("a",{href:"#prerequisites"},"Prerequisites"),o(" above).")],-1))]),e("li",q,[t[4]||(t[4]=e("p",null,"Register the TuxCare repository",-1)),t[5]||(t[5]=e("p",null,[o("Add the "),e("code",null,"els_php"),o(" Composer repository either via CLI or by editing "),e("code",null,"composer.json"),o(":")],-1)),r(l,{tabs:[{title:"Composer CLI",content:k},{title:"composer.json",content:j}]},null,8,["tabs"])]),e("li",_,[t[6]||(t[6]=e("p",null,"Install Guzzle",-1)),t[7]||(t[7]=e("p",null,"Install the TuxCare-maintained Guzzle release that matches your project:",-1)),r(p,{label:"Choose version: "},{"Guzzle_6.3":s(()=>[r(l,{tabs:[{title:"Composer CLI",content:"composer require guzzlehttp/guzzle:6.3.3-p2+tuxcare"},{title:"composer.json",content:T}]},null,8,["tabs"])]),"Guzzle_6.0":s(()=>[r(l,{tabs:[{title:"Composer CLI",content:"composer require guzzlehttp/guzzle:6.0.2-p1+tuxcare"},{title:"composer.json",content:L}]},null,8,["tabs"])]),"Guzzle_6.5":s(()=>[r(l,{tabs:[{title:"Composer CLI",content:"composer require guzzlehttp/guzzle:6.5.8-p1+tuxcare"},{title:"composer.json",content:w}]},null,8,["tabs"])]),"Guzzle_7.10":s(()=>[r(l,{tabs:[{title:"Composer CLI",content:"composer require guzzlehttp/guzzle:7.10.0-p1+tuxcare"},{title:"composer.json",content:E}]},null,8,["tabs"])]),"Guzzle_PSR-7_1.1":s(()=>[r(l,{tabs:[{title:"Composer CLI",content:"composer require guzzlehttp/psr7:1.1.0-p1+tuxcare"},{title:"composer.json",content:P}]},null,8,["tabs"])]),"Guzzle_PSR-7_1.4":s(()=>[r(l,{tabs:[{title:"Composer CLI",content:"composer require guzzlehttp/psr7:1.4.2-p1+tuxcare"},{title:"composer.json",content:I}]},null,8,["tabs"])]),"Guzzle_PSR-7_1.9":s(()=>[r(l,{tabs:[{title:"Composer CLI",content:"composer require guzzlehttp/psr7:1.9.1-p1+tuxcare"},{title:"composer.json",content:R}]},null,8,["tabs"])]),_:1}),t[8]||(t[8]=e("p",null,[e("strong",null,"Check the exact version listed in your TuxCare Nexus account to ensure you receive the most recent patched release.")],-1)),t[9]||(t[9]=e("div",{class:"tip custom-block"},[e("p",{class:"custom-block-title"}),e("p",null,[o("If you edited "),e("code",null,"composer.json"),o(" manually, run "),e("code",null,"composer update"),o(" to install the package:")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`composer update
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"})])]),e("p",null,"Composer will resolve dependencies against the TuxCare repository and install the patched releases.")],-1))])])]),_:1}),t[24]||(t[24]=i(`<h3 id="composer-repository-configuration" tabindex="-1"><a class="header-anchor" href="#composer-repository-configuration" aria-hidden="true" tabindex="-1">#</a> Composer Repository Configuration</h3><p>If you encounter dependency resolution errors like:</p><p><code>packages from higher priority repository do not match your constraint</code></p><p>it usually means your project requires a package version that is not yet available in the TuxCare repository.</p><p><strong>Solution</strong>: Update your <code>composer.json</code> to set the TuxCare repository as non-canonical:</p><div class="language-text line-numbers-mode" data-ext="text"><pre class="language-text"><code>{
    &quot;repositories&quot;: [
        {
            &quot;type&quot;: &quot;composer&quot;,
            &quot;url&quot;: &quot;https://nexus.repo.tuxcare.com/repository/els_php/&quot;,
            &quot;canonical&quot;: false
        }
    ]
}
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>This allows Composer to fall back to Packagist for packages not available in the TuxCare repository, while still preferring TuxCare patches when available.</p><h2 id="whats-next" tabindex="-1"><a class="header-anchor" href="#whats-next" aria-hidden="true" tabindex="-1">#</a> What&#39;s Next?</h2>`,8)),r(c,{"hide-title":""},{default:s(()=>[e("ul",null,[t[19]||(t[19]=e("li",null,[e("img",{src:m,alt:""}),o(),e("a",{href:"https://tuxcare.com/cve-tracker/?q=guzzlehttp%2Fguzzle",target:"_blank",rel:"noopener noreferrer"},"CVE Tracker"),o(" — Track vulnerability fixes and updates")],-1)),t[20]||(t[20]=e("li",null,[e("img",{src:g,alt:""}),o(),e("a",{href:"https://tuxcare.com/cve-tracker/fixes?q=guzzlehttp%2Fguzzle",target:"_blank",rel:"noopener noreferrer"},"Available fixes"),o(" — Patched versions and changelogs")],-1)),t[21]||(t[21]=e("li",null,[e("img",{src:x,alt:""}),o(),e("a",{href:"https://tuxcare.com/cve-tracker/technologies/?q=guzzlehttp%2Fguzzle",target:"_blank",rel:"noopener noreferrer"},"Supported components"),o(" — Full list of product parts covered by ELS")],-1)),t[22]||(t[22]=e("li",null,[e("img",{src:z,alt:""}),o(),e("a",{href:"https://security.tuxcare.com/vex/cyclonedx/els_lang_php/guzzlehttp/guzzle/",target:"_blank",rel:"noopener noreferrer"},"VEX feed"),o(" — Vulnerability Exploitability eXchange feed")],-1)),e("li",null,[t[12]||(t[12]=e("img",{src:h,alt:""},null,-1)),t[13]||(t[13]=o()),r(a,{to:"/els-for-libraries/machine-readable-security-data/#software-bill-of-materials-sbom"},{default:s(()=>t[11]||(t[11]=[o("SBOM",-1)])),_:1,__:[11]}),t[14]||(t[14]=o(" — Software Bill of Materials (security.tuxcare.com)",-1))]),e("li",null,[t[16]||(t[16]=e("img",{src:b,alt:""},null,-1)),t[17]||(t[17]=o()),r(a,{to:"/els-for-libraries/managing-els-repository/#PHP"},{default:s(()=>t[15]||(t[15]=[o("Package updates",-1)])),_:1,__:[15]}),t[18]||(t[18]=o(" — Upgrade to a newer version",-1))])])]),_:1})])}}},F=f(G,[["__file","index.html.vue"]]);export{F as default};
