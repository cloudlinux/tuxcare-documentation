import{_ as g}from"./eye-bd28630a.js";import{_ as i}from"./shield-2656a8d0.js";import{_ as x}from"./clipboard-notes-eeeedcf5.js";import{_ as f}from"./shield-alert-226df5e9.js";import{_ as b}from"./wrench-730959f9.js";import{_ as v}from"./book-alt-75ff9588.js";import{_ as y,W as l,n as h,p as _,a9 as C,H as n,w as a,t as e,y as r}from"./framework-a8c560b9.js";const S={class:"tip custom-block"},w={id:"configure-credentials"},E={id:"add-the-tuxcare-repository"},k={id:"update-dependencies"},T={id:"verify-and-build"},M=`<?xml version="1.0" encoding="UTF-8"?>
<settings xmlns="http://maven.apache.org/SETTINGS/1.1.0">
  <servers>
    <server>
      <id>tuxcare-registry</id>
      <username>USERNAME</username>
      <password>PASSWORD</password>
    </server>
  </servers>
</settings>`,A=`tuxcare_registry_url=https://nexus.repo.tuxcare.com/repository/els_java/
tuxcare_registry_user=USERNAME
tuxcare_registry_password=PASSWORD`,I=`<repositories>
  <repository>
    <id>tuxcare-registry</id>
    <url>https://nexus.repo.tuxcare.com/repository/els_java/</url>
  </repository>
</repositories>`,L=`repositories {
  maven {
    url = uri(providers.gradleProperty("tuxcare_registry_url").get())
    credentials {
      username = providers.gradleProperty("tuxcare_registry_user").get()
      password = providers.gradleProperty("tuxcare_registry_password").get()
    }
    authentication { basic(BasicAuthentication) }
  }
  mavenCentral()
}`,G=`<dependencyManagement>
    <dependencies>
        <dependency>
            <groupId>org.apache.cxf</groupId>
            <artifactId>cxf-bom</artifactId>
            <version>3.5.9-tuxcare.2</version>
            <type>pom</type>
            <scope>import</scope>
        </dependency>
    </dependencies>
</dependencyManagement>

<dependencies>
    <dependency>
        <groupId>org.apache.cxf</groupId>
        <artifactId>cxf-core</artifactId>
    </dependency>
</dependencies>`,R=`plugins {
    id 'java'
}

dependencyManagement {
    imports {
        mavenBom 'org.apache.cxf:cxf-bom:3.5.9-tuxcare.2'
    }
}

dependencies {
    implementation "org.apache.cxf:cxf-core"
}`,N=`<dependencyManagement>
    <dependencies>
        <dependency>
            <groupId>org.apache.cxf</groupId>
            <artifactId>cxf-bom</artifactId>
            <version>3.5.11-tuxcare.1</version>
            <type>pom</type>
            <scope>import</scope>
        </dependency>
    </dependencies>
</dependencyManagement>

<dependencies>
    <dependency>
        <groupId>org.apache.cxf</groupId>
        <artifactId>cxf-core</artifactId>
    </dependency>
</dependencies>`,F=`plugins {
    id 'java'
}

dependencyManagement {
    imports {
        mavenBom 'org.apache.cxf:cxf-bom:3.5.11-tuxcare.1'
    }
}

dependencies {
    implementation "org.apache.cxf:cxf-core"
}`,P={__name:"index.html",setup(X){return(j,t)=>{const d=l("ELSPrerequisites"),o=l("RouterLink"),s=l("CodeTabs"),u=l("TableTabs"),p=l("ELSSteps"),c=l("WhatsNext"),m=l("RelatedPages");return h(),_("div",null,[t[32]||(t[32]=C('<h1 id="apache-cxf" tabindex="-1"><a class="header-anchor" href="#apache-cxf" aria-hidden="true" tabindex="-1">#</a> Apache CXF</h1><div class="page-last-updated">Last updated: <time datetime="2026-12-30">December 30, 2026</time></div><p>TuxCare&#39;s Endless Lifecycle Support (ELS) for Apache CXF provides security patches and selected bug fixes that are integral to the stable operation of applications running on Apache CXF.</p><h2 id="supported-versions" tabindex="-1"><a class="header-anchor" href="#supported-versions" aria-hidden="true" tabindex="-1">#</a> Supported Versions</h2><ul><li>Apache CXF 2.7.18, 3.0.12, 3.2.1, 3.4.5, 3.4.10, 3.5.9, 3.5.11</li><li>cxf-xjc-utils 3.0.2, 3.0.5, 3.1.0, 3.3.0, 3.3.1, 3.3.2, 3.3.4, 4.0.0</li></ul><h2 id="installation" tabindex="-1"><a class="header-anchor" href="#installation" aria-hidden="true" tabindex="-1">#</a> Installation</h2>',6)),n(d,null,{default:a(()=>t[0]||(t[0]=[e("ul",null,[e("li",null,[e("strong",null,"Maven"),r(" or "),e("strong",null,"Gradle"),r(" build tool installed")]),e("li",null,[r("Nexus repository access credentials (username and password) — contact "),e("a",{href:"mailto:sales@tuxcare.com"},"sales@tuxcare.com")]),e("li",null,[r("To browse available artifacts, visit TuxCare "),e("a",{href:"https://nexus.repo.tuxcare.com/#browse/browse:els_java",target:"_blank",rel:"noopener noreferrer"},"Nexus"),r(" and click Sign in in the top right corner. You may need to refresh the page after logging in.")])],-1)])),_:1,__:[0]}),e("div",S,[t[4]||(t[4]=e("p",{class:"custom-block-title"},null,-1)),e("p",null,[t[2]||(t[2]=r("Optionally, you can consume ELS through your own repository manager instead of connecting to TuxCare directly. See ",-1)),n(o,{to:"/els-for-libraries/managing-els-repository/#consuming-els-through-your-own-repository-manager"},{default:a(()=>t[1]||(t[1]=[r("Consuming ELS through your own repository manager",-1)])),_:1,__:[1]}),t[3]||(t[3]=r(".",-1))])]),n(p,null,{default:a(()=>[e("ol",null,[t[18]||(t[18]=e("li",{id:"navigate-to-the-build-tool-directory"},[e("p",null,[e("strong",null,"Navigate to the build tool directory")]),e("ul",null,[e("li",{id:"windows"},"Windows")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`Maven: C:\\Users\\{username}\\.m2
Gradle: C:\\Users\\{username}\\.gradle
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"})])]),e("ul",null,[e("li",{id:"macos"},"macOS")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`Maven: /Users/{username}/.m2
Gradle: /Users/{username}/.gradle
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"})])]),e("ul",null,[e("li",{id:"linux"},"Linux")]),e("div",{class:"language-text line-numbers-mode","data-ext":"text"},[e("pre",{class:"language-text"},[e("code",null,`Maven: /home/{username}/.m2
Gradle: /home/{username}/.gradle
`)]),e("div",{class:"line-numbers","aria-hidden":"true"},[e("div",{class:"line-number"}),e("div",{class:"line-number"})])])],-1)),e("li",w,[t[5]||(t[5]=e("p",null,[e("strong",null,"Configure credentials")],-1)),t[6]||(t[6]=e("div",{class:"tip custom-block"},[e("p",{class:"custom-block-title"}),e("p",null,[r("For Maven, you may choose any valid "),e("code",null,"<id>"),r(" value instead of "),e("code",null,"tuxcare-registry"),r(", but use the same value in both "),e("code",null,"settings.xml"),r(" and "),e("code",null,"pom.xml"),r(".")])],-1)),n(s,{tabs:[{title:"Maven (~/.m2/settings.xml)",content:M},{title:"Gradle (~/.gradle/gradle.properties)",content:A}]},null,8,["tabs"]),t[7]||(t[7]=e("p",null,[r("Replace "),e("code",null,"USERNAME"),r(" and "),e("code",null,"PASSWORD"),r(" with your TuxCare credentials (see "),e("a",{href:"#prerequisites"},"Prerequisites"),r(" above).")],-1))]),e("li",E,[t[8]||(t[8]=e("p",null,[e("strong",null,"Add the TuxCare repository")],-1)),t[9]||(t[9]=e("p",null,"Add the TuxCare Apache CXF repository and plugins to your build configuration.",-1)),n(s,{tabs:[{title:"Maven (pom.xml)",content:I},{title:"Gradle (build.gradle)",content:L}]},null,8,["tabs"]),t[10]||(t[10]=e("ul",null,[e("li",{id:"to-fully-switch-from-the-official-apache-cxf-repository-replace-it-with-the-tuxcare-repository"},"To fully switch from the official Apache CXF repository, replace it with the TuxCare repository."),e("li",{id:"to-keep-both-add-tuxcare-after-the-official-one"},"To keep both, add TuxCare after the official one.")],-1)),t[11]||(t[11]=e("div",{class:"tip custom-block"},[e("p",{class:"custom-block-title"}),e("p",null,[r("Example "),e("strong",null,[e("a",{href:"https://github.com/cloudlinux/securechain-java/tree/main/examples/maven",target:"_blank",rel:"noopener noreferrer"},"Maven")]),r(" and "),e("strong",null,[e("a",{href:"https://github.com/cloudlinux/securechain-java/tree/main/examples/gradle",target:"_blank",rel:"noopener noreferrer"},"Gradle")]),r(" projects are available on GitHub. Before running the examples, set the required environment variables.")])],-1))]),e("li",k,[t[12]||(t[12]=e("p",null,[e("strong",null,"Update dependencies")],-1)),t[13]||(t[13]=e("p",null,[r("Replace Apache CXF dependencies with TuxCare-maintained versions. You can find artifact versions on "),e("a",{href:"https://nexus.repo.tuxcare.com/#browse/browse:els_java",target:"_blank",rel:"noopener noreferrer"},"Nexus"),r(" — sign in with your TuxCare credentials.")],-1)),n(u,{label:"Choose a version: "},{"3.5.9":a(()=>[n(s,{tabs:[{title:"Maven (pom.xml)",content:G},{title:"Gradle (build.gradle)",content:R}]},null,8,["tabs"])]),"3.5.11":a(()=>[n(s,{tabs:[{title:"Maven (pom.xml)",content:N},{title:"Gradle (build.gradle)",content:F}]},null,8,["tabs"])]),_:1})]),e("li",T,[t[14]||(t[14]=e("p",null,[e("strong",null,"Verify and build")],-1)),t[15]||(t[15]=e("p",null,"Verify the setup:",-1)),n(s,{tabs:[{title:"Maven",content:"mvn dependency:tree -Dverbose"},{title:"Gradle",content:"./gradlew dependencies --configuration runtimeClasspath"}]}),t[16]||(t[16]=e("p",null,"Build the project:",-1)),n(s,{tabs:[{title:"Maven",content:"mvn clean install"},{title:"Gradle",content:"./gradlew build"}]}),t[17]||(t[17]=e("p",null,"The build tool identifies and resolves dependencies from the TuxCare ELS for Apache CXF repository.",-1))])])]),_:1}),t[33]||(t[33]=e("h2",{id:"whats-next",tabindex:"-1"},[e("a",{class:"header-anchor",href:"#whats-next","aria-hidden":"true",tabindex:"-1"},"#"),r(" What's Next?")],-1)),n(c,{"hide-title":""},{default:a(()=>t[19]||(t[19]=[e("ul",null,[e("li",null,[e("img",{src:g,alt:""}),r(),e("a",{href:"https://tuxcare.com/cve-tracker/?product=Apache+CXF",target:"_blank",rel:"noopener noreferrer"},"CVE Tracker"),r(" — Track vulnerability fixes and updates")]),e("li",null,[e("img",{src:i,alt:""}),r(),e("a",{href:"https://tuxcare.com/cve-tracker/fixes?product=Apache+CXF",target:"_blank",rel:"noopener noreferrer"},"Available fixes"),r(" — Patched versions and changelogs")]),e("li",null,[e("img",{src:x,alt:""}),r(),e("a",{href:"https://tuxcare.com/cve-tracker/technologies/?q=Apache+CXF",target:"_blank",rel:"noopener noreferrer"},"Supported components"),r(" — Full list of product parts covered by ELS")]),e("li",null,[e("img",{src:f,alt:""}),r(),e("a",{href:"https://security.tuxcare.com/vex/cyclonedx/els_lang_java/org.apache.cxf/",target:"_blank",rel:"noopener noreferrer"},"VEX feed"),r(" — Vulnerability Exploitability eXchange feed")])],-1)])),_:1,__:[19]}),t[34]||(t[34]=e("h2",{id:"related-pages",tabindex:"-1"},[e("a",{class:"header-anchor",href:"#related-pages","aria-hidden":"true",tabindex:"-1"},"#"),r(" Related Pages")],-1)),n(m,null,{default:a(()=>[e("ul",null,[e("li",null,[t[21]||(t[21]=e("img",{src:b,alt:""},null,-1)),t[22]||(t[22]=r()),n(o,{to:"/els-for-libraries/managing-els-repository/#java"},{default:a(()=>t[20]||(t[20]=[r("Managing the ELS Repository",-1)])),_:1,__:[20]}),t[23]||(t[23]=r(" — Update a Maven or Gradle version, and get source JARs",-1))]),e("li",null,[t[25]||(t[25]=e("img",{src:i,alt:""},null,-1)),t[26]||(t[26]=r()),n(o,{to:"/els-for-libraries/machine-readable-security-data/"},{default:a(()=>t[24]||(t[24]=[r("Machine-Readable Security Data",-1)])),_:1,__:[24]}),t[27]||(t[27]=r(" — SBOM, VEX and GPG signature verification",-1))]),e("li",null,[t[29]||(t[29]=e("img",{src:v,alt:""},null,-1)),t[30]||(t[30]=r()),n(o,{to:"/els-for-libraries/"},{default:a(()=>t[28]||(t[28]=[r("ELS for Language Ecosystems",-1)])),_:1,__:[28]}),t[31]||(t[31]=r(" — Every ecosystem, package and version covered by ELS",-1))])])]),_:1})])}}},H=y(P,[["__file","index.html.vue"]]);export{H as default};
