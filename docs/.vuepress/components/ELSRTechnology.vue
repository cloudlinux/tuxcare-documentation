<template>
  <div class="heading text-center">
    <h2>Supported Runtimes for ELS</h2>
  </div>

  <div class="sp-sorting runtimes-sorting">
    <div class="sp-sort-head">
      <ul>
        <li class="echo">Runtimes</li>
        <li class="echo">Versions</li>
      </ul>
    </div>

    <div class="runtimes-sorting-d">
      <a
        v-for="(runtime, index) in runtimes"
        :key="index"
        :href="runtime.link || undefined"
        :class="['item', { clickable: runtime.link }]"
      >
        <span class="item-l">
          <img :src="runtime.icon" alt="" aria-hidden="true" />
          {{ runtime.name }}
        </span>
        <span class="item-r">
          <span>{{ runtime.versions }}</span>
          <sup v-if="runtime.footnoteSymbol" class="c-red">{{ runtime.footnoteSymbol }}</sup>
          <span v-if="runtime.footnote" class="footnote">
            <sup>{{ runtime.footnoteSymbol }}</sup> {{ runtime.footnote }}
          </span>
        </span>
        <span v-if="runtime.link" class="item-arrow" aria-hidden="true">&rarr;</span>
      </a>
    </div>
  </div>

  <div class="txc-logos-list">
    <div class="heading text-center">
      <h3>We Keep Your Runtimes Secure on Enterprise Linux, Windows, <br>Debian-Based, and Alpine Linux Operating Systems</h3>
    </div>

    <div class="list">
      <ul>
        <li v-for="(os, index) in operatingSystems" :key="index">
          <a v-if="os.link" :href="os.link">
            <span class="thumb"><img :src="os.icon" alt="" aria-hidden="true" /></span>
            <span class="name" v-html="os.name"></span>
          </a>
          <template v-else>
            <span class="thumb"><img :src="os.icon" alt="" aria-hidden="true" /></span>
            <span class="name" v-html="os.name"></span>
          </template>
        </li>
      </ul>
    </div>
  </div>

</template>

<script setup>
const runtimes = [
  {
    name: ".NET",
    versions: "1.1 | 2.0 | 2.2 | 6 | 8 | 10",
    link: "./dotnet/",
    icon: "/images/csharp.webp",
  },
  {
    name: "Node.js",
    versions: "10 | 12 | 14 | 16 | 17 | 18 | 19 | 20 | 22 | 23 | 24 | 26",
    link: "./nodejs/",
    icon: "/images/javascript.webp",
  },
  {
    name: "OpenJDK",
    versions: "7 | 8 | 11 | 17",
    link: "./openjdk/",
    icon: "/images/java.webp",
  },
  {
    name: "PHP",
    versions: "5.2 | 5.3 | 5.4 | 5.5 | 5.6 | 7.0 | 7.1 | 7.2 | 7.3 | 7.4 | 8.0 | 8.1 | 8.2 | 8.3 | 8.4 | 8.5",
    link: "./php/",
    icon: "/images/php.webp",
  },
  {
    name: "Python",
    versions: "2.7 | 3.6 | 3.7 | 3.8 | 3.9 | 3.10 | 3.11 | 3.12 | 3.13 | 3.14",
    link: "./python/",
    icon: "/images/python.webp",
  },
  {
    name: "Ruby",
    versions: "2.6 | 2.7 | 3.0 | 3.1 | 3.2 | 3.3 | 3.4 | 3.5 | 4.0",
    link: "./ruby/",
    icon: "/images/ruby.webp",
  },
];

const operatingSystems = [
  {
    name: "Red Hat<br>Enterprise Linux",
    icon: "/images/redhat.webp",
  },
  {
    name: "CentOS",
    icon: "/images/centos.webp",
  },
  {
    name: "CentOS Stream",
    icon: "/images/centos-stream.webp",
  },
  {
    name: "AlmaLinux",
    icon: "/images/almalinux.webp",
  },
  {
    name: "Rocky Linux",
    icon: "/images/rocky.webp",
  },
  {
    name: "Oracle Linux",
    icon: "/images/Oracle-Linux.webp",
  },
  {
    name: "CloudLinux",
    icon: "/images/cloudlinux.webp",
  },
  {
    name: "Amazon Linux",
    icon: "/images/amazon-linux.webp",
  },
  {
    name: "Debian",
    icon: "/images/debian.webp",
  },
  {
    name: "Ubuntu",
    icon: "/images/Ubuntu.webp",
  },
  {
    name: "Alpine Linux",
    icon: "/images/alpine-linux.webp",
  },
  {
    name: "Windows",
    icon: "/images/windows.webp",
  },
];
</script>

<style scoped>
.heading.text-center {
  text-align: center;
  margin-bottom: 1.5rem;
}

.sp-sorting.runtimes-sorting {
  border-radius: 23px;
  border: 3px solid #D9EDFF;
  box-shadow: 0px 4px 58px 0px rgba(53, 156, 243, 0.15);
  padding: 1.5rem;
  background-color: #fff;
}

