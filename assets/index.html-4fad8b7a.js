import{_ as m}from"./eye-bd28630a.js";import{_ as h}from"./bolt-90ed8319.js";import{_ as x}from"./box-440bf211.js";import{_ as b}from"./shield-alert-226df5e9.js";import{_ as f}from"./unlock-alt-12fd40c9.js";import{_ as v}from"./wrench-730959f9.js";import{_ as g,W as i,n as y,p as C,a9 as a,H as o,w as r,t as e,y as n}from"./framework-a8c560b9.js";const P={id:"add-your-tuxcare-credentials"},q={id:"register-the-tuxcare-repository"},_={id:"install-phpunit"},j=`{
  "http-basic": {
    "nexus.repo.tuxcare.com": {
      "username": "USERNAME",
      "password": "PASSWORD"
    }
  }
}`,S=`{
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
}`,k=`composer config repositories.tuxcare '{"type":"composer","url":"https://nexus.repo.tuxcare.com/repository/els_php/","options":{"http":{"verify":true}}}' --json`,L=`{
    "require": {
        "phpunit/phpunit": "6.5.14-p1+tuxcare"
    }
}`,T=`{
    "require": {
        "phpunit/phpunit": "7.5.20-p1+tuxcare"
    }
}`,w=`{
    "require": {
        "phpunit/phpunit": "8.4.3-p1+tuxcare"
    }
}`,U=`{
    "require": {
        "phpunit/phpunit": "9.5.28-p1+tuxcare"
    }
}`,E=`{
    "require": {
        "phpunit/phpunit": "10.4.2-p1+tuxcare"
    }
}`,I=`{
    "require": {
        "phpunit/phpunit": "11.4.4-p1+tuxcare"
    }
}`,H=`{
    "require": {
        "phpunit/phpunit": "12.4.5-p1+tuxcare"
    }
}`,N={__name:"index.html",setup(A){return(R,t)=>{const p=i("ELSPrerequisites"),s=i("CodeTabs"),u=i("TableTabs"),d=i("ELSSteps"),l=i("RouterLink"),c=i("WhatsNext");return y(),C("div",null,[t[23]||(t[23]=a('<h1 id="phpunit" tabindex="-1"><a class="header-anchor" href="#phpunit" aria-hidden="true" tabindex="-1">#</a> PHPUnit</h1><div class="page-last-updated">Last updated: <time datetime="2026-11-20">November 20, 2026</time></div><p>Endless Lifecycle Support (ELS) for PHPUnit from TuxCare provides security fixes for PHPUnit versions that have reached their end-of-life. With ELS, you can continue running your applications without vulnerability concerns, even after official support has ended.</p><h2 id="supported-versions" tabindex="-1"><a class="header-anchor" href="#supported-versions" aria-hidden="true" tabindex="-1">#</a> Supported Versions</h2><ul><li><strong>PHPUnit</strong> 4.8.10, 5.7.27, 6.5.14, 7.5.20, 8.4.3, 10.4.2, 11.4.4, 12.4.5</li></ul><p>Other versions upon request.</p><h2 id="installation" tabindex="-1"><a class="header-anchor" href="#installation" aria-hidden="true" tabindex="-1">#</a> Installation</h2>',7)),o(p,null,{default:r(()=>t[0]||(t[0]=[e("ul",null,[e("li",null,[n("Nexus repository access credentials (username and password) — contact "),e("a",{href:"mailto:sales@tuxcare.com"},"sales@tuxcare.com")]),e("li",null,[n("To browse available artifacts, visit TuxCare "),e("a",{href:"https://nexus.repo.tuxcare.com/#browse/browse:els_php",target:"_blank",rel:"noopener noreferrer"},"Nexus"),n(" and click Sign in in the top right corner. You may need to refresh the page after logging in.")])],-1)])),_:1,__:[0]}),o(d,null,{default:r(()=>[e("ol",null,[t[10]||(t[10]=e("li",{id:"locate-the-authjson-file"},[e("p",null,[n("Locate the "),e("code",null,"auth.json"),n(" file")]),e("p",null,[n("Composer reads credentials from a per-user "),e("code",null,"auth.json"),n(". Create or edit the file at:")]),e("ul",null,[e("li",{id:"linuxmacos"},[e("p",null,[e("strong",null,"Linux/macOS"),n(":")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`~/.composer/auth.json
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"})])])]),e("li",{id:"windows"},[e("p",null,[e("strong",null,"Windows"),n(":")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`%APPDATA%\\Composer\\auth.json
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"})])])])])],-1)),e("li",P,[t[1]||(t[1]=e("p",null,"Add your TuxCare credentials",-1)),t[2]||(t[2]=e("p",null,[n("Use either the Composer CLI or edit "),e("code",null,"auth.json"),n(" directly to add credentials for "),e("code",null,"nexus.repo.tuxcare.com"),n(":")],-1)),o(s,{tabs:[{title:"Composer CLI",content:"composer config --global --auth http-basic.nexus.repo.tuxcare.com USERNAME PASSWORD"},{title:"auth.json",content:j}]},null,8,["tabs"]),t[3]||(t[3]=e("p",null,[n("Replace "),e("code",null,"USERNAME"),n(" and "),e("code",null,"PASSWORD"),n(" with your TuxCare credentials (see "),e("a",{href:"#prerequisites"},"Prerequisites"),n(" above).")],-1))]),e("li",q,[t[4]||(t[4]=e("p",null,"Register the TuxCare repository",-1)),t[5]||(t[5]=e("p",null,[n("Add the "),e("code",null,"els_php"),n(" Composer repository either via CLI or by editing "),e("code",null,"composer.json"),n(":")],-1)),o(s,{tabs:[{title:"Composer CLI",content:k},{title:"composer.json",content:S}]},null,8,["tabs"])]),e("li",_,[t[6]||(t[6]=e("p",null,"Install PHPUnit",-1)),t[7]||(t[7]=e("p",null,"Install the TuxCare-maintained PHPUnit release that matches your project:",-1)),o(u,{label:"Choose version: "},{"PHPUnit_6.5":r(()=>[o(s,{tabs:[{title:"Composer CLI",content:"composer require phpunit/phpunit:6.5.14-p1+tuxcare"},{title:"composer.json",content:L}]},null,8,["tabs"])]),"PHPUnit_7.5":r(()=>[o(s,{tabs:[{title:"Composer CLI",content:"composer require phpunit/phpunit:7.5.20-p1+tuxcare"},{title:"composer.json",content:T}]},null,8,["tabs"])]),"PHPUnit_8.4":r(()=>[o(s,{tabs:[{title:"Composer CLI",content:"composer require phpunit/phpunit:8.4.3-p1+tuxcare"},{title:"composer.json",content:w}]},null,8,["tabs"])]),"PHPUnit_9.5":r(()=>[o(s,{tabs:[{title:"Composer CLI",content:"composer require phpunit/phpunit:9.5.28-p1+tuxcare"},{title:"composer.json",content:U}]},null,8,["tabs"])]),"PHPUnit_10.4":r(()=>[o(s,{tabs:[{title:"Composer CLI",content:"composer require phpunit/phpunit:10.4.2-p1+tuxcare"},{title:"composer.json",content:E}]},null,8,["tabs"])]),"PHPUnit_11.4":r(()=>[o(s,{tabs:[{title:"Composer CLI",content:"composer require phpunit/phpunit:11.4.4-p1+tuxcare"},{title:"composer.json",content:I}]},null,8,["tabs"])]),"PHPUnit_12.4":r(()=>[o(s,{tabs:[{title:"Composer CLI",content:"composer require phpunit/phpunit:12.4.5-p1+tuxcare"},{title:"composer.json",content:H}]},null,8,["tabs"])]),_:1}),t[8]||(t[8]=e("p",null,[e("strong",null,"Check the exact version listed in your TuxCare Nexus account to ensure you receive the most recent patched release.")],-1)),t[9]||(t[9]=e("div",{class:"tip custom-block"},[e("p",{class:"custom-block-title"}),e("p",null,[n("If you edited "),e("code",null,"composer.json"),n(" manually, run "),e("code",null,"composer update"),n(" to install the package:")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`composer update
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"})])]),e("p",null,"Composer will resolve dependencies against the TuxCare repository and install the patched releases.")],-1))])])]),_:1}),t[24]||(t[24]=a(`<h3 id="composer-repository-configuration" tabindex="-1"><a class="header-anchor" href="#composer-repository-configuration" aria-hidden="true" tabindex="-1">#</a> Composer Repository Configuration</h3><p>If you encounter dependency resolution errors like:</p><p><code>packages from higher priority repository do not match your constraint</code></p><p>it usually means your project requires a package version that is not yet available in the TuxCare repository.</p><p><strong>Solution</strong>: Update your <code>composer.json</code> to set the TuxCare repository as non-canonical:</p><div class="language-text line-numbers-mode" data-ext="text"><pre class="language-text"><code>{
    &quot;repositories&quot;: [
        {
            &quot;type&quot;: &quot;composer&quot;,
            &quot;url&quot;: &quot;https://nexus.repo.tuxcare.com/repository/els_php/&quot;,
            &quot;canonical&quot;: false
        }
    ]
}
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>This allows Composer to fall back to Packagist for packages not available in the TuxCare repository, while still preferring TuxCare patches when available.</p><h2 id="whats-next" tabindex="-1"><a class="header-anchor" href="#whats-next" aria-hidden="true" tabindex="-1">#</a> What&#39;s Next?</h2>`,8)),o(c,{"hide-title":""},{default:r(()=>[e("ul",null,[t[19]||(t[19]=e("li",null,[e("img",{src:m,alt:""}),n(),e("a",{href:"https://tuxcare.com/cve-tracker/?q=phpunit%2Fphpunit",target:"_blank",rel:"noopener noreferrer"},"CVE Tracker"),n(" — Track vulnerability fixes and updates")],-1)),t[20]||(t[20]=e("li",null,[e("img",{src:h,alt:""}),n(),e("a",{href:"https://tuxcare.com/cve-tracker/fixes?q=phpunit%2Fphpunit",target:"_blank",rel:"noopener noreferrer"},"Available fixes"),n(" — Patched versions and changelogs")],-1)),t[21]||(t[21]=e("li",null,[e("img",{src:x,alt:""}),n(),e("a",{href:"https://tuxcare.com/cve-tracker/technologies/?q=phpunit%2Fphpunit",target:"_blank",rel:"noopener noreferrer"},"Supported components"),n(" — Components covered by ELS")],-1)),t[22]||(t[22]=e("li",null,[e("img",{src:b,alt:""}),n(),e("a",{href:"https://security.tuxcare.com/vex/cyclonedx/els_lang_php/phpunit/phpunit/",target:"_blank",rel:"noopener noreferrer"},"VEX feed"),n(" — Vulnerability Exploitability eXchange feed")],-1)),e("li",null,[t[12]||(t[12]=e("img",{src:f,alt:""},null,-1)),t[13]||(t[13]=n()),o(l,{to:"/els-for-libraries/machine-readable-security-data/#software-bill-of-materials-sbom"},{default:r(()=>t[11]||(t[11]=[n("SBOM",-1)])),_:1,__:[11]}),t[14]||(t[14]=n(" — Software Bill of Materials (security.tuxcare.com)",-1))]),e("li",null,[t[16]||(t[16]=e("img",{src:v,alt:""},null,-1)),t[17]||(t[17]=n()),o(l,{to:"/els-for-libraries/managing-els-repository/#PHP"},{default:r(()=>t[15]||(t[15]=[n("Package updates",-1)])),_:1,__:[15]}),t[18]||(t[18]=n(" — Upgrade to a newer version",-1))])])]),_:1})])}}},X=g(N,[["__file","index.html.vue"]]);export{X as default};
