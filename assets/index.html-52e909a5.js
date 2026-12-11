import{_ as b}from"./eye-bd28630a.js";import{_ as x}from"./bolt-90ed8319.js";import{_ as g}from"./clipboard-notes-eeeedcf5.js";import{_ as f}from"./shield-alert-226df5e9.js";import{_ as h}from"./wrench-730959f9.js";import{_ as v}from"./shield-2656a8d0.js";import{_ as q}from"./book-alt-75ff9588.js";import{_,W as l,n as C,p as y,a9 as i,H as o,w as s,t as e,y as r}from"./framework-a8c560b9.js";const j={id:"add-your-tuxcare-credentials"},D={id:"register-the-tuxcare-repository"},k={id:"install-the-package"},L=`{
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
}`,T=`composer config repositories.tuxcare '{"type":"composer","url":"https://nexus.repo.tuxcare.com/repository/els_php/","options":{"http":{"verify":true}}}' --json`,I=`{
    "require": {
        "drupal/core": "9.5.11-p6+tuxcare"
    }
}`,P=`{
    "require": {
        "drupal/access_code": "7.1.1-p1+tuxcare"
    }
}`,w=`{
    "require": {
        "drupal/bootstrap_site_alert": "7.1.6-p1+tuxcare"
    }
}`,E=`{
    "require": {
        "drupal/coffee": "7.2.3-p1+tuxcare"
    }
}`,R=`{
    "require": {
        "drupal/colorbox": "7.2.19-p1+tuxcare"
    }
}`,F=`{
    "require": {
        "drupal/commerce_paybox": "7.1.5-p1+tuxcare"
    }
}`,A=`{
    "require": {
        "drupal/facebook_pixel": "7.1.1-p1+tuxcare"
    }
}`,N=`{
    "require": {
        "drupal/filefield_paths": "7.1.2-p1+tuxcare"
    }
}`,B=`{
    "require": {
        "drupal/flag": "7.3.9-p1+tuxcare"
    }
}`,W=`{
    "require": {
        "drupal/form_builder": "7.1.22-p1+tuxcare"
    }
}`,V=`{
    "require": {
        "drupal/gdpr": "7.1.0-p1+tuxcare"
    }
}`,M=`{
    "require": {
        "drupal/i18n": "7.1.35-p1+tuxcare"
    }
}`,O=`{
    "require": {
        "drupal/link": "7.1.13-p1+tuxcare"
    }
}`,U=`{
    "require": {
        "drupal/openid_connect": "7.1.3-p1+tuxcare"
    }
}`,G=`{
    "require": {
        "drupal/protected_pages": "7.2.4-p1+tuxcare"
    }
}`,H=`{
    "require": {
        "drupal/shs": "7.1.10-p1+tuxcare"
    }
}`,X=`{
    "require": {
        "drupal/spamspan": "7.1.4-p1+tuxcare"
    }
}`,z=`{
    "require": {
        "drupal/term_reference_tree": "7.1.11-p1+tuxcare"
    }
}`,Y=`{
    "require": {
        "drupal/tfa_basic": "7.1.2-p1+tuxcare"
    }
}`,$=`{
    "require": {
        "drupal/webform_multifile": "7.1.6-p1+tuxcare"
    }
}`,J={__name:"index.html",setup(K){return(Q,t)=>{const u=l("ELSPrerequisites"),a=l("CodeTabs"),p=l("TableTabs"),c=l("ELSSteps"),d=l("WhatsNext"),n=l("RouterLink"),m=l("RelatedPages");return C(),y("div",null,[t[24]||(t[24]=i('<h1 id="drupal" tabindex="-1"><a class="header-anchor" href="#drupal" aria-hidden="true" tabindex="-1">#</a> Drupal</h1><div class="page-last-updated">Last updated: <time datetime="2026-12-08">December 8, 2026</time></div><p>Endless Lifecycle Support (ELS) for Drupal from TuxCare provides security fixes for Drupal core and contributed modules that have reached their end-of-life. With ELS, you can continue running your applications without vulnerability concerns, even after official support has ended.</p><h2 id="supported-versions" tabindex="-1"><a class="header-anchor" href="#supported-versions" aria-hidden="true" tabindex="-1">#</a> Supported Versions</h2><ul><li><strong>Drupal</strong> (<code>drupal/core</code>) 8.9.20, 9.5.11, 10.5.12, 10.6.17</li><li><strong>Drupal Access Code</strong> (<code>drupal/access_code</code>) 7.1.1</li><li><strong>Drupal Bootstrap Site Alert</strong> (<code>drupal/bootstrap_site_alert</code>) 7.1.6</li><li><strong>Drupal Coffee</strong> (<code>drupal/coffee</code>) 7.2.3</li><li><strong>Drupal Colorbox</strong> (<code>drupal/colorbox</code>) 2.1.2, 7.2.19</li><li><strong>Drupal Commerce Paybox</strong> (<code>drupal/commerce_paybox</code>) 7.1.5</li><li><strong>Drupal Facebook Pixel</strong> (<code>drupal/facebook_pixel</code>) 7.1.1</li><li><strong>Drupal File (Field) Paths</strong> (<code>drupal/filefield_paths</code>) 7.1.2</li><li><strong>Drupal Flag</strong> (<code>drupal/flag</code>) 7.3.9</li><li><strong>Drupal Form Builder</strong> (<code>drupal/form_builder</code>) 7.1.22</li><li><strong>Drupal GDPR</strong> (<code>drupal/gdpr</code>) 3.0.0, 3.1.0, 7.1.0</li><li><strong>Drupal Internationalization</strong> (<code>drupal/i18n</code>) 7.1.35</li><li><strong>Drupal Link</strong> (<code>drupal/link</code>) 7.1.13</li><li><strong>Drupal OpenID Connect</strong> (<code>drupal/openid_connect</code>) 7.1.3</li><li><strong>Drupal Protected Pages</strong> (<code>drupal/protected_pages</code>) 7.2.4</li><li><strong>Drupal Simple Hierarchical Select</strong> (<code>drupal/shs</code>) 7.1.10</li><li><strong>Drupal SpamSpan</strong> (<code>drupal/spamspan</code>) 3.2.0, 7.1.4</li><li><strong>Drupal Taxonomy Term Reference Tree</strong> (<code>drupal/term_reference_tree</code>) 7.1.11</li><li><strong>Drupal TFA Basic</strong> (<code>drupal/tfa_basic</code>) 7.1.2</li><li><strong>Drupal Webform Multiple File Upload</strong> (<code>drupal/webform_multifile</code>) 7.1.6</li></ul><p>Other versions upon request.</p><h2 id="installation" tabindex="-1"><a class="header-anchor" href="#installation" aria-hidden="true" tabindex="-1">#</a> Installation</h2>',7)),o(u,null,{default:s(()=>t[0]||(t[0]=[e("ul",null,[e("li",null,[r("Nexus repository access credentials (username and password) — contact "),e("a",{href:"mailto:sales@tuxcare.com"},"sales@tuxcare.com")]),e("li",null,[r("To browse available artifacts, visit TuxCare "),e("a",{href:"https://nexus.repo.tuxcare.com/#browse/browse:els_php",target:"_blank",rel:"noopener noreferrer"},"Nexus"),r(" and click Sign in in the top right corner. You may need to refresh the page after logging in.")])],-1)])),_:1,__:[0]}),o(c,null,{default:s(()=>[e("ol",null,[t[10]||(t[10]=e("li",{id:"locate-the-authjson-file"},[e("p",null,[r("Locate the "),e("code",null,"auth.json"),r(" file")]),e("p",null,[r("Composer reads credentials from a per-user "),e("code",null,"auth.json"),r(". Create or edit the file at:")]),e("ul",null,[e("li",{id:"linuxmacos"},[e("p",null,[e("strong",null,"Linux/macOS"),r(":")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`~/.composer/auth.json
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"})])])]),e("li",{id:"windows"},[e("p",null,[e("strong",null,"Windows"),r(":")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`%APPDATA%\\Composer\\auth.json
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"})])])])])],-1)),e("li",j,[t[1]||(t[1]=e("p",null,"Add your TuxCare credentials",-1)),t[2]||(t[2]=e("p",null,[r("Use either the Composer CLI or edit "),e("code",null,"auth.json"),r(" directly to add credentials for "),e("code",null,"nexus.repo.tuxcare.com"),r(":")],-1)),o(a,{tabs:[{title:"Composer CLI",content:"composer config --global --auth http-basic.nexus.repo.tuxcare.com USERNAME PASSWORD"},{title:"auth.json",content:L}]},null,8,["tabs"]),t[3]||(t[3]=e("p",null,[r("Replace "),e("code",null,"USERNAME"),r(" and "),e("code",null,"PASSWORD"),r(" with your TuxCare credentials (see "),e("a",{href:"#prerequisites"},"Prerequisites"),r(" above).")],-1))]),e("li",D,[t[4]||(t[4]=e("p",null,"Register the TuxCare repository",-1)),t[5]||(t[5]=e("p",null,[r("Add the "),e("code",null,"els_php"),r(" Composer repository either via CLI or by editing "),e("code",null,"composer.json"),r(":")],-1)),o(a,{tabs:[{title:"Composer CLI",content:T},{title:"composer.json",content:S}]},null,8,["tabs"])]),e("li",k,[t[6]||(t[6]=e("p",null,"Install the package",-1)),t[7]||(t[7]=e("p",null,"Select your package, then install the TuxCare-maintained release that matches your project:",-1)),o(p,{label:"Choose package: "},{Drupal_Core:s(()=>[o(a,{tabs:[{title:"Composer CLI",content:"composer require drupal/core:9.5.11-p6+tuxcare"},{title:"composer.json",content:I}]},null,8,["tabs"])]),Drupal_Access_Code:s(()=>[o(a,{tabs:[{title:"Composer CLI",content:"composer require drupal/access_code:7.1.1-p1+tuxcare"},{title:"composer.json",content:P}]},null,8,["tabs"])]),Drupal_Bootstrap_Site_Alert:s(()=>[o(a,{tabs:[{title:"Composer CLI",content:"composer require drupal/bootstrap_site_alert:7.1.6-p1+tuxcare"},{title:"composer.json",content:w}]},null,8,["tabs"])]),Drupal_Coffee:s(()=>[o(a,{tabs:[{title:"Composer CLI",content:"composer require drupal/coffee:7.2.3-p1+tuxcare"},{title:"composer.json",content:E}]},null,8,["tabs"])]),Drupal_Colorbox:s(()=>[o(a,{tabs:[{title:"Composer CLI",content:"composer require drupal/colorbox:7.2.19-p1+tuxcare"},{title:"composer.json",content:R}]},null,8,["tabs"])]),Drupal_Commerce_Paybox:s(()=>[o(a,{tabs:[{title:"Composer CLI",content:"composer require drupal/commerce_paybox:7.1.5-p1+tuxcare"},{title:"composer.json",content:F}]},null,8,["tabs"])]),Drupal_Facebook_Pixel:s(()=>[o(a,{tabs:[{title:"Composer CLI",content:"composer require drupal/facebook_pixel:7.1.1-p1+tuxcare"},{title:"composer.json",content:A}]},null,8,["tabs"])]),Drupal_File_Field_Paths:s(()=>[o(a,{tabs:[{title:"Composer CLI",content:"composer require drupal/filefield_paths:7.1.2-p1+tuxcare"},{title:"composer.json",content:N}]},null,8,["tabs"])]),Drupal_Flag:s(()=>[o(a,{tabs:[{title:"Composer CLI",content:"composer require drupal/flag:7.3.9-p1+tuxcare"},{title:"composer.json",content:B}]},null,8,["tabs"])]),Drupal_Form_Builder:s(()=>[o(a,{tabs:[{title:"Composer CLI",content:"composer require drupal/form_builder:7.1.22-p1+tuxcare"},{title:"composer.json",content:W}]},null,8,["tabs"])]),Drupal_GDPR:s(()=>[o(a,{tabs:[{title:"Composer CLI",content:"composer require drupal/gdpr:7.1.0-p1+tuxcare"},{title:"composer.json",content:V}]},null,8,["tabs"])]),Drupal_Internationalization:s(()=>[o(a,{tabs:[{title:"Composer CLI",content:"composer require drupal/i18n:7.1.35-p1+tuxcare"},{title:"composer.json",content:M}]},null,8,["tabs"])]),Drupal_Link:s(()=>[o(a,{tabs:[{title:"Composer CLI",content:"composer require drupal/link:7.1.13-p1+tuxcare"},{title:"composer.json",content:O}]},null,8,["tabs"])]),Drupal_OpenID_Connect:s(()=>[o(a,{tabs:[{title:"Composer CLI",content:"composer require drupal/openid_connect:7.1.3-p1+tuxcare"},{title:"composer.json",content:U}]},null,8,["tabs"])]),Drupal_Protected_Pages:s(()=>[o(a,{tabs:[{title:"Composer CLI",content:"composer require drupal/protected_pages:7.2.4-p1+tuxcare"},{title:"composer.json",content:G}]},null,8,["tabs"])]),Drupal_Simple_Hierarchical_Select:s(()=>[o(a,{tabs:[{title:"Composer CLI",content:"composer require drupal/shs:7.1.10-p1+tuxcare"},{title:"composer.json",content:H}]},null,8,["tabs"])]),Drupal_SpamSpan:s(()=>[o(a,{tabs:[{title:"Composer CLI",content:"composer require drupal/spamspan:7.1.4-p1+tuxcare"},{title:"composer.json",content:X}]},null,8,["tabs"])]),Drupal_Taxonomy_Term_Reference_Tree:s(()=>[o(a,{tabs:[{title:"Composer CLI",content:"composer require drupal/term_reference_tree:7.1.11-p1+tuxcare"},{title:"composer.json",content:z}]},null,8,["tabs"])]),Drupal_TFA_Basic:s(()=>[o(a,{tabs:[{title:"Composer CLI",content:"composer require drupal/tfa_basic:7.1.2-p1+tuxcare"},{title:"composer.json",content:Y}]},null,8,["tabs"])]),Drupal_Webform_Multiple_File_Upload:s(()=>[o(a,{tabs:[{title:"Composer CLI",content:"composer require drupal/webform_multifile:7.1.6-p1+tuxcare"},{title:"composer.json",content:$}]},null,8,["tabs"])]),_:1}),t[8]||(t[8]=e("p",null,[e("strong",null,"Check the exact version listed in your TuxCare Nexus account to ensure you receive the most recent patched release.")],-1)),t[9]||(t[9]=e("div",{class:"tip custom-block"},[e("p",{class:"custom-block-title"}),e("p",null,[r("If you edited "),e("code",null,"composer.json"),r(" manually, run "),e("code",null,"composer update"),r(" to install the package:")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`composer update
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"})])]),e("p",null,"Composer will resolve dependencies against the TuxCare repository and install the patched releases.")],-1))])])]),_:1}),t[25]||(t[25]=i(`<h3 id="composer-repository-configuration" tabindex="-1"><a class="header-anchor" href="#composer-repository-configuration" aria-hidden="true" tabindex="-1">#</a> Composer Repository Configuration</h3><p>If you encounter dependency resolution errors like:</p><p><code>packages from higher priority repository do not match your constraint</code></p><p>it usually means your project requires a package version that is not yet available in the TuxCare repository.</p><p><strong>Solution</strong>: Update your <code>composer.json</code> to set the TuxCare repository as non-canonical:</p><div class="language-text line-numbers-mode" data-ext="text"><pre class="language-text"><code>{
    &quot;repositories&quot;: [
        {
            &quot;type&quot;: &quot;composer&quot;,
            &quot;url&quot;: &quot;https://nexus.repo.tuxcare.com/repository/els_php/&quot;,
            &quot;canonical&quot;: false
        }
    ]
}
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>This allows Composer to fall back to Packagist for packages not available in the TuxCare repository, while still preferring TuxCare patches when available.</p><h2 id="customer-instructions" tabindex="-1"><a class="header-anchor" href="#customer-instructions" aria-hidden="true" tabindex="-1">#</a> Customer Instructions</h2><h3 id="for-legacy-project-customers" tabindex="-1"><a class="header-anchor" href="#for-legacy-project-customers" aria-hidden="true" tabindex="-1">#</a> For Legacy-Project Customers</h3><p>No special steps are needed. The <code>^9.5</code> range matches <code>9.5.11-p6+tuxcare</code> directly:</p><div class="language-text line-numbers-mode" data-ext="text"><pre class="language-text"><code>{
    &quot;repositories&quot;: [
        {&quot;type&quot;: &quot;composer&quot;, &quot;url&quot;: &quot;https://nexus.repo.tuxcare.com/repository/els_php/&quot;},
        {&quot;type&quot;: &quot;composer&quot;, &quot;url&quot;: &quot;https://packages.drupal.org/8&quot;}
    ]
}
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>Then run:</p><div class="language-text line-numbers-mode" data-ext="text"><pre class="language-text"><code>composer update drupal/core --with-all-dependencies
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div></div></div><h3 id="for-recommended-project-customers-needs-an-alias" tabindex="-1"><a class="header-anchor" href="#for-recommended-project-customers-needs-an-alias" aria-hidden="true" tabindex="-1">#</a> For Recommended-Project Customers (Needs an Alias)</h3><p>Because <code>drupal/core-recommended:9.5.11</code> requires exactly <code>drupal/core:9.5.11</code>, customers need a Composer inline alias to tell Composer that <code>9.5.11-p6+tuxcare</code> should be treated as <code>9.5.11</code>:</p><div class="language-text line-numbers-mode" data-ext="text"><pre class="language-text"><code>{
    &quot;repositories&quot;: [
        {&quot;type&quot;: &quot;composer&quot;, &quot;url&quot;: &quot;https://nexus.repo.tuxcare.com/repository/els_php/&quot;},
        {&quot;type&quot;: &quot;composer&quot;, &quot;url&quot;: &quot;https://packages.drupal.org/8&quot;}
    ],
    &quot;require&quot;: {
        &quot;drupal/core&quot;: &quot;9.5.11-p6+tuxcare as 9.5.11&quot;,
        &quot;drupal/core-recommended&quot;: &quot;^9.5&quot;
    }
}
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>Then run:</p><div class="language-text line-numbers-mode" data-ext="text"><pre class="language-text"><code>composer update &quot;drupal/core-*&quot; drupal/core --with-all-dependencies
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div></div></div><p>The <code>&quot;9.5.11-p6+tuxcare as 9.5.11&quot;</code> alias is the key — it tells Composer to install the Satis version but pretend it&#39;s <code>9.5.11</code> for dependency resolution, satisfying <code>core-recommended</code>&#39;s exact version constraint.</p><h2 id="whats-next" tabindex="-1"><a class="header-anchor" href="#whats-next" aria-hidden="true" tabindex="-1">#</a> What&#39;s Next?</h2>`,20)),o(d,{"hide-title":""},{default:s(()=>t[11]||(t[11]=[e("ul",null,[e("li",null,[e("img",{src:b,alt:""}),r(),e("a",{href:"https://tuxcare.com/cve-tracker/?q=drupal%2Fcore",target:"_blank",rel:"noopener noreferrer"},"CVE Tracker"),r(" — Track vulnerability fixes and updates")]),e("li",null,[e("img",{src:x,alt:""}),r(),e("a",{href:"https://tuxcare.com/cve-tracker/fixes?q=drupal%2Fcore",target:"_blank",rel:"noopener noreferrer"},"Available fixes"),r(" — Patched versions and changelogs")]),e("li",null,[e("img",{src:g,alt:""}),r(),e("a",{href:"https://tuxcare.com/cve-tracker/technologies/?q=drupal%2Fcore",target:"_blank",rel:"noopener noreferrer"},"Supported components"),r(" — Full list of product parts covered by ELS")]),e("li",null,[e("img",{src:f,alt:""}),r(),e("a",{href:"https://security.tuxcare.com/vex/cyclonedx/els_lang_php/drupal/",target:"_blank",rel:"noopener noreferrer"},"VEX feed"),r(" — Vulnerability Exploitability eXchange feed")])],-1)])),_:1,__:[11]}),t[26]||(t[26]=e("h2",{id:"related-pages",tabindex:"-1"},[e("a",{class:"header-anchor",href:"#related-pages","aria-hidden":"true",tabindex:"-1"},"#"),r(" Related Pages")],-1)),o(m,null,{default:s(()=>[e("ul",null,[e("li",null,[t[13]||(t[13]=e("img",{src:h,alt:""},null,-1)),t[14]||(t[14]=r()),o(n,{to:"/els-for-libraries/managing-els-repository/#PHP"},{default:s(()=>t[12]||(t[12]=[r("Managing the ELS Repository",-1)])),_:1,__:[12]}),t[15]||(t[15]=r(" — Upgrade a Composer package to a newer TuxCare release",-1))]),e("li",null,[t[17]||(t[17]=e("img",{src:v,alt:""},null,-1)),t[18]||(t[18]=r()),o(n,{to:"/els-for-libraries/machine-readable-security-data/"},{default:s(()=>t[16]||(t[16]=[r("Machine-Readable Security Data",-1)])),_:1,__:[16]}),t[19]||(t[19]=r(" — SBOM, VEX and GPG signature verification",-1))]),e("li",null,[t[21]||(t[21]=e("img",{src:q,alt:""},null,-1)),t[22]||(t[22]=r()),o(n,{to:"/els-for-libraries/"},{default:s(()=>t[20]||(t[20]=[r("ELS for Language Ecosystems",-1)])),_:1,__:[20]}),t[23]||(t[23]=r(" — Every ecosystem, package and version covered by ELS",-1))])])]),_:1})])}}},ne=_(J,[["__file","index.html.vue"]]);export{ne as default};
