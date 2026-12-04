import{_ as m}from"./eye-bd28630a.js";import{_ as p}from"./shield-2656a8d0.js";import{_ as v}from"./clipboard-notes-eeeedcf5.js";import{_ as b}from"./shield-alert-226df5e9.js";import{_ as x}from"./unlock-alt-12fd40c9.js";import{_ as g}from"./bolt-90ed8319.js";import{_ as h,W as i,n as f,p as y,a9 as j,H as a,w as s,y as l,t as e}from"./framework-a8c560b9.js";const k={},L={id:"update-dependencies"},T={id:"option-1-manual-update"};function w(S,n){const t=i("ELSBadge"),d=i("ELSPrerequisites"),o=i("TableTabs"),u=i("ELSSteps"),r=i("RouterLink"),c=i("WhatsNext");return f(),y("div",null,[n[35]||(n[35]=j('<h1 id="lodash" tabindex="-1"><a class="header-anchor" href="#lodash" aria-hidden="true" tabindex="-1">#</a> Lodash</h1><div class="page-last-updated">Last updated: <time datetime="2026-12-02">December 2, 2026</time></div><p>Endless Lifecycle Support (ELS) for Lodash from TuxCare provides security fixes for Lodash versions that have reached their end of life. With ELS, you can continue running Lodash applications without vulnerability concerns, even after official support has ended.</p><h2 id="supported-versions" tabindex="-1"><a class="header-anchor" href="#supported-versions" aria-hidden="true" tabindex="-1">#</a> Supported Versions</h2><ul><li>Lodash 1.3.1, 2.3.0, 2.4.2, 3.2.0, 3.10.1, 4.5.0, 4.12.0, 4.17.4, 4.17.5, 4.17.11, 4.17.15, 4.17.19, 4.17.21, 4.17.23, 4.18.1</li></ul><h2 id="installation" tabindex="-1"><a class="header-anchor" href="#installation" aria-hidden="true" tabindex="-1">#</a> Installation</h2>',6)),a(t,{heading:""},{default:s(()=>n[0]||(n[0]=[l("Docker compatible",-1)])),_:1,__:[0]}),n[36]||(n[36]=e("div",{class:"tip custom-block"},[e("p",{class:"custom-block-title"},"Have a SecureChain token?"),e("p",null,[l("Follow the "),e("a",{href:"https://sc.tuxcare.cloud/guide/start",target:"_blank",rel:"noopener noreferrer"},"SecureChain installation instructions"),l(" instead. The steps below work only with an ELS token.")])],-1)),a(d,null,{default:s(()=>n[1]||(n[1]=[e("ul",null,[e("li",null,[e("strong",null,"npm"),l(" package manager installed")]),e("li",null,[l("TuxCare registry token — contact "),e("a",{href:"mailto:sales@tuxcare.com"},"sales@tuxcare.com")]),e("li",null,[l("To browse available artifacts, visit TuxCare "),e("a",{href:"https://nexus.repo.tuxcare.com/#browse/browse:els_js",target:"_blank",rel:"noopener noreferrer"},"Nexus"),l(" and click Sign in in the top right corner. You may need to refresh the page after logging in.")])],-1)])),_:1,__:[1]}),a(u,null,{default:s(()=>[e("ol",null,[n[19]||(n[19]=e("li",{id:"create-or-update-the-npmrc-file"},[e("p",null,[e("strong",null,"Create or update the .npmrc file")]),e("p",null,[l("Navigate to the root directory of your Lodash project and create a "),e("code",null,".npmrc"),l(" file or update it if it already exists.")]),e("p",null,[e("strong",null,"Example:")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`my-lodash-project/
├── node_modules/
├── package.json
├── .npmrc         ⚠️ ← Create it here
└── package-lock.json
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])])],-1)),n[20]||(n[20]=e("li",{id:"configure-the-npm-registry"},[e("p",null,[e("strong",null,"Configure the npm registry")]),e("p",null,[l("Use an editor of your choice (e.g., VS Code) to add the following registry address lines to the "),e("code",null,".npmrc"),l(" file:")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`registry=https://registry.npmjs.org/
@els-js:registry=https://nexus.repo.tuxcare.com/repository/els_js/
//nexus.repo.tuxcare.com/repository/els_js/:_auth=\${TOKEN}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])]),e("div",{class:"warning custom-block"},[e("p",{class:"custom-block-title"}),e("p",null,[l("Replace "),e("code",null,"${TOKEN}"),l(" with the token you received from "),e("a",{href:"mailto:sales@tuxcare.com"},"sales@tuxcare.com"),l(".")])])],-1)),e("li",L,[n[17]||(n[17]=e("p",null,[e("strong",null,"Update dependencies")],-1)),n[18]||(n[18]=e("p",null,[l("Update your "),e("code",null,"package.json"),l(" file to replace Lodash dependencies with TuxCare-maintained packages. You can do this in two ways:")],-1)),e("ul",null,[e("li",T,[n[14]||(n[14]=e("p",null,[e("strong",null,"Option 1: Manual update")],-1)),n[15]||(n[15]=e("p",null,[l("Manually update your "),e("code",null,"package.json"),l(" file by replacing your Lodash dependencies with the TuxCare packages. This method gives you full control over which packages to update.")],-1)),a(o,{label:"Choose Lodash version: "},{"Lodash_1.3.1":s(()=>n[2]||(n[2]=[e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`"dependencies": {
  "lodash": "npm:@els-js/lodash@>=1.3.1-tuxcare.1"
},
"overrides": {
  "lodash@1.3.1": "npm:@els-js/lodash@>=1.3.1-tuxcare.1"
}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])],-1)])),"Lodash_2.4.2":s(()=>n[3]||(n[3]=[e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`"dependencies": {
  "lodash": "npm:@els-js/lodash@>=2.4.2-tuxcare.1"
},
"overrides": {
  "lodash@2.4.2": "npm:@els-js/lodash@>=2.4.2-tuxcare.1"
}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])],-1)])),"Lodash_3.2.0":s(()=>n[4]||(n[4]=[e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`"dependencies": {
  "lodash": "npm:@els-js/lodash@>=3.2.0-tuxcare.1"
},
"overrides": {
  "lodash@3.2.0": "npm:@els-js/lodash@>=3.2.0-tuxcare.1"
}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])],-1)])),"Lodash_3.10.1":s(()=>n[5]||(n[5]=[e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`"dependencies": {
  "lodash": "npm:@els-js/lodash@>=3.10.1-tuxcare.1"
},
"overrides": {
  "lodash@3.10.1": "npm:@els-js/lodash@>=3.10.1-tuxcare.1"
}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])],-1)])),"Lodash_4.5.0":s(()=>n[6]||(n[6]=[e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`"dependencies": {
  "lodash": "npm:@els-js/lodash@>=4.5.0-tuxcare.1"
},
"overrides": {
  "lodash@4.5.0": "npm:@els-js/lodash@>=4.5.0-tuxcare.1"
}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])],-1)])),"Lodash_4.17.4":s(()=>n[7]||(n[7]=[e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`"dependencies": {
  "lodash": "npm:@els-js/lodash@>=4.17.4-tuxcare.1"
},
"overrides": {
  "lodash@4.17.4": "npm:@els-js/lodash@>=4.17.4-tuxcare.1"
}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])],-1)])),"Lodash_4.17.5":s(()=>n[8]||(n[8]=[e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`"dependencies": {
  "lodash": "npm:@els-js/lodash@>=4.17.5-tuxcare.1"
},
"overrides": {
  "lodash@4.17.5": "npm:@els-js/lodash@>=4.17.5-tuxcare.1"
}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])],-1)])),"Lodash_4.17.11":s(()=>n[9]||(n[9]=[e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`"dependencies": {
  "lodash": "npm:@els-js/lodash@>=4.17.11-tuxcare.1"
},
"overrides": {
  "lodash@4.17.11": "npm:@els-js/lodash@>=4.17.11-tuxcare.1"
}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])],-1)])),"Lodash_4.17.15":s(()=>n[10]||(n[10]=[e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`"dependencies": {
  "lodash": "npm:@els-js/lodash@>=4.17.15-tuxcare.1"
},
"overrides": {
  "lodash@4.17.15": "npm:@els-js/lodash@>=4.17.15-tuxcare.1"
}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])],-1)])),"Lodash_4.17.19":s(()=>n[11]||(n[11]=[e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`"dependencies": {
  "lodash": "npm:@els-js/lodash@>=4.17.19-tuxcare.1"
},
"overrides": {
  "lodash@4.17.19": "npm:@els-js/lodash@>=4.17.19-tuxcare.1"
}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])],-1)])),"Lodash_4.17.21":s(()=>n[12]||(n[12]=[e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`"dependencies": {
  "lodash": "npm:@els-js/lodash@>=4.17.21-tuxcare.1"
},
"overrides": {
  "lodash@4.17.21": "npm:@els-js/lodash@>=4.17.21-tuxcare.1"
}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])],-1)])),"Lodash_4.18.1":s(()=>n[13]||(n[13]=[e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`"dependencies": {
  "lodash": "npm:@els-js/lodash@>=4.18.1-tuxcare.1"
},
"overrides": {
  "lodash@4.18.1": "npm:@els-js/lodash@>=4.18.1-tuxcare.1"
}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])],-1)])),_:1})]),n[16]||(n[16]=e("li",{id:"option-2-tuxcare-patcher-automated"},[e("p",null,[e("strong",null,"Option 2: TuxCare Patcher (Automated)")]),e("p",null,[l("Install the Patcher globally and run it. The TuxCare Patcher automatically detects the Lodash version in your "),e("code",null,"package.json"),l(" and updates your "),e("code",null,"dependencies"),l(" and "),e("code",null,"overrides"),l(" to use the corresponding TuxCare "),e("code",null,"@els-js/*"),l(" packages.")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`npm install -g @els-js/tuxcare-patcher --userconfig ./.npmrc
tuxcare-patch-js
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"})])]),e("p",null,[l("The patcher will update your "),e("code",null,"package.json"),l(", for example, from:")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`"dependencies": {
  "lodash": "^4.17.19"
}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])]),e("p",null,"to:"),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`"dependencies": {
  "lodash": "npm:@els-js/lodash@>=4.17.19-tuxcare.1"
},
"overrides": {
  "lodash@4.17.19": "npm:@els-js/lodash@>=4.17.19-tuxcare.1"
}
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"}),e("div",{class:"line-number"})])])],-1))])]),n[21]||(n[21]=e("li",{id:"refresh-the-project-dependencies"},[e("p",null,[e("strong",null,"Refresh the project dependencies")]),e("p",null,[l("Remove "),e("code",null,"node_modules"),l(", "),e("code",null,"package-lock.json"),l(", and clear the npm cache:")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`rm -rf node_modules package-lock.json && npm cache clean --force
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"})])]),e("p",null,"Install dependencies:"),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`npm install
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"})])]),e("p",null,[l("The token for the TuxCare repository is automatically picked up from your "),e("code",null,".npmrc"),l(" file.")])],-1)),n[22]||(n[22]=e("li",{id:"verify-the-setup"},[e("p",null,[e("strong",null,"Verify the setup")]),e("p",null,"Use npm to list the project's dependencies and confirm that npm resolves TuxCare packages correctly:"),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`npm list
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"})])]),e("p",null,[l("After reviewing the dependencies, run your application to ensure everything works correctly. The "),e("code",null,"npm"),l(" tool identifies and resolves dependencies from the TuxCare ELS for Lodash repository.")])],-1))])]),_:1}),n[37]||(n[37]=e("h2",{id:"whats-next",tabindex:"-1"},[e("a",{class:"header-anchor",href:"#whats-next","aria-hidden":"true",tabindex:"-1"},"#"),l(" What's Next?")],-1)),a(c,{"hide-title":""},{default:s(()=>[e("ul",null,[n[31]||(n[31]=e("li",null,[e("img",{src:m,alt:""}),l(),e("a",{href:"https://tuxcare.com/cve-tracker/?product=Lodash",target:"_blank",rel:"noopener noreferrer"},"CVE Tracker"),l(" — Track vulnerability fixes and updates")],-1)),n[32]||(n[32]=e("li",null,[e("img",{src:p,alt:""}),l(),e("a",{href:"https://tuxcare.com/cve-tracker/fixes?product=Lodash",target:"_blank",rel:"noopener noreferrer"},"Available fixes"),l(" — Patched versions and changelogs")],-1)),n[33]||(n[33]=e("li",null,[e("img",{src:v,alt:""}),l(),e("a",{href:"https://tuxcare.com/cve-tracker/technologies/?package=lodash&ecosystem=javascript",target:"_blank",rel:"noopener noreferrer"},"Supported components"),l(" — Full list of product parts covered by ELS")],-1)),n[34]||(n[34]=e("li",null,[e("img",{src:b,alt:""}),l(),e("a",{href:"https://security.tuxcare.com/vex/cyclonedx/els_lang_javascript/lodash/",target:"_blank",rel:"noopener noreferrer"},"VEX feed"),l(" — Vulnerability Exploitability eXchange feed")],-1)),e("li",null,[n[24]||(n[24]=e("img",{src:x,alt:""},null,-1)),n[25]||(n[25]=l()),a(r,{to:"/els-for-libraries/machine-readable-security-data/#software-bill-of-materials-sbom"},{default:s(()=>n[23]||(n[23]=[l("SBOM",-1)])),_:1,__:[23]}),n[26]||(n[26]=l(" — Software Bill of Materials (security.tuxcare.com)",-1))]),e("li",null,[n[28]||(n[28]=e("img",{src:g,alt:""},null,-1)),n[29]||(n[29]=l()),a(r,{to:"/els-for-libraries/managing-els-repository/#JavaScript"},{default:s(()=>n[27]||(n[27]=[l("Package updates",-1)])),_:1,__:[27]}),n[30]||(n[30]=l(" — Update an installed package to a newer TuxCare release",-1))])])]),_:1})])}const O=h(k,[["render",w],["__file","index.html.vue"]]);export{O as default};
