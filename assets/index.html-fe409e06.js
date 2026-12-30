import{_ as x}from"./eye-bd28630a.js";import{_ as i}from"./shield-2656a8d0.js";import{_ as v}from"./clipboard-notes-eeeedcf5.js";import{_ as b}from"./shield-alert-226df5e9.js";import{_ as g}from"./wrench-730959f9.js";import{_ as f}from"./book-alt-75ff9588.js";import{_ as j,W as a,n as h,p as y,a9 as k,H as t,w as l,y as s,t as e}from"./framework-a8c560b9.js";const w={},S={id:"update-dependencies"};function E(T,n){const u=a("ELSBadge"),d=a("ELSPrerequisites"),o=a("TableTabs"),m=a("ELSSteps"),c=a("WhatsNext"),r=a("RouterLink"),p=a("RelatedPages");return h(),y("div",null,[n[32]||(n[32]=k('<h1 id="nuxt" tabindex="-1"><a class="header-anchor" href="#nuxt" aria-hidden="true" tabindex="-1">#</a> Nuxt</h1><div class="page-last-updated">Last updated: <time datetime="2026-12-24">December 24, 2026</time></div><p>Endless Lifecycle Support (ELS) for Nuxt from TuxCare provides security fixes for Nuxt versions that have reached their end of life. With ELS, you can continue running Nuxt applications without vulnerability concerns, even after official support has ended.</p><h2 id="supported-versions" tabindex="-1"><a class="header-anchor" href="#supported-versions" aria-hidden="true" tabindex="-1">#</a> Supported Versions</h2><ul><li>Nuxt 0.10.7, 1.4.5, 2.18.1, 3.2.0, 3.12.3, 3.12.4, 3.19.3, 3.21.11, 4.0.3, 4.4.8, 4.5.2</li></ul><h2 id="installation" tabindex="-1"><a class="header-anchor" href="#installation" aria-hidden="true" tabindex="-1">#</a> Installation</h2>',6)),t(u,{heading:""},{default:l(()=>n[0]||(n[0]=[s("Docker compatible",-1)])),_:1,__:[0]}),n[33]||(n[33]=e("div",{class:"tip custom-block"},[e("p",{class:"custom-block-title"},"Have a SecureChain token?"),e("p",null,[s("Follow the "),e("a",{href:"https://sc.tuxcare.cloud/guide/registry",target:"_blank",rel:"noopener noreferrer"},"TuxCare registry guide"),s(" instead. The steps below work only with an ELS token.")])],-1)),t(d,null,{default:l(()=>n[1]||(n[1]=[e("ul",null,[e("li",null,[e("strong",null,"npm"),s(" package manager installed")]),e("li",null,[s("TuxCare registry token — contact "),e("a",{href:"mailto:sales@tuxcare.com"},"sales@tuxcare.com")]),e("li",null,[s("To browse available artifacts, visit TuxCare "),e("a",{href:"https://nexus.repo.tuxcare.com/#browse/browse:els_js",target:"_blank",rel:"noopener noreferrer"},"Nexus"),s(" and click Sign in in the top right corner. You may need to refresh the page after logging in.")])],-1)])),_:1,__:[1]}),t(m,null,{default:l(()=>[e("ol",null,[n[15]||(n[15]=e("li",{id:"create-or-update-the-npmrc-file"},[e("p",null,[e("strong",null,"Create or update the .npmrc file")]),e("p",null,[s("Navigate to the root directory of your Nuxt project and create a "),e("code",null,".npmrc"),s(" file or update it if it already exists.")]),e("p",null,[e("strong",null,"Example:")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`my-nuxt-project/
├── node_modules/
├── package.json
├── .npmrc         ⚠️ ← Create it here
└── package-lock.json
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])])],-1)),n[16]||(n[16]=e("li",{id:"configure-the-npm-registry"},[e("p",null,[e("strong",null,"Configure the npm registry")]),e("p",null,[s("Use an editor of your choice (e.g., VS Code) to add the following registry address lines to the "),e("code",null,".npmrc"),s(" file:")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`registry=https://registry.npmjs.org/
@els-js:registry=https://nexus.repo.tuxcare.com/repository/els_js/
//nexus.repo.tuxcare.com/repository/els_js/:_auth=\${TOKEN}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])]),e("div",{class:"warning custom-block"},[e("p",{class:"custom-block-title"}),e("p",null,[s("Replace "),e("code",null,"${TOKEN}"),s(" with the token you received from "),e("a",{href:"mailto:sales@tuxcare.com"},"sales@tuxcare.com"),s(".")])])],-1)),e("li",S,[n[13]||(n[13]=e("p",null,[e("strong",null,"Update dependencies")],-1)),n[14]||(n[14]=e("p",null,[s("Update your "),e("code",null,"package.json"),s(" file to add the following overrides for the TuxCare packages:")],-1)),t(o,{label:"Choose Nuxt version: "},{"nuxt_0.10.7":l(()=>n[2]||(n[2]=[e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`"overrides": {
  "ajv@4.11.8": "npm:@els-js/ajv@>=4.11.8-tuxcare.1",
  "ajv@6.14.0": "npm:@els-js/ajv@>=6.14.0-tuxcare.1",
  "color-string@0.3.0": "npm:@els-js/color-string@>=0.3.0-tuxcare.1",
  "deep-extend@0.4.2": "npm:@els-js/deep-extend@>=0.4.2-tuxcare.1",
  "is-svg@2.1.0": "npm:@els-js/is-svg@>=2.1.0-tuxcare.1",
  "js-yaml@3.7.0": "npm:@els-js/js-yaml@>=3.7.0-tuxcare.1",
  "mime@1.3.0": "npm:@els-js/mime@>=1.3.0-tuxcare.1",
  "postcss@5.2.18": "npm:@els-js/postcss@>=5.2.18-tuxcare.1",
  "serialize-javascript@1.9.1": "npm:@els-js/serialize-javascript@>=1.9.1-tuxcare.1",
  "ssri@5.3.0": "npm:@els-js/ssri@>=5.3.0-tuxcare.1",
  "webpack-dev-middleware@1.12.2": "npm:@els-js/webpack-dev-middleware@>=1.12.2-tuxcare.1",
  "webpack-dev-middleware@2.0.6": "npm:@els-js/webpack-dev-middleware@>=2.0.6-tuxcare.1",
  "ws@4.1.0": "npm:@els-js/ws@>=4.1.0-tuxcare.1",
  "yargs-parser@4.2.1": "npm:@els-js/yargs-parser@>=4.2.1-tuxcare.1"
}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])],-1)])),"nuxt_1.4.5":l(()=>n[3]||(n[3]=[e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`"dependencies": {
  "nuxt": "npm:@els-js/nuxt@>=1.4.5-tuxcare.1"
},
"overrides": {
  "nuxt@1.4.5": "npm:@els-js/nuxt@>=1.4.5-tuxcare.1"
}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])],-1)])),"nuxt_2.18.1":l(()=>n[4]||(n[4]=[e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`"overrides": {
  "braces@2.3.2": "npm:@els-js/braces@>=2.3.2-tuxcare.1",
  "braces@3.0.3": "npm:@els-js/braces@>=3.0.3-tuxcare.1",
  "cookie@0.3.1": "npm:@els-js/cookie@>=0.3.1-tuxcare.1",
  "devalue@2.0.1": "npm:@els-js/devalue@>=2.0.1-tuxcare.1",
  "ip@2.0.1": "npm:@els-js/ip@>=2.0.1-tuxcare.1",
  "lodash.template@4.5.0": "npm:@els-js/lodash.template@>=4.5.0-tuxcare.1",
  "parse-git-config@3.0.0": "npm:@els-js/parse-git-config@>=3.0.0-tuxcare.1",
  "postcss@7.0.39": "npm:@els-js/postcss@>=7.0.39-tuxcare.1",
  "tmp@0.0.33": "npm:@els-js/tmp@>=0.0.33-tuxcare.1",
  "vue@2.7.16": "npm:@els-js/vue@>=2.7.16-tuxcare.1",
  "vue-template-compiler@2.7.16": "npm:@els-js/vue-template-compiler@>=2.7.16-tuxcare.1"
}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])],-1)])),"nuxt_3.2.0":l(()=>n[5]||(n[5]=[e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`"dependencies": {
  "nuxt": "npm:@els-js/nuxt@>=3.2.0-tuxcare.1"
},
"overrides": {
  "nuxt@3.2.0": "npm:@els-js/nuxt@>=3.2.0-tuxcare.1"
}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])],-1)])),"nuxt_3.12.3":l(()=>n[6]||(n[6]=[e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`"dependencies": {
  "nuxt": "npm:@els-js/nuxt@>=3.12.3-tuxcare.1"
},
"overrides": {
  "nuxt@3.12.3": "npm:@els-js/nuxt@>=3.12.3-tuxcare.1"
}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])],-1)])),"nuxt_3.12.4":l(()=>n[7]||(n[7]=[e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`"dependencies": {
  "nuxt": "npm:@els-js/nuxt@>=3.12.4-tuxcare.1"
},
"overrides": {
  "nuxt@3.12.4": "npm:@els-js/nuxt@>=3.12.4-tuxcare.1"
}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])],-1)])),"nuxt_3.19.3":l(()=>n[8]||(n[8]=[e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`"dependencies": {
  "nuxt": "npm:@els-js/nuxt@>=3.19.3-tuxcare.1"
},
"overrides": {
  "nuxt@3.19.3": "npm:@els-js/nuxt@>=3.19.3-tuxcare.1"
}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])],-1)])),"nuxt_3.21.11":l(()=>n[9]||(n[9]=[e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`"dependencies": {
  "nuxt": "npm:@els-js/nuxt@>=3.21.11-tuxcare.1"
},
"overrides": {
  "nuxt@3.21.11": "npm:@els-js/nuxt@>=3.21.11-tuxcare.1"
}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])],-1)])),"nuxt_4.0.3":l(()=>n[10]||(n[10]=[e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`"dependencies": {
  "nuxt": "npm:@els-js/nuxt@>=4.0.3-tuxcare.1"
},
"overrides": {
  "nuxt@4.0.3": "npm:@els-js/nuxt@>=4.0.3-tuxcare.1"
}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])],-1)])),"nuxt_4.4.8":l(()=>n[11]||(n[11]=[e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`"dependencies": {
  "nuxt": "npm:@els-js/nuxt@>=4.4.8-tuxcare.1"
},
"overrides": {
  "nuxt@4.4.8": "npm:@els-js/nuxt@>=4.4.8-tuxcare.1"
}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])],-1)])),"nuxt_4.5.2":l(()=>n[12]||(n[12]=[e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`"dependencies": {
  "nuxt": "npm:@els-js/nuxt@>=4.5.2-tuxcare.1"
},
"overrides": {
  "nuxt@4.5.2": "npm:@els-js/nuxt@>=4.5.2-tuxcare.1"
}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])],-1)])),_:1})]),n[17]||(n[17]=e("li",{id:"refresh-the-project-dependencies"},[e("p",null,[e("strong",null,"Refresh the project dependencies")]),e("p",null,[s("Remove "),e("code",null,"node_modules"),s(", "),e("code",null,"package-lock.json"),s(", and clear the npm cache:")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`rm -rf node_modules package-lock.json && npm cache clean --force
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"})])]),e("p",null,"Install dependencies:"),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`npm install
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"})])]),e("p",null,[s("The token for the TuxCare repository is automatically picked up from your "),e("code",null,".npmrc"),s(" file.")])],-1)),n[18]||(n[18]=e("li",{id:"verify-the-setup"},[e("p",null,[e("strong",null,"Verify the setup")]),e("p",null,"Use npm to list the project's dependencies and confirm that npm resolves TuxCare packages correctly:"),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`npm list
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"})])]),e("p",null,[s("After reviewing the dependencies, run your application to ensure everything works correctly. The "),e("code",null,"npm"),s(" tool identifies and resolves dependencies from the TuxCare ELS for Nuxt repository.")])],-1))])]),_:1}),n[34]||(n[34]=e("h2",{id:"whats-next",tabindex:"-1"},[e("a",{class:"header-anchor",href:"#whats-next","aria-hidden":"true",tabindex:"-1"},"#"),s(" What's Next?")],-1)),t(c,{"hide-title":""},{default:l(()=>n[19]||(n[19]=[e("ul",null,[e("li",null,[e("img",{src:x,alt:""}),s(),e("a",{href:"https://tuxcare.com/cve-tracker/?q=nuxt",target:"_blank",rel:"noopener noreferrer"},"CVE Tracker"),s(" — Track vulnerability fixes and updates")]),e("li",null,[e("img",{src:i,alt:""}),s(),e("a",{href:"https://tuxcare.com/cve-tracker/fixes?q=nuxt",target:"_blank",rel:"noopener noreferrer"},"Available fixes"),s(" — Patched versions and changelogs")]),e("li",null,[e("img",{src:v,alt:""}),s(),e("a",{href:"https://tuxcare.com/cve-tracker/technologies/?package=nuxt&ecosystem=javascript",target:"_blank",rel:"noopener noreferrer"},"Supported components"),s(" — Full list of product parts covered by ELS")]),e("li",null,[e("img",{src:b,alt:""}),s(),e("a",{href:"https://security.tuxcare.com/vex/cyclonedx/els_lang_javascript/nuxt/",target:"_blank",rel:"noopener noreferrer"},"VEX feed"),s(" — Vulnerability Exploitability eXchange feed")])],-1)])),_:1,__:[19]}),n[35]||(n[35]=e("h2",{id:"related-pages",tabindex:"-1"},[e("a",{class:"header-anchor",href:"#related-pages","aria-hidden":"true",tabindex:"-1"},"#"),s(" Related Pages")],-1)),t(p,null,{default:l(()=>[e("ul",null,[e("li",null,[n[21]||(n[21]=e("img",{src:g,alt:""},null,-1)),n[22]||(n[22]=s()),t(r,{to:"/els-for-libraries/managing-els-repository/#JavaScript"},{default:l(()=>n[20]||(n[20]=[s("Managing the ELS Repository",-1)])),_:1,__:[20]}),n[23]||(n[23]=s(" — Reinstall an npm package at a newer TuxCare release",-1))]),e("li",null,[n[25]||(n[25]=e("img",{src:i,alt:""},null,-1)),n[26]||(n[26]=s()),t(r,{to:"/els-for-libraries/machine-readable-security-data/"},{default:l(()=>n[24]||(n[24]=[s("Machine-Readable Security Data",-1)])),_:1,__:[24]}),n[27]||(n[27]=s(" — SBOM, VEX and GPG signature verification",-1))]),e("li",null,[n[29]||(n[29]=e("img",{src:f,alt:""},null,-1)),n[30]||(n[30]=s()),t(r,{to:"/els-for-libraries/"},{default:l(()=>n[28]||(n[28]=[s("ELS for Language Ecosystems",-1)])),_:1,__:[28]}),n[31]||(n[31]=s(" — Every ecosystem, package and version covered by ELS",-1))])])]),_:1})])}const B=j(w,[["render",E],["__file","index.html.vue"]]);export{B as default};