.sp-sort-head ul {
  display: flex;
  list-style: none;
  padding: 0.5rem;
  margin: 0 0 1rem 0;
  font-weight: bold;
  font-size: 1rem;
  border-bottom: 2px solid #F48243;
}

.sp-sort-head li.echo {
  flex: 1;
  text-align: left;
  padding-left: 0.5rem;
}

.sp-sort-head li.echo:first-child {
  flex: 0 0 40%;
}

.sp-sort-head li.echo:last-child {
  flex: 1;
}

.runtimes-sorting-d {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.runtimes-sorting-d .item {
  display: flex;
  padding: 0.75rem 0.5rem;
  border-bottom: 1px solid #eee;
  align-items: center;
  border-radius: 6px;
  transition: all 0.2s ease;
  text-decoration: none;
  color: inherit;
}

.runtimes-sorting-d .item.clickable {
  cursor: pointer;
}

.runtimes-sorting-d .item.clickable:hover,
.runtimes-sorting-d .item.clickable:focus-visible {
  background-color: #FEF6F2;
  box-shadow: 0 2px 8px rgba(244, 130, 67, 0.1);
}

.runtimes-sorting-d .item.clickable:hover .item-l,
.runtimes-sorting-d .item.clickable:hover .item-r,
.runtimes-sorting-d .item.clickable:focus-visible .item-l,
.runtimes-sorting-d .item.clickable:focus-visible .item-r {
  color: #B34F12;
}

.runtimes-sorting-d .item.clickable:hover .item-arrow,
.runtimes-sorting-d .item.clickable:focus-visible .item-arrow {
  opacity: 1;
  transform: translateX(0);
  color: #B34F12;
}

.runtimes-sorting-d .item:last-child {
  border-bottom: none;
}

.runtimes-sorting-d .item-l {
  flex: 0 0 40%;
  min-width: 0;
  overflow-wrap: anywhere;
  display: flex;
  align-items: center;
  font-weight: 500;
  color: #1b1f27;
  transition: color 0.2s ease;
}

.runtimes-sorting-d .item-l img {
  flex-shrink: 0;
  height: 24px;
  width: 24px;
  margin-right: 0.75rem;
  object-fit: contain;
}

.runtimes-sorting-d .item-r {
  flex: 1;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.25rem;
}

.runtimes-sorting-d .item-r span {
  line-height: 1.4;
}

.runtimes-sorting-d .item-arrow {
  font-size: 1.1rem;
  opacity: 0;
  transform: translateX(-4px);
  transition: all 0.2s ease;
  color: #5c6370;
  flex-shrink: 0;
  margin-left: 0.5rem;
}

.c-red {
  color: #dc3545;
  margin-left: 0.25rem;
}

.footnote {
  display: block;
  width: 100%;
  font-size: 0.85rem;
  color: #666;
  margin-top: 0.25rem;
  font-style: italic;
}

.txc-logos-list {
  margin-top: 3rem;
}

.txc-logos-list .list ul {
  display: grid;
  grid-template-columns: repeat(4, minmax(150px, 200px));
  gap: 1.5rem;
  list-style: none;
  padding: 0;
  margin: 0;
  justify-content: center;
}

.txc-logos-list .list li {
  display: flex;
  /* Align to the start of the grid cell, not the centre: the cells are
     equal width but the logo + label content is not, so centring each
     item leaves the columns out of line from one row to the next. */
  justify-content: flex-start;
  align-items: center;
}

.txc-logos-list .list li a {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  text-decoration: none;
  color: inherit;
  transition: transform 0.2s ease;
}

.txc-logos-list .list li a:hover,
.txc-logos-list .list li a:focus-visible {
  transform: translateY(-5px);
}

.txc-logos-list .thumb {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  margin-bottom: 0.75rem;
}

.txc-logos-list .thumb img {
  /* Cap at the natural size of the other logos (~55px) so a higher
     resolution source, such as centos-stream.webp, does not render larger. */
  max-width: 55px;
  max-height: 55px;
  object-fit: contain;
}

.txc-logos-list .name {
  font-size: 0.95rem;
  font-weight: 500;
  line-height: 1.3;
  color: #333;
}

@media (max-width: 768px) {
  .txc-logos-list .list ul {
    grid-template-columns: repeat(2, minmax(120px, 150px));
    gap: 1rem;
    justify-content: center;
  }
  
  .txc-logos-list .thumb {
    width: 60px;
    height: 60px;
  }
  
  .heading.heading-with-sub h2 {
    font-size: 1.5rem;
  }
}

@media (max-width: 480px) {
  .runtimes-sorting-d .item {
    flex-wrap: wrap;
  }

  .runtimes-sorting-d .item-l {
    flex: 1 1 100%;
    margin-bottom: 0.25rem;
  }

  .runtimes-sorting-d .item-r {
    flex: 1 1 0;
    min-width: 0;
    padding-left: calc(24px + 0.75rem);
  }
}
</style>



