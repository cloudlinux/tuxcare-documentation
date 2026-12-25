import{_ as x}from"./eye-bd28630a.js";import{_ as v}from"./bolt-90ed8319.js";import{_ as h}from"./box-440bf211.js";import{_ as b}from"./shield-alert-226df5e9.js";import{_ as g}from"./wrench-730959f9.js";import{_ as f}from"./shield-2656a8d0.js";import{_ as y}from"./book-alt-75ff9588.js";import{_ as C,W as l,n as L,p as _,a9 as i,H as r,w as n,t as e,y as o}from"./framework-a8c560b9.js";const k={id:"add-your-tuxcare-credentials"},S={id:"register-the-tuxcare-repository"},q={id:"install-laravel-components"},w=`{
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
}`,I=`composer config repositories.tuxcare '{"type":"composer","url":"https://nexus.repo.tuxcare.com/repository/els_php/","options":{"http":{"verify":true}}}' --json`,T=`{
    "require": {
        "laravel/framework": "10.48.28-p2+tuxcare"
    }
}`,E=`{
    "require": {
        "illuminate/view": "5.4.36-p1+tuxcare"
    }
}`,N=`{
    "require": {
        "illuminate/database": "5.4.36-p2+tuxcare"
    }
}`,P=`{
    "require": {
        "illuminate/http": "v5.8.36-p1+tuxcare"
    }
}`,R=`{
    "require": {
        "illuminate/session": "v5.8.36-p1+tuxcare"
    }
}`,A=`{
    "require": {
        "laravel/slack-notification-channel": "v1.0.3-p2+tuxcare"
    }
}`,V=`{
    "require": {
        "laravel/nexmo-notification-channel": "v1.0.1-p2+tuxcare"
    }
}`,D={__name:"index.html",setup(W){return(M,t)=>{const u=l("ELSPrerequisites"),a=l("CodeTabs"),p=l("TableTabs"),d=l("ELSSteps"),c=l("WhatsNext"),s=l("RouterLink"),m=l("RelatedPages");return L(),_("div",null,[t[24]||(t[24]=i('<h1 id="laravel" tabindex="-1"><a class="header-anchor" href="#laravel" aria-hidden="true" tabindex="-1">#</a> Laravel</h1><div class="page-last-updated">Last updated: <time datetime="2026-12-08">December 8, 2026</time></div><p>Endless Lifecycle Support (ELS) for Laravel from TuxCare provides security fixes for Laravel framework versions that have reached their end-of-life. With ELS, you can continue running your Laravel applications without vulnerability concerns, even after official support has ended.</p><h2 id="supported-versions" tabindex="-1"><a class="header-anchor" href="#supported-versions" aria-hidden="true" tabindex="-1">#</a> Supported Versions</h2><ul><li><strong>Laravel</strong> 5.4.36, 5.5.50, 5.6.40, 5.7.29, 5.8.38, 6.20.45, 7.30.7, 8.12.0, 8.12.1, 8.12.2, 8.12.3, 8.83.29, 9.52.21, 10.48.28, 10.48.29, 10.50.2, 11.44.0, 11.51.0, 12.58.0</li><li><strong>Illuminate View</strong> 5.4.36</li><li><strong>Illuminate Database</strong> 5.4.36</li><li><strong>Illuminate Http</strong> 5.8.36</li><li><strong>Illuminate Session</strong> 5.8.36</li><li><strong>Laravel Slack Notification Channel</strong> 1.0.3</li><li><strong>Laravel Nexmo Notification Channel</strong> 1.0.1</li></ul><p>Other versions upon request.</p><h2 id="installation" tabindex="-1"><a class="header-anchor" href="#installation" aria-hidden="true" tabindex="-1">#</a> Installation</h2>',7)),r(u,null,{default:n(()=>t[0]||(t[0]=[e("ul",null,[e("li",null,[o("Nexus repository access credentials (username and password) — contact "),e("a",{href:"mailto:sales@tuxcare.com"},"sales@tuxcare.com")]),e("li",null,[o("To browse available artifacts, visit TuxCare "),e("a",{href:"https://nexus.repo.tuxcare.com/#browse/browse:els_php",target:"_blank",rel:"noopener noreferrer"},"Nexus"),o(" and click Sign in in the top right corner. You may need to refresh the page after logging in.")])],-1)])),_:1,__:[0]}),r(d,null,{default:n(()=>[e("ol",null,[t[10]||(t[10]=e("li",{id:"locate-the-authjson-file"},[e("p",null,[o("Locate the "),e("code",null,"auth.json"),o(" file")]),e("p",null,[o("Composer reads credentials from a per-user "),e("code",null,"auth.json"),o(". Create or edit the file at:")]),e("ul",null,[e("li",{id:"linuxmacos"},[e("p",null,[e("strong",null,"Linux/macOS"),o(":")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`~/.composer/auth.json
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"})])])]),e("li",{id:"windows"},[e("p",null,[e("strong",null,"Windows"),o(":")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`%APPDATA%\\Composer\\auth.json
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"})])])])])],-1)),e("li",k,[t[1]||(t[1]=e("p",null,"Add your TuxCare credentials",-1)),t[2]||(t[2]=e("p",null,[o("Use either the Composer CLI or edit "),e("code",null,"auth.json"),o(" directly to add credentials for "),e("code",null,"nexus.repo.tuxcare.com"),o(":")],-1)),r(a,{tabs:[{title:"Composer CLI",content:"composer config --global --auth http-basic.nexus.repo.tuxcare.com USERNAME PASSWORD"},{title:"auth.json",content:w}]},null,8,["tabs"]),t[3]||(t[3]=e("p",null,[o("Replace "),e("code",null,"USERNAME"),o(" and "),e("code",null,"PASSWORD"),o(" with your TuxCare credentials (see "),e("a",{href:"#prerequisites"},"Prerequisites"),o(" above).")],-1))]),e("li",S,[t[4]||(t[4]=e("p",null,"Register the TuxCare repository",-1)),t[5]||(t[5]=e("p",null,[o("Add the "),e("code",null,"els_php"),o(" Composer repository either via CLI or by editing "),e("code",null,"composer.json"),o(":")],-1)),r(a,{tabs:[{title:"Composer CLI",content:I},{title:"composer.json",content:j}]},null,8,["tabs"])]),e("li",q,[t[6]||(t[6]=e("p",null,"Install Laravel components",-1)),t[7]||(t[7]=e("p",null,"Install the TuxCare-maintained Laravel or Illuminate release that matches your project:",-1)),r(p,{label:"Choose package: "},{Laravel:n(()=>[r(a,{tabs:[{title:"Composer CLI",content:"composer require laravel/framework:10.48.28-p2+tuxcare"},{title:"composer.json",content:T}]},null,8,["tabs"])]),Illuminate_View:n(()=>[r(a,{tabs:[{title:"Composer CLI",content:"composer require illuminate/view:5.4.36-p1+tuxcare"},{title:"composer.json",content:E}]},null,8,["tabs"])]),Illuminate_Database:n(()=>[r(a,{tabs:[{title:"Composer CLI",content:"composer require illuminate/database:5.4.36-p2+tuxcare"},{title:"composer.json",content:N}]},null,8,["tabs"])]),Illuminate_Http:n(()=>[r(a,{tabs:[{title:"Composer CLI",content:"composer require illuminate/http:v5.8.36-p1+tuxcare"},{title:"composer.json",content:P}]},null,8,["tabs"])]),Illuminate_Session:n(()=>[r(a,{tabs:[{title:"Composer CLI",content:"composer require illuminate/session:v5.8.36-p1+tuxcare"},{title:"composer.json",content:R}]},null,8,["tabs"])]),Laravel_Slack_Notification_Channel:n(()=>[r(a,{tabs:[{title:"Composer CLI",content:"composer require laravel/slack-notification-channel:v1.0.3-p2+tuxcare"},{title:"composer.json",content:A}]},null,8,["tabs"])]),Laravel_Nexmo_Notification_Channel:n(()=>[r(a,{tabs:[{title:"Composer CLI",content:"composer require laravel/nexmo-notification-channel:v1.0.1-p2+tuxcare"},{title:"composer.json",content:V}]},null,8,["tabs"])]),_:1}),t[8]||(t[8]=e("p",null,[e("strong",null,"Check the exact version listed in your TuxCare Nexus account to ensure you receive the most recent patched release.")],-1)),t[9]||(t[9]=e("div",{class:"tip custom-block"},[e("p",{class:"custom-block-title"}),e("p",null,[o("If you edited "),e("code",null,"composer.json"),o(" manually, run "),e("code",null,"composer update"),o(" to install the package:")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`composer update
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"})])]),e("p",null,"Composer will resolve dependencies against the TuxCare repository and install the patched releases.")],-1))])])]),_:1}),t[25]||(t[25]=i(`<h3 id="composer-repository-configuration" tabindex="-1"><a class="header-anchor" href="#composer-repository-configuration" aria-hidden="true" tabindex="-1">#</a> Composer Repository Configuration</h3><p>If you encounter dependency resolution errors like:</p><p><code>packages from higher priority repository do not match your constraint</code></p><p>it usually means your project requires a package version that is not yet available in the TuxCare repository.</p><p><strong>Solution</strong>: Update your <code>composer.json</code> to set the TuxCare repository as non-canonical:</p><div class="language-text line-numbers-mode" data-ext="text"><pre class="language-text"><code>{
    &quot;repositories&quot;: [
        {
            &quot;type&quot;: &quot;composer&quot;,
            &quot;url&quot;: &quot;https://nexus.repo.tuxcare.com/repository/els_php/&quot;,
            &quot;canonical&quot;: false
        }
    ]
}
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>This allows Composer to fall back to Packagist for packages not available in the TuxCare repository, while still preferring TuxCare patches when available.</p><h2 id="whats-next" tabindex="-1"><a class="header-anchor" href="#whats-next" aria-hidden="true" tabindex="-1">#</a> What&#39;s Next?</h2>`,8)),r(c,{"hide-title":""},{default:n(()=>t[11]||(t[11]=[e("ul",null,[e("li",null,[e("img",{src:x,alt:""}),o(),e("a",{href:"https://tuxcare.com/cve-tracker/?product=Laravel",target:"_blank",rel:"noopener noreferrer"},"CVE Tracker"),o(" — Track vulnerability fixes and updates")]),e("li",null,[e("img",{src:v,alt:""}),o(),e("a",{href:"https://tuxcare.com/cve-tracker/fixes?product=Laravel",target:"_blank",rel:"noopener noreferrer"},"Available fixes"),o(" — Patched versions and changelogs")]),e("li",null,[e("img",{src:h,alt:""}),o(),e("a",{href:"https://tuxcare.com/cve-tracker/technologies/?q=Laravel&ecosystem=php",target:"_blank",rel:"noopener noreferrer"},"Supported components"),o(" — Components covered by ELS")]),e("li",null,[e("img",{src:b,alt:""}),o(),e("a",{href:"https://security.tuxcare.com/vex/cyclonedx/els_lang_php/laravel/",target:"_blank",rel:"noopener noreferrer"},"VEX feed"),o(" — Vulnerability Exploitability eXchange feed")])],-1)])),_:1,__:[11]}),t[26]||(t[26]=e("h2",{id:"related-pages",tabindex:"-1"},[e("a",{class:"header-anchor",href:"#related-pages","aria-hidden":"true",tabindex:"-1"},"#"),o(" Related Pages")],-1)),r(m,null,{default:n(()=>[e("ul",null,[e("li",null,[t[13]||(t[13]=e("img",{src:g,alt:""},null,-1)),t[14]||(t[14]=o()),r(s,{to:"/els-for-libraries/managing-els-repository/#PHP"},{default:n(()=>t[12]||(t[12]=[o("Managing the ELS Repository",-1)])),_:1,__:[12]}),t[15]||(t[15]=o(" — Upgrade a Composer package to a newer TuxCare release",-1))]),e("li",null,[t[17]||(t[17]=e("img",{src:f,alt:""},null,-1)),t[18]||(t[18]=o()),r(s,{to:"/els-for-libraries/machine-readable-security-data/"},{default:n(()=>t[16]||(t[16]=[o("Machine-Readable Security Data",-1)])),_:1,__:[16]}),t[19]||(t[19]=o(" — SBOM, VEX and GPG signature verification",-1))]),e("li",null,[t[21]||(t[21]=e("img",{src:y,alt:""},null,-1)),t[22]||(t[22]=o()),r(s,{to:"/els-for-libraries/"},{default:n(()=>t[20]||(t[20]=[o("ELS for Language Ecosystems",-1)])),_:1,__:[20]}),t[23]||(t[23]=o(" — Every ecosystem, package and version covered by ELS",-1))])])]),_:1})])}}},z=C(D,[["__file","index.html.vue"]]);export{z as default};
