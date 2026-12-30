<template>
  <div class="heading text-center">
    <h2>Supported Applications for ELS</h2>
    <p>If something's missing or you have questions, contact <a href="mailto:sales@tuxcare.com">sales@tuxcare.com</a>.</p>
  </div>

  <div class="sp-sorting apps-sorting">
    <div class="sp-sort-head">
      <ul>
        <li class="head-app">Application</li>
        <li class="head-ver">Versions</li>
      </ul>
    </div>

    <div class="apps-sorting-d">
      <a
        v-for="(app, index) in applications"
        :key="index"
        :href="app.link || undefined"
        :class="['item', { clickable: app.link }]"
      >
        <span class="item-l">
          <img :src="app.icon" alt="" aria-hidden="true" />
          {{ app.name }}
        </span>
        <span class="item-r">{{ app.versions }}</span>
        <span v-if="app.link" class="item-arrow" aria-hidden="true">&rarr;</span>
      </a>
    </div>
  </div>
</template>

<script setup>
const applications = [
  {
    name: "Apache Hadoop",
    versions: "2.3.0 | 2.5.1 | 2.6.0 | 2.6.1 | 2.6.4 | 2.6.5 | 2.7.1 | 2.7.2 | 2.7.3 | 2.7.4 | 2.7.6 | 2.8.5 | 2.10.0",
    link: "./apache-hadoop/",
    icon: "/images/hadoop.webp",
  },
  {
    name: "Apache Hive",
    versions: "2.3.9 | 3.1.3",
    link: "./apache-hive/",
    icon: "/images/hive.webp",
  },
  {
    name: "Apache Tomcat®",
    versions: "7.0.52 | 7.0.70 | 7.0.109 | 8.0.21 | 8.5.29 | 8.5.31 | 8.5.32 | 8.5.34 | 8.5.43 | 8.5.46 | 8.5.64 | 8.5.78 | 8.5.100 | 9.0.13 | 9.0.16 | 9.0.19 | 9.0.24 | 9.0.37 | 9.0.39 | 9.0.41 | 9.0.45 | 9.0.46 | 9.0.48 | 9.0.50 | 9.0.52 | 9.0.53 | 9.0.55 | 9.0.58 | 9.0.62 | 9.0.63 | 9.0.65 | 9.0.69 | 9.0.70 | 9.0.71 | 9.0.75 | 9.0.80 | 9.0.83 | 9.0.87 | 9.0.90 | 9.0.100 | 9.0.123 | 10.1.16 | 10.1.18 | 10.1.33 | 10.1.41 | 10.1.42 | 10.1.49 | 10.1.50 | 10.1.55",
    link: "./apache-tomcat/",
    icon: "/images/tomcat.webp",
  },
  {
    name: "Gradle",
    versions: "6.9.4 | 7.6.6",
    link: "./gradle/",
    icon: "/images/gradle.webp",
  },
  {
    name: "Grafana",
    versions: "8.0.0 | 10.4.1 | 11.2.0 | 11.3.0 | 11.4.0 | 11.5.0",
    link: "./grafana/",
    icon: "/images/grafana_logo.webp",
  },
  {
    name: "Loki",
    versions: "2.6.0 | 2.8.3 | 2.9.0 | 3.1.0 | 3.2.0 | 3.3.0 | 3.4.0",
    link: "./loki/",
    icon: "/images/loki.webp",
  },
  {
    name: "MariaDB",
    versions: "10.6",
    link: "./mariadb/",
    icon: "/images/mariadb.webp",
  },
  {
    name: "Maven",
    versions: "3.0 | 3.0.3 | 3.0.5 | 3.1.1 | 3.2.1 | 3.2.3 | 3.2.5 | 3.3.1 | 3.3.3 | 3.3.9 | 3.5.0 | 3.5.2 | 3.5.4 | 3.6.0 | 3.6.1 | 3.6.2 | 3.8.1 | 3.8.2 | 3.8.4 | 3.8.6 | 3.8.8 | 3.9.4 | 3.9.6 | 3.9.9 | 3.9.11 | 3.9.12",
    link: "./maven/",
    icon: "/images/maven.webp",
  },
  {
    name: "MinIO",
    versions: "RELEASE.2025-10-15T17-29-55Z",
    link: "./minio/",
    icon: "/images/minio.webp",
  },
  {
    name: "MySQL",
    versions: "8.0",
    link: "./mysql/",
    icon: "/images/mysql.webp",
  },
  {
    name: "Percona Server",
    versions: "8.0",
    link: "./percona-server/",
    icon: "/images/percona_server.webp",
  },
  {
    name: "PostgreSQL",
    versions: "9.6 | 11 | 14",
    link: "./postgresql/",
    icon: "/images/TuxCare_color_icon.webp",
  },
  {
    name: "WildFly®",
    versions: "26.1.3.Final | 27.0.1.Final",
    link: "./wildfly/",
    icon: "/images/wildfly-logo.webp",
  },
];
</script>

