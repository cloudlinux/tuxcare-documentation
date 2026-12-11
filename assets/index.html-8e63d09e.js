import{_ as g}from"./eye-bd28630a.js";import{_ as x}from"./bolt-90ed8319.js";import{_ as h}from"./clipboard-notes-eeeedcf5.js";import{_ as z}from"./shield-alert-226df5e9.js";import{_ as b}from"./wrench-730959f9.js";import{_ as f}from"./shield-2656a8d0.js";import{_ as v}from"./book-alt-75ff9588.js";import{_ as y,W as n,n as C,p as _,a9 as i,H as o,w as s,t as e,y as r}from"./framework-a8c560b9.js";const q={id:"add-your-tuxcare-credentials"},S={id:"register-the-tuxcare-repository"},j={id:"install-guzzle"},L=`{
  "http-basic": {
    "nexus.repo.tuxcare.com": {
      "username": "USERNAME",
      "password": "PASSWORD"
    }
  }
}`,k=`{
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
}`,T=`composer config repositories.tuxcare '{"type":"composer","url":"https://nexus.repo.tuxcare.com/repository/els_php/","options":{"http":{"verify":true}}}' --json`,E=`{
    "require": {
        "guzzlehttp/guzzle": "6.3.3-p2+tuxcare"
    }
}`,P=`{
    "require": {
        "guzzlehttp/guzzle": "6.0.2-p1+tuxcare"
    }
}`,R=`{
    "require": {
        "guzzlehttp/guzzle": "6.5.8-p1+tuxcare"
    }
}`,w=`{
    "require": {
        "guzzlehttp/guzzle": "7.10.0-p1+tuxcare"
    }
}`,G=`{
    "require": {
        "guzzlehttp/psr7": "1.1.0-p1+tuxcare"
    }
}`,I=`{
    "require": {
        "guzzlehttp/psr7": "1.4.2-p1+tuxcare"
    }
}`,N=`{
    "require": {
        "guzzlehttp/psr7": "1.9.1-p1+tuxcare"
    }
}`,A={__name:"index.html",setup(V){return(W,t)=>{const u=n("ELSPrerequisites"),l=n("CodeTabs"),p=n("TableTabs"),d=n("ELSSteps"),c=n("WhatsNext"),a=n("RouterLink"),m=n("RelatedPages");return C(),_("div",null,[t[24]||(t[24]=i('<h1 id="guzzle" tabindex="-1"><a class="header-anchor" href="#guzzle" aria-hidden="true" tabindex="-1">#</a> Guzzle</h1><div class="page-last-updated">Last updated: <time datetime="2026-12-08">December 8, 2026</time></div><p>Endless Lifecycle Support (ELS) for Guzzle from TuxCare provides security fixes for Guzzle HTTP client library versions that have reached their end-of-life. With ELS, you can continue running your applications without vulnerability concerns, even after official support has ended.</p><h2 id="supported-versions" tabindex="-1"><a class="header-anchor" href="#supported-versions" aria-hidden="true" tabindex="-1">#</a> Supported Versions</h2><ul><li><strong>Guzzle</strong> 6.0.2, 6.3.3, 6.5.8, 7.9.3, 7.10.0</li><li><strong>Guzzle PSR-7</strong> 1.1.0, 1.4.2, 1.9.1</li></ul><p>Other versions upon request.</p><h2 id="installation" tabindex="-1"><a class="header-anchor" href="#installation" aria-hidden="true" tabindex="-1">#</a> Installation</h2>',7)),o(u,null,{default:s(()=>t[0]||(t[0]=[e("ul",null,[e("li",null,[r("Nexus repository access credentials (username and password) — contact "),e("a",{href:"mailto:sales@tuxcare.com"},"sales@tuxcare.com")]),e("li",null,[r("To browse available artifacts, visit TuxCare "),e("a",{href:"https://nexus.repo.tuxcare.com/#browse/browse:els_php",target:"_blank",rel:"noopener noreferrer"},"Nexus"),r(" and click Sign in in the top right corner. You may need to refresh the page after logging in.")])],-1)])),_:1,__:[0]}),o(d,null,{default:s(()=>[e("ol",null,[t[10]||(t[10]=e("li",{id:"locate-the-authjson-file"},[e("p",null,[r("Locate the "),e("code",null,"auth.json"),r(" file")]),e("p",null,[r("Composer reads credentials from a per-user "),e("code",null,"auth.json"),r(". Create or edit the file at:")]),e("ul",null,[e("li",{id:"linuxmacos"},[e("p",null,[e("strong",null,"Linux/macOS"),r(":")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`~/.composer/auth.json
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"})])])]),e("li",{id:"windows"},[e("p",null,[e("strong",null,"Windows"),r(":")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`%APPDATA%\\Composer\\auth.json
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"})])])])])],-1)),e("li",q,[t[1]||(t[1]=e("p",null,"Add your TuxCare credentials",-1)),t[2]||(t[2]=e("p",null,[r("Use either the Composer CLI or edit "),e("code",null,"auth.json"),r(" directly to add credentials for "),e("code",null,"nexus.repo.tuxcare.com"),r(":")],-1)),o(l,{tabs:[{title:"Composer CLI",content:"composer config --global --auth http-basic.nexus.repo.tuxcare.com USERNAME PASSWORD"},{title:"auth.json",content:L}]},null,8,["tabs"]),t[3]||(t[3]=e("p",null,[r("Replace "),e("code",null,"USERNAME"),r(" and "),e("code",null,"PASSWORD"),r(" with your TuxCare credentials (see "),e("a",{href:"#prerequisites"},"Prerequisites"),r(" above).")],-1))]),e("li",S,[t[4]||(t[4]=e("p",null,"Register the TuxCare repository",-1)),t[5]||(t[5]=e("p",null,[r("Add the "),e("code",null,"els_php"),r(" Composer repository either via CLI or by editing "),e("code",null,"composer.json"),r(":")],-1)),o(l,{tabs:[{title:"Composer CLI",content:T},{title:"composer.json",content:k}]},null,8,["tabs"])]),e("li",j,[t[6]||(t[6]=e("p",null,"Install Guzzle",-1)),t[7]||(t[7]=e("p",null,"Install the TuxCare-maintained Guzzle release that matches your project:",-1)),o(p,{label:"Choose version: "},{"Guzzle_6.3":s(()=>[o(l,{tabs:[{title:"Composer CLI",content:"composer require guzzlehttp/guzzle:6.3.3-p2+tuxcare"},{title:"composer.json",content:E}]},null,8,["tabs"])]),"Guzzle_6.0":s(()=>[o(l,{tabs:[{title:"Composer CLI",content:"composer require guzzlehttp/guzzle:6.0.2-p1+tuxcare"},{title:"composer.json",content:P}]},null,8,["tabs"])]),"Guzzle_6.5":s(()=>[o(l,{tabs:[{title:"Composer CLI",content:"composer require guzzlehttp/guzzle:6.5.8-p1+tuxcare"},{title:"composer.json",content:R}]},null,8,["tabs"])]),"Guzzle_7.10":s(()=>[o(l,{tabs:[{title:"Composer CLI",content:"composer require guzzlehttp/guzzle:7.10.0-p1+tuxcare"},{title:"composer.json",content:w}]},null,8,["tabs"])]),"Guzzle_PSR-7_1.1":s(()=>[o(l,{tabs:[{title:"Composer CLI",content:"composer require guzzlehttp/psr7:1.1.0-p1+tuxcare"},{title:"composer.json",content:G}]},null,8,["tabs"])]),"Guzzle_PSR-7_1.4":s(()=>[o(l,{tabs:[{title:"Composer CLI",content:"composer require guzzlehttp/psr7:1.4.2-p1+tuxcare"},{title:"composer.json",content:I}]},null,8,["tabs"])]),"Guzzle_PSR-7_1.9":s(()=>[o(l,{tabs:[{title:"Composer CLI",content:"composer require guzzlehttp/psr7:1.9.1-p1+tuxcare"},{title:"composer.json",content:N}]},null,8,["tabs"])]),_:1}),t[8]||(t[8]=e("p",null,[e("strong",null,"Check the exact version listed in your TuxCare Nexus account to ensure you receive the most recent patched release.")],-1)),t[9]||(t[9]=e("div",{class:"tip custom-block"},[e("p",{class:"custom-block-title"}),e("p",null,[r("If you edited "),e("code",null,"composer.json"),r(" manually, run "),e("code",null,"composer update"),r(" to install the package:")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`composer update
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"})])]),e("p",null,"Composer will resolve dependencies against the TuxCare repository and install the patched releases.")],-1))])])]),_:1}),t[25]||(t[25]=i(`<h3 id="composer-repository-configuration" tabindex="-1"><a class="header-anchor" href="#composer-repository-configuration" aria-hidden="true" tabindex="-1">#</a> Composer Repository Configuration</h3><p>If you encounter dependency resolution errors like:</p><p><code>packages from higher priority repository do not match your constraint</code></p><p>it usually means your project requires a package version that is not yet available in the TuxCare repository.</p><p><strong>Solution</strong>: Update your <code>composer.json</code> to set the TuxCare repository as non-canonical:</p><div class="language-text line-numbers-mode" data-ext="text"><pre class="language-text"><code>{
    &quot;repositories&quot;: [
        {
            &quot;type&quot;: &quot;composer&quot;,
            &quot;url&quot;: &quot;https://nexus.repo.tuxcare.com/repository/els_php/&quot;,
            &quot;canonical&quot;: false
        }
    ]
}
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>This allows Composer to fall back to Packagist for packages not available in the TuxCare repository, while still preferring TuxCare patches when available.</p><h2 id="whats-next" tabindex="-1"><a class="header-anchor" href="#whats-next" aria-hidden="true" tabindex="-1">#</a> What&#39;s Next?</h2>`,8)),o(c,{"hide-title":""},{default:s(()=>t[11]||(t[11]=[e("ul",null,[e("li",null,[e("img",{src:g,alt:""}),r(),e("a",{href:"https://tuxcare.com/cve-tracker/?q=guzzlehttp%2Fguzzle",target:"_blank",rel:"noopener noreferrer"},"CVE Tracker"),r(" — Track vulnerability fixes and updates")]),e("li",null,[e("img",{src:x,alt:""}),r(),e("a",{href:"https://tuxcare.com/cve-tracker/fixes?q=guzzlehttp%2Fguzzle",target:"_blank",rel:"noopener noreferrer"},"Available fixes"),r(" — Patched versions and changelogs")]),e("li",null,[e("img",{src:h,alt:""}),r(),e("a",{href:"https://tuxcare.com/cve-tracker/technologies/?q=guzzlehttp%2Fguzzle",target:"_blank",rel:"noopener noreferrer"},"Supported components"),r(" — Full list of product parts covered by ELS")]),e("li",null,[e("img",{src:z,alt:""}),r(),e("a",{href:"https://security.tuxcare.com/vex/cyclonedx/els_lang_php/guzzlehttp/guzzle/",target:"_blank",rel:"noopener noreferrer"},"VEX feed"),r(" — Vulnerability Exploitability eXchange feed")])],-1)])),_:1,__:[11]}),t[26]||(t[26]=e("h2",{id:"related-pages",tabindex:"-1"},[e("a",{class:"header-anchor",href:"#related-pages","aria-hidden":"true",tabindex:"-1"},"#"),r(" Related Pages")],-1)),o(m,null,{default:s(()=>[e("ul",null,[e("li",null,[t[13]||(t[13]=e("img",{src:b,alt:""},null,-1)),t[14]||(t[14]=r()),o(a,{to:"/els-for-libraries/managing-els-repository/#PHP"},{default:s(()=>t[12]||(t[12]=[r("Managing the ELS Repository",-1)])),_:1,__:[12]}),t[15]||(t[15]=r(" — Upgrade a Composer package to a newer TuxCare release",-1))]),e("li",null,[t[17]||(t[17]=e("img",{src:f,alt:""},null,-1)),t[18]||(t[18]=r()),o(a,{to:"/els-for-libraries/machine-readable-security-data/"},{default:s(()=>t[16]||(t[16]=[r("Machine-Readable Security Data",-1)])),_:1,__:[16]}),t[19]||(t[19]=r(" — SBOM, VEX and GPG signature verification",-1))]),e("li",null,[t[21]||(t[21]=e("img",{src:v,alt:""},null,-1)),t[22]||(t[22]=r()),o(a,{to:"/els-for-libraries/"},{default:s(()=>t[20]||(t[20]=[r("ELS for Language Ecosystems",-1)])),_:1,__:[20]}),t[23]||(t[23]=r(" — Every ecosystem, package and version covered by ELS",-1))])])]),_:1})])}}},Y=y(A,[["__file","index.html.vue"]]);export{Y as default};