<style scoped>
.heading.text-center {
  text-align: center;
  margin-bottom: 1.5rem;
}

.heading p a {
  text-decoration: underline;
  text-underline-offset: 2px;
}

.sp-sorting.apps-sorting {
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

.sp-sort-head .head-app {
  flex: 0 0 40%;
  text-align: left;
  padding-left: 0.5rem;
}

.sp-sort-head .head-ver {
  flex: 1;
  text-align: left;
  padding-left: 0.5rem;
}

.apps-sorting-d {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.apps-sorting-d .item {
  display: flex;
  padding: 0.75rem 0.5rem;
  border-bottom: 1px solid #eee;
  align-items: center;
  border-radius: 6px;
  transition: all 0.2s ease;
  text-decoration: none;
  color: inherit;
}

.apps-sorting-d .item.clickable {
  cursor: pointer;
}

.apps-sorting-d .item.clickable:hover,
.apps-sorting-d .item.clickable:focus-visible {
  background-color: #FEF6F2;
  box-shadow: 0 2px 8px rgba(244, 130, 67, 0.1);
}

.apps-sorting-d .item.clickable:hover .item-l,
.apps-sorting-d .item.clickable:hover .item-r,
.apps-sorting-d .item.clickable:focus-visible .item-l,
.apps-sorting-d .item.clickable:focus-visible .item-r {
  color: #B34F12;
}

.apps-sorting-d .item.clickable:hover .item-arrow,
.apps-sorting-d .item.clickable:focus-visible .item-arrow {
  opacity: 1;
  transform: translateX(0);
  color: #B34F12;
}

.apps-sorting-d .item:last-child {
  border-bottom: none;
}

.apps-sorting-d .item-l {
  flex: 0 0 40%;
  min-width: 0;
  overflow-wrap: anywhere;
  display: flex;
  align-items: center;
  font-weight: 500;
  color: #1b1f27;
  transition: color 0.2s ease;
}

.apps-sorting-d .item-l img {
  flex-shrink: 0;
  height: 24px;
  width: 24px;
  margin-right: 0.75rem;
  object-fit: contain;
}

.apps-sorting-d .item-r {
  flex: 1;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.25rem;
  line-height: 1.4;
  transition: color 0.2s ease;
}

.apps-sorting-d .item-arrow {
  font-size: 1.1rem;
  opacity: 0;
  transform: translateX(-4px);
  transition: all 0.2s ease;
  color: #5c6370;
  flex-shrink: 0;
  margin-left: 0.5rem;
}

@media (max-width: 480px) {
  .apps-sorting-d .item {
    flex-wrap: wrap;
  }

  .apps-sorting-d .item-l {
    flex: 1 1 100%;
    margin-bottom: 0.25rem;
  }

  .apps-sorting-d .item-r {
    flex: 1 1 0;
    min-width: 0;
    padding-left: calc(24px + 0.75rem);
  }
}
</style>
