<template>
  <div class="heading text-center">
    <h2>Available Guides for ELS for Language Ecosystems</h2>
    <p>If something's missing or you have questions, contact <a href="mailto:sales@tuxcare.com">sales@tuxcare.com</a>.</p>
  </div>

  <div class="supported-product-sorting">
    <label for="els-tech-search" class="sr-only">Search for a technology</label>
    <input
      id="els-tech-search"
      v-model="search"
      type="search"
      autocomplete="off"
      placeholder="Search for a Technology"
      class="search-box"
    />
    <p class="sr-only" role="status" aria-live="polite">{{ resultsMessage }}</p>

    <div class="sp-sort-head">
      <ul>
        <li class="head-ecosystem">Ecosystem</li>
        <li class="head-product">Product</li>
        <li class="head-versions">Versions</li>
      </ul>
    </div>

    <p v-if="filteredData.length === 0" class="no-results">
      No matching technologies. Contact <a href="mailto:sales@tuxcare.com">sales@tuxcare.com</a>.
    </p>

    <div v-else class="sp-sort-body">
      <div class="ecosystem-tabs">
        <ul role="tablist" aria-label="Ecosystem" aria-orientation="vertical">
          <li
            v-for="(item, index) in filteredData"
            :key="item.ecosystem"
            role="presentation"
          >
            <button
              :id="'els-tab-' + index"
              :ref="(el) => (tabRefs[index] = el)"
              type="button"
              role="tab"
              :class="{ active: activeTab === index }"
              :aria-selected="activeTab === index ? 'true' : 'false'"
              :aria-controls="'els-tabpanel-' + index"
              :tabindex="activeTab === index ? 0 : -1"
              @click="activeTab = index"
              @keydown="onTabKey($event, index)"
            >
              <img :src="item.ecosystemIcon" class="ecosystem-icon" alt="" aria-hidden="true" />
              {{ item.ecosystem }}
            </button>
          </li>
        </ul>
      </div>

      <!--
        Every ecosystem's panel is rendered, and v-show hides the inactive
        ones. That keeps all guide links in the server-rendered HTML, so
        crawlers and AI tools that do not run JavaScript get them, not only
        the links of the first tab.
      -->
      <div
        v-for="(item, index) in filteredData"
        v-show="activeTab === index"
        :key="item.ecosystem"
        :id="'els-tabpanel-' + index"
        class="sp-sort-row"
        role="tabpanel"
        :aria-labelledby="'els-tab-' + index"
        tabindex="0"
      >
        <div class="scroll-container">
          <ul class="project-list">
            <li
              v-for="(project, pIndex) in getFilteredProjects(item)"
              :key="pIndex"
            >
              <a
                v-if="project.link"
                :href="getProjectHref(project)"
                class="project-row clickable"
              >
                <span class="project-name">{{ project.name }}</span>
                <span class="project-versions">
                  <span v-if="project.versionsVary">
                    versions vary per module
                  </span>
                  <span v-else>{{ project.versions }}</span>
                </span>
                <span class="project-arrow" aria-hidden="true">&rarr;</span>
              </a>
              <div v-else class="project-row">
                <span class="project-name">{{ project.name }}</span>
                <span class="project-versions">
                  <span v-if="project.versionsVary">
                    versions vary per module — details
                  </span>
                  <span v-else>{{ project.versions }}</span>
                </span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick } from "vue";

const search = ref("");
const activeTab = ref(0);
const tabRefs = [];

const techData = [
  {
    ecosystem: "Java",
    ecosystemIcon: "/images/java.webp",
    projects: [
      {
        name: "accumulo",
        versions: "1.6.0",
        link: "./java-libraries/",
      },
      {
        name: "activeio-core",
        versions: "3.1.4",
        link: "./java-libraries/",
      },
      {
        name: "aesh-readline",
        versions: "1.3 | 1.5 | 2.0 | 2.1 | 2.2 | 2.3 | 2.4",
        link: "./java-libraries/",
      },
      {
        name: "aether-connector-okhttp",
        versions: "0.0.9",
        link: "./java-libraries/",
      },
      {
        name: "Aircompressor",
        versions: "0.8 | 0.10 | 0.15 | 0.20 | 0.21 | 0.24 | 0.27",
        link: "./java-libraries/",
      },
      {
        name: "Airlift",
        versions: "0.193 | 213",
        link: "./java-libraries/",
      },
      {
        name: "airline",
        versions: "0.7",
        link: "./java-libraries/",
      },
      {
        name: "aliyun-openapi-java-sdk",
        versions: "2.11.0 | 3.1.0 | 3.4.0 | 4.5.10",
        link: "./java-libraries/",
      },
      {
        name: "aliyun-sdk-oss",
        versions: "2.8.3 | 3.4.1 | 3.7.0 | 3.13.0",
        link: "./java-libraries/",
      },
      {
        name: "allocation-instrumenter",
        versions: "3.3.0",
        link: "./java-libraries/",
      },
      {
        name: "alluxio",
        versions: "0.4.1-thrift | 0.5.0",
        link: "./java-libraries/",
      },
      {
        name: "Amazon Kinesis Client Library for Java",
        versions: "1.7.3 | 1.12.0 | 2.2.8 | 3.1.2",
        link: "./java-libraries/",
      },
      {
        name: "amazon-kinesis-producer",
        versions: "0.14.0 | 0.14.13 | 1.0.4",
        link: "./java-libraries/",
      },
      {
        name: "AMQP 1.0 JMS Spring Boot",
        versions: "2.0.1 | 2.5.8",
        link: "./java-libraries/",
      },
      {
        name: "animal-sniffer",
        versions: "1.19 | 1.20 | 1.21 | 1.22 | 1.23 | 1.24 | 1.26",
        link: "./java-libraries/",
      },
      {
        name: "ANTLR v4",
        versions: "4.7 | 4.7.1 | 4.7.2 | 4.8 | 4.8-1 | 4.9.2 | 4.9.3 | 4.10 | 4.10.1 | 4.11.1 | 4.13.0 | 4.13.1 | 4.13.2",
        link: "./java-libraries/",
      },
      {
        name: "Apache ActiveMQ Artemis",
        versions: "1.5.6 | 2.10.1 | 2.26.0 | 2.28.0 | 2.33.0 | 2.37.0 | 2.40.0",
        link: "./java-libraries/",
      },
      {
        name: "Apache ActiveMQ Classic",
        versions: "5.12.0 | 5.14.5 | 5.15.3 | 5.15.4 | 5.15.6 | 5.15.8 | 5.15.10 | 5.15.11 | 5.15.13 | 5.15.14 | 5.15.15 | 5.16.0 | 5.16.1 | 5.16.2 | 5.16.3 | 5.16.4 | 5.16.5 | 5.16.6 | 5.16.7 | 5.17.1 | 5.17.2 | 5.17.6 | 5.18.5 | 5.18.7 | 5.19.0 | 5.19.2 | 6.1.6 | 6.1.8",
        link: "./java-libraries/",
      },
      {
        name: "Apache Ant",
        versions: "1.8.1 | 1.8.2 | 1.9.0 | 1.9.1 | 1.9.4 | 1.9.6 | 1.9.9 | 1.9.13 | 1.9.15 | 1.10.1 | 1.10.2 | 1.10.3 | 1.10.5 | 1.10.7 | 1.10.8 | 1.10.9 | 1.10.10 | 1.10.12 | 1.10.14 | 1.10.15 | 1.10.17",
        link: "./java-libraries/",
      },
      {
        name: "Apache Avro",
        versions: "1.5.3 | 1.7.3 | 1.7.4 | 1.7.5 | 1.7.6 | 1.7.7 | 1.8.1 | 1.8.2 | 1.9.1 | 1.9.2 | 1.10.0 | 1.10.2 | 1.11.0 | 1.11.1 | 1.11.3 | 1.11.4 | 1.11.5",
        link: "./java-libraries/",
      },
      {
        name: "Apache Axis",
        versions: "1.4",
        link: "./java-libraries/",
      },
      {
        name: "Apache BookKeeper",
        versions: "4.2.3 | 4.16.6",
        link: "./java-libraries/",
      },
      {
        name: "Apache Cassandra Java Driver",
        versions: "3.0.0 | 3.1.4 | 3.3.2 | 3.6.0 | 3.10.0 | 3.11.2 | 3.11.3 | 3.11.5 | 4.15.0 | 4.17.0 | 4.18.1 | 4.19.3",
        link: "./java-libraries/",
      },
      {
        name: "Apache Cocoon",
        versions: "2.3.0",
        link: "./java-libraries/",
      },
      {
        name: "Apache Commons BCEL",
        versions: "5.2 | 6.0 | 6.3 | 6.4.1 | 6.7.0",
        link: "./java-libraries/",
      },
      {
        name: "Apache Commons BeanUtils",
        versions: "1.6 | 1.7.0 | 1.8.0 | 1.8.2 | 1.8.3 | 1.9.0 | 1.9.2 | 1.9.3 | 1.9.4 | 1.10.0 | 1.10.1",
        link: "./java-libraries/",
      },
      {
        name: "Apache Commons Codec",
        versions: "1.16.0 | 1.16.1 | 1.17.0 | 1.17.1 | 1.17.2 | 1.18.0 | 1.19.0 | 1.20.0 | 1.21.0 | 1.22.0 | 1.22.1",
        link: "./java-libraries/",
      },
      {
        name: "Apache Commons Collections",
        versions: "3.0 | 3.1 | 3.2 | 3.2.1",
        link: "./java-libraries/",
      },
      {
        name: "Apache Commons Compress",
        versions: "1.4.1 | 1.8.1 | 1.9 | 1.12 | 1.14 | 1.15 | 1.16.1 | 1.18 | 1.19 | 1.20 | 1.21 | 1.22 | 1.23.0 | 1.24.0 | 1.25.0 | 1.26.0 | 1.26.1 | 1.26.2 | 1.27.1 | 1.28.0",
        link: "./java-libraries/",
      },
      {
        name: "Apache Commons Configuration",
        versions: "1.1 | 1.5 | 1.6 | 1.7 | 1.8 | 1.9 | 1.10 | 2.1.1 | 2.4 | 2.7 | 2.8.0 | 2.9.0 | 2.10.1 | 2.11.0 | 2.12.0",
        link: "./java-libraries/",
      },
      {
        name: "Apache Commons CSV",
        versions: "1.13.0 | 1.14.0 | 1.14.1",
        link: "./java-libraries/",
      },
      {
        name: "Apache Commons Digester",
        versions: "1.8 | 1.8.1 | 2.0 | 2.1",
        link: "./java-libraries/",
      },
      {
        name: "Apache Commons FileUpload",
        versions: "1.0 | 1.1 | 1.2.1 | 1.2.2 | 1.3.1 | 1.3.2 | 1.3.3 | 1.4 | 1.5",
        link: "./java-libraries/",
      },
      {
        name: "Apache Commons HttpClient",
        versions: "3.1",
        link: "./java-libraries/",
      },
      {
        name: "Apache Commons IO",
        versions: "1.1 | 1.3 | 2.0.1 | 2.1 | 2.2 | 2.3 | 2.4 | 2.5 | 2.6 | 2.7 | 2.8.0 | 2.9.0 | 2.10.0 | 2.11.0",
        link: "./java-libraries/",
      },
      {
        name: "Apache Commons JCI",
        versions: "1.1",
        link: "./java-libraries/",
      },
      {
        name: "Apache Commons Lang",
        versions: "2.4 | 2.6",
        link: "./apache-commons-lang/",
      },
      {
        name: "Apache Commons Lang3",
        versions: "3.4 | 3.8.1 | 3.9 | 3.10 | 3.11 | 3.12.0 | 3.14.0 | 3.15.0 | 3.16.0 | 3.17.0",
        link: "./apache-commons-lang/",
      },
      {
        name: "Apache Commons Logging",
        versions: "1.1",
        link: "./java-libraries/",
      },
      {
        name: "Apache Commons Net",
        versions: "1.4.0 | 1.4.1 | 2.0 | 3.1 | 3.2 | 3.3 | 3.6 | 3.8.0",
        link: "./java-libraries/",
      },
      {
        name: "Apache Commons Pool",
        versions: "1.2",
        link: "./java-libraries/",
      },
      {
        name: "Apache Commons Text",
        versions: "1.6 | 1.7 | 1.8 | 1.9 | 1.10.0 | 1.12.0 | 1.13.1",
        link: "./java-libraries/",
      },
      {
        name: "Apache Commons Validator",
        versions: "1.3.0 | 1.3.1 | 1.4.1 | 1.6 | 1.7 | 1.8.0 | 1.9.0",
        link: "./java-libraries/",
      },
      {
        name: "Apache Commons VFS",
        versions: "2.0",
        link: "./java-libraries/",
      },
      {
        name: "Apache Curator",
        versions: "2.6.0 | 2.7.1 | 2.8.0 | 2.9.1 | 2.10.0 | 2.11.0 | 2.13.0 | 4.0.0 | 4.2.0 | 5.1.0 | 5.2.0 | 5.4.0 | 5.5.0 | 5.6.0 | 5.7.1 | 5.8.0",
        link: "./java-libraries/",
      },
      {
        name: "Apache CXF",
        versions: "2.7.18 | 3.0.12 | 3.2.1 | 3.4.5 | 3.4.10 | 3.5.9 | 3.5.11",
        link: "./apache-cxf/",
      },
      {
        name: "Apache Directory LDAP API",
        versions: "0.9.5.5 | 1.0.0-M20 | 2.0.0.AM1 | 2.1.4 | 2.1.5 | 2.1.6 | 2.1.7",
        link: "./java-libraries/",
      },
      {
        name: "Apache Extras for Apache log4j",
        versions: "1.1",
        link: "./apache-log4j/",
      },
      {
        name: "Apache FOP",
        versions: "0.95 | 0.95-1 | 1.0",
        link: "./java-libraries/",
      },
      {
        name: "Apache FreeMarker",
        versions: "2.3.9 | 2.3.15 | 2.3.16 | 2.3.29 | 2.3.30 | 2.3.31 | 2.3.32 | 2.3.33 | 2.3.34",
        link: "./java-libraries/",
      },
      {
        name: "Apache Groovy",
        versions: "1.6.9 | 2.1.6 | 2.1.9 | 2.5.4 | 2.5.7 | 2.5.8 | 3.0.2 | 3.0.3 | 3.0.11 | 3.0.13 | 3.0.14 | 3.0.17 | 3.0.21 | 4.0.0-alpha-2 | 4.0.4 | 4.0.17",
        link: "./java-libraries/",
      },
      {
        name: "Apache HBase Thirdparty",
        versions: "1.0.1 | 2.1.0",
        link: "./java-libraries/",
      },
      {
        name: "Apache HTrace",
        versions: "2.01 | 2.04 | 3.0.4 | 3.1.0-incubating | 3.2.0-incubating | 4.0.1-incubating | 4.2.0-incubating",
        link: "./java-libraries/",
      },
      {
        name: "Apache HttpComponents AsyncClient",
        versions: "4.0-beta3 | 4.1.2 | 4.1.3 | 4.1.4",
        link: "./java-libraries/",
      },
      {
        name: "Apache HttpComponents Client",
        versions: "4.0.1 | 4.0.2 | 4.1.1 | 4.1.2 | 4.1.3 | 4.2 | 4.2.1 | 4.2.2 | 4.2.5 | 4.2.6 | 4.3.4 | 4.3.5 | 4.4 | 4.4.1 | 4.5 | 4.5.1 | 4.5.2 | 4.5.3 | 4.5.4 | 4.5.5 | 4.5.6 | 4.5.8 | 4.5.9 | 4.5.10 | 4.5.11 | 4.5.12 | 5.4.2 | 5.5.2",
        link: "./java-libraries/",
      },
      {
        name: "Apache HttpComponents Client 5",
        versions: "5.0.3 | 5.1.3 | 5.1.4 | 5.2.3 | 5.3.1 | 5.4.2 | 5.4.3 | 5.4.4 | 5.5.2",
        link: "./java-libraries/",
      },
      {
        name: "Apache HttpComponents Core 5",
        versions: "5.0.2 | 5.1.3 | 5.1.5 | 5.2.4 | 5.2.5 | 5.3.3 | 5.3.4 | 5.3.6 | 5.4.2",
        link: "./java-libraries/",
      },
      {
        name: "Apache Ivy",
        versions: "2.2.0 | 2.3.0 | 2.4.0 | 2.5.0 | 2.5.1 | 2.5.2 | 2.5.3",
        link: "./java-libraries/",
      },
      {
        name: "Apache Jackrabbit",
        versions: "1.4.12 | 1.6.5 | 2.0.0 | 2.19.5 | 2.21.19",
        link: "./java-libraries/",
      },
      {
        name: "Apache Johnzon",
        versions: "0.9.5",
        link: "./java-libraries/",
      },
      {
        name: "Apache Mavibot",
        versions: "1.0.0-M1 | 1.0.0-M7 | 1.0.0-M8",
        link: "./java-libraries/",
      },
      {
        name: "Apache Neethi",
        versions: "3.0.1 | 3.0.3 | 3.1.1 | 3.2.0 | 3.2.1",
        link: "./java-libraries/",
      },
      {
        name: "Apache ORC",
        versions: "1.3.4 | 1.4.1 | 1.4.4 | 1.5.1 | 1.5.2 | 1.5.5 | 1.5.6 | 1.5.10 | 1.6.3 | 1.7.8 | 1.8.7 | 1.9.8",
        link: "./java-libraries/",
      },
      {
        name: "Apache POI",
        versions: "3.2-FINAL | 3.7 | 3.9 | 3.10-beta2 | 3.10-FINAL | 3.10.1 | 3.11 | 3.12 | 3.15-beta1 | 3.17 | 4.0.0 | 4.1.2 | 5.2.2 | 5.2.5 | 5.3.0 | 5.4.0 | 5.4.1 | 5.5.1",
        link: "./java-libraries/",
      },
      {
        name: "Apache Pulsar",
        versions: "3.2.4",
        link: "./java-libraries/",
      },
      {
        name: "Apache Pulsar Reactive Client",
        versions: "0.5.9 | 0.5.10 | 0.7.0",
        link: "./java-libraries/",
      },
      {
        name: "Apache Qpid JMS",
        versions: "0.59.0 | 1.7.0 | 1.10.0",
        link: "./java-libraries/",
      },
      {
        name: "Apache RocketMQ",
        versions: "4.3.0 | 4.3.2 | 4.8.0",
        link: "./java-libraries/",
      },
      {
        name: "Apache Kafka®",
        versions: "0.8.2.1 | 0.9.0.1 | 0.10.0.1 | 2.5.0 | 2.6.0 | 2.6.1 | 2.8.2 | 3.0.1 | 3.0.2 | 3.1.0 | 3.2.0 | 3.2.1 | 3.2.2 | 3.2.3 | 3.3.1 | 3.5.2 | 3.6.0 | 3.7.0 | 3.7.1 | 3.8.1 | 3.9.2",
        link: "./apache-kafka/",
      },
      {
        name: "Apache Log4j",
        versions: "1.2.8 | 1.2.9 | 1.2.12 | 1.2.13 | 1.2.14 | 1.2.15 | 1.2.16 | 1.2.17 | 2.0.1 | 2.0.2 | 2.3 | 2.4.1 | 2.5 | 2.6.2 | 2.7 | 2.8 | 2.8.2 | 2.9.1 | 2.10.0 | 2.11.0 | 2.11.1 | 2.11.2 | 2.12.1 | 2.12.4 | 2.13.0 | 2.13.1 | 2.13.3 | 2.14.1 | 2.16.0 | 2.17.0 | 2.17.1 | 2.17.2 | 2.18.0 | 2.19.0 | 2.20.0 | 2.21.1 | 2.22.1 | 2.23.1 | 2.24.1 | 2.24.2 | 2.24.3 | 2.25.2",
        link: "./apache-log4j/",
      },
      {
        name: "Apache Lucene®",
        versions: "4.5.1 | 5.5.5 | 7.7.2 | 7.7.3 | 8.6.2 | 8.11.1 | 8.11.4",
        link: "./apache-lucene-and-solr/",
      },
      {
        name: "Apache Santuario",
        versions: "1.4.4 | 2.0.10 | 2.1.0 | 2.1.1 | 2.1.2 | 2.1.3 | 2.1.4 | 2.1.6 | 2.2.3 | 2.3.0 | 2.3.1 | 2.3.4 | 3.0.0 | 3.0.4 | 3.0.6 | 4.0.4",
        link: "./java-libraries/",
      },
      {
        name: "Apache Solr",
        versions: "5.5.0 | 5.5.5 | 6.6.1 | 7.5.0 | 7.7.3 | 8.5.2 | 8.11.3",
        link: "./apache-lucene-and-solr/",
      },
      {
        name: "Apache Spark™",
        versions: "2.4.8",
        link: "./apache-spark/",
      },
      {
        name: "Apache Struts™",
        versions: "1.3.5 | 2.5.33",
        link: "./apache-struts/",
      },
      {
        name: "Apache Tapestry",
        versions: "5.7.3",
        link: "./java-libraries/",
      },
      {
        name: "Apache Thrift",
        versions: "0.9.1 | 0.9.3 | 0.12.0 | 0.13.0 | 0.14.1 | 0.14.2 | 0.15.0 | 0.16.0",
        link: "./java-libraries/",
      },
      {
        name: "Apache Tika",
        versions: "1.0 | 1.5 | 1.7 | 1.12 | 1.13 | 1.17 | 1.19.1 | 1.22 | 1.24.1 | 2.9.4 | 3.1.0 | 3.3.1",
        link: "./java-libraries/",
      },
      {
        name: "Apache Tomcat®",
        versions: "7.0.52 | 7.0.70 | 7.0.109 | 8.0.21 | 8.5.29 | 8.5.31 | 8.5.32 | 8.5.34 | 8.5.43 | 8.5.46 | 8.5.64 | 8.5.78 | 8.5.100 | 9.0.13 | 9.0.16 | 9.0.19 | 9.0.24 | 9.0.37 | 9.0.39 | 9.0.41 | 9.0.45 | 9.0.46 | 9.0.48 | 9.0.50 | 9.0.52 | 9.0.53 | 9.0.55 | 9.0.58 | 9.0.62 | 9.0.63 | 9.0.65 | 9.0.69 | 9.0.70 | 9.0.71 | 9.0.75 | 9.0.80 | 9.0.83 | 9.0.87 | 9.0.90 | 9.0.100 | 9.0.123 | 10.1.16 | 10.1.18 | 10.1.33 | 10.1.41 | 10.1.42 | 10.1.49 | 10.1.50 | 10.1.55",
        link: "./apache-tomcat/",
      },
      {
        name: "Apache Velocity Engine™",
        versions: "1.6.2 | 1.6.4 | 1.7 | 2.0 | 2.1 | 2.2 | 2.3 | 2.4 | 2.4.1",
        link: "./apache-velocity-engine/",
      },
      {
        name: "Apache Velocity Tools",
        versions: "2.0 | 3.1",
        link: "./apache-velocity-engine/",
      },
      {
        name: "Apache Xalan-Java",
        versions: "2.4.1 | 2.6.0 | 2.7.0 | 2.7.1 | 2.7.2",
        link: "./java-libraries/",
      },
      {
        name: "Apache Xerces2",
        versions: "2.0.2 | 2.8.0 | 2.10.0 | 2.11.0 | 2.12.0",
        link: "./java-libraries/",
      },
      {
        name: "Apache XML Graphics Batik",
        versions: "1.7 | 1.8",
        link: "./java-libraries/",
      },
      {
        name: "Apache XML Graphics Commons",
        versions: "1.1 | 1.3.1 | 1.4 | 2.1 | 2.2 | 2.3",
        link: "./java-libraries/",
      },
      {
        name: "Apache XMLBeans",
        versions: "2.3.0 | 2.6.0 | 5.0.3 | 5.1.1 | 5.2.0 | 5.2.1",
        link: "./java-libraries/",
      },
      {
        name: "Apache ZooKeeper",
        versions: "3.3.1 | 3.3.3 | 3.3.4 | 3.3.6 | 3.4.0 | 3.4.3 | 3.4.6 | 3.4.8 | 3.4.9 | 3.4.10 | 3.4.13 | 3.5.3-beta | 3.5.5 | 3.5.6 | 3.5.7 | 3.5.9 | 3.6.0 | 3.6.2 | 3.6.3 | 3.6.4 | 3.7.1 | 3.7.2 | 3.8.3 | 3.8.4 | 3.8.5 | 3.8.6 | 3.9.1 | 3.9.3",
        link: "./java-libraries/",
      },
      {
        name: "Apereo Java CAS Client",
        versions: "3.3.3 | 3.4.1 | 3.5.0 | 3.5.1 | 3.6.1 | 3.6.2 | 3.6.4 | 4.0.3 | 4.0.4",
        link: "./java-libraries/",
      },
      {
        name: "applicationinsights-java",
        versions: "2.2.0 | 2.5.0 | 2.6.1-BETA | 2.6.2 | 2.6.4",
        link: "./java-libraries/",
      },
      {
        name: "archaius",
        versions: "0.3.3 | 0.4.1 | 0.5.12 | 0.6.0 | 0.7.3 | 0.7.4 | 0.7.6",
        link: "./java-libraries/",
      },
      {
        name: "ardielle-java",
        versions: "1.5.4",
        link: "./java-libraries/",
      },
      {
        name: "aries-component-dsl",
        versions: "1.2.2",
        link: "./java-libraries/",
      },
      {
        name: "arquillian-spacelift",
        versions: "1.0.2",
        link: "./java-libraries/",
      },
      {
        name: "arrow",
        versions: "0.1.0 | 0.8.0 | 0.10.0",
        link: "./java-libraries/",
      },
      {
        name: "asciidoctorj",
        versions: "1.5.6 | 2.5.1",
        link: "./java-libraries/",
      },
      {
        name: "asm",
        versions: "4.0 | 4.2 | 5.0.1 | 5.0.2 | 5.0.3 | 5.0.4",
        link: "./java-libraries/",
      },
      {
        name: "AssertJ",
        versions: "2.9.0 | 3.11.1 | 3.16.1 | 3.18.1 | 3.19.0 | 3.21.0 | 3.22.0 | 3.23.1 | 3.24.2 | 3.25.3 | 3.26.3 | 3.27.3",
        link: "./java-libraries/",
      },
      {
        name: "astyanax",
        versions: "1.0.1",
        link: "./java-libraries/",
      },
      {
        name: "Async Http Client",
        versions: "2.1.0-alpha26 | 2.3.0 | 2.6.0 | 2.12.1 | 2.12.3",
        link: "./java-libraries/",
      },
      {
        name: "athenz",
        versions: "1.10.50",
        link: "./java-libraries/",
      },
      {
        name: "atomix-archive",
        versions: "1.0.8",
        link: "./java-libraries/",
      },
      {
        name: "attributes-binder",
        versions: "1.2.3 | 1.3.3",
        link: "./java-libraries/",
      },
      {
        name: "audience-annotations",
        versions: "0.13.0",
        link: "./java-libraries/",
      },
      {
        name: "auto",
        versions: "0.3 | 0.4 | 0.8 | 0.10 | 1.0-rc6 | 1.0.1 | 1.1 | 1.1.2 | 1.2.1 | 1.4 | 1.7.2 | 1.7.4 | 1.8.1 | 1.8.2 | 1.9 | 1.10 | 1.10.1",
        link: "./java-libraries/",
      },
      {
        name: "avatica",
        versions: "1.8.0 | 1.10.0 | 1.11.0 | 1.16.0 | 1.18.0 | 1.22.0",
        link: "./java-libraries/",
      },
      {
        name: "aviatorscript",
        versions: "2.2.1",
        link: "./java-libraries/",
      },
      {
        name: "AWS SDK for Java",
        versions: "1.7.4 | 1.10.21 | 1.11.76 | 1.11.271 | 1.11.277 | 1.11.312 | 1.11.368 | 1.11.375 | 1.11.398 | 1.11.438 | 1.11.461 | 1.11.633 | 1.11.641 | 1.11.655 | 1.11.820 | 1.11.890 | 1.11.1030 | 1.11.1034 | 1.12.148 | 1.12.151 | 1.12.284 | 1.12.296 | 1.12.316 | 1.12.405 | 1.12.546 | 1.12.586 | 1.12.629 | 1.12.660 | 1.12.720 | 1.12.777 | 1.12.782 | 1.12.783 | 1.12.788",
        link: "./java-libraries/",
      },
      {
        name: "aws-glue-schema-registry",
        versions: "1.1.24",
        link: "./java-libraries/",
      },
      {
        name: "aws-lakeformation-accessgrants-plugin-java-v2",
        versions: "1.4.1",
        link: "./java-libraries/",
      },
      {
        name: "aws-s3-accessgrants-plugin-java-v2",
        versions: "2.1.0 | 2.4.1",
        link: "./java-libraries/",
      },
      {
        name: "aws-sdk-java-v2",
        versions: "2.25.67",
        link: "./java-libraries/",
      },
      {
        name: "aws-secretsmanager-caching-java",
        versions: "1.0.2",
        link: "./java-libraries/",
      },
      {
        name: "aws-secretsmanager-jdbc",
        versions: "1.0.7",
        link: "./java-libraries/",
      },
      {
        name: "aws-xray-sdk-java",
        versions: "2.1.0",
        link: "./java-libraries/",
      },
      {
        name: "azure-cosmosdb-java",
        versions: "2.4.5",
        link: "./java-libraries/",
      },
      {
        name: "azure-data-lake-store-sdk",
        versions: "2.2.3 | 2.2.5 | 2.2.7 | 2.2.9 | 2.3.9",
        link: "./java-libraries/",
      },
      {
        name: "azure-kusto-java",
        versions: "5.0.4 | 5.2.0",
        link: "./java-libraries/",
      },
      {
        name: "azure-sdk-for-java",
        versions: "1.2.4 | 1.13.7 | 1.13.8 | 1.15.1 | 1.18.2 | 1.29.1 | 1.43.0 | 1.44.0 | 1.44.1 | 1.49.1 | 1.57.1 | 5.12.1 | 12.3.16 | 12.19.1 | 12.21.1 | 12.24.0 | 12.24.1 | 12.26.1",
        link: "./java-libraries/",
      },
      {
        name: "azure-spring-data-cosmos",
        versions: "5.22.0",
        link: "./java-libraries/",
      },
      {
        name: "azure-storage-java",
        versions: "2.0.0 | 2.1.0 | 5.4.0 | 6.1.0 | 7.0.0 | 7.0.1 | 8.0.0 | 8.6.6",
        link: "./java-libraries/",
      },
      {
        name: "batavia",
        versions: "1.0.4.Final",
        link: "./java-libraries/",
      },
      {
        name: "Bouncy Castle",
        versions: "1.44 | 1.45 | 1.47 | 1.50 | 1.51 | 1.52 | 1.53 | 1.54 | 1.55 | 1.56 | 1.58 | 1.59 | 1.60 | 1.64 | 1.65 | 1.66 | 1.67 | 1.68 | 1.69 | 1.70 | 1.72 | 1.73 | 1.75 | 1.76 | 1.77 | 1.78.1 | 1.79 | 1.80 | 1.81 | 1.81.1 | 1.82 | 138",
        link: "./java-libraries/",
      },
      {
        name: "box-java-sdk",
        versions: "2.10.0",
        link: "./java-libraries/",
      },
      {
        name: "brave",
        versions: "5.16.0 | 5.17.1 | 5.18.1 | 6.0.3",
        link: "./java-libraries/",
      },
      {
        name: "Byte Buddy",
        versions: "1.5.1 | 1.6.5 | 1.8.12 | 1.8.13 | 1.8.15 | 1.8.17 | 1.9.0 | 1.9.5 | 1.9.7 | 1.9.10 | 1.9.11 | 1.10.3 | 1.10.5 | 1.10.7 | 1.10.10 | 1.10.13 | 1.10.15 | 1.10.17 | 1.10.18 | 1.10.20 | 1.10.21 | 1.10.22 | 1.11.3 | 1.11.8 | 1.11.12 | 1.11.13 | 1.11.19 | 1.12.3 | 1.12.7 | 1.12.8 | 1.12.9 | 1.12.10 | 1.12.12 | 1.12.16 | 1.12.18 | 1.12.21 | 1.12.23 | 1.14.0 | 1.14.1 | 1.14.4 | 1.14.5 | 1.14.6 | 1.14.7 | 1.14.8 | 1.14.9 | 1.14.11 | 1.14.13 | 1.14.15 | 1.15.11 | 1.17.5 | 1.17.8 | 1.18.7",
        link: "./java-libraries/",
      },
      {
        name: "bytebuffer-collections",
        versions: "0.2.5",
        link: "./java-libraries/",
      },
      {
        name: "bytecode",
        versions: "1.2",
        link: "./java-libraries/",
      },
      {
        name: "byteman",
        versions: "4.0.1 | 4.0.3 | 4.0.8 | 4.0.13 | 4.0.16 | 4.0.20",
        link: "./java-libraries/",
      },
      {
        name: "c3p0",
        versions: "0.9.2.1 | 0.9.5.2 | 0.9.5.3 | 0.9.5.4 | 0.9.5.5",
        link: "./java-libraries/",
      },
      {
        name: "cache-annotations-ri-common",
        versions: "1.0.0",
        link: "./java-libraries/",
      },
      {
        name: "caffeine",
        versions: "2.3.3 | 3.1.8 | 3.2.0",
        link: "./java-libraries/",
      },
      {
        name: "calcite",
        versions: "1.2.0-incubating | 1.5.0 | 1.10.0 | 1.13.0 | 1.16.0 | 1.23.0",
        link: "./java-libraries/",
      },
      {
        name: "Canal",
        versions: "1.1.5",
        link: "./java-libraries/",
      },
      {
        name: "carrot2",
        versions: "3.9.0 | 3.10.4 | 3.16.0",
        link: "./java-libraries/",
      },
      {
        name: "carrot2-guava",
        versions: "18.0",
        link: "./java-libraries/",
      },
      {
        name: "cassandra",
        versions: "1.0.8 | 1.4.0-cassandra-1",
        link: "./java-libraries/",
      },
      {
        name: "castor",
        versions: "1.1.2.1 | 1.3.3 | 1.4.1",
        link: "./java-libraries/",
      },
      {
        name: "catalyst",
        versions: "1.2.1",
        link: "./java-libraries/",
      },
      {
        name: "cglib",
        versions: "3.2.0 | 3.2.2 | 3.2.4 | 3.2.5 | 3.2.6 | 3.2.8 | 3.2.9",
        link: "./java-libraries/",
      },
      {
        name: "checker-framework",
        versions: "3.19.0 | 3.20.0 | 3.21.3 | 3.21.4 | 3.22.2 | 3.23.0 | 3.25.0 | 3.26.0 | 3.27.0 | 3.31.0 | 3.32.0 | 3.33.0 | 3.37.0 | 3.39.0 | 3.43.0 | 3.47.0",
        link: "./java-libraries/",
      },
      {
        name: "chemistry-opencmis",
        versions: "1.1.0",
        link: "./java-libraries/",
      },
      {
        name: "chronicle-engine",
        versions: "1.13.27",
        link: "./java-libraries/",
      },
      {
        name: "chronicle-map",
        versions: "2.4.17",
        link: "./java-libraries/",
      },
      {
        name: "chunk-templates",
        versions: "3.3.1",
        link: "./java-libraries/",
      },
      {
        name: "ClassGraph",
        versions: "4.6.32 | 4.8.21 | 4.8.52 | 4.8.65 | 4.8.86",
        link: "./java-libraries/",
      },
      {
        name: "closure-compiler",
        versions: "v20200504",
        link: "./java-libraries/",
      },
      {
        name: "CometD",
        versions: "4.0.4",
        link: "./java-libraries/",
      },
      {
        name: "commons-chain",
        versions: "1.0 | 1.1",
        link: "./java-libraries/",
      },
      {
        name: "commons-javaflow",
        versions: "1590792-patched-play-1.3.0",
        link: "./java-libraries/",
      },
      {
        name: "compile-testing",
        versions: "0.21.0",
        link: "./java-libraries/",
      },
      {
        name: "console",
        versions: "3.2.1.Final | 3.5.12.Final | 3.6.5.Final",
        link: "./java-libraries/",
      },
      {
        name: "consul-client",
        versions: "1.3.1 | 1.3.3",
        link: "./java-libraries/",
      },
      {
        name: "corda-api",
        versions: "4.6",
        link: "./java-libraries/",
      },
      {
        name: "cos-java-sdk-v5",
        versions: "5.6.19 | 5.6.28 | 5.6.69",
        link: "./java-libraries/",
      },
      {
        name: "cos-java-sdk-v5-bundle",
        versions: "5.6.19 | 5.6.69",
        link: "./java-libraries/",
      },
      {
        name: "Couchbase Java Client",
        versions: "1.4.13 | 2.2.8 | 2.6.1 | 2.6.2 | 3.0.9 | 3.1.8 | 3.6.3 | 3.8.3",
        link: "./java-libraries/",
      },
      {
        name: "Couchbase JVM Core IO",
        versions: "1.2.9 | 1.6.1 | 1.6.2 | 2.0.10 | 2.2.7 | 2.3.2 | 2.4.11 | 2.6.3",
        link: "./java-libraries/",
      },
      {
        name: "Couchbase JVM Core IO Deps",
        versions: "1.6.3",
        link: "./java-libraries/",
      },
      {
        name: "Couchbase Kotlin Client",
        versions: "1.0.4",
        link: "./java-libraries/",
      },
      {
        name: "creadur-rat",
        versions: "0.6 | 0.11",
        link: "./java-libraries/",
      },
      {
        name: "creaper",
        versions: "1.6.2",
        link: "./java-libraries/",
      },
      {
        name: "cron-utils",
        versions: "9.1.6",
        link: "./java-libraries/",
      },
      {
        name: "crunch",
        versions: "0.9.0-hadoop2 | 0.10.0-hadoop2",
        link: "./java-libraries/",
      },
      {
        name: "cryptacular",
        versions: "1.0 | 1.1.1 | 1.1.3 | 1.1.4 | 1.2.0 | 1.2.4 | 1.2.5",
        link: "./java-libraries/",
      },
      {
        name: "cxf-xjc-utils",
        versions: "3.0.2 | 3.0.5 | 3.1.0 | 3.3.0 | 3.3.1 | 3.3.2 | 3.3.4 | 4.0.0",
        link: "./apache-cxf/",
      },
      {
        name: "cypher-dsl",
        versions: "2023.2.0",
        link: "./java-libraries/",
      },
      {
        name: "dagger",
        versions: "2.0 | 2.4",
        link: "./java-libraries/",
      },
      {
        name: "dataservices-sdk-java",
        versions: "2.2.2",
        link: "./java-libraries/",
      },
      {
        name: "DataStax Java Driver",
        versions: "4.6.1 | 4.11.3 | 4.13.0 | 4.14.1 | 4.17.0",
        link: "./java-libraries/",
      },
      {
        name: "debezium",
        versions: "1.9.5.Final | 3.0.8.Final",
        link: "./java-libraries/",
      },
      {
        name: "deltaspike",
        versions: "1.5.1 | 1.7.1",
        link: "./java-libraries/",
      },
      {
        name: "derby",
        versions: "10.14.2.0 | 10.16.1.1",
        link: "./java-libraries/",
      },
      {
        name: "descriptors",
        versions: "2.0.0-alpha-10 | 2.0.0-alpha-5",
        link: "./java-libraries/",
      },
      {
        name: "digitalocean-api-java",
        versions: "2.16",
        link: "./java-libraries/",
      },
      {
        name: "directory-server",
        versions: "1.0.2 | 2.0.0-M24",
        link: "./java-libraries/",
      },
      {
        name: "discovery",
        versions: "1.30",
        link: "./java-libraries/",
      },
      {
        name: "dledger",
        versions: "0.2.2",
        link: "./java-libraries/",
      },
      {
        name: "dnsjava",
        versions: "2.1.7 | 3.5.2",
        link: "./java-libraries/",
      },
      {
        name: "docx4j",
        versions: "3.3.6",
        link: "./java-libraries/",
      },
      {
        name: "docx4j-export-FO",
        versions: "3.3.6",
        link: "./java-libraries/",
      },
      {
        name: "docx4j-ImportXHTML",
        versions: "3.3.6",
        link: "./java-libraries/",
      },
      {
        name: "Dom4j",
        versions: "1.6.1",
        link: "./java-libraries/",
      },
      {
        name: "drools",
        versions: "7.14.0.Final",
        link: "./java-libraries/",
      },
      {
        name: "dropbox-sdk-java",
        versions: "3.0.11",
        link: "./java-libraries/",
      },
      {
        name: "Dropwizard Metrics",
        versions: "2.1.2 | 2.2.0 | 3.0.0 | 3.0.1 | 3.0.2 | 3.1.0 | 3.1.2 | 3.1.5 | 3.2.4 | 3.2.6 | 4.0.7 | 4.1.0 | 4.1.1 | 4.1.4 | 4.1.5 | 4.1.6 | 4.1.11 | 4.1.12.1 | 4.1.14 | 4.1.25 | 4.2.15 | 4.2.19 | 4.2.22 | 4.2.23 | 4.2.25 | 4.2.28 | 4.2.37 | 4.2.39",
        link: "./java-libraries/",
      },
      {
        name: "dropwizard-metrics-hadoop-metrics2-reporter",
        versions: "0.1.2",
        link: "./java-libraries/",
      },
      {
        name: "dynamodb-streams-kinesis-adapter",
        versions: "1.5.1",
        link: "./java-libraries/",
      },
      {
        name: "easymock",
        versions: "3.2",
        link: "./java-libraries/",
      },
      {
        name: "Eclipse Aether",
        versions: "1.0.2.v20150114",
        link: "./java-libraries/",
      },
      {
        name: "Eclipse Angus Mail",
        versions: "2.0.3",
        link: "./java-libraries/",
      },
      {
        name: "Eclipse JGit",
        versions: "3.2.0.201312181205-r | 4.4.1.201607150455-r | 4.9.0.201710071750-r | 5.0.1.201806211838-r | 5.0.2.201807311906-r | 5.1.3.201810200350-r | 5.2.0.201812061821-r | 5.7.0.202003110725-r | 5.13.0.202109080827-r | 5.13.1.202206130422-r | 5.13.2.202306221912-r | 5.13.3.202401111512-r | 6.2.0.202206071550-r | 6.10.0.202406032230-r | 6.10.1.202505221210-r",
        link: "./java-libraries/",
      },
      {
        name: "Eclipse Parsson",
        versions: "1.0.0 | 1.1.0 | 1.1.1",
        link: "./java-libraries/",
      },
      {
        name: "Eclipse Sisu Plexus",
        versions: "0.0.0.M2a | 0.0.0.M5 | 0.9.0.M2 | 0.9.0.M3 | 0.9.0.M4 | 1.0.0",
        link: "./java-libraries/",
      },
      {
        name: "Eclipse Vert.x",
        versions: "3.6.3 | 3.9.6 | 4.1.1 | 4.2.1 | 4.2.3 | 4.2.4 | 4.3.4 | 4.3.6 | 4.3.8 | 4.5.7 | 4.5.8 | 4.5.10 | 4.5.11",
        link: "./java-libraries/",
      },
      {
        name: "eclipselink",
        versions: "4.0.4",
        link: "./java-libraries/",
      },
      {
        name: "EdDSA-Java",
        versions: "0.3.0",
        link: "./java-libraries/",
      },
      {
        name: "egit-github",
        versions: "2.1.5",
        link: "./java-libraries/",
      },
      {
        name: "Elasticsearch",
        versions: "6.2.4 | 6.4.2 | 6.5.1 | 7.16.3 | 7.17.15 | 8.5.2 | 8.5.3",
        link: "./elasticsearch/",
      },
      {
        name: "elasticsearch-hadoop",
        versions: "7.12.1",
        link: "./elasticsearch/",
      },
      {
        name: "Elasticsearch Java Client",
        versions: "7.17.4 | 7.17.7 | 7.17.8 | 7.17.9 | 7.17.13 | 7.17.15 | 8.5.2 | 8.5.3 | 8.7.1 | 8.12.1 | 8.13.4 | 8.15.5 | 8.18.1 | 8.18.8",
        link: "./elasticsearch/",
      },
      {
        name: "emitter",
        versions: "0.3.4 | 0.3.6",
        link: "./java-libraries/",
      },
      {
        name: "error-prone",
        versions: "2.0.12 | 2.0.18 | 2.1.0 | 2.1.3 | 2.2.0 | 2.3.1 | 2.3.2 | 2.3.3 | 2.3.4 | 2.4.0 | 2.5.1 | 2.7.1 | 2.9.0 | 2.10.0 | 2.33.0 | 2.34.0 | 2.41.0 | 2.48.0 | 2.50.0",
        link: "./java-libraries/",
      },
      {
        name: "esapi-java-legacy",
        versions: "2.0.1 | 2.0GA",
        link: "./java-libraries/",
      },
      {
        name: "escapevelocity",
        versions: "0.9.1",
        link: "./java-libraries/",
      },
      {
        name: "Esri Geometry API for Java",
        versions: "1.2.1 | 2.0.0 | 2.2.0 | 2.2.4",
        link: "./java-libraries/",
      },
      {
        name: "eureka",
        versions: "1.4.6 | 1.9.2",
        link: "./java-libraries/",
      },
      {
        name: "EWS Java API",
        versions: "2.0",
        link: "./java-libraries/",
      },
      {
        name: "excel-streaming-reader",
        versions: "5.0.2",
        link: "./java-libraries/",
      },
      {
        name: "exec-maven-plugin",
        versions: "1.6.0",
        link: "./java-libraries/",
      },
      {
        name: "extendedset",
        versions: "1.3.10",
        link: "./java-libraries/",
      },
      {
        name: "fastexcel",
        versions: "0.18.4",
        link: "./java-libraries/",
      },
      {
        name: "fast-serialization",
        versions: "2.5",
        link: "./java-libraries/",
      },
      {
        name: "fastjson",
        versions: "1.2.51 | 1.2.54",
        link: "./java-libraries/",
      },
      {
        name: "felix-dev",
        versions: "5.1.9",
        link: "./java-libraries/",
      },
      {
        name: "flakka",
        versions: "2.3-custom",
        link: "./java-libraries/",
      },
      {
        name: "flink",
        versions: "2.7.9-5.0",
        link: "./java-libraries/",
      },
      {
        name: "flume",
        versions: "1.5.2 | 1.6.0 | 1.7.0 | 1.10.0 | 1.10.1",
        link: "./java-libraries/",
      },
      {
        name: "flyingsaucer",
        versions: "3.0.0 | R8",
        link: "./java-libraries/",
      },
      {
        name: "galleon",
        versions: "4.2.8.Final",
        link: "./java-libraries/",
      },
      {
        name: "gant",
        versions: "1.9.6",
        link: "./java-libraries/",
      },
      {
        name: "geoapi",
        versions: "3.0.1",
        link: "./java-libraries/",
      },
      {
        name: "geode",
        versions: "1.6.0",
        link: "./java-libraries/",
      },
      {
        name: "geoip2",
        versions: "0.4.0",
        link: "./java-libraries/",
      },
      {
        name: "geronimo-openapi",
        versions: "1.0.14",
        link: "./java-libraries/",
      },
      {
        name: "geronimo-xbean",
        versions: "3.7 | 3.11 | 4.12 | 4.15 | 4.27",
        link: "./java-libraries/",
      },
      {
        name: "gitective",
        versions: "0.9.53",
        link: "./java-libraries/",
      },
      {
        name: "GlassFish HK2",
        versions: "2.2.0 | 2.5.0-b42 | 2.6.1 | 3.0.4 | 3.0.5",
        link: "./java-libraries/",
      },
      {
        name: "glusterfs-hadoop",
        versions: "2.3.13",
        link: "./java-libraries/",
      },
      {
        name: "gmavenplus",
        versions: "1.6 | 1.7.0 | 3.0.2",
        link: "./java-libraries/",
      },
      {
        name: "google-api-java-client",
        versions: "1.22.0 | 1.29.2 | 1.30.0 | 1.30.5 | 1.30.9 | 1.30.10 | 1.31.1 | 1.35.1 | 2.0.1 | 2.2.0 | 2.7.0 | 2.7.2",
        link: "./java-libraries/",
      },
      {
        name: "google-api-java-client-services",
        versions: "v1-rev20210127-1.31.0 | v1-rev20241008-2.0.0 | v1-rev20250312-2.0.0 | v1-rev20251118-2.0.0",
        link: "./java-libraries/",
      },
      {
        name: "google-api-services-drive",
        versions: "v2-rev297-1.22.0",
        link: "./java-libraries/",
      },
      {
        name: "google-auth-library-java",
        versions: "0.4.0 | 0.6.1 | 0.9.0 | 0.11.0 | 0.13.0 | 0.15.0 | 0.16.1 | 0.16.2 | 0.17.1 | 0.18.0 | 0.19.0 | 0.20.0 | 0.21.0 | 0.21.1 | 0.22.2 | 0.27.0 | 1.0.0 | 1.1.0 | 1.2.1 | 1.3.0 | 1.4.0 | 1.5.3 | 1.6.0 | 1.7.0 | 1.11.0 | 1.12.1 | 1.12.2 | 1.16.0 | 1.16.1",
        link: "./java-libraries/",
      },
      {
        name: "google-cloud-java",
        versions: "0.95.1 | 1.32.0 | 1.40.0 | 1.100.1 | 3.2.10",
        link: "./java-libraries/",
      },
      {
        name: "Google Gson",
        versions: "2.1 | 2.2.2 | 2.2.4 | 2.3 | 2.3.1 | 2.4 | 2.5 | 2.6.1 | 2.6.2 | 2.7 | 2.8.5 | 2.8.5.hibernate02 | 2.8.7 | 2.8.8 | 2.8.9 | 2.9.0 | 2.9.1 | 2.10.1 | 2.11.0",
        link: "./java-libraries/",
      },
      {
        name: "Google Guava",
        versions: "10.0.1 | 11.0 | 12.0 | 12.0.1 | 13.0 | 14.0-rc1 | 14.0.1 | 16.0.1 | 18.0 | 19.0-rc3 | 19.0 | 20.0 | 22.0 | 22.0-android | 23.0 | 23.5-jre | 23.6.1-jre | 23.6-android | 24.1.1-jre | 24.1-jre | 25.0-jre | 25.1-android | 25.1-jre | 26.0-android | 26.0-jre | 27.0.1-android | 27.0.1-jre | 27.1-android | 27.1-jre | 28.0-android | 28.1-android | 28.1-jre | 28.2-android | 28.2-jre | 29.0-jre | 30.0-jre | 30.1.1-android | 30.1-jre | 30.1.1-jre | 31.0.1-android | 31.1-android | 31.1-jre",
        link: "./java-libraries/",
      },
      {
        name: "Google Guice",
        versions: "4.0 | 4.1.0 | 4.2.0 | 4.2.1 | 4.2.2 | 6.0.0 | 7.0.0",
        link: "./java-libraries/",
      },
      {
        name: "google-cloud-nio",
        versions: "0.122.11",
        link: "./java-libraries/",
      },
      {
        name: "google-http-java-client",
        versions: "1.15.0-rc | 1.19.0 | 1.20.0 | 1.21.0 | 1.22.0 | 1.25.0 | 1.29.0 | 1.29.2 | 1.30.0 | 1.30.1 | 1.31.0 | 1.32.1 | 1.33.0 | 1.34.0 | 1.34.2 | 1.35.0 | 1.36.0 | 1.38.0 | 1.39.0 | 1.39.2 | 1.40.0 | 1.41.5 | 1.42.0 | 1.42.2 | 1.43.1 | 1.43.3 | 1.44.1 | 1.45.0 | 1.45.3 | 1.46.0 | 1.46.2 | 1.46.3 | 2.0.2 | 2.0.3",
        link: "./java-libraries/",
      },
      {
        name: "google-maps-services-java",
        versions: "0.2.9",
        link: "./java-libraries/",
      },
      {
        name: "Google OAuth Client Library for Java",
        versions: "1.25.0 | 1.30.4 | 1.30.5 | 1.31.0 | 1.34.1 | 1.35.0 | 1.36.0 | 1.37.0 | 1.39.0",
        link: "./java-libraries/",
      },
      {
        name: "googleapis",
        versions: "1.3.0",
        link: "./java-libraries/",
      },
      {
        name: "gora",
        versions: "0.8",
        link: "./java-libraries/",
      },
      {
        name: "governator",
        versions: "1.2.7 | 1.12.10",
        link: "./java-libraries/",
      },
      {
        name: "gradle-info-plugin",
        versions: "3.0.3",
        link: "./java-libraries/",
      },
      {
        name: "Grails Core",
        versions: "2.5.6 | 5.3.6 | 6.2.1 | 6.2.3",
        link: "./java-libraries/",
      },
      {
        name: "Grails Data Mapping",
        versions: "3.1.5.RELEASE | 7.2.1 | 7.3.2 | 7.3.3 | 7.3.4 | 8.0.0-RC1 | 8.0.0 | 8.0.2 | 8.0.3 | 8.0.4 | 8.1.2",
        link: "./java-libraries/",
      },
      {
        name: "Grails GSP",
        versions: "2.5.6 | 5.2.1 | 5.2.2 | 6.0.0 | 6.1.0 | 6.1.2 | 6.1.3 | 6.2.2 | 6.2.4",
        link: "./java-libraries/",
      },
      {
        name: "Grails Plugin Converters",
        versions: "5.0.0",
        link: "./java-libraries/",
      },
      {
        name: "GraphQL Java",
        versions: "18.2 | 18.3 | 19.1 | 19.2 | 21.5 | 22.3 | 22.4 | 24.3",
        link: "./java-libraries/",
      },
      {
        name: "graphql-java-servlet",
        versions: "14.0.0",
        link: "./java-libraries/",
      },
      {
        name: "grpc-google-iam-v1",
        versions: "1.1.2 | 1.1.7 | 1.2.0 | 1.2.3 | 1.3.4 | 1.5.2 | 1.9.2",
        link: "./java-libraries/",
      },
      {
        name: "gRPC-Java",
        versions: "1.12.0 | 1.15.0 | 1.16.1 | 1.21.0 | 1.26.0 | 1.27.2 | 1.28.0 | 1.28.1 | 1.37.0 | 1.41.0 | 1.43.2 | 1.44.0 | 1.44.1 | 1.50.2 | 1.51.0 | 1.53.0 | 1.68.1 | 1.68.2",
        link: "./java-libraries/",
      },
      {
        name: "gwtp",
        versions: "1.6",
        link: "./java-libraries/",
      },
      {
        name: "H2",
        versions: "1.0.69 | 1.3.176 | 1.4.200 | 2.1.210",
        link: "./java-libraries/",
      },
      {
        name: "hal",
        versions: "3.5.12.Final | 3.6.5.Final",
        link: "./java-libraries/",
      },
      {
        name: "handlebars.java",
        versions: "4.0.6 | 4.0.7 | 4.1.2 | 4.2.0 | 4.3.0 | 4.3.1 | 4.4.0",
        link: "./java-libraries/",
      },
      {
        name: "hapi-fhir",
        versions: "2.2",
        link: "./java-libraries/",
      },
      {
        name: "hawtdb",
        versions: "1.6",
        link: "./java-libraries/",
      },
      {
        name: "hawtio",
        versions: "1.5.5 | 2.11.0 | 2.14.2 | 2.15.0",
        link: "./java-libraries/",
      },
      {
        name: "hawtjni",
        versions: "1.0 | 1.5 | 1.7 | 1.8 | 1.9 | 1.13 | 1.15 | 1.16 | 1.17",
        link: "./java-libraries/",
      },
      {
        name: "Hazelcast",
        versions: "3.12.6 | 3.12.9 | 3.12.10 | 3.12.12 | 4.2.8",
        link: "./java-libraries/",
      },
      {
        name: "hbase",
        versions: "0.98.3-hadoop2 | 1.2.6 | 1.4.8 | 1.4.13 | 2.6.0-hadoop3",
        link: "./java-libraries/",
      },
      {
        name: "HdrHistogram",
        versions: "2.1.6 | 2.1.8 | 2.1.10 | 2.1.11 | 2.1.12",
        link: "./java-libraries/",
      },
      {
        name: "Hibernate",
        versions: "3.2.2.ga | 3.2.4.ga | 3.2.4.sp1 | 3.3.1.ga | 3.6.6.Final | 4.2.5.Final | 4.3.6.Final | 4.3.11.Final | 5.0.12.Final | 5.1.9.Final | 5.1.10.Final | 5.3.6.Final | 5.3.12.Final | 5.3.28.Final | 5.4.3.Final | 5.4.30.Final | 5.4.31.Final | 5.4.32.Final | 5.4.33.Final | 5.5.6.Final | 5.5.9.Final | 5.6.15.Final | 6.0.1.Final | 6.0.2.Final | 6.1.7.Final | 6.2.20.Final | 6.4.4.Final | 6.4.10.Final | 6.5.3.Final | 6.6.35.Final | 6.6.38.Final | 6.6.39.Final",
        link: "./hibernate/",
      },
      {
        name: "Hibernate Commons Annotations",
        versions: "5.1.2.Final",
        link: "./hibernate/",
      },
      {
        name: "Hibernate Search",
        versions: "5.5.8.Final | 5.11.10.Final | 6.1.7.Final | 7.1.2.Final",
        link: "./hibernate/",
      },
      {
        name: "Hibernate Validator",
        versions: "4.1.0.Final | 4.2.0.Final | 4.3.1.Final | 4.3.2.Final | 5.0.0.Final | 5.4.3.Final | 6.0.17.Final | 6.0.23.Final | 6.1.2.Final | 6.2.5.Final | 8.0.1.Final | 8.0.2.Final | 8.0.3.Final",
        link: "./hibernate/",
      },
      {
        name: "HornetQ",
        versions: "2.3.0.CR1 | 2.4.7.Final | 2.4.8.Final | 2.4.9.Final",
        link: "./java-libraries/",
      },
      {
        name: "Hosebird Client (hbc)",
        versions: "2.2.0",
        link: "./java-libraries/",
      },
      {
        name: "HPPC",
        versions: "0.7.1 | 0.7.2 | 0.8.1",
        link: "./java-libraries/",
      },
      {
        name: "HtmlUnit",
        versions: "1.11 | 2.19 | 2.70.0",
        link: "./java-libraries/",
      },
      {
        name: "htmlunit-neko",
        versions: "2.40.0",
        link: "./java-libraries/",
      },
      {
        name: "http-client",
        versions: "1.0.3 | 1.0.4 | 1.1.1.RELEASE | 2.0.1.RELEASE | 2.1.0.RELEASE | 3.2.0.RELEASE | 3.8.0.RELEASE | 3.12.1",
        link: "./java-libraries/",
      },
      {
        name: "huaweicloud-sdk-java-obs",
        versions: "3.20.6",
        link: "./java-libraries/",
      },
      {
        name: "hystrix",
        versions: "1.4.3",
        link: "./java-libraries/",
      },
      {
        name: "ical4j",
        versions: "1.0.7",
        link: "./java-libraries/",
      },
      {
        name: "incubator-retired-slider",
        versions: "0.90.2-incubating",
        link: "./java-libraries/",
      },
      {
        name: "Infinispan",
        versions: "6.0.0.Final | 11.0.18.Final",
        link: "./java-libraries/",
      },
      {
        name: "influxdb-client-java",
        versions: "4.0.0",
        link: "./java-libraries/",
      },
      {
        name: "influxdb-java",
        versions: "2.14 | 2.22",
        link: "./java-libraries/",
      },
      {
        name: "iota-java",
        versions: "1.0.0-beta3",
        link: "./java-libraries/",
      },
      {
        name: "iron_mq_java",
        versions: "3.0.5",
        link: "./java-libraries/",
      },
      {
        name: "ironjacamar",
        versions: "1.4.17.Final | 1.5.3.Final | 1.5.9.Final",
        link: "./java-libraries/",
      },
      {
        name: "iText",
        versions: "2.0.8 | 2.1.7",
        link: "./java-libraries/",
      },
      {
        name: "iTextPDF",
        versions: "5.0.6",
        link: "./java-libraries/",
      },
      {
        name: "jackcess",
        versions: "2.1.0 | 2.1.1 | 2.1.2 | 2.1.3 | 2.1.4 | 2.1.8 | 2.1.12 | 3.0.0 | 3.0.1 | 4.0.0 | 4.0.1 | 4.0.5 | 4.0.8",
        link: "./java-libraries/",
      },
      {
        name: "jackcess-encrypt",
        versions: "2.1.1 | 2.1.2 | 2.1.4 | 3.0.0 | 4.0.1 | 4.0.2 | 4.0.3",
        link: "./java-libraries/",
      },
      {
        name: "Jackson 3",
        versions: "3.0.3 | 3.1.2",
        link: "./jackson/",
      },
      {
        name: "Jackson 2 Core",
        versions: "2.1 | 2.2 | 2.3 | 2.4 | 2.5 | 2.6 | 2.7 | 2.8 | 2.9 | 2.10 | 2.11 | 2.12 | 2.13 | 2.14 | 2.15 | 2.16 | 2.17 | 2.18 | 2.19 | 2.20 | 2.21",
        link: "./jackson/",
      },
      {
        name: "Jackson Data Formats",
        versions: "2.4 | 2.5 | 2.6 | 2.7 | 2.8 | 2.9 | 2.10 | 2.11 | 2.12 | 2.13 | 2.14 | 2.15 | 2.16 | 2.17 | 2.18 | 2.19 | 2.21",
        link: "./jackson/",
      },
      {
        name: "Jackson Data Types",
        versions: "2.4 | 2.9 | 2.10 | 2.11 | 2.13 | 2.14 | 2.15 | 2.16 | 2.17 | 2.18 | 2.19",
        link: "./jackson/",
      },
      {
        name: "Jackson JAX-RS Providers",
        versions: "2.9 | 2.11 | 2.12 | 2.13 | 2.15 | 2.16 | 2.17",
        link: "./jackson/",
      },
      {
        name: "Jackson Modules",
        versions: "2.2 | 2.4 | 2.5 | 2.6 | 2.8 | 2.9 | 2.10 | 2.11 | 2.13 | 2.14 | 2.15 | 2.16 | 2.17 | 2.18 | 2.19",
        link: "./jackson/",
      },
      {
        name: "Jackson jr",
        versions: "2.7 | 2.9 | 2.10 | 2.12 | 2.13 | 2.16 | 2.17 | 2.19",
        link: "./jackson/",
      },
      {
        name: "Jackson 1.x",
        versions: "1.4 | 1.5 | 1.7 | 1.8 | 1.9",
        link: "./jackson/",
      },
      {
        name: "jackson-coreutils",
        versions: "1.6 | 1.8",
        link: "./java-libraries/",
      },
      {
        name: "jaeger-analytics-java",
        versions: "0.7.0",
        link: "./java-libraries/",
      },
      {
        name: "jaeger-client-java",
        versions: "0.33.1 | 0.34.0 | 1.2.0 | 1.5.0 | 1.6.0 | 1.8.1",
        link: "./java-libraries/",
      },
      {
        name: "jakarta.servlet.jsp.jstl",
        versions: "1.2.5",
        link: "./java-libraries/",
      },
      {
        name: "james-mime4j",
        versions: "0.8.7 | 0.8.9",
        link: "./java-libraries/",
      },
      {
        name: "jandex",
        versions: "3.0.0 | 3.0.3 | 3.0.5 | 3.1.2 | 3.1.5 | 3.2.0 | 3.2.3",
        link: "./java-libraries/",
      },
      {
        name: "Jansi",
        versions: "1.11",
        link: "./java-libraries/",
      },
      {
        name: "JasperReports",
        versions: "3.7.4 | 6.2.2 | 6.21.5",
        link: "./java-libraries/",
      },
      {
        name: "jastow",
        versions: "2.0.3.Final | 2.0.7.Final",
        link: "./java-libraries/",
      },
      {
        name: "java-apns",
        versions: "1.0.0.Beta6",
        link: "./java-libraries/",
      },
      {
        name: "java-client",
        versions: "5.2.0",
        link: "./java-libraries/",
      },
      {
        name: "java-couchbase-encryption",
        versions: "1.0.0",
        link: "./java-libraries/",
      },
      {
        name: "Java Docker API Client",
        versions: "3.0.14 | 3.2.11 | 3.2.13 | 3.3.0 | 3.3.6 | 3.4.2",
        link: "./java-libraries/",
      },
      {
        name: "Java Expression Language (EL) API",
        versions: "3.0.0",
        link: "./java-libraries/",
      },
      {
        name: "java-datastore",
        versions: "0.65.0 | 0.95.1 | 0.100.1 | 0.102.4 | 1.3.0 | 1.6.3 | 1.105.0 | 2.1.2 | 2.7.0 | 2.11.4 | 2.19.1 | 2.24.2 | 2.24.3 | 2.28.0 | 2.28.1 | 2.32.3 | 2.33.0 | 2.33.2",
        link: "./java-libraries/",
      },
      {
        name: "java-diff-utils",
        versions: "4.0",
        link: "./java-libraries/",
      },
      {
        name: "java-genai",
        versions: "1.37.0",
        link: "./java-libraries/",
      },
      {
        name: "java-jwt",
        versions: "3.2.0 | 3.4.0",
        link: "./java-libraries/",
      },
      {
        name: "java-lang",
        versions: "6.8.2",
        link: "./java-libraries/",
      },
      {
        name: "java-opensaml",
        versions: "2.5.1-1 | 2.6.1 | 3.1.1 | 3.3.0 | 3.3.1 | 3.4.5",
        link: "./java-libraries/",
      },
      {
        name: "java-pubsub",
        versions: "1.116.0",
        link: "./java-libraries/",
      },
      {
        name: "Java SDK for SQL API of Azure Cosmos DB",
        versions: "2.4.5",
        link: "./java-libraries/",
      },
      {
        name: "java-logging",
        versions: "1.82.0 | 3.6.1 | 3.14.5",
        link: "./java-libraries/",
      },
      {
        name: "java-storage",
        versions: "1.113.14 | 2.0.1-alpha | 2.15.0 | 2.15.0-alpha | 2.22.2 | 2.28.0 | 2.44.1 | 2.51.0",
        link: "./java-libraries/",
      },
      {
        name: "java-support",
        versions: "7.3.0 | 7.5.2 | 8.4.0",
        link: "./java-libraries/",
      },
      {
        name: "java-util",
        versions: "0.27.4 | 0.27.10 | 1.9.0",
        link: "./java-libraries/",
      },
      {
        name: "java-xmltooling",
        versions: "1.3.2-1",
        link: "./java-libraries/",
      },
      {
        name: "javaparser",
        versions: "3.17.0 | 3.20.2 | 3.24.2 | 3.24.4 | 3.25.1",
        link: "./java-libraries/",
      },
      {
        name: "jaxb-istack-commons",
        versions: "2.13 | 3.0.5 | 3.0.7 | 3.0.8 | 4.1.1 | 4.1.2",
        link: "./java-libraries/",
      },
      {
        name: "jaxb-ri",
        versions: "2.2.7 | 2.3.0 | 2.3.1 | 2.3.3-b02 | 2.3.4 | 2.3.5 | 2.3.9 | 4.0.0 | 4.0.1 | 4.0.5 | 4.0.6 | 20110809",
        link: "./java-libraries/",
      },
      {
        name: "jaxb2-basics-runtime",
        versions: "0.6.4 | 0.12.0",
        link: "./java-libraries/",
      },
      {
        name: "jaxbintros",
        versions: "1.0.2.GA | 1.0.3.GA | 2.0.0",
        link: "./java-libraries/",
      },
      {
        name: "jaxws-undertow-httpspi",
        versions: "1.0.1.Final | 2.0.0.Final",
        link: "./java-libraries/",
      },
      {
        name: "Jayway JsonPath",
        versions: "1.2 | 2.2.0 | 2.4.0 | 2.5.0 | 2.6.0 | 2.7.0 | 2.8.0 | 2.9.0",
        link: "./java-libraries/",
      },
      {
        name: "jboss-ejb-client",
        versions: "4.0.2.Final | 4.0.9.Final | 4.0.23.Final | 4.0.44.Final | 4.0.47.Final | 5.0.0.Final | 5.0.1.Final",
        link: "./java-libraries/",
      },
      {
        name: "jboss-remoting",
        versions: "5.0.0.Beta25 | 5.0.0.Final | 5.0.5.Final | 5.0.15.Final | 5.0.17.Final | 5.0.23.Final | 5.0.24.Final | 5.0.25.Final | 5.0.26.Final | 5.0.27.Final | 5.0.30.Final",
        link: "./java-libraries/",
      },
      {
        name: "jbossws-common",
        versions: "3.2.0.Final | 3.2.3.Final | 3.3.3.Final",
        link: "./java-libraries/",
      },
      {
        name: "jbossws-cxf",
        versions: "5.2.0.Final | 5.3.0.Final | 5.5.0.Final",
        link: "./java-libraries/",
      },
      {
        name: "jcifs",
        versions: "2.1.37 | 2.1.40",
        link: "./java-libraries/",
      },
      {
        name: "jclouds",
        versions: "1.9.1 | 2.0.0 | 2.1.1",
        link: "./java-libraries/",
      },
      {
        name: "jdependency",
        versions: "2.1.1",
        link: "./java-libraries/",
      },
      {
        name: "JDOM",
        versions: "1.0 | 1.1.3 | 2.0.2 | 2.0.4 | 2.0.5 | 2.0.6",
        link: "./java-libraries/",
      },
      {
        name: "jedis",
        versions: "4.2.3",
        link: "./java-libraries/",
      },
      {
        name: "jena",
        versions: "3.12.0",
        link: "./java-libraries/",
      },
      {
        name: "jersey",
        versions: "2.27 | 2.28 | 2.30.1 | 2.32 | 2.33 | 2.34 | 2.35 | 3.1.10 | 3.1.11",
        link: "./java-libraries/",
      },
      {
        name: "jersey-1.x",
        versions: "1.20 | 1.22.0",
        link: "./java-libraries/",
      },
      {
        name: "jetcd",
        versions: "0.5.11 | 0.7.5",
        link: "./java-libraries/",
      },
      {
        name: "Jettison",
        versions: "1.3.1 | 1.3.2 | 1.3.3 | 1.3.8 | 1.4.0 | 1.4.1",
        link: "./java-libraries/",
      },
      {
        name: "JExcelApi",
        versions: "2.6.10",
        link: "./java-libraries/",
      },
      {
        name: "jFairy",
        versions: "0.5.9",
        link: "./java-libraries/",
      },
      {
        name: "jgroups-aws",
        versions: "0.9.5.Final",
        link: "./java-libraries/",
      },
      {
        name: "jgroups-azure",
        versions: "1.2.0.Final | 1.2.1.Final | 1.3.1.Final | 2.0.2.Final",
        link: "./java-libraries/",
      },
      {
        name: "jgroups-raft",
        versions: "0.4.2.Final",
        link: "./java-libraries/",
      },
      {
        name: "jhighlight",
        versions: "1.0.3 | 1.1.0",
        link: "./java-libraries/",
      },
      {
        name: "jibx",
        versions: "1.2.5 | 1.2.6",
        link: "./java-libraries/",
      },
      {
        name: "jimfs",
        versions: "1.1",
        link: "./java-libraries/",
      },
      {
        name: "JJWT",
        versions: "0.4 | 0.9.1 | 0.11.1 | 0.11.2",
        link: "./java-libraries/",
      },
      {
        name: "JLine",
        versions: "3.3.1 | 3.9.0 | 3.11.0 | 3.12.1 | 3.13.2 | 3.16.0 | 3.17.1 | 3.19.0 | 3.21.0 | 3.22.0 | 3.23.0 | 3.26.1 | 3.29.0",
        link: "./java-libraries/",
      },
      {
        name: "jmh",
        versions: "1.9.2 | 1.10.2 | 1.11.1 | 1.12 | 1.14.1 | 1.20 | 1.21",
        link: "./java-libraries/",
      },
      {
        name: "jmock-library",
        versions: "2.6.0 | 2.8.2",
        link: "./java-libraries/",
      },
      {
        name: "jmx_exporter",
        versions: "0.17.1",
        link: "./java-libraries/",
      },
      {
        name: "JNR (Java Native Runtime)",
        versions: "0.3 | 0.4 | 0.12 | 0.14 | 0.15 | 0.18 | 0.20 | 0.22 | 1.0.3 | 1.0.4 | 1.1.2 | 1.1.6 | 2.0.0 | 2.0.1 | 2.0.7 | 2.0.9 | 2.1.0 | 2.1.1 | 2.1.2 | 2.1.4 | 2.1.5 | 2.1.7 | 2.1.8 | 2.1.9 | 3.0.9 | 3.0.27 | 3.0.29 | 3.0.33 | 3.0.41 | 3.0.44 | 3.0.46 | 3.0.47",
        link: "./java-libraries/",
      },
      {
        name: "joda-time-hibernate",
        versions: "1.3",
        link: "./java-libraries/",
      },
      {
        name: "jolt",
        versions: "0.1.1",
        link: "./java-libraries/",
      },
      {
        name: "jooq",
        versions: "3.13.6 | 3.14.8 | 3.14.9 | 3.14.13 | 3.14.15 | 3.14.16 | 3.18.22 | 3.19.23 | 3.19.29",
        link: "./java-libraries/",
      },
      {
        name: "jose4j",
        versions: "0.4.4 | 0.6.5 | 0.7.7 | 0.7.9 | 0.7.11 | 0.8.0",
        link: "./java-libraries/",
      },
      {
        name: "joss",
        versions: "0.10.4",
        link: "./java-libraries/",
      },
      {
        name: "jpgpj",
        versions: "1.2",
        link: "./java-libraries/",
      },
      {
        name: "jruby",
        versions: "1.7.26",
        link: "./java-libraries/",
      },
      {
        name: "jsendnsca",
        versions: "2.1.1",
        link: "./java-libraries/",
      },
      {
        name: "jsf-impl",
        versions: "2.3.3.SP1 | 2.3.9.SP03",
        link: "./java-libraries/",
      },
      {
        name: "jsmpp",
        versions: "2.3.7",
        link: "./java-libraries/",
      },
      {
        name: "json-flattener",
        versions: "0.13.0",
        link: "./java-libraries/",
      },
      {
        name: "JSON-java",
        versions: "20090211 | 20140107 | 20160810 | 20170516 | 20201115 | 20211205 | 20220320 | 20230227",
        link: "./java-libraries/",
      },
      {
        name: "jsonld-java",
        versions: "0.12.3",
        link: "./java-libraries/",
      },
      {
        name: "json-patch",
        versions: "0.0.0 | 1.6 | 1.9 | 1.13",
        link: "./java-libraries/",
      },
      {
        name: "json-schema-core",
        versions: "1.2.5 | 1.2.8",
        link: "./java-libraries/",
      },
      {
        name: "jsonschema-generator",
        versions: "4.37.0 | 4.38.0",
        link: "./java-libraries/",
      },
      {
        name: "json-schema-validator",
        versions: "0.1.25 | 1.0.36 | 1.0.48 | 1.0.64 | 2.0.0 | 2.2.6 | 2.2.8",
        link: "./java-libraries/",
      },
      {
        name: "json-smart",
        versions: "1.1 | 1.1.1 | 1.2 | 1.3.1 | 1.3.2 | 1.3.3 | 2.2.1 | 2.3 | 2.3.1 | 2.4.2 | 2.4.7 | 2.4.8 | 2.4.9 | 2.4.11 | 2.5.0 | 2.5.1 | 2.5.2",
        link: "./java-libraries/",
      },
      {
        name: "json-io",
        versions: "2.5.1 | 2.9.4",
        link: "./java-libraries/",
      },
      {
        name: "JSONassert",
        versions: "1.2.3",
        link: "./java-libraries/",
      },
      {
        name: "jsonschema2pojo",
        versions: "0.4.23 | 1.1.0",
        link: "./java-libraries/",
      },
      {
        name: "jsonsurfer",
        versions: "0.11",
        link: "./java-libraries/",
      },
      {
        name: "jsoup",
        versions: "1.7.2 | 1.7.3 | 1.8.3 | 1.11.2 | 1.11.3 | 1.12.1 | 1.13.1 | 1.14.2 | 1.15.3 | 1.15.4 | 1.16.2 | 1.17.2 | 1.22.2",
        link: "./java-libraries/",
      },
      {
        name: "jsp-api",
        versions: "3.0.0",
        link: "./java-libraries/",
      },
      {
        name: "jung",
        versions: "1.7.2",
        link: "./java-libraries/",
      },
      {
        name: "JUnit",
        versions: "4.12 | 4.13 | 5.0.0 | 5.0.2 | 5.3.1 | 5.4.0 | 5.4.2 | 5.5.2 | 5.6.0 | 5.6.3 | 5.7.0-M1 | 5.7.1 | 5.7.2",
        link: "./java-libraries/",
      },
      {
        name: "junit-platform",
        versions: "1.0.0 | 1.2.0 | 1.3.1 | 1.4.2 | 1.5.2 | 1.6.0 | 1.6.1 | 1.6.3 | 1.7.1 | 1.7.2 | 1.9.0 | 1.9.1 | 1.9.2 | 1.9.3 | 1.10.2 | 1.10.3 | 1.10.5 | 1.11.0 | 1.11.3 | 1.11.4",
        link: "./java-libraries/",
      },
      {
        name: "junrar",
        versions: "0.7",
        link: "./java-libraries/",
      },
      {
        name: "jvm-redis-authx-entraid",
        versions: "0.1.1-beta2",
        link: "./java-libraries/",
      },
      {
        name: "jwebunit",
        versions: "1.4.1",
        link: "./java-libraries/",
      },
      {
        name: "jwks-rsa-java",
        versions: "0.22.0",
        link: "./java-libraries/",
      },
      {
        name: "jws-api",
        versions: "2.1.0",
        link: "./java-libraries/",
      },
      {
        name: "jxls",
        versions: "1.0.1 | 1.0.6 | 2.8.1",
        link: "./java-libraries/",
      },
      {
        name: "Kotlin",
        versions: "1.2.60 | 1.2.71 | 1.4.20 | 1.6.0 | 1.9.24 | 1.9.25",
        link: "./java-libraries/",
      },
      {
        name: "kryo",
        versions: "2.21 | 2.24.0 | 3.0.3 | 4.0.1 | 4.0.2 | 4.0.3",
        link: "./java-libraries/",
      },
      {
        name: "kryo-serializers",
        versions: "0.43",
        link: "./java-libraries/",
      },
      {
        name: "kubernetes-client",
        versions: "5.12.4",
        link: "./java-libraries/",
      },
      {
        name: "kubernetes-client-java",
        versions: "18.0.0",
        link: "./java-libraries/",
      },
      {
        name: "language-detector",
        versions: "0.5 | 0.6",
        link: "./java-libraries/",
      },
      {
        name: "Less4j",
        versions: "1.12.0",
        link: "./java-libraries/",
      },
      {
        name: "Lettuce",
        versions: "5.0.2.RELEASE | 5.3.7.RELEASE | 6.0.4.RELEASE | 6.0.5.RELEASE | 6.0.8.RELEASE | 6.1.8.RELEASE | 6.1.9.RELEASE | 6.1.10.RELEASE | 6.2.4.RELEASE | 6.3.2.RELEASE | 6.4.2.RELEASE",
        link: "./java-libraries/",
      },
      {
        name: "leveldb",
        versions: "0.2 | 0.6 | 0.9",
        link: "./java-libraries/",
      },
      {
        name: "lightcouch",
        versions: "0.0.6 | 0.2.0",
        link: "./java-libraries/",
      },
      {
        name: "linkedin-utils",
        versions: "1.4.0",
        link: "./java-libraries/",
      },
      {
        name: "liquibase-core",
        versions: "3.5.1 | 3.5.3 | 3.5.5 | 3.6.3 | 3.8.8",
        link: "./java-libraries/",
      },
      {
        name: "LittleProxy",
        versions: "0.4",
        link: "./java-libraries/",
      },
      {
        name: "log4j2-jboss-logmanager",
        versions: "1.1.1.Final | 2.0.1.Final",
        link: "./java-libraries/",
      },
      {
        name: "Logback",
        versions: "0.9.18 | 1.0.0 | 1.1.2 | 1.1.7 | 1.1.10 | 1.2.3 | 1.2.5 | 1.2.10 | 1.2.11 | 1.2.12 | 1.2.13 | 1.3.14 | 1.4.7 | 1.4.11 | 1.4.14 | 1.5.16 | 1.5.18 | 1.5.22",
        link: "./java-libraries/",
      },
      {
        name: "lyra",
        versions: "0.3.1",
        link: "./java-libraries/",
      },
      {
        name: "LZ4 Java",
        versions: "1.2.0 | 1.3.0 | 1.4.0 | 1.4.1 | 1.5.0 | 1.7.1 | 1.8.0 | 1.8.1",
        link: "./java-libraries/",
      },
      {
        name: "mahout",
        versions: "0.6",
        link: "./java-libraries/",
      },
      {
        name: "maven",
        versions: "2.0.2 | 2.0.8 | 2.0.11 | 3.0-alpha-2 | 3.0 | 3.0.1 | 3.1.0 | 3.2.1 | 3.2.2 | 3.2.5 | 3.3.1 | 3.3.3 | 3.3.9 | 3.5.0 | 3.5.2 | 3.6.0 | 3.6.1 | 3.6.2 | 3.6.3 | 3.8.4 | 3.8.6 | 3.8.8 | 3.8.9 | 3.9.9 | 3.9.10 | 3.9.16 | 4.0.0-alpha-7",
        link: "./java-libraries/",
      },
      {
        name: "maven-archiver",
        versions: "2.6 | 3.1.1 | 3.2.0 | 3.5.0 | 3.5.2 | 3.6.0 | 3.6.1 | 3.6.2",
        link: "./java-libraries/",
      },
      {
        name: "maven-artifact-transfer",
        versions: "0.9.1 | 0.10.1 | 0.11.0 | 0.12.0 | 0.13.1",
        link: "./java-libraries/",
      },
      {
        name: "maven-common-artifact-filters",
        versions: "1.3 | 1.4 | 3.0.0 | 3.0.1 | 3.1.0 | 3.1.1",
        link: "./java-libraries/",
      },
      {
        name: "maven-compiler-plugin",
        versions: "2.0.2 | 3.5.1 | 3.8.0 | 3.10.1",
        link: "./java-libraries/",
      },
      {
        name: "maven-doxia",
        versions: "1.0-alpha-9 | 1.0-alpha-10 | 1.1 | 1.6 | 1.7 | 1.7.4 | 1.9.2 | 1.11.1",
        link: "./java-libraries/",
      },
      {
        name: "maven-doxia-sitetools",
        versions: "1.0 | 1.6 | 1.7.4 | 1.9.2 | 1.11.1 | 2.0.0",
        link: "./java-libraries/",
      },
      {
        name: "maven-enforcer",
        versions: "1.0 | 1.4.1 | 3.4.1 | 3.5.0",
        link: "./java-libraries/",
      },
      {
        name: "maven-file-management",
        versions: "1.2.1 | 3.0.0 | 3.1.0",
        link: "./java-libraries/",
      },
      {
        name: "maven-filtering",
        versions: "3.1.1 | 3.3.0",
        link: "./java-libraries/",
      },
      {
        name: "maven-invoker",
        versions: "2.0.9 | 3.0.0 | 3.0.1 | 3.3.0",
        link: "./java-libraries/",
      },
      {
        name: "maven-jar-plugin",
        versions: "3.0.2",
        link: "./java-libraries/",
      },
      {
        name: "maven-javadoc-plugin",
        versions: "2.9.1 | 3.0.1 | 3.2.0 | 3.7.0 | 3.11.2",
        link: "./java-libraries/",
      },
      {
        name: "maven-plugin-testing",
        versions: "1.3",
        link: "./java-libraries/",
      },
      {
        name: "maven-plugin-tools",
        versions: "3.1 | 3.2 | 3.3 | 3.4 | 3.5 | 3.5.2 | 3.6.0 | 3.6.1 | 3.6.4 | 3.10.2 | 3.12.0 | 3.13.1 | 3.15.1",
        link: "./java-libraries/",
      },
      {
        name: "maven-resolver",
        versions: "0.9.0.M4 | 1.0.3 | 1.1.1 | 1.3.1 | 1.3.3 | 1.4.1 | 1.4.2 | 1.6.1 | 1.6.2 | 1.6.3 | 1.8.2 | 1.9.2 | 1.9.4 | 1.9.5 | 1.9.13 | 1.9.14 | 1.9.20 | 1.9.22 | 1.9.24 | 1.9.25 | 1.9.27 | 2.0.0-alpha-3 | 2.0.7",
        link: "./java-libraries/",
      },
      {
        name: "maven-scm",
        versions: "1.4",
        link: "./java-libraries/",
      },
      {
        name: "maven-shared-incremental",
        versions: "1.1",
        link: "./java-libraries/",
      },
      {
        name: "maven-shared-io",
        versions: "1.1 | 3.0.0",
        link: "./java-libraries/",
      },
      {
        name: "maven-shared-utils",
        versions: "0.1 | 0.7 | 3.0.0 | 3.0.1 | 3.1.0 | 3.3.3 | 3.3.4 | 3.4.2",
        link: "./java-libraries/",
      },
      {
        name: "maven-wagon",
        versions: "1.0-beta-2 | 1.0-beta-6 | 1.0-beta-7 | 2.4 | 2.5 | 2.6 | 2.9 | 2.12 | 3.1.0 | 3.2.0 | 3.3.2 | 3.3.3 | 3.3.4 | 3.4.0 | 3.4.3 | 3.5.1 | 3.5.2 | 3.5.3",
        link: "./java-libraries/",
      },
      {
        name: "maxmind-db-reader-java",
        versions: "1.0.0",
        link: "./java-libraries/",
      },
      {
        name: "maxminddb",
        versions: "0.2.0",
        link: "./java-libraries/",
      },
      {
        name: "mchange-commons-java",
        versions: "0.2.3.4 | 0.2.11 | 0.2.15 | 0.2.19 | 0.2.20",
        link: "./java-libraries/",
      },
      {
        name: "MCP Java SDK",
        versions: "0.18.3 | 7.2.17",
        link: "./java-libraries/",
      },
      {
        name: "mcp-annotations",
        versions: "0.9.0",
        link: "./java-libraries/",
      },
      {
        name: "mesos",
        versions: "0.18.1 | 0.21.0 | 0.21.1 | 1.4.0 | 1.4.3 | 1.5.0",
        link: "./java-libraries/",
      },
      {
        name: "metadata",
        versions: "13.0.0.Final",
        link: "./java-libraries/",
      },
      {
        name: "Micrometer",
        versions: "1.1.19 | 1.3.9 | 1.3.20 | 1.5.0 | 1.5.3 | 1.5.7 | 1.5.9 | 1.5.12 | 1.5.14 | 1.5.17 | 1.6.1 | 1.6.3 | 1.6.5 | 1.6.6 | 1.6.7 | 1.6.10 | 1.6.13 | 1.7.9 | 1.7.12 | 1.9.15 | 1.9.17 | 1.10.4 | 1.10.6 | 1.10.11 | 1.11.8 | 1.11.12 | 1.12.3 | 1.12.6 | 1.12.11 | 1.12.12 | 1.12.13 | 1.13.14 | 1.13.15 | 1.14.7 | 1.14.12 | 1.14.14 | 1.15.11 | 1.15.12",
        link: "./java-libraries/",
      },
      {
        name: "Micrometer Tracing",
        versions: "1.0.12 | 1.1.13 | 1.2.6 | 1.2.12 | 1.3.13 | 1.4.11 | 1.4.13 | 1.5.0 | 1.5.12",
        link: "./java-libraries/",
      },
      {
        name: "Micronaut",
        versions: "3.3.1 | 3.3.4 | 3.4.3 | 3.5.1 | 3.5.4 | 3.6.0 | 3.8.4 | 3.8.5 | 3.10.3 | 3.10.4 | 4.5.4",
        link: "./java-libraries/",
      },
      {
        name: "micronaut-cache",
        versions: "3.1.1 | 3.3.0 | 3.5.0",
        link: "./java-libraries/",
      },
      {
        name: "Micronaut Spring",
        versions: "4.1.0 | 4.5.0",
        link: "./java-libraries/",
      },
      {
        name: "microprofile-config-api",
        versions: "1.1 | 1.2.1 | 1.3 | 1.4 | 2.0 | 2.0.1",
        link: "./java-libraries/",
      },
      {
        name: "microprofile-fault-tolerance-api",
        versions: "3.0",
        link: "./java-libraries/",
      },
      {
        name: "microprofile-health-api",
        versions: "2.0.1 | 3.1 | 4.0",
        link: "./java-libraries/",
      },
      {
        name: "microprofile-metrics-api",
        versions: "2.0.2 | 2.3 | 2.3.3 | 3.0 | 4.0 | 4.0.1",
        link: "./java-libraries/",
      },
      {
        name: "microprofile-openapi-api",
        versions: "2.0 | 2.0.1",
        link: "./java-libraries/",
      },
      {
        name: "microprofile-opentracing-api",
        versions: "1.1 | 1.3 | 1.3.1 | 2.0",
        link: "./java-libraries/",
      },
      {
        name: "microprofile-rest-client",
        versions: "1.0 | 1.2.0 | 1.3.2 | 1.3.3 | 1.4.1 | 2.0",
        link: "./java-libraries/",
      },
      {
        name: "microsoft-authentication-library-for-java",
        versions: "1.4.0 | 1.13.9 | 1.13.10 | 1.15.0 | 1.15.1 | 1.19.1",
        link: "./java-libraries/",
      },
      {
        name: "milo",
        versions: "0.2.4",
        link: "./java-libraries/",
      },
      {
        name: "mina",
        versions: "1.0.2 | 2.0.0-M2 | 2.0.0-M4 | 2.0.0-M5 | 2.0.4 | 2.0.5 | 2.0.7 | 2.0.9 | 2.2.5",
        link: "./java-libraries/",
      },
      {
        name: "mina-ftpserver",
        versions: "1.0.0",
        link: "./java-libraries/",
      },
      {
        name: "mina-sshd",
        versions: "2.2.0 | 2.7.0",
        link: "./java-libraries/",
      },
      {
        name: "mockito",
        versions: "2.7.2 | 2.15.0 | 2.18.3 | 2.23.0 | 2.23.4 | 2.24.0 | 2.25.1 | 2.26.0 | 2.28.2 | 3.0.0 | 3.2.0 | 3.3.3 | 3.4.4 | 4.0.0 | 4.3.1 | 4.4.0",
        link: "./java-libraries/",
      },
      {
        name: "mockwebserver",
        versions: "0.1.7 | 0.2.2",
        link: "./java-libraries/",
      },
      {
        name: "mojo-executor",
        versions: "1.5 | 2.3.0 | 2.3.1 | 2.4.0",
        link: "./java-libraries/",
      },
      {
        name: "MongoDB Java Driver",
        versions: "4.0.5 | 4.8.2 | 4.9.1 | 4.11.5 | 5.0.1 | 5.2.1",
        link: "./java-libraries/",
      },
      {
        name: "moshi",
        versions: "1.1.0 | 1.5.0 | 1.8.0",
        link: "./java-libraries/",
      },
      {
        name: "Mozilla Rhino",
        versions: "1.7.9 | 1.7.10 | 1.7.15",
        link: "./java-libraries/",
      },
      {
        name: "mustache.java",
        versions: "0.9.3 | 0.9.4 | 0.9.5 | 0.9.6 | 0.9.10 | 0.9.14",
        link: "./java-libraries/",
      },
      {
        name: "MyBatis",
        versions: "2.3.5 | 3.4.6 | 3.5.4",
        link: "./java-libraries/",
      },
      {
        name: "myfaces",
        versions: "1.1.0 | 1.1.1 | 2.1.9 | 2.3.1 | 2.3.8 | 2.3.10 | 3.0.2",
        link: "./java-libraries/",
      },
      {
        name: "MySQL Connector/J",
        versions: "5.1.49 | 8.0.28",
        link: "./java-libraries/",
      },
      {
        name: "nats.java",
        versions: "2.6.5 | 2.8.0",
        link: "./java-libraries/",
      },
      {
        name: "NekoHTML",
        versions: "1.9.22",
        link: "./java-libraries/",
      },
      {
        name: "Neo4j Bolt Connection",
        versions: "2.0.0 | 6.0.2 | 11.0.1",
        link: "./java-libraries/",
      },
      {
        name: "Neo4j Java Driver",
        versions: "1.5.0 | 1.6.3 | 4.0.2 | 4.1.1 | 4.1.2 | 4.4.5 | 4.4.12 | 5.4.0 | 5.13.0 | 5.15.0 | 5.19.0 | 5.25.0 | 5.28.5 | 5.28.10 | 5.28.13",
        link: "./java-libraries/",
      },
      {
        name: "Neo4j-OGM",
        versions: "2.1.6 | 3.0.3 | 3.0.5 | 3.1.5 | 3.1.7 | 3.1.11 | 3.1.22 | 3.2.17",
        link: "./java-libraries/",
      },
      {
        name: "netflix-commons",
        versions: "0.3.0",
        link: "./java-libraries/",
      },
      {
        name: "Netty",
        versions: "3.2.1.Final | 3.2.4.Final | 3.2.5.Final | 3.2.6.Final | 3.4.0.Final | 3.5.5.Final | 3.5.12.Final | 3.5.13.Final | 3.6.2.Final | 3.6.4.Final | 3.6.6.Final | 3.7.0.Final | 3.8.0.Final | 3.9.0.Final | 3.9.4.Final | 3.9.9.Final | 3.10.4.Final | 3.10.5.Final | 3.10.6.Final | 4.0.23.Final | 4.0.25.Final | 4.0.28.Final | 4.0.36.Final | 4.0.37.Final | 4.0.39.Final | 4.0.41.Final | 4.0.42.Final | 4.0.45.Final | 4.0.47.Final | 4.0.48.Final | 4.0.52.Final | 4.0.56.Final | 4.1.3.Final | 4.1.8.Final | 4.1.11.Final | 4.1.12.Final | 4.1.16.Final | 4.1.21.Final | 4.1.22.Final | 4.1.23.Final | 4.1.24.Final | 4.1.27.Final | 4.1.29.Final | 4.1.30.Final | 4.1.31.Final | 4.1.33.Final | 4.1.38.Final | 4.1.39.Final | 4.1.42.Final | 4.1.43.Final | 4.1.45.Final | 4.1.46.Final | 4.1.47.Final | 4.1.48.Final | 4.1.49.Final | 4.1.50.Final | 4.1.51.Final | 4.1.52.Final | 4.1.53.Final | 4.1.56.Final | 4.1.58.Final | 4.1.59.Final | 4.1.60.Final | 4.1.63.Final | 4.1.64.Final | 4.1.66.Final | 4.1.68.Final | 4.1.70.Final | 4.1.72.Final | 4.1.73.Final | 4.1.74.Final | 4.1.75.Final | 4.1.76.Final | 4.1.77.Final | 4.1.78.Final | 4.1.79.Final | 4.1.80.Final | 4.1.81.Final | 4.1.82.Final | 4.1.84.Final | 4.1.86.Final | 4.1.87.Final | 4.1.92.Final | 4.1.93.Final | 4.1.94.Final | 4.1.96.Final | 4.1.99.Final | 4.1.100.Final | 4.1.101.Final | 4.1.104.Final | 4.1.105.Final | 4.1.107.Final | 4.1.108.Final | 4.1.111.Final | 4.1.112.Final | 4.1.113.Final | 4.1.114.Final | 4.1.115.Final | 4.1.117.Final | 4.1.118.Final | 4.1.119.Final | 4.1.122.Final | 4.1.124.Final | 4.1.126.Final | 4.1.127.Final | 4.1.128.Final | 4.1.130.Final | 4.1.132.Final | 4.1.135.Final | 4.2.2.Final | 4.2.10.Final | 4.2.12.Final",
        link: "./java-libraries/",
      },
      {
        name: "Netty Incubator",
        versions: "0.0.13.Final | 0.0.14.Final | 0.0.21.Final | 0.0.24.Final | 0.0.25.Final",
        link: "./java-libraries/",
      },
      {
        name: "Netty Reactive Streams",
        versions: "2.0.4 | 2.0.6",
        link: "./java-libraries/",
      },
      {
        name: "Nimbus JOSE + JWT",
        versions: "3.10 | 6.0.2 | 7.9 | 8.6 | 8.14.1 | 8.18.1 | 8.20.1 | 8.21 | 8.22.1 | 8.23 | 9.8.1 | 9.10.1 | 9.14 | 9.22 | 9.23 | 9.24.4 | 9.31 | 9.35 | 9.37.3 | 9.39.3",
        link: "./java-libraries/",
      },
      {
        name: "Nimbus OAuth 2.0 SDK with OpenID Connect extensions",
        versions: "5.64.4 | 6.0 | 6.5 | 7.0.2 | 7.5 | 8.36.1 | 9.3.1 | 9.9.1 | 9.19 | 9.35 | 9.37 | 9.43.3 | 9.43.4 | 9.43.6 | 11.9.1 | 11.23 | 11.23.1",
        link: "./java-libraries/",
      },
      {
        name: "objenesis",
        versions: "1.0 | 1.1 | 1.2 | 1.3 | 1.4 | 2.1 | 2.2 | 2.5 | 2.5.1 | 2.6",
        link: "./java-libraries/",
      },
      {
        name: "OkHttp3",
        versions: "1.0.2 | 2.4.0 | 2.5.0 | 2.7.4 | 2.7.5 | 3.2.0 | 3.8.0 | 3.8.1 | 3.9.1 | 3.10.0 | 3.11.0 | 3.12.1 | 3.12.12 | 3.14.4 | 3.14.8 | 3.14.9 | 4.7.2 | 4.8.1 | 4.9.0 | 4.9.1 | 4.9.3 | 4.10.0 | 4.11.0",
        link: "./java-libraries/",
      },
      {
        name: "Okio",
        versions: "1.2.0 | 1.4.0 | 1.6.0 | 1.8.0 | 1.13.0 | 1.14.0 | 2.8.0 | 2.10.0",
        link: "./java-libraries/",
      },
      {
        name: "olingo-odata2",
        versions: "2.0.10 | 2.0.11",
        link: "./java-libraries/",
      },
      {
        name: "openai-java",
        versions: "4.17.0",
        link: "./java-libraries/",
      },
      {
        name: "opencensus-java",
        versions: "0.12.3 | 0.18.0 | 0.19.2 | 0.24.0 | 0.28.0 | 0.31.0 | 0.31.1",
        link: "./java-libraries/",
      },
      {
        name: "openejb",
        versions: "2.2.0",
        link: "./java-libraries/",
      },
      {
        name: "OpenMLDB",
        versions: "0.4.4-hotfix1-allinone",
        link: "./java-libraries/",
      },
      {
        name: "opensearch-java",
        versions: "2.23.0",
        link: "./java-libraries/",
      },
      {
        name: "openstack4j",
        versions: "3.0.2",
        link: "./java-libraries/",
      },
      {
        name: "OpenTelemetry Java",
        versions: "1.9.1-alpha | 1.10.0 | 1.21.0 | 1.29.0 | 1.29.0-alpha | 1.31.0-alpha | 1.33.0-alpha | 1.38.0-alpha | 1.41.0-alpha | 1.44.1-alpha | 1.46.0-alpha | 1.51.0",
        link: "./java-libraries/",
      },
      {
        name: "opentelemetry-java-contrib",
        versions: "1.37.0-alpha | 1.43.0-alpha | 1.45.0-alpha",
        link: "./java-libraries/",
      },
      {
        name: "opentelemetry-java-instrumentation",
        versions: "2.15.0",
        link: "./java-libraries/",
      },
      {
        name: "optaplanner",
        versions: "7.14.0.Final",
        link: "./java-libraries/",
      },
      {
        name: "org.ops4j.pax.exam",
        versions: "3.5.0 | 4.12.0 | 4.13.5",
        link: "./java-libraries/",
      },
      {
        name: "org.ops4j.pax.logging",
        versions: "2.0.16 | 2.1.3 | 2.2.8",
        link: "./java-libraries/",
      },
      {
        name: "org.ops4j.pax.url",
        versions: "2.6.10 | 2.6.14",
        link: "./java-libraries/",
      },
      {
        name: "orientdb",
        versions: "3.2.17 | 3.2.26 | 3.2.33",
        link: "./java-libraries/",
      },
      {
        name: "oshi",
        versions: "5.3.5 | 6.4.0",
        link: "./java-libraries/",
      },
      {
        name: "parquet-java",
        versions: "1.4.1 | 1.11.0 | 1.12.2 | 1.12.3",
        link: "./java-libraries/",
      },
      {
        name: "pdfbox",
        versions: "1.8.4 | 1.8.8 | 1.8.12 | 3.0.3 | 3.0.4",
        link: "./java-libraries/",
      },
      {
        name: "perfmark",
        versions: "0.17.0",
        link: "./java-libraries/",
      },
      {
        name: "pgjdbc-ng",
        versions: "0.7.1",
        link: "./java-libraries/",
      },
      {
        name: "picketbox",
        versions: "5.0.2.Final",
        link: "./java-libraries/",
      },
      {
        name: "picocli",
        versions: "3.9.5 | 4.0.1 | 4.1.4 | 4.2.0 | 4.5.2 | 4.6.1 | 4.6.3",
        link: "./java-libraries/",
      },
      {
        name: "Plexus Archiver Component",
        versions: "1.0-alpha-11 | 1.2 | 2.1 | 2.1.2 | 2.2 | 2.8.1 | 3.3 | 3.4 | 3.5 | 3.6.0 | 4.2.0 | 4.2.1 | 4.2.7 | 4.4.0 | 4.8.0 | 4.9.1 | 4.9.2 | 4.10.0",
        link: "./java-libraries/",
      },
      {
        name: "Plexus Build API",
        versions: "0.0.7",
        link: "./java-libraries/",
      },
      {
        name: "plexus-component-factories",
        versions: "1.0-alpha-2 | 1.0-alpha-2.1",
        link: "./java-libraries/",
      },
      {
        name: "Plexus Containers",
        versions: "1.0-alpha-10 | 1.0-alpha-15 | 1.0-alpha-19 | 1.0-alpha-20 | 1.0-alpha-30 | 1.0-alpha-33 | 1.0-alpha-34 | 1.0-beta-3.0.5 | 1.5.5 | 1.6 | 1.7 | 1.7.1 | 2.1.0 | 2.2.0",
        link: "./java-libraries/",
      },
      {
        name: "plexus-i18n",
        versions: "1.0-beta-10",
        link: "./java-libraries/",
      },
      {
        name: "Plexus IO Components",
        versions: "1.0-alpha-3 | 1.0.1 | 2.0.2 | 2.0.4 | 2.3.2 | 2.7.1 | 3.0.0 | 3.0.1 | 3.2.0 | 3.4.0 | 3.4.1 | 3.4.2 | 3.5.0 | 3.5.1",
        link: "./java-libraries/",
      },
      {
        name: "Plexus Sec Dispatcher",
        versions: "1.3 | 1.4 | 2.0",
        link: "./java-libraries/",
      },
      {
        name: "Plexus Utils",
        versions: "1.0.4 | 1.0.5 | 1.1 | 1.2 | 1.3 | 1.4 | 1.4.1 | 1.4.2 | 1.4.5 | 1.4.6 | 1.4.7 | 1.4.9 | 1.5.1 | 1.5.5 | 1.5.6 | 1.5.8 | 1.5.15 | 2.0.4 | 2.0.5 | 2.0.6 | 2.0.7 | 2.1 | 3.0 | 3.0.1 | 3.0.2 | 3.0.5 | 3.0.7 | 3.0.8 | 3.0.10 | 3.0.15 | 3.0.17 | 3.0.18 | 3.0.20 | 3.0.21 | 3.0.22 | 3.0.24 | 3.1.0 | 3.1.1 | 3.2.0 | 3.2.1 | 3.3.0 | 3.3.1 | 3.4.1 | 3.4.2 | 3.5.1 | 3.6.0 | 4.0.0 | 4.0.1 | 4.0.2",
        link: "./java-libraries/",
      },
      {
        name: "plexus-compiler",
        versions: "2.2 | 2.7 | 2.8.4 | 2.9.0 | 2.11.1 | 2.12.1",
        link: "./java-libraries/",
      },
      {
        name: "plexus-velocity",
        versions: "2.2.0",
        link: "./java-libraries/",
      },
      {
        name: "policy",
        versions: "2.7.6",
        link: "./java-libraries/",
      },
      {
        name: "PostgreSQL driver",
        versions: "42.2.16 | 42.5.0",
        link: "./postgresql-driver/",
      },
      {
        name: "Prometheus Java Metrics Library",
        versions: "0.1.0 | 0.2.0 | 0.4.0 | 0.6.0 | 0.8.0 | 0.9.0 | 0.15.0 | 0.16.0",
        link: "./java-libraries/",
      },
      {
        name: "Protobuf",
        versions: "2.5.0 | 2.6.1 | 3.0.0-beta-1 | 3.0.0 | 3.1.0 | 3.2.0 | 3.3.0 | 3.5.0 | 3.5.1 | 3.6.1 | 3.7.1 | 3.9.0 | 3.9.1 | 3.11.0 | 3.11.1 | 3.11.4 | 3.12.0 | 3.12.2 | 3.12.4 | 3.13.0 | 3.15.0 | 3.15.2 | 3.15.3 | 3.15.5 | 3.15.6 | 3.16.0 | 3.16.1 | 3.17.2 | 3.17.3 | 3.18.1 | 3.19.1 | 3.19.2 | 3.19.4 | 3.19.6 | 3.20.1 | 3.21.1 | 3.21.2 | 3.21.5 | 3.21.6 | 3.21.7 | 3.21.8 | 3.21.9 | 3.21.12 | 3.22.0 | 3.23.4 | 3.24.0 | 3.24.3 | 3.24.4 | 3.25.1 | 3.25.2 | 3.25.3 | 3.25.8",
        link: "./protobuf/",
      },
      {
        name: "protobuf-java-shaded-3-11-1",
        versions: "0.9",
        link: "./protobuf/",
      },
      {
        name: "protobuf-java-shaded-351",
        versions: "0.9",
        link: "./protobuf/",
      },
      {
        name: "protostream",
        versions: "4.3.4.Final | 5.0.10.Final | 5.0.13.Final",
        link: "./java-libraries/",
      },
      {
        name: "qpid-proton-j",
        versions: "0.5 | 0.9.1 | 0.16.0",
        link: "./java-libraries/",
      },
      {
        name: "Quartz Scheduler",
        versions: "1.8.5 | 2.1.6 | 2.2.0 | 2.3.2",
        link: "./java-libraries/",
      },
      {
        name: "Querydsl",
        versions: "5.1.0",
        link: "./java-libraries/",
      },
      {
        name: "R2DBC Pool",
        versions: "0.9.2.RELEASE | 1.0.1.RELEASE | 1.0.2.RELEASE",
        link: "./java-libraries/",
      },
      {
        name: "r2dbc-spi",
        versions: "0.8.3.RELEASE | 0.8.4.RELEASE | 0.8.5.RELEASE | 0.8.6.RELEASE | 0.9.0.RELEASE | 0.9.1.RELEASE | 1.0.0.RELEASE",
        link: "./java-libraries/",
      },
      {
        name: "RabbitMQ Java Client",
        versions: "3.1.4 | 3.2.1 | 4.0.3 | 4.4.1 | 4.12.0 | 5.4.3 | 5.5.0 | 5.5.3 | 5.7.3 | 5.9.0 | 5.13.1 | 5.14.0 | 5.14.3 | 5.16.1 | 5.18.0 | 5.19.0 | 5.20.0 | 5.21.0 | 5.22.0 | 5.25.0 | 5.26.0 | 5.29.0 | 5.30.0",
        link: "./java-libraries/",
      },
      {
        name: "rabbitmq-stream-java-client",
        versions: "0.14.0",
        link: "./java-libraries/",
      },
      {
        name: "randomizedtesting",
        versions: "2.1.6 | 2.3.2 | 2.5.2 | 2.5.3 | 2.6.0 | 2.7.1 | 2.7.2 | 2.8.1",
        link: "./java-libraries/",
      },
      {
        name: "ratis",
        versions: "2.3.0 | 2.4.1",
        link: "./java-libraries/",
      },
      {
        name: "ratis-thirdparty",
        versions: "0.6.0",
        link: "./java-libraries/",
      },
      {
        name: "Reactor BOM",
        versions: "Californium-SR11 | 2020.0.0 | 2020.0.7 | 2020.0.17 | 2020.0.18 | 2020.0.22 | 2020.0.23 | 2020.0.31 | 2020.0.32 | 2020.0.34 | 2020.0.35 | 2020.0.38 | 2020.0.47 | 2022.0.9 | 2022.0.11 | 2022.0.13 | 2022.0.15 | 2022.0.22 | 2023.0.0 | 2023.0.3 | 2023.0.4 | 2023.0.6 | 2023.0.9 | 2023.0.10 | 2023.0.12 | 2023.0.14 | 2023.0.17 | 2023.0.18 | 2023.0.19 | 2024.0.11 | 2024.0.13 | 2024.0.18",
        link: "./java-libraries/",
      },
      {
        name: "Reactor Core",
        versions: "1.1.4.RELEASE | 3.4.19 | 3.4.21 | 3.4.22 | 3.4.23 | 3.4.28 | 3.4.29 | 3.4.30 | 3.4.31 | 3.4.32 | 3.4.33 | 3.4.34 | 3.4.36 | 3.4.38 | 3.4.39 | 3.4.40 | 3.4.41 | 3.5.0 | 3.5.3 | 3.5.8 | 3.5.10 | 3.5.11 | 3.5.12 | 3.5.13 | 3.5.14 | 3.5.15 | 3.5.19 | 3.5.20 | 3.6.0 | 3.6.2 | 3.6.3 | 3.6.4 | 3.6.6 | 3.6.9 | 3.6.10 | 3.6.11 | 3.6.12 | 3.6.13 | 3.6.15 | 3.6.16 | 3.6.17 | 3.6.18 | 3.7.0 | 3.7.1 | 3.7.3 | 3.7.4 | 3.7.6 | 3.7.12 | 3.7.13 | 3.7.14 | 3.7.19",
        link: "./java-libraries/",
      },
      {
        name: "Reactor Netty",
        versions: "0.0.6 | 0.0.7 | 0.0.11 | 0.0.23 | 0.0.37 | 0.1.24 | 0.1.31 | 0.7.6.RELEASE | 0.7.10.RELEASE | 0.8.3.RELEASE | 0.8.5.RELEASE | 0.8.11.RELEASE | 0.8.22.RELEASE | 0.9.8.RELEASE | 0.9.13.RELEASE | 0.9.14.RELEASE | 0.9.20.RELEASE | 1.0.0 | 1.0.6 | 1.0.7 | 1.0.17 | 1.0.18 | 1.0.22 | 1.0.23 | 1.0.25 | 1.0.28 | 1.0.32 | 1.0.34 | 1.0.36 | 1.0.39 | 1.0.45 | 1.0.48 | 1.1.13 | 1.1.15 | 1.1.24 | 1.1.31 | 1.2.13 | 1.2.18",
        link: "./java-libraries/",
      },
      {
        name: "reactor-extra",
        versions: "3.4.10 | 3.5.4 | 3.5.5",
        link: "./java-libraries/",
      },
      {
        name: "reactor-kafka",
        versions: "1.3.25",
        link: "./java-libraries/",
      },
      {
        name: "reactor-pool",
        versions: "0.2.9 | 0.2.12 | 1.0.1 | 1.0.8",
        link: "./java-libraries/",
      },
      {
        name: "redisson",
        versions: "3.21.3",
        link: "./java-libraries/",
      },
      {
        name: "reflectasm",
        versions: "1.07 | 1.09 | 1.10.1 | 1.11.3",
        link: "./java-libraries/",
      },
      {
        name: "reflections",
        versions: "0.9.11",
        link: "./java-libraries/",
      },
      {
        name: "remoting-jmx",
        versions: "3.0.0.Final | 3.0.3.Final | 3.0.4.Final | 3.1.0.Final",
        link: "./java-libraries/",
      },
      {
        name: "rescu",
        versions: "2.0.2",
        link: "./java-libraries/",
      },
      {
        name: "resolver",
        versions: "3.1.4",
        link: "./java-libraries/",
      },
      {
        name: "rest-assured",
        versions: "3.0.7 | 3.1.1 | 5.5.7",
        link: "./java-libraries/",
      },
      {
        name: "rest-utils",
        versions: "7.9.2",
        link: "./java-libraries/",
      },
      {
        name: "resteasy",
        versions: "4.7.4.Final | 6.0.3.Final",
        link: "./java-libraries/",
      },
      {
        name: "RESTEasy Spring Integration",
        versions: "3.0.0.Final",
        link: "./java-libraries/",
      },
      {
        name: "Retrofit",
        versions: "2.3.0 | 2.5.0 | 2.7.2 | 2.9.0",
        link: "./java-libraries/",
      },
      {
        name: "ribbon",
        versions: "2.2.5 | 2.3.0",
        link: "./java-libraries/",
      },
      {
        name: "rome",
        versions: "1.5.1 | 1.8.0 | 1.18.0",
        link: "./java-libraries/",
      },
      {
        name: "RSocket Java",
        versions: "1.0.0 | 1.0.1 | 1.0.2 | 1.0.3 | 1.0.4 | 1.0.5 | 1.1.0 | 1.1.1 | 1.1.2 | 1.1.3 | 1.1.4 | 1.1.5",
        link: "./java-libraries/",
      },
      {
        name: "rxnetty",
        versions: "0.3.18 | 0.4.9 | 0.4.20",
        link: "./java-libraries/",
      },
      {
        name: "schema-repo",
        versions: "0.1.3",
        link: "./java-libraries/",
      },
      {
        name: "scribejava",
        versions: "6.9.0",
        link: "./java-libraries/",
      },
      {
        name: "sdk-platform-java",
        versions: "0.1.0 | 0.74.1 | 0.75.2 | 0.79.0 | 0.90.0 | 0.103.1 | 0.103.2 | 0.104.1 | 0.104.5 | 0.112.0 | 1.0.0-rc1 | 1.7.0 | 1.8.1 | 1.18.0 | 1.34.0 | 1.46.1 | 1.47.1 | 1.48.1 | 1.50.0 | 1.56.0 | 1.93.7 | 2.1.2 | 2.1.6 | 2.3.2 | 2.3.5 | 2.5.4 | 2.5.6 | 2.6.2 | 2.7.2 | 2.7.3 | 2.7.4 | 2.8.1 | 2.8.4 | 2.8.12 | 2.8.27 | 2.9.2 | 2.9.6 | 2.12.2 | 2.14.2 | 2.14.3 | 2.18.1 | 2.19.4 | 2.19.5 | 2.23.2",
        link: "./java-libraries/",
      },
      {
        name: "semantic-conventions-java",
        versions: "1.21.0-alpha",
        link: "./java-libraries/",
      },
      {
        name: "sentimentanalysisparser",
        versions: "0.1",
        link: "./java-libraries/",
      },
      {
        name: "server-metrics",
        versions: "0.2.8",
        link: "./java-libraries/",
      },
      {
        name: "servicemix-bundles",
        versions: "1.2.1_1",
        link: "./java-libraries/",
      },
      {
        name: "servo",
        versions: "0.4.49 | 0.5.3 | 0.7.5 | 0.10.1",
        link: "./java-libraries/",
      },
      {
        name: "shale",
        versions: "1.0.4",
        link: "./java-libraries/",
      },
      {
        name: "shibboleth",
        versions: "1.4.2-1 | 1.5.1",
        link: "./java-libraries/",
      },
      {
        name: "shiro",
        versions: "1.2.2 | 1.2.6 | 1.3.2 | 1.4.2 | 1.5.3 | 1.8.0 | 1.9.1 | 1.11.0 | 1.12.0 | 1.13.0",
        link: "./java-libraries/",
      },
      {
        name: "signalfx-java",
        versions: "0.0.48 | 0.2.0 | 1.0.3 | 1.0.5 | 1.0.28 | 1.0.34 | 1.0.36 | 1.0.38 | 1.0.41 | 1.0.47 | 1.0.49",
        link: "./java-libraries/",
      },
      {
        name: "simulacron",
        versions: "0.8.9",
        link: "./java-libraries/",
      },
      {
        name: "sisu",
        versions: "2.1.1 | 2.6.0",
        link: "./java-libraries/",
      },
      {
        name: "sisu-guice",
        versions: "3.2.3 | 3.2.5",
        link: "./java-libraries/",
      },
      {
        name: "SLF4J",
        versions: "1.2 | 1.4.3 | 1.5.3 | 1.5.6 | 1.5.10 | 1.5.11 | 1.6.1 | 1.6.2 | 1.6.3 | 1.6.4 | 1.6.6 | 1.7.0 | 1.7.1 | 1.7.2 | 1.7.3 | 1.7.5 | 1.7.6 | 1.7.7 | 1.7.9 | 1.7.10 | 1.7.12 | 1.7.13 | 1.7.14 | 1.7.15 | 1.7.16 | 1.7.20 | 1.7.21 | 1.7.22 | 1.7.24 | 1.7.25 | 1.7.26 | 1.7.28 | 1.7.29 | 1.7.30 | 1.7.31 | 1.7.32 | 1.7.33 | 1.8.0-alpha2 | 2.0.0-alpha6",
        link: "./java-libraries/",
      },
      {
        name: "smack",
        versions: "4.4.6 | 4.4.8",
        link: "./java-libraries/",
      },
      {
        name: "smallrye-common",
        versions: "1.10.0 | 2.0.0",
        link: "./java-libraries/",
      },
      {
        name: "smallrye-config",
        versions: "1.6.1 | 1.6.2 | 2.3.0 | 2.10.0 | 2.11.1 | 3.0.0 | 3.2.1",
        link: "./java-libraries/",
      },
      {
        name: "smallrye-fault-tolerance",
        versions: "5.2.1 | 5.6.0",
        link: "./java-libraries/",
      },
      {
        name: "smallrye-jwt",
        versions: "3.1.1 | 4.0.0",
        link: "./java-libraries/",
      },
      {
        name: "smallrye-open-api",
        versions: "2.1.2 | 2.1.21 | 3.0.1",
        link: "./java-libraries/",
      },
      {
        name: "smallrye-reactive-messaging",
        versions: "4.0.0",
        link: "./java-libraries/",
      },
      {
        name: "smallrye-stork",
        versions: "1.3.0",
        link: "./java-libraries/",
      },
      {
        name: "SnakeYAML",
        versions: "1.6 | 1.7 | 1.8 | 1.9 | 1.11 | 1.12 | 1.13 | 1.15 | 1.16 | 1.17 | 1.18 | 1.19 | 1.23 | 1.24 | 1.26 | 1.27 | 1.28 | 1.29 | 1.30 | 1.31 | 1.32 | 1.33 | 2.2 | 2.3",
        link: "./java-libraries/",
      },
      {
        name: "Snappy Java",
        versions: "1.0.3 | 1.0.3.2 | 1.0.4.1 | 1.0.5 | 1.1.0.1 | 1.1.2 | 1.1.8.4",
        link: "./java-libraries/",
      },
      {
        name: "socketlabs-java",
        versions: "1.2.1",
        link: "./java-libraries/",
      },
      {
        name: "Sonatype Aether",
        versions: "1.11 | 1.13.1",
        link: "./java-libraries/",
      },
      {
        name: "Sonatype Sisu",
        versions: "1.4.2 | 1.4.3.1 | 2.2.3 | 2.3.0",
        link: "./java-libraries/",
      },
      {
        name: "soteria",
        versions: "3.0.0",
        link: "./java-libraries/",
      },
      {
        name: "spock-core",
        versions: "1.3-groovy-2.5",
        link: "./java-libraries/",
      },
      {
        name: "spotbugs",
        versions: "3.1.9",
        link: "./java-libraries/",
      },
      {
        name: "Spring® Framework",
        versions: "1.2 | 2.5 | 3.0 | 3.1 | 3.1.4.RELEASE | 3.2 | 4.0 | 4.1 | 4.2 | 4.3 | 5.0 | 5.1 | 5.2 | 5.3 | 6.0 | 6.1 | 6.2 | 7.0",
        link: "./spring/",
      },
      {
        name: "Spring® AMQP",
        versions: "1.7.14.RELEASE | 2.0.3.RELEASE | 2.0.8.RELEASE | 2.1.2.RELEASE | 2.1.4.RELEASE | 2.1.5.RELEASE | 2.1.8.RELEASE | 2.1.17.RELEASE | 2.2.9.RELEASE | 2.2.12.RELEASE | 2.3.6 | 2.3.7 | 2.3.10 | 2.3.12 | 2.3.16 | 2.4.4 | 2.4.5 | 2.4.6 | 2.4.8 | 2.4.9 | 2.4.10 | 2.4.12 | 2.4.16 | 2.4.17 | 3.0.10 | 3.1.5 | 3.1.8 | 3.1.11 | 3.1.12 | 3.2.5 | 3.2.8 | 3.2.11 | 3.2.12",
        link: "./spring/",
      },
      {
        name: "Spring® Batch",
        versions: "2.0.3.RELEASE | 2.0.4.RELEASE | 3.0.7.RELEASE | 3.0.10.RELEASE | 4.0.1.RELEASE | 4.1.0.RELEASE | 4.1.1.RELEASE | 4.1.2.RELEASE | 4.1.4.RELEASE | 4.2.4.RELEASE | 4.2.7.RELEASE | 4.3 | 4.3.2 | 4.3.3 | 4.3.4 | 4.3.5 | 4.3.6 | 4.3.7 | 4.3.8 | 4.3.9 | 4.3.10 | 5.0.4 | 5.1.2 | 5.1.3 | 5.2.4 | 5.2.6",
        link: "./spring/",
      },
      {
        name: "Spring® Boot",
        versions: "2.1 | 2.3 | 2.4 | 2.5 | 2.6 | 2.7 | 3.0 | 3.1 | 3.2 | 3.3 | 3.4 | 3.5",
        link: "./spring/",
      },
      {
        name: "Spring® Cloud",
        versions: "1.2.9.RELEASE | 2.0.6.RELEASE | 2.0.7.RELEASE | 2.1.1.RELEASE | 3.1.6 | 3.1.9 | 4.2.3 | 4.2.4 | 4.3.3 | 4.3.4 | 2024.0.3 | 2025.0.3",
        link: "./spring/",
      },
      {
        name: "Spring® Data",
        versions: "2.1 | 2.6 | 3.0 | 3.1 | 4.1 | 7.0 | 2020.0 | 2021.0 | 2021.1 | 2021.2 | 2022.0 | 2023.0 | 2023.1 | 2024.0 | 2024.1 | 2025.0",
        link: "./spring/",
      },
      {
        name: "Spring® Security",
        versions: "1.0 | 2.0 | 3.2 | 4.0 | 4.1 | 4.2 | 5.0 | 5.1 | 5.3 | 5.3.5.RELEASE | 5.4.6 | 5.5 | 5.6 | 5.7 | 5.8 | 6.0 | 6.1 | 6.2 | 6.3 | 6.4 | 6.5",
        link: "./spring/",
      },
      {
        name: "Spring® Security OAuth",
        versions: "1.1.1",
        link: "./spring/",
      },
      {
        name: "Spring® Web Services",
        versions: "2.4.5.RELEASE | 3.0.1.RELEASE | 3.0.6.RELEASE | 3.0.7.RELEASE | 3.0.9.RELEASE | 3.0.10.RELEASE | 3.1.4 | 3.1.5 | 3.1.6 | 3.1.7 | 3.1.8 | 4.0.8 | 4.0.10 | 4.0.11 | 4.0.14 | 4.0.15 | 4.0.16 | 4.0.17 | 4.1 | 4.1.4",
        link: "./spring/",
      },
      {
        name: "Spring® Integration",
        versions: "4.1.9.RELEASE | 4.3.12.RELEASE | 4.3.21.RELEASE | 5.1.1.RELEASE | 5.1.2.RELEASE | 5.1.3.RELEASE | 5.1.4.RELEASE | 5.1.7.RELEASE | 5.1.9.RELEASE | 5.1.13.RELEASE | 5.2.7.RELEASE | 5.2.11.RELEASE | 5.3.2.RELEASE | 5.3.4.RELEASE | 5.4.5 | 5.4.6 | 5.4.7 | 5.5.4 | 5.5.11 | 5.5.12 | 5.5.14 | 5.5.15 | 5.5.16 | 5.5.19 | 5.5.20 | 6.0.9 | 6.1.5 | 6.2.5 | 6.2.11 | 6.3.10 | 6.3.11 | 6.4.9 | 6.4.10 | 6.5.9 | 6.5.10",
        link: "./spring/",
      },
      {
        name: "Spring® HATEOAS",
        versions: "0.23.0.RELEASE | 0.24.0.RELEASE | 0.25.0.RELEASE | 0.25.1.RELEASE | 0.25.2.RELEASE | 1.1.1.RELEASE | 1.1.2.RELEASE | 1.1.5.RELEASE | 1.2.5 | 1.2.6 | 1.2.8 | 1.2.11 | 1.3.7 | 1.4.2 | 1.4.3 | 1.4.4 | 1.4.5 | 1.5.1 | 1.5.2 | 1.5.3 | 1.5.5 | 1.5.6 | 2.0.7 | 2.1.3 | 2.2.5 | 2.3.4 | 2.4.1 | 2.5.3",
        link: "./spring/",
      },
      {
        name: "Spring® LDAP",
        versions: "1.3 | 2.0 | 2.0.4.RELEASE | 2.3 | 2.3.1.RELEASE | 2.3.2.RELEASE | 2.3.3.RELEASE | 2.3.4.RELEASE | 2.3.6.RELEASE | 2.3.7.RELEASE | 2.4 | 2.4.1 | 2.4.2 | 2.4.4 | 3.0 | 3.0.5 | 3.0.6 | 3.1 | 3.1.3 | 3.2 | 3.2.2 | 3.2.7 | 3.2.8 | 3.2.12 | 3.2.15 | 3.2.16 | 3.3 | 3.3.8",
        link: "./spring/",
      },
      {
        name: "Spring® GraphQL",
        versions: "1.0.1 | 1.0.3 | 1.0.6 | 1.1.7 | 1.2.4 | 1.2.6 | 1.2.9 | 1.3.5 | 1.3.6 | 1.3.7 | 1.4.6",
        link: "./spring/",
      },
      {
        name: "Spring® Retry",
        versions: "1.0.2.RELEASE | 1.1.0.RELEASE | 1.1.2.RELEASE | 1.1.3.RELEASE | 1.1.5.RELEASE | 1.2.1.RELEASE | 1.2.2.RELEASE | 1.2.4.RELEASE | 1.2.5.RELEASE | 1.3.1 | 1.3.3 | 1.3.4 | 2.0.4 | 2.0.6 | 2.0.10 | 2.0.11 | 2.0.12",
        link: "./spring/",
      },
      {
        name: "Spring® Plugin",
        versions: "1.2.0.RELEASE | 2.0.0.RELEASE | 3.0.0",
        link: "./spring/",
      },
      {
        name: "Spring® Web Flow",
        versions: "2.3.1.RELEASE | 2.3.3.RELEASE | 3.0.2",
        link: "./spring/",
      },
      {
        name: "Spring® for Apache Pulsar",
        versions: "1.0.12 | 1.1.12 | 1.1.13 | 1.2.12 | 1.2.13 | 1.2.18",
        link: "./spring/",
      },
      {
        name: "Spring® Authorization Server",
        versions: "1.1.4 | 1.2 | 1.2.7 | 1.3 | 1.3.6 | 1.3.7 | 1.4.8 | 1.5 | 1.5.8",
        link: "./spring/",
      },
      {
        name: "Spring® for Apache Kafka",
        versions: "2.6.7 | 2.7.14 | 2.8.5 | 2.8.6 | 2.8.11 | 2.9.13 | 3.0.13 | 3.1.5 | 3.1.10 | 3.2.9 | 3.2.10 | 3.3.11 | 3.3.16",
        link: "./spring/",
      },
      {
        name: "Spring® AI",
        versions: "1.0.9 | 1.1.8",
        link: "./spring/",
      },
      {
        name: "Spring® REST Docs",
        versions: "2.0 | 2.0.1.RELEASE | 2.0.2.RELEASE | 2.0.3.RELEASE | 2.0.5.RELEASE",
        link: "./spring/",
      },
      {
        name: "Spring® Session",
        versions: "3.1.4",
        link: "./spring/",
      },
      {
        name: "Spring® Shell",
        versions: "1.2.0.RELEASE",
        link: "./spring/",
      },
      {
        name: "Spring® Social",
        versions: "1.1.6.RELEASE",
        link: "./spring/",
      },
      {
        name: "Spring® Social Twitter",
        versions: "1.1.2.RELEASE",
        link: "./spring/",
      },
      {
        name: "Spring® Tuple",
        versions: "1.0.0.RELEASE",
        link: "./spring/",
      },
      {
        name: "Spring® Mobile",
        versions: "1.1.5.RELEASE",
        link: "./spring/",
      },
      {
        name: "sshj",
        versions: "0.10.0 | 0.12.0",
        link: "./java-libraries/",
      },
      {
        name: "stan.java",
        versions: "2.2.3",
        link: "./java-libraries/",
      },
      {
        name: "strimzi-kafka-operator",
        versions: "0.28.0",
        link: "./java-libraries/",
      },
      {
        name: "struts1",
        versions: "1.2.4 | 1.2.7 | 1.2.9",
        link: "./java-libraries/",
      },
      {
        name: "sundrio",
        versions: "0.13.1 | 0.17.2",
        link: "./java-libraries/",
      },
      {
        name: "Swagger Core",
        versions: "1.5.8 | 1.5.21 | 1.5.24 | 1.6.2 | 1.6.14 | 2.0.10 | 2.1.6 | 2.2.22",
        link: "./java-libraries/",
      },
      {
        name: "swagger-parser",
        versions: "1.0.37",
        link: "./java-libraries/",
      },
      {
        name: "swiftpoet",
        versions: "1.0.0",
        link: "./java-libraries/",
      },
      {
        name: "tachyon",
        versions: "0.7.1 | 0.8.2",
        link: "./java-libraries/",
      },
      {
        name: "tapestry4",
        versions: "4.0.2",
        link: "./java-libraries/",
      },
      {
        name: "tephra",
        versions: "0.6.0",
        link: "./java-libraries/",
      },
      {
        name: "tesla-aether",
        versions: "0.0.5",
        link: "./java-libraries/",
      },
      {
        name: "Testcontainers",
        versions: "1.10.5 | 1.13.0 | 1.14.1 | 1.15.1 | 1.15.2 | 1.16.1 | 1.17.2 | 1.17.6 | 1.18.3 | 1.19.8 | 1.20.1 | 1.20.4 | 1.20.6 | 1.21.0 | 1.21.4",
        link: "./java-libraries/",
      },
      {
        name: "TestNG",
        versions: "6.8.7 | 6.9.9",
        link: "./java-libraries/",
      },
      {
        name: "Thymeleaf",
        versions: "3.0.11.RELEASE | 3.0.12.RELEASE | 3.0.15.RELEASE | 3.1.2.RELEASE | 3.1.3.RELEASE",
        link: "./java-libraries/",
      },
      {
        name: "Thymeleaf Spring",
        versions: "3.0.9.RELEASE | 3.0.11.RELEASE | 3.0.12.RELEASE | 3.0.15.RELEASE | 3.1.2.RELEASE | 3.1.3.RELEASE",
        link: "./java-libraries/",
      },
      {
        name: "thymeleaf-extras-tiles2",
        versions: "2.1.0.RELEASE",
        link: "./java-libraries/",
      },
      {
        name: "tiles",
        versions: "2.2.2",
        link: "./java-libraries/",
      },
      {
        name: "tiles-autotag",
        versions: "1.2",
        link: "./java-libraries/",
      },
      {
        name: "tinkerpop",
        versions: "3.4.5",
        link: "./java-libraries/",
      },
      {
        name: "tomcat-taglibs-standard",
        versions: "1.2.5",
        link: "./java-libraries/",
      },
      {
        name: "tomee",
        versions: "1.5.0",
        link: "./java-libraries/",
      },
      {
        name: "TomlJ",
        versions: "1.0.0",
        link: "./java-libraries/",
      },
      {
        name: "truth",
        versions: "0.10 | 0.13 | 0.30 | 0.41 | 1.0 | 1.0.1 | 1.1.3",
        link: "./java-libraries/",
      },
      {
        name: "turbine",
        versions: "1.0.0 | 2.0.0-DP.2",
        link: "./java-libraries/",
      },
      {
        name: "twill",
        versions: "0.6.0-incubating",
        link: "./java-libraries/",
      },
      {
        name: "typesense-java",
        versions: "1.3.0",
        link: "./java-libraries/",
      },
      {
        name: "uima-addons",
        versions: "2.3.1",
        link: "./java-libraries/",
      },
      {
        name: "Undertow",
        versions: "1.0.10.Final | 1.2.6.Final | 1.4.18.Final | 1.4.20.Final | 1.4.23.Final | 1.4.27.Final | 1.4.28.Final | 2.0.0.Final | 2.0.16.Final | 2.0.17.Final | 2.0.26.Final | 2.0.30.Final | 2.0.32.Final | 2.1.4.Final | 2.1.7.Final | 2.2.5.Final | 2.2.7.Final | 2.2.10.Final | 2.2.12.Final | 2.2.17.Final | 2.2.18.Final | 2.2.19.Final | 2.2.22.Final | 2.2.23.Final | 2.2.24.Final | 2.2.26.Final | 2.2.33.Final | 2.2.37.Final | 2.3.0.Beta1 | 2.3.0.Final | 2.3.10.Final | 2.3.17.Final | 2.3.18.Final | 2.3.20.Final | 2.3.24.Final",
        link: "./java-libraries/",
      },
      {
        name: "uri-template",
        versions: "0.9",
        link: "./java-libraries/",
      },
      {
        name: "uzaygezen",
        versions: "0.2",
        link: "./java-libraries/",
      },
      {
        name: "validation-tck",
        versions: "2.0.6",
        link: "./java-libraries/",
      },
      {
        name: "vertx-auth",
        versions: "3.9.6 | 4.2.3 | 4.3.6 | 4.3.7 | 4.5.8",
        link: "./java-libraries/",
      },
      {
        name: "vertx-codegen",
        versions: "4.2.3 | 4.3.6 | 4.4.1",
        link: "./java-libraries/",
      },
      {
        name: "vertx-eventbus-bridges",
        versions: "4.2.3 | 4.2.4 | 4.3.6 | 4.3.8 | 4.5.8 | 4.5.10 | 4.5.11",
        link: "./java-libraries/",
      },
      {
        name: "vertx-grpc",
        versions: "4.5.10",
        link: "./java-libraries/",
      },
      {
        name: "vertx-kafka-client",
        versions: "4.2.1 | 4.3.4",
        link: "./java-libraries/",
      },
      {
        name: "vertx-uri-template",
        versions: "4.3.6",
        link: "./java-libraries/",
      },
      {
        name: "vertx-web",
        versions: "3.9.6 | 4.2.3 | 4.2.4 | 4.3.7 | 4.3.8 | 4.4.1 | 4.5.7 | 4.5.8 | 4.5.10 | 4.5.11",
        link: "./java-libraries/",
      },
      {
        name: "vorbisjava",
        versions: "0.1 | 0.6 | 0.8",
        link: "./java-libraries/",
      },
      {
        name: "wavefront-internal-reporter-java",
        versions: "1.7.16",
        link: "./java-libraries/",
      },
      {
        name: "wavefront-sdk-java",
        versions: "1.13 | 2.6.0 | 2.6.2 | 2.6.6 | 3.0.4 | 3.1.0 | 3.4.3",
        link: "./java-libraries/",
      },
      {
        name: "Weaviate Java Client",
        versions: "5.2.0",
        link: "./java-libraries/",
      },
      {
        name: "web3j",
        versions: "3.2.0 | 3.5.0 | 3.6.0",
        link: "./java-libraries/",
      },
      {
        name: "web3j-quorum",
        versions: "0.8.0",
        link: "./java-libraries/",
      },
      {
        name: "webdrivermanager",
        versions: "2.2.4",
        link: "./java-libraries/",
      },
      {
        name: "weld-core",
        versions: "2.4.7.Final | 2.4.8.Final | 3.0.0.Final | 3.1.7.SP1 | 3.1.9.Final | 5.1.1.Final",
        link: "./java-libraries/",
      },
      {
        name: "wildfly-arquillian",
        versions: "2.1.0.Final",
        link: "./java-libraries/",
      },
      {
        name: "wildfly-elytron",
        versions: "1.1.0.Beta42 | 1.1.0.Beta52 | 1.1.0.Final | 1.1.3.Final | 1.1.5.Final | 1.1.6.Final | 1.1.7.Final | 1.10.3.Final | 1.11.2.Final | 1.15.1.Final | 1.17.0.Final | 1.19.1.Final | 1.20.2.Final | 1.20.3.Final | 2.0.0.Final | 2.6.0.Final",
        link: "./java-libraries/",
      },
      {
        name: "wildfly-http-client",
        versions: "1.0.11.Final | 1.0.16.Final | 1.1.14.Final | 1.1.15.Final | 2.0.0.Final",
        link: "./java-libraries/",
      },
      {
        name: "wildfly-naming-client",
        versions: "1.0.4.Final | 1.0.6.Final | 1.0.7.Final | 1.0.11.Final | 1.0.14.Final | 1.0.15.Final | 1.0.16.Final | 1.0.17.Final | 1.1.0.Final | 2.0.0.Final",
        link: "./java-libraries/",
      },
      {
        name: "wildfly-transaction-client",
        versions: "1.0.2.Final | 1.0.3.Final | 1.1.4.Final | 1.1.7.Final | 2.0.0.Final | 2.0.1.Final | 2.0.2.Final | 3.0.0.Final",
        link: "./java-libraries/",
      },
      {
        name: "wire",
        versions: "2.2.0",
        link: "./java-libraries/",
      },
      {
        name: "wiremock",
        versions: "2.18.0 | 2.25.0 | 2.32.0 | 2.33.2 | 2.35.2",
        link: "./java-libraries/",
      },
      {
        name: "Woodstox",
        versions: "5.0.3 | 5.1.0 | 5.2.1 | 5.3.0 | 6.0.1 | 6.0.2 | 6.2.1 | 6.2.4 | 6.2.6 | 6.2.7 | 6.2.8",
        link: "./java-libraries/",
      },
      {
        name: "ws-axiom",
        versions: "1.2.14",
        link: "./java-libraries/",
      },
      {
        name: "ws-wss4j",
        versions: "2.0.10 | 2.2.0 | 2.2.1 | 2.2.2 | 2.2.3 | 2.2.4 | 2.2.6 | 2.3.3 | 2.4.1 | 4.0.1",
        link: "./java-libraries/",
      },
      {
        name: "XChange",
        versions: "4.3.13",
        link: "./java-libraries/",
      },
      {
        name: "xmlgraphics-fop",
        versions: "0.20.5 | 0.93 | 0.94 | 0.95 | 0.95-1 | 2.3",
        link: "./java-libraries/",
      },
      {
        name: "XMLUnit",
        versions: "2.6.2 | 2.6.3 | 2.7.0 | 2.8.3 | 2.8.4 | 2.9.0 | 2.9.1 | 2.10.0",
        link: "./java-libraries/",
      },
      {
        name: "XNIO",
        versions: "3.3.8.Final | 3.5.0.Beta5 | 3.5.0.Beta7 | 3.5.1.Final | 3.7.3.Final | 3.7.7.Final | 3.8.0.Final | 3.8.6.Final | 3.8.7.Final | 3.8.8.Final | 3.8.9.Final",
        link: "./java-libraries/",
      },
      {
        name: "xom",
        versions: "1.1 | 1.3.7",
        link: "./java-libraries/",
      },
      {
        name: "XStream",
        versions: "1.4.11.1 | 1.4.14 | 1.4.15 | 1.4.17 | 1.4.19",
        link: "./java-libraries/",
      },
      {
        name: "xtext",
        versions: "2.22.0",
        link: "./java-libraries/",
      },
      {
        name: "zendesk-java-client",
        versions: "0.6.2",
        link: "./java-libraries/",
      },
      {
        name: "Eclipse Jetty",
        versions: "7.0.2.v20100331 | 7.6.0.v20120127 | 8.2.0.v20160908 | 9.2.2.v20140723 | 9.2.3.v20140905 | 9.2.5.v20141112 | 9.2.9.v20150224 | 9.2.13.v20150730 | 9.2.16.v20160414 | 9.2.28.v20190418 | 9.3.0.M1 | 9.4.24.v20191120 | 9.4.41.v20210516 | 9.4.48.v20220622 | 9.4.50.v20221201 | 9.4.51.v20230217 | 9.4.53.v20231009 | 9.4.57.v20241219 | 9.4.58.v20250814 | 9.4.59 | 9.4.60 | 9.4.61 | 9.4.62 | 9.4.63 | 9.4.64 | 9.4.65 | 9.4.66 | 9.4.67 | 9.4.68 | 10.0.18 | 10.0.26 | 10.0.27 | 10.0.28 | 10.0.29 | 10.0.30 | 10.0.31 | 10.0.32 | 10.0.33 | 10.0.34 | 10.0.35 | 10.0.36 | 11.0.18 | 11.0.19 | 11.0.26 | 11.0.27 | 11.0.28 | 11.0.29 | 11.0.30 | 11.0.31 | 11.0.32 | 11.0.33 | 11.0.34 | 11.0.35 | 11.0.36 | 12.0.22",
        link: "./jetty/",
      },
      {
        name: "zipkin-reporter-java",
        versions: "2.16.3 | 3.4.0 | 3.4.2 | 3.4.3 | 3.5.3",
        link: "./java-libraries/",
      },
      {
        name: "zjsonpatch",
        versions: "0.4.4",
        link: "./java-libraries/",
      },
      {
        name: "zuul",
        versions: "1.3.1",
        link: "./java-libraries/",
      },
    ],
  },
  {
    ecosystem: "JavaScript",
    ecosystemIcon: "/images/javascript.webp",
    projects: [
      {
        name: "accepts",
        versions: "1.1.4",
        link: "./javascript-libraries/",
      },
      {
        name: "agent-base",
        versions: "2.1.1",
        link: "./javascript-libraries/",
      },
      {
        name: "ai",
        versions: "2.2.8",
        link: "./javascript-libraries/",
      },
      {
        name: "ai-sdk-openai",
        versions: "4.0.27",
        link: "./javascript-libraries/",
      },
      {
        name: "ai-sdk-provider-utils",
        versions: "2.2.8 | 3.0.27 | 4.0.27",
        link: "./javascript-libraries/",
      },
      {
        name: "Angular",
        versions: "4-20",
        link: "./angular/",
      },
      {
        name: "angular-devkit-schematics",
        versions: "19.2.25 | 19.2.27",
        link: "./javascript-libraries/",
      },
      {
        name: "angular-nvd3",
        versions: "1.0.9",
        link: "./javascript-libraries/",
      },
      {
        name: "AngularJS",
        versions: "1.4.4 | 1.4.7 | 1.5.10 | 1.5.11 | 1.6.10 | 1.7.9 | 1.8.2 | 1.8.3",
        link: "./angularjs/",
      },
      {
        name: "Acorn",
        versions: "6.0.4 | 6.2.0",
        link: "./javascript-libraries/",
      },
      {
        name: "adm-zip",
        versions: "0.4.4 | 0.4.7 | 0.4.16 | 0.5.10 | 0.5.12 | 0.5.16 | 0.5.17 | 0.5.18 | 0.6.0 | 0.6.1",
        link: "./javascript-libraries/",
      },
      {
        name: "ag-grid",
        versions: "16.0.1 | 17.1.0 | 17.1.1 | 18.0.1 | 18.1.2",
        link: "./javascript-libraries/",
      },
      {
        name: "ag-grid-community",
        versions: "20.2.0 | 21.0.0 | 23.0.2 | 23.2.1 | 24.1.0 | 25.0.0 | 26.0.0 | 26.1.0 | 26.2.0 | 26.2.1 | 28.1.0 | 28.1.1 | 28.2.0 | 29.1.0 | 30.1.0 | 30.2.0 | 31.1.1",
        link: "./javascript-libraries/",
      },
      {
        name: "ag-grid-enterprise",
        versions: "16.0.1 | 17.1.1 | 18.0.1 | 20.2.0 | 21.0.0 | 23.0.2 | 23.2.1 | 24.1.0 | 25.0.0 | 26.1.0 | 26.2.0 | 26.2.1 | 28.1.0 | 28.1.3 | 30.1.0 | 31.1.1",
        link: "./javascript-libraries/",
      },
      {
        name: "ajv",
        versions: "4.11.8 | 5.5.2 | 6.4.0 | 6.5.2 | 6.5.3 | 6.9.1 | 6.9.2 | 6.10.0 | 6.10.2 | 6.11.0 | 6.12.3 | 6.12.4 | 6.12.5 | 6.12.6 | 6.14.0 | 7.2.4 | 8.1.0 | 8.2.0 | 8.6.0 | 8.6.2 | 8.6.3 | 8.9.0 | 8.11.0 | 8.11.2 | 8.12.0 | 8.13.0 | 8.17.1",
        link: "./javascript-libraries/",
      },
      {
        name: "ansi-html",
        versions: "0.0.7",
        link: "./javascript-libraries/",
      },
      {
        name: "ansi-regex",
        versions: "3.0.0",
        link: "./javascript-libraries/",
      },
      {
        name: "anthropic-ai-sdk",
        versions: "0.81.0",
        link: "./javascript-libraries/",
      },
      {
        name: "apollo-server",
        versions: "4.13.0",
        link: "./javascript-libraries/",
      },
      {
        name: "astrojs-rss",
        versions: "4.0.1 | 4.0.2 | 4.0.18",
        link: "./javascript-libraries/",
      },
      {
        name: "async",
        versions: "2.1.2 | 2.4.1 | 2.5.0 | 2.6.1 | 2.6.3 | 3.2.0",
        link: "./javascript-libraries/",
      },
      {
        name: "Astro",
        versions: "0.26.1 | 1.9.2 | 2.10.15 | 3.6.5 | 4.16.19 | 5.18.1 | 5.18.2",
        link: "./astro/",
      },
      {
        name: "auth-core",
        versions: "0.37.2",
        link: "./javascript-libraries/",
      },
      {
        name: "aws-sdk",
        versions: "2.0.5 | 2.1693.0",
        link: "./javascript-libraries/",
      },
      {
        name: "axios",
        versions: "0.15.3 | 0.17.0 | 0.17.1 | 0.18.0 | 0.18.1 | 0.19.0 | 0.19.2 | 0.20.0 | 0.21.1 | 0.21.2 | 0.21.4 | 0.24.0 | 0.25.0 | 0.26.0 | 0.26.1 | 0.27.2 | 0.31.1 | 0.33.0 | 1.2.2 | 1.3.4 | 1.4.0 | 1.6.1 | 1.6.2 | 1.6.8 | 1.7.2 | 1.7.3 | 1.7.5 | 1.7.7 | 1.7.8 | 1.7.9 | 1.8.2 | 1.8.3 | 1.8.4 | 1.9.0 | 1.10.0 | 1.11.0 | 1.12.0 | 1.12.2 | 1.13.2 | 1.13.5 | 1.13.6 | 1.15.0 | 1.15.1 | 1.15.2 | 1.16.0 | 1.16.1 | 1.17.0 | 1.18.0 | 1.18.1 | 1.19.0 | 1.20.0",
        link: "./javascript-libraries/",
      },
      {
        name: "azure-identity",
        versions: "3.4.2 | 4.0.1",
        link: "./javascript-libraries/",
      },
      {
        name: "babel-core",
        versions: "6.26.0 | 7.0.0 | 7.2.0 | 7.3.4 | 7.7.7 | 7.8.4 | 7.10.5 | 7.11.5 | 7.12.3 | 7.12.9 | 7.12.13 | 7.13.16 | 7.14.8 | 7.15.8 | 7.16.7 | 7.16.12 | 7.17.9 | 7.18.9 | 7.20.12 | 7.21.0 | 7.21.5 | 7.22.15 | 7.23.0 | 7.23.9 | 7.24.1 | 7.24.5 | 7.25.7 | 7.25.9 | 7.26.0 | 7.26.9 | 7.28.0 | 7.28.5 | 7.28.6 | 7.29.0",
        link: "./babel/",
      },
      {
        name: "babel-generator",
        versions: "6.26.0 | 7.11.5 | 7.12.5 | 7.14.8 | 7.16.7 | 7.18.9 | 7.21.0 | 7.21.5 | 7.22.15 | 7.23.0 | 7.24.1 | 7.24.5 | 7.25.7 | 7.25.9 |7.26.0 | 7.29.0",
        link: "./babel/",
      },
      {
        name: "babel-helper-transform-fixture-test-runner",
        versions: "7.17.9",
        link: "./babel/",
      },
      {
        name: "babel-helpers",
        versions: "7.5.2 | 7.8.4 | 7.9.6 | 7.10.4 | 7.11.5 | 7.12.5 | 7.12.13 | 7.13.16 | 7.13.17 | 7.14.8 | 7.15.4 | 7.16.7 | 7.17.9 | 7.18.9 | 7.20.13 | 7.21.0 | 7.21.5 | 7.22.6 | 7.22.15 | 7.23.2 | 7.23.9 | 7.24.0 | 7.24.1 | 7.24.5 | 7.25.6 | 7.25.7 | 7.25.9 | 7.26.0 | 7.26.9 | 7.29.0",
        link: "./babel/",
      },
      {
        name: "babel-parser",
        versions: "7.11.5 | 7.12.5 | 7.14.8 | 7.16.7 | 7.18.9 | 7.21.0 | 7.21.5 | 7.22.6 | 7.22.15 | 7.23.0 | 7.23.9 | 7.24.1 | 7.24.5 | 7.25.7 | 7.25.9 | 7.26.0 | 7.29.0",
        link: "./babel/",
      },
      {
        name: "babel-plugin-transform-modules-systemjs",
        versions: "7.15.4 | 7.16.7 | 7.18.9 | 7.23.0 | 7.23.9 | 7.24.1 | 7.25.0 | 7.25.7 | 7.25.9 |7.29.0",
        link: "./babel/",
      },
      {
        name: "babel-runtime",
        versions: "6.26.0 | 7.8.4 | 7.9.6 | 7.10.5 | 7.11.2 | 7.11.5 | 7.12.5 | 7.12.13 | 7.12.18 | 7.13.17 | 7.14.8 | 7.15.4 | 7.16.7 | 7.17.9 | 7.18.9 | 7.20.7 | 7.20.13 | 7.21.0 | 7.21.5 | 7.22.6 | 7.22.10 | 7.22.15 | 7.23.1 | 7.23.2 | 7.23.9 | 7.24.0 | 7.24.1 | 7.24.4 | 7.24.5 | 7.24.7 | 7.25.7 | 7.25.9 | 7.26.0 | 7.26.9 | 7.29.0",
        link: "./babel/",
      },
      {
        name: "babel-runtime-corejs2",
        versions: "7.5.2 | 7.8.4 | 7.9.6 | 7.10.5 | 7.11.2 | 7.11.5 | 7.12.5 | 7.12.13 | 7.12.18 | 7.13.17 | 7.14.8 | 7.16.7 | 7.17.9 | 7.18.9 | 7.20.13 | 7.21.0 | 7.21.5 | 7.22.6 | 7.22.15 | 7.23.2 | 7.23.9 | 7.24.1 | 7.24.5 | 7.25.7 | 7.25.9 | 7.26.0 | 7.26.9 | 7.29.0",
        link: "./babel/",
      },
      {
        name: "babel-runtime-corejs3",
        versions: "7.8.4 | 7.9.6 | 7.10.5 | 7.11.2 | 7.11.5 | 7.12.5 | 7.12.13 | 7.12.18 | 7.13.17 | 7.14.8 | 7.15.3 | 7.16.7 | 7.17.9 | 7.18.9 | 7.20.13 | 7.21.0 | 7.21.5 | 7.22.6 | 7.22.15 | 7.23.2 | 7.23.9 | 7.24.1 | 7.24.5 | 7.25.7 | 7.25.9 | 7.26.0 | 7.26.9 | 7.29.0",
        link: "./babel/",
      },
      {
        name: "babel-standalone",
        versions: "7.11.5 | 7.17.9 | 7.22.17 | 7.25.7",
        link: "./babel/",
      },
      {
        name: "babel-traverse",
        versions: "6.26.0 | 7.5.0 | 7.9.6 | 7.10.5 | 7.11.5 | 7.12.13 | 7.13.17 | 7.14.8 | 7.15.4 | 7.16.7 | 7.16.8 | 7.17.9 | 7.17.10 | 7.18.9 | 7.18.10 | 7.20.13 | 7.21.0 | 7.21.5 | 7.22.15 | 7.22.17 | 7.23.2 | 7.23.9 | 7.24.1 | 7.24.5 | 7.25.7 | 7.25.9 | 7.29.0",
        link: "./babel/",
      },
      {
        name: "babel-types",
        versions: "6.26.0 | 7.11.5 | 7.12.13 | 7.14.8 | 7.16.7 | 7.18.9 | 7.21.0 | 7.21.5 | 7.22.15 | 7.23.0 | 7.23.9 | 7.24.0 | 7.24.5 | 7.25.7 | 7.25.9 |7.26.0 | 7.29.0",
        link: "./babel/",
      },
      {
        name: "base-x",
        versions: "2.0.6",
        link: "./javascript-libraries/",
      },
      {
        name: "base64-url",
        versions: "1.2.1",
        link: "./javascript-libraries/",
      },
      {
        name: "base64url",
        versions: "0.0.6",
        link: "./javascript-libraries/",
      },
      {
        name: "baseline-browser-mapping",
        versions: "2.8.29 | 2.10.0 | 2.10.34 | 2.10.38 | 2.10.40",
        link: "./javascript-libraries/",
      },
      {
        name: "basic-ftp",
        versions: "5.0.5 | 5.2.0 | 5.3.0 | 5.3.1 | 6.0.0 | 6.0.1",
        link: "./javascript-libraries/",
      },
      {
        name: "better-auth-drizzle-adapter",
        versions: "1.6.35",
        link: "./javascript-libraries/",
      },
      {
        name: "better-auth-kysely-adapter",
        versions: "1.6.35",
        link: "./javascript-libraries/",
      },
      {
        name: "bn.js",
        versions: "2.0.4 | 2.2.0 | 4.11.6 | 4.11.8 | 4.11.9 | 4.12.0 | 4.12.1 | 4.12.2 | 5.1.1 | 5.1.2 | 5.1.3 | 5.2.0 | 5.2.1 | 5.2.2",
        link: "./javascript-libraries/",
      },
      {
        name: "body-parser",
        versions: "1.8.4 | 1.13.3 | 1.14.2 | 1.18.2 | 1.19.0 | 1.20.0 | 1.20.1 | 1.20.2 | 1.20.3 | 1.20.4 | 1.20.5 | 1.20.6",
        link: "./javascript-libraries/",
      },
      {
        name: "boom",
        versions: "0.4.2 | 2.10.1",
        link: "./javascript-libraries/",
      },
      {
        name: "Bootstrap",
        versions: "3.0.0 | 3.2.0 | 3.3.1 | 3.3.2 | 3.3.5 | 3.3.6 | 3.3.7 | 3.4.1 | 4.0.0 | 4.1.1 | 4.1.3 | 4.6.2",
        link: "./bootstrap/",
      },
      {
        name: "bootstrap-sass",
        versions: "3.4.0",
        link: "./bootstrap-sass/",
      },
      {
        name: "bootstrap-vue",
        versions: "1.5.1",
        link: "./javascript-libraries/",
      },
      {
        name: "bower",
        versions: "1.8.4 | 1.8.7 | 1.8.14",
        link: "./javascript-libraries/",
      },
      {
        name: "bowser",
        versions: "2.11.0",
        link: "./javascript-libraries/",
      },
      {
        name: "brace-expansion",
        versions: "1.1.1 | 1.1.3 | 1.1.8 | 1.1.11 | 1.1.12 | 1.1.14 | 1.1.15 | 1.1.16 | 1.1.18 | 1.1.20 | 2.0.1 | 2.0.2 | 2.1.1 | 2.1.2 | 2.1.3 | 2.1.4 | 2.1.6 | 4.0.1 | 5.0.2 | 5.0.3 | 5.0.4 | 5.0.5 | 5.0.6 | 5.0.7 | 5.0.8 | 5.0.9 | 5.0.10 | 5.0.11",
        link: "./javascript-libraries/",
      },
      {
        name: "braces",
        versions: "0.1.5 | 1.8.5 | 2.3.1 | 2.3.2 | 3.0.2 | 3.0.3",
        link: "./javascript-libraries/",
      },
      {
        name: "browserify-sign",
        versions: "4.0.4 | 4.2.1 | 4.2.5",
        link: "./javascript-libraries/",
      },
      {
        name: "browserslist",
        versions: "0.4.0 | 1.7.7 | 2.11.3 | 3.2.8 | 4.6.6 | 4.7.0 | 4.8.6 | 4.10.0 | 4.13.0 | 4.14.2 | 4.16.3 | 4.16.6 | 4.18.1 | 4.19.1 | 4.20.3 | 4.21.3 | 4.21.4 | 4.21.5 | 4.21.10 | 4.22.2 | 4.23.0 | 4.23.1 | 4.23.2 | 4.23.3 | 4.24.0 | 4.24.2 | 4.24.4 | 4.24.5 | 4.25.1 | 4.25.2 | 4.25.4 | 4.26.3 | 4.27.0 | 4.28.1 | 4.28.2 | 4.28.4 | 4.28.5",
        link: "./javascript-libraries/",
      },
      {
        name: "bson",
        versions: "0.5.7 | 1.0.9",
        link: "./javascript-libraries/",
      },
      {
        name: "chrome-launcher",
        versions: "0.15.2",
        link: "./javascript-libraries/",
      },
      {
        name: "ckeditor",
        versions: "4.5.11",
        link: "./javascript-libraries/",
      },
      {
        name: "ckeditor4",
        versions: "4.17.1",
        link: "./javascript-libraries/",
      },
      {
        name: "class-validator",
        versions: "0.7.3",
        link: "./javascript-libraries/",
      },
      {
        name: "clean-css",
        versions: "2.2.23 | 3.4.28",
        link: "./javascript-libraries/",
      },
      {
        name: "clerk-astro",
        versions: "2.8.2",
        link: "./javascript-libraries/",
      },
      {
        name: "clerk-nextjs",
        versions: "7.0.7",
        link: "./javascript-libraries/",
      },
      {
        name: "clerk-nuxt",
        versions: "1.6.9",
        link: "./javascript-libraries/",
      },
      {
        name: "clerk-shared",
        versions: "3.9.5",
        link: "./javascript-libraries/",
      },
      {
        name: "cli",
        versions: "0.4.3 | 0.4.5 | 0.6.6",
        link: "./javascript-libraries/",
      },
      {
        name: "coinbase-wallet-sdk",
        versions: "4.0.3",
        link: "./javascript-libraries/",
      },
      {
        name: "color-string",
        versions: "1.5.3 | 1.5.4",
        link: "./javascript-libraries/",
      },
      {
        name: "colord",
        versions: "2.9.2 | 2.9.3",
        link: "./javascript-libraries/",
      },
      {
        name: "chownr",
        versions: "0.0.2 | 1.0.1",
        link: "./javascript-libraries/",
      },
      {
        name: "cipher-base",
        versions: "1.0.4",
        link: "./javascript-libraries/",
      },
      {
        name: "compressing",
        versions: "1.10.0",
        link: "./javascript-libraries/",
      },
      {
        name: "compression",
        versions: "1.5.2 | 1.7.3 | 1.7.4 | 1.7.5 | 1.8.0 | 1.8.1",
        link: "./javascript-libraries/",
      },
      {
        name: "concat-stream",
        versions: "1.4.8 | 1.4.10 | 1.5.0 | 1.5.1",
        link: "./javascript-libraries/",
      },
      {
        name: "connect",
        versions: "1.9.2 | 2.6.0 | 2.7.5 | 2.7.10 | 2.7.11 | 2.12.0",
        link: "./javascript-libraries/",
      },
      {
        name: "cookie",
        versions: "0.0.4 | 0.0.5 | 0.1.0 | 0.1.2 | 0.1.3 | 0.3.1 | 0.4.0 | 0.4.2 | 0.5.0 | 0.6.0 | 0.7.2",
        link: "./javascript-libraries/",
      },
      {
        name: "cookie-signature",
        versions: "1.0.0 | 1.0.1",
        link: "./javascript-libraries/",
      },
      {
        name: "copy-anything",
        versions: "2.0.6",
        link: "./javascript-libraries/",
      },
      {
        name: "create-react-router",
        versions: "7.6.0 | 8.0.1 | 8.1.0 | 8.2.0 | 8.4.0",
        link: "./javascript-libraries/",
      },
      {
        name: "cross-spawn",
        versions: "0.2.9 | 3.0.1 | 4.0.2 | 5.1.0 | 6.0.5 | 7.0.3 | 7.0.6",
        link: "./javascript-libraries/",
      },
      {
        name: "cryptiles",
        versions: "0.2.2 | 2.0.5 | 3.2.1",
        link: "./javascript-libraries/",
      },
      {
        name: "CryptoJS",
        versions: "3.3.0 | 4.1.1",
        link: "./javascript-libraries/",
      },
      {
        name: "css-what",
        versions: "3.2.1 | 3.3.0 | 7.0.0 | 8.0.0",
        link: "./javascript-libraries/",
      },
      {
        name: "csvtojson",
        versions: "1.1.12 | 2.0.8",
        link: "./javascript-libraries/",
      },
      {
        name: "cypress-request",
        versions: "2.88.12",
        link: "./javascript-libraries/",
      },
      {
        name: "datatables.net",
        versions: "1.10.10 | 1.10.13 | 1.10.19",
        link: "./javascript-libraries/",
      },
      {
        name: "dcmjs",
        versions: "0.49.2 | 0.50.3",
        link: "./javascript-libraries/",
      },
      {
        name: "debug",
        versions: "0.7.4 | 1.0.2 | 1.0.3 | 1.0.4 | 1.0.5 | 2.0.0 | 2.1.0 | 2.1.1 | 2.2.0 | 2.3.3 | 2.6.4 | 2.6.9 | 3.0.1 | 3.1.0 | 3.2.6 | 3.2.7 | 4.1.1 | 4.2.0 | 4.4.3",
        link: "./javascript-libraries/",
      },
      {
        name: "decode-uri-component",
        versions: "0.2.0 | 0.2.2 | 0.4.1",
        link: "./javascript-libraries/",
      },
      {
        name: "decompress",
        versions: "3.0.0 | 4.2.1",
        link: "./javascript-libraries/",
      },
      {
        name: "deepmerge-ts",
        versions: "4.3.0 | 5.1.0 | 7.1.5 | 7.1.6",
        link: "./javascript-libraries/",
      },
      {
        name: "defu",
        versions: "5.0.1 | 6.1.2 | 6.1.4",
        link: "./javascript-libraries/",
      },
      {
        name: "degenerator",
        versions: "2.2.0",
        link: "./javascript-libraries/",
      },
      {
        name: "devalue",
        versions: "2.0.1 | 4.3.0 | 4.3.1 | 4.3.2 | 4.3.3 | 5.6.3 | 5.6.4 | 5.7.1 | 5.8.1 | 5.8.2 | 5.9.0 | 5.9.1 | 5.9.2",
        link: "./javascript-libraries/",
      },
      {
        name: "dicer",
        versions: "0.2.5",
        link: "./javascript-libraries/",
      },
      {
        name: "diff",
        versions: "1.0.2 | 1.4.0 | 3.5.0 | 4.0.2 | 5.0.0 | 5.1.0 | 7.0.0",
        link: "./javascript-libraries/",
      },
      {
        name: "dns-packet",
        versions: "1.3.1",
        link: "./javascript-libraries/",
      },
      {
        name: "dompurify",
        versions: "2.0.8 | 2.3.0 | 2.3.3 | 2.3.10 | 2.4.0 | 2.4.3 | 2.4.7 | 2.5.8 | 2.5.9 | 3.0.1 | 3.0.2 | 3.0.3 | 3.0.4 | 3.0.5 | 3.0.6 | 3.0.8 | 3.0.9 | 3.0.11 | 3.1.0 | 3.1.1 | 3.1.2 | 3.1.3 | 3.1.4 | 3.1.6 | 3.2.3 | 3.2.6 | 3.2.7 | 3.3.3 | 3.4.0 | 3.4.5 | 3.4.6 | 3.4.7 | 3.4.8 | 3.4.9 | 3.4.10 | 3.4.11 | 3.4.12 | 3.4.13 | 3.4.14 | 3.4.15 | 3.4.16 | 3.4.18",
        link: "./javascript-libraries/",
      },
      {
        name: "domutils",
        versions: "1.4.3 | 1.5.1 | 1.7.0 | 2.1.0 | 2.4.2 | 2.5.2 | 2.6.0 | 2.7.0 | 2.8.0 | 3.0.1 | 3.1.0 | 3.2.2 | 4.0.2",
        link: "./javascript-libraries/",
      },
      {
        name: "dot-prop",
        versions: "3.0.0 | 4.2.0",
        link: "./javascript-libraries/",
      },
      {
        name: "dset",
        versions: "3.1.2 | 3.1.3",
        link: "./javascript-libraries/",
      },
      {
        name: "effect",
        versions: "3.17.7 | 3.19.19",
        link: "./javascript-libraries/",
      },
      {
        name: "ejs",
        versions: "0.8.4 | 1.0.0 | 2.7.4 | 3.1.9",
        link: "./javascript-libraries/",
      },
      {
        name: "ember-cli",
        versions: "0.2.7 | 1.13.11 | 2.18.2 | 3.28.6",
        link: "./ember-cli/",
      },
      {
        name: "elliptic",
        versions: "3.0.3 | 6.3.3 | 6.4.1 | 6.5.1 | 6.5.2 | 6.5.3 | 6.5.4 | 6.5.5 | 6.6.0 | 6.6.1",
        link: "./javascript-libraries/",
      },
      {
        name: "engine.io",
        versions: "1.6.10 | 1.8.3 | 1.8.5 | 3.1.5 | 3.2.1 | 3.4.2 | 3.5.0 | 3.6.2 | 4.1.2 | 6.2.1 | 6.4.2 | 6.5.5 | 6.6.2 | 6.6.4 | 6.6.6 | 6.6.7 | 6.6.8 | 6.6.9",
        link: "./javascript-libraries/",
      },
      {
        name: "eonasdan-bootstrap-datetimepicker",
        versions: "4.17.49",
        link: "./javascript-libraries/",
      },
      {
        name: "es-toolkit",
        versions: "1.52.0",
        link: "./javascript-libraries/",
      },
      {
        name: "es5-ext",
        versions: "0.10.7 | 0.10.46 | 0.10.53 | 0.10.62",
        link: "./javascript-libraries/",
      },
      {
        name: "esbuild",
        versions: "0.13.8 | 0.14.22 | 0.14.25 | 0.14.54 | 0.15.5 | 0.15.18 | 0.16.16 | 0.16.17 | 0.17.8 | 0.17.15 | 0.17.19 | 0.18.17 | 0.18.20 | 0.19.8 | 0.19.11 | 0.19.12 | 0.20.1 | 0.20.2 | 0.21.5 | 0.23.0 | 0.23.1 | 0.27.7 | 0.28.0",
        link: "./javascript-libraries/",
      },
      {
        name: "esbuild-aix-ppc64",
        versions: "0.20.2",
        link: "./javascript-libraries/",
      },
      {
        name: "esbuild-android-arm",
        versions: "0.16.16 | 0.20.2",
        link: "./javascript-libraries/",
      },
      {
        name: "esbuild-android-arm64",
        versions: "0.16.16 | 0.20.2",
        link: "./javascript-libraries/",
      },
      {
        name: "esbuild-android-x64",
        versions: "0.16.16 | 0.20.2",
        link: "./javascript-libraries/",
      },
      {
        name: "esbuild-darwin-arm64",
        versions: "0.16.16 | 0.20.2",
        link: "./javascript-libraries/",
      },
      {
        name: "esbuild-darwin-x64",
        versions: "0.16.16 | 0.20.2",
        link: "./javascript-libraries/",
      },
      {
        name: "esbuild-freebsd-arm64",
        versions: "0.16.16 | 0.20.2",
        link: "./javascript-libraries/",
      },
      {
        name: "esbuild-freebsd-x64",
        versions: "0.16.16 | 0.20.2",
        link: "./javascript-libraries/",
      },
      {
        name: "esbuild-linux-arm",
        versions: "0.16.16 | 0.20.2",
        link: "./javascript-libraries/",
      },
      {
        name: "esbuild-linux-arm64",
        versions: "0.16.16 | 0.20.2",
        link: "./javascript-libraries/",
      },
      {
        name: "esbuild-linux-ia32",
        versions: "0.16.16 | 0.20.2",
        link: "./javascript-libraries/",
      },
      {
        name: "esbuild-linux-loong64",
        versions: "0.16.16 | 0.20.2",
        link: "./javascript-libraries/",
      },
      {
        name: "esbuild-linux-mips64el",
        versions: "0.16.16 | 0.20.2",
        link: "./javascript-libraries/",
      },
      {
        name: "esbuild-linux-ppc64",
        versions: "0.16.16 | 0.20.2",
        link: "./javascript-libraries/",
      },
      {
        name: "esbuild-linux-riscv64",
        versions: "0.16.16 | 0.20.2",
        link: "./javascript-libraries/",
      },
      {
        name: "esbuild-linux-s390x",
        versions: "0.16.16 | 0.20.2",
        link: "./javascript-libraries/",
      },
      {
        name: "esbuild-linux-x64",
        versions: "0.16.16 | 0.20.2",
        link: "./javascript-libraries/",
      },
      {
        name: "esbuild-netbsd-x64",
        versions: "0.16.16 | 0.20.2",
        link: "./javascript-libraries/",
      },
      {
        name: "esbuild-openbsd-x64",
        versions: "0.16.16 | 0.20.2",
        link: "./javascript-libraries/",
      },
      {
        name: "esbuild-sunos-x64",
        versions: "0.16.16 | 0.20.2",
        link: "./javascript-libraries/",
      },
      {
        name: "esbuild-wasm",
        versions: "0.20.2",
        link: "./javascript-libraries/",
      },
      {
        name: "esbuild-win32-arm64",
        versions: "0.16.16 | 0.20.2",
        link: "./javascript-libraries/",
      },
      {
        name: "esbuild-win32-ia32",
        versions: "0.16.16 | 0.20.2",
        link: "./javascript-libraries/",
      },
      {
        name: "esbuild-win32-x64",
        versions: "0.16.16 | 0.20.2",
        link: "./javascript-libraries/",
      },
      {
        name: "eslint-plugin-kit",
        versions: "0.2.7",
        link: "./javascript-libraries/",
      },
      {
        name: "estree-util-value-to-estree",
        versions: "1.3.0",
        link: "./javascript-libraries/",
      },
      {
        name: "eventsource",
        versions: "0.1.6 | 1.0.7 | 1.1.0 | 2.0.2",
        link: "./javascript-libraries/",
      },
      {
        name: "expand-object",
        versions: "0.4.2",
        link: "./javascript-libraries/",
      },
      {
        name: "expr-eval",
        versions: "2.0.2",
        link: "./javascript-libraries/",
      },
      {
        name: "Express",
        versions: "3.1.2 | 3.4.8 | 3.21.2 | 4.16.3 | 4.17.1 | 4.18.1 | 4.18.2 | 4.18.3 | 4.19.2 | 4.22.3",
        link: "./express/",
      },
      {
        name: "extend",
        versions: "3.0.0 | 3.0.1",
        link: "./javascript-libraries/",
      },
      {
        name: "express-jwt",
        versions: "0.1.3 | 0.1.4",
        link: "./javascript-libraries/",
      },
      {
        name: "extract-zip",
        versions: "1.7.0 | 2.0.1",
        link: "./javascript-libraries/",
      },
      {
        name: "faker",
        versions: "5.5.3",
        link: "./javascript-libraries/",
      },
      {
        name: "fast-jwt",
        versions: "3.3.3",
        link: "./javascript-libraries/",
      },
      {
        name: "fast-uri",
        versions: "2.2.0 | 2.4.0 | 2.4.2 | 2.4.3 | 2.4.5 | 2.4.7 | 3.0.1 | 3.0.3 | 3.0.6 | 3.1.0 | 3.1.1 | 3.1.2 | 3.1.3 | 3.1.4 | 3.1.5 | 3.1.6 | 3.1.7 | 3.1.8 | 4.0.0 | 4.0.1 | 4.1.0 | 4.1.1 | 4.1.2 | 4.1.3 | 4.1.5",
        link: "./javascript-libraries/",
      },
      {
        name: "fast-xml-parser",
        versions: "3.14.0 | 3.17.5 | 3.19.0 | 3.21.1 | 4.0.11 | 4.1.2 | 4.2.4 | 4.2.5 | 4.2.7 | 4.4.0 | 4.4.1 | 4.5.1 | 4.5.3 | 4.5.6 | 4.5.7 | 5.2.5 | 5.3.7 | 5.4.1 | 5.5.3 | 5.5.5 | 5.5.8 | 5.7.0 | 5.7.2 | 5.7.3 | 5.8.0 | 5.9.3 | 5.10.0 | 5.10.1 | 5.11.0 | 5.11.1 | 5.11.2 | 5.12.0",
        link: "./javascript-libraries/",
      },
      {
        name: "Fastify",
        versions: "3.29.5 | 4.17.0 | 4.25.2 | 4.28.1 | 4.29.1 | 5.2.1 | 5.7.4 | 5.8.2 | 5.8.3 | 5.8.4 | 5.8.5 | 5.9.0 | 5.10.0 | 5.11.3 | 5.12.0 | 5.12.1 | 5.12.4 | 5.12.5",
        link: "./fastify/",
      },
      {
        name: "fastify-middie",
        versions: "8.3.3 | 9.0.3",
        link: "./javascript-libraries/",
      },
      {
        name: "fastify-static",
        versions: "9.3.0",
        link: "./javascript-libraries/",
      },
      {
        name: "fflate",
        versions: "0.8.1 | 0.8.2",
        link: "./javascript-libraries/",
      },
      {
        name: "figlet",
        versions: "1.8.0 | 1.9.1",
        link: "./javascript-libraries/",
      },
      {
        name: "file-type",
        versions: "10.11.0 | 14.7.1 | 15.0.1 | 16.5.4 | 17.1.6 | 20.5.0",
        link: "./javascript-libraries/",
      },
      {
        name: "find-my-way",
        versions: "2.2.5 | 4.5.1 | 7.6.2 | 7.7.0 | 8.2.2 | 9.4.0 | 9.5.0 | 9.6.0",
        link: "./javascript-libraries/",
      },
      {
        name: "flatted",
        versions: "2.0.0 | 2.0.2 | 3.2.6 | 3.2.7 | 3.2.9 | 3.3.1 | 3.3.2 | 3.3.3",
        link: "./javascript-libraries/",
      },
      {
        name: "follow-redirects",
        versions: "0.0.3 | 1.0.0 | 1.2.6 | 1.5.10 | 1.13.0 | 1.14.9 | 1.15.1 | 1.15.2 | 1.15.3 | 1.15.5 | 1.15.6 | 1.15.9 | 1.15.11 | 1.16.0",
        link: "./javascript-libraries/",
      },
      {
        name: "fontkit",
        versions: "1.9.0 | 2.0.4 | 3.1.0 | 3.1.1",
        link: "./javascript-libraries/",
      },
      {
        name: "form-data",
        versions: "0.0.8 | 0.1.4 | 0.2.0 | 1.0.0-rc3 | 1.0.1 | 2.0.0 | 2.1.4 | 2.3.3 | 3.0.0 | 3.0.1 | 4.0.0 | 4.0.1 | 4.0.2 | 4.0.6",
        link: "./javascript-libraries/",
      },
      {
        name: "formidable",
        versions: "1.0.14 | 1.0.17 | 2.1.2 | 2.1.5",
        link: "./javascript-libraries/",
      },
      {
        name: "forwarded",
        versions: "0.1.0",
        link: "./javascript-libraries/",
      },
      {
        name: "fresh",
        versions: "0.1.0 | 0.2.0 | 0.2.2 | 0.2.4 | 0.3.0 | 0.5.2",
        link: "./javascript-libraries/",
      },
      {
        name: "fstream",
        versions: "1.0.8 | 1.0.11",
        link: "./javascript-libraries/",
      },
      {
        name: "Gatsby",
        versions: "2.32.13",
        link: "./javascript-libraries/",
      },
      {
        name: "geotool",
        versions: "1.0.0",
        link: "./javascript-libraries/",
      },
      {
        name: "getobject",
        versions: "0.1.0",
        link: "./javascript-libraries/",
      },
      {
        name: "gh-pages",
        versions: "0.12.0",
        link: "./javascript-libraries/",
      },
      {
        name: "git-js",
        versions: "1.1.0",
        link: "./javascript-libraries/",
      },
      {
        name: "glob",
        versions: "3.2.11 | 6.0.4 | 7.1.6 | 7.2.3 | 9.3.5 | 10.2.6 | 10.3.3 | 10.3.10 | 10.3.16 | 10.4.1 | 10.4.2 | 10.4.5 | 10.5.0 | 11.0.3 | 11.1.0 | 13.0.7",
        link: "./javascript-libraries/",
      },
      {
        name: "glob-parent",
        versions: "5.0.0 | 5.1.1 | 5.1.2",
        link: "./javascript-libraries/",
      },
      {
        name: "googleapis",
        versions: "37.2.0",
        link: "./javascript-libraries/",
      },
      {
        name: "got",
        versions: "2.9.2 | 6.7.1 | 7.1.0 | 8.3.2 | 9.6.0 | 10.7.0",
        link: "./javascript-libraries/",
      },
      {
        name: "graphql",
        versions: "16.5.0",
        link: "./javascript-libraries/",
      },
      {
        name: "graphql-tools-executor-legacy-ws",
        versions: "0.0.11 | 1.0.6",
        link: "./javascript-libraries/",
      },
      {
        name: "graphql-tools-mock",
        versions: "7.0.0",
        link: "./javascript-libraries/",
      },
      {
        name: "graphql-tools-schema",
        versions: "7.0.0",
        link: "./javascript-libraries/",
      },
      {
        name: "graphql-tools-utils",
        versions: "6.0.9 | 7.0.0 | 7.10.0 | 8.0.2 | 8.6.5 | 8.8.0 | 8.9.0 | 8.9.1 | 8.12.0 | 8.13.1 | 9.1.1 | 9.1.3 | 9.2.1 | 10.0.0 | 10.0.13 | 10.2.0 | 10.5.6 | 10.6.1 | 10.8.6 | 10.9.1 | 10.10.3 | 10.11.0 | 11.0.1 | 11.1.0 | 11.2.2 | 12.0.0",
        link: "./javascript-libraries/",
      },
      {
        name: "growl",
        versions: "1.7.0 | 1.9.2",
        link: "./javascript-libraries/",
      },
      {
        name: "grpc-grpc-js",
        versions: "1.6.12 | 1.7.3 | 1.8.22",
        link: "./javascript-libraries/",
      },
      {
        name: "h3",
        versions: "1.8.0 | 1.10.1 | 1.13.0 | 1.14.0 | 1.15.3 | 1.15.6 | 1.15.11",
        link: "./javascript-libraries/",
      },
      {
        name: "handlebars",
        versions: "1.0.12 | 1.3.0 | 2.0.0 | 3.0.3 | 3.0.8 | 4.0.11 | 4.0.14 | 4.5.3 | 4.7.7 | 4.7.8 | 4.7.9 | 4.7.10",
        link: "./javascript-libraries/",
      },
      {
        name: "handsontable",
        versions: "0.35.0",
        link: "./javascript-libraries/",
      },
      {
        name: "hapi-content",
        versions: "5.0.2",
        link: "./javascript-libraries/",
      },
      {
        name: "hapi-hoek",
        versions: "6.2.4",
        link: "./javascript-libraries/",
      },
      {
        name: "hapi-joi",
        versions: "16.1.8 | 17.1.1",
        link: "./javascript-libraries/",
      },
      {
        name: "hapi-wreck",
        versions: "17.2.0",
        link: "./javascript-libraries/",
      },
      {
        name: "happy-dom",
        versions: "9.10.9 | 9.20.3 | 14.12.3 | 15.11.7 | 20.8.7 | 20.8.8 | 20.12.0 | 20.14.5 | 20.14.6",
        link: "./javascript-libraries/",
      },
      {
        name: "happy-dom-global-registrator",
        versions: "20.8.7",
        link: "./javascript-libraries/",
      },
      {
        name: "happy-dom-jest-environment",
        versions: "20.8.7",
        link: "./javascript-libraries/",
      },
      {
        name: "har-validator",
        versions: "1.8.0 | 2.0.6",
        link: "./javascript-libraries/",
      },
      {
        name: "hawk",
        versions: "0.13.1 | 1.0.0 | 1.1.1 | 2.3.1 | 3.1.0 | 3.1.3 | 6.0.2",
        link: "./javascript-libraries/",
      },
      {
        name: "highcharts",
        versions: "6.0.7 | 6.1.0 | 6.1.3 | 6.2.0 | 7.2.0 | 7.2.2 | 8.2.2 | 9.2.2 | 12.2.0 | 12.5.0 | 13.0.0 | 13.0.2",
        link: "./javascript-libraries/",
      },
      {
        name: "highlight.js",
        versions: "8.9.1 | 9.15.8 | 9.18.5 | 10.1.2",
        link: "./javascript-libraries/",
      },
      {
        name: "hoek",
        versions: "0.8.5 | 0.9.1 | 2.11.1 | 2.12.0 | 2.14.0 | 2.16.3 | 4.2.1 | 4.3.1",
        link: "./javascript-libraries/",
      },
      {
        name: "hono",
        versions: "3.12.12 | 4.5.8 | 4.7.4 | 4.11.4 | 4.12.9 | 4.12.14 | 4.12.16 | 4.12.25 | 4.12.26 | 4.12.27 | 4.12.31",
        link: "./javascript-libraries/",
      },
      {
        name: "hono-node-server",
        versions: "1.12.0 | 1.13.7 | 1.13.8 | 1.19.9 | 1.19.10 | 1.19.11 | 1.19.14 | 1.19.17 | 1.19.18 | 2.0.5",
        link: "./javascript-libraries/",
      },
      {
        name: "hosted-git-info",
        versions: "2.1.4 | 2.7.1 | 2.8.8",
        link: "./javascript-libraries/",
      },
      {
        name: "html-minifier",
        versions: "3.5.21 | 4.0.0",
        link: "./javascript-libraries/",
      },
      {
        name: "html-minifier-next",
        versions: "2.1.8 | 5.2.2 | 6.2.11 | 8.4.5 | 8.5.3 | 8.6.0 | 8.7.0 | 8.8.1 | 8.9.0 | 8.10.8 | 8.11.0 | 9.0.1",
        link: "./javascript-libraries/",
      },
      {
        name: "http-proxy",
        versions: "1.18.0",
        link: "./javascript-libraries/",
      },
      {
        name: "http-proxy-middleware",
        versions: "0.0.5 | 0.17.2 | 0.17.3 | 0.17.4 | 0.18.0 | 0.19.1 | 0.19.2 | 0.20.0 | 1.0.0 | 1.1.0 | 1.3.1 | 2.0.1 | 2.0.6 | 2.0.7 | 2.0.8 | 2.0.9 | 2.0.10 | 3.0.3 | 3.0.5 | 3.0.7 | 4.0.0",
        link: "./javascript-libraries/",
      },
      {
        name: "https-proxy-agent",
        versions: "1.0.0",
        link: "./javascript-libraries/",
      },
      {
        name: "i18next",
        versions: "8.4.3 | 20.6.1 | 21.10.0 | 22.0.4 | 22.5.1 | 23.0.0 | 23.16.8 | 24.2.3 | 25.5.3 | 25.7.4 | 25.8.18 | 25.10.10 | 26.0.5 | 26.2.0",
        link: "./javascript-libraries/",
      },
      {
        name: "i18next-fs-backend",
        versions: "1.2.0",
        link: "./javascript-libraries/",
      },
      {
        name: "i18next-http-backend",
        versions: "1.4.4 | 2.5.2 | 3.0.6",
        link: "./javascript-libraries/",
      },
      {
        name: "image-size",
        versions: "0.5.5 | 0.6.3 | 0.7.5 | 1.2.1 | 2.0.2",
        link: "./javascript-libraries/",
      },
      {
        name: "immer",
        versions: "7.0.9 | 8.0.4",
        link: "./javascript-libraries/",
      },
      {
        name: "immutable",
        versions: "3.7.6 | 3.8.1 | 3.8.2 | 3.8.3 | 4.0.0 | 4.1.0 | 4.2.2 | 4.3.0 | 4.3.4 | 4.3.5 | 4.3.7 | 4.3.8 | 5.0.3 | 5.1.3 | 5.1.5",
        link: "./javascript-libraries/",
      },
      {
        name: "import-in-the-middle",
        versions: "1.3.5",
        link: "./javascript-libraries/",
      },
      {
        name: "ini",
        versions: "1.3.3 | 1.3.4 | 1.3.5",
        link: "./javascript-libraries/",
      },
      {
        name: "intlify-core-base",
        versions: "9.14.5 | 10.0.8",
        link: "./javascript-libraries/",
      },
      {
        name: "intlify-shared",
        versions: "9.14.5 | 10.0.8",
        link: "./javascript-libraries/",
      },
      {
        name: "ip",
        versions: "0.1.0 | 1.1.5 | 1.1.8 | 1.1.9 | 2.0.0 | 2.0.1",
        link: "./javascript-libraries/",
      },
      {
        name: "ip-address",
        versions: "6.4.0 | 7.1.0 | 8.1.0 | 9.0.5 | 10.0.1 | 10.1.0 | 10.1.1 | 10.2.0 | 10.3.1 | 10.4.0 | 10.5.0 | 10.5.1 | 10.6.0 | 10.7.0 | 10.7.1 | 10.7.2 | 10.7.3",
        link: "./javascript-libraries/",
      },
      {
        name: "is-my-json-valid",
        versions: "2.10.1 | 2.12.2 | 2.12.4",
        link: "./javascript-libraries/",
      },
      {
        name: "is-svg",
        versions: "3.0.0",
        link: "./javascript-libraries/",
      },
      {
        name: "isomorphic-dompurify",
        versions: "2.36.0",
        link: "./javascript-libraries/",
      },
      {
        name: "isomorphic-git",
        versions: "1.34.2 | 1.37.6",
        link: "./javascript-libraries/",
      },
      {
        name: "jasmine",
        versions: "2.1.1 | 2.3.2 | 2.4.1 | 3.99.0",
        link: "./javascript-libraries/",
      },
      {
        name: "joi",
        versions: "11.4.0 | 14.3.1 | 17.4.2 | 17.11.0 | 17.13.4 | 17.13.6 | 18.0.2 | 18.2.0 | 18.2.3 | 18.2.9",
        link: "./javascript-libraries/",
      },
      {
        name: "jose",
        versions: "2.0.6",
        link: "./javascript-libraries/",
      },
      {
        name: "jpeg-js",
        versions: "0.3.7",
        link: "./javascript-libraries/",
      },
      {
        name: "jQuery",
        versions: "1.3.2 | 1.4.1 | 1.4.2 | 1.4.3 | 1.8.2 | 1.8.3 | 1.9.1 | 1.11.1 | 1.11.3 | 1.12.4 | 2.1.3 | 2.1.4 | 2.2.4 | 3.1.1 | 3.2.1 | 3.3.1 | 3.4.1 | 3.5.0 | 3.5.1 | 3.6.0 | 3.6.3 | 3.7.1",
        link: "./jquery/",
      },
      {
        name: "jquery-json",
        versions: "2.5.1",
        link: "./javascript-libraries/",
      },
      {
        name: "jquery-mobile",
        versions: "1.2.1 | 1.4.5 | 1.5.0-rc1",
        link: "./javascript-libraries/",
      },
      {
        name: "jQuery UI",
        versions: "1.8.11 | 1.10.3 | 1.10.4 | 1.11.4 | 1.12.1",
        link: "./jquery-ui/",
      },
      {
        name: "jquery-colorbox",
        versions: "1.6.4",
        link: "./javascript-libraries/",
      },
      {
        name: "jquery-datepicker",
        versions: "1.11.4",
        link: "./javascript-libraries/",
      },
      {
        name: "jQuery-QueryBuilder",
        versions: "2.5.2",
        link: "./javascript-libraries/",
      },
      {
        name: "jquery-textresizer",
        versions: "1.1.0",
        link: "./javascript-libraries/",
      },
      {
        name: "jquery-validation",
        versions: "1.19.0",
        link: "./javascript-libraries/",
      },
      {
        name: "jquery.autokana",
        versions: "1.0.0",
        link: "./javascript-libraries/",
      },
      {
        name: "jquery.hotkeys",
        versions: "0.1.0",
        link: "./javascript-libraries/",
      },
      {
        name: "js-cookie",
        versions: "2.2.1 | 3.0.1 | 3.0.5",
        link: "./javascript-libraries/",
      },
      {
        name: "js-yaml",
        versions: "0.3.7 | 3.3.1 | 3.6.1 | 3.7.0 | 3.10.0 | 3.13.1 | 3.14.0 | 3.14.1 | 3.14.2 | 3.15.0 | 3.15.1 | 3.15.2 | 4.0.0 | 4.1.0 | 4.1.1 | 4.2.0 | 4.3.0 | 4.3.1 | 5.0.0 | 5.1.0 | 5.2.0 | 5.2.1 | 5.2.2 | 5.2.3 | 5.3.0 | 5.4.0",
        link: "./javascript-libraries/",
      },
      {
        name: "jsbarcode",
        versions: "3.11.5",
        link: "./javascript-libraries/",
      },
      {
        name: "json-bigint",
        versions: "0.3.1",
        link: "./javascript-libraries/",
      },
      {
        name: "json5",
        versions: "0.4.0 | 0.5.1 | 1.0.1 | 1.0.2 | 2.2.0",
        link: "./javascript-libraries/",
      },
      {
        name: "jsondiffpatch",
        versions: "0.3.11 | 0.5.0 | 0.6.0",
        link: "./javascript-libraries/",
      },
      {
        name: "jsoneditor",
        versions: "5.19.0",
        link: "./javascript-libraries/",
      },
      {
        name: "JSON Web Token (JWT)",
        versions: "0.1.0 | 0.3.0 | 0.4.0 | 0.4.1 | 5.4.0 | 7.1.6 | 8.5.1",
        link: "./jsonwebtoken/",
      },
      {
        name: "jsonpath",
        versions: "1.1.1",
        link: "./javascript-libraries/",
      },
      {
        name: "JSONPath Plus",
        versions: "4.0.0 | 5.1.0 | 6.0.1 | 7.2.0 | 10.1.0 | 10.2.0",
        link: "./javascript-libraries/",
      },
      {
        name: "jsonpointer",
        versions: "1.1.0 | 2.0.0 | 4.1.0",
        link: "./javascript-libraries/",
      },
      {
        name: "jsPDF",
        versions: "1.4.1 | 2.5.1 | 2.5.2 | 3.0.4",
        link: "./javascript-libraries/",
      },
      {
        name: "jstree",
        versions: "3.3.4",
        link: "./javascript-libraries/",
      },
      {
        name: "jszip",
        versions: "2.4.0 | 3.6.0",
        link: "./javascript-libraries/",
      },
      {
        name: "jws",
        versions: "0.2.6",
        link: "./javascript-libraries/",
      },
      {
        name: "jwt-simple",
        versions: "0.3.1",
        link: "./javascript-libraries/",
      },
      {
        name: "katex",
        versions: "0.11.1 | 0.12.0 | 0.16.47 | 0.17.0",
        link: "./javascript-libraries/",
      },
      {
        name: "knex",
        versions: "0.95.15 | 3.0.1 | 3.2.9 | 3.2.10",
        link: "./javascript-libraries/",
      },
      {
        name: "karma",
        versions: "1.5.0 | 1.7.0 | 3.0.0 | 4.0.0 | 4.0.1 | 4.1.0 | 4.4.1 | 5.0.0 | 5.0.9 | 5.2.3",
        link: "./karma/",
      },
      {
        name: "Knockout",
        versions: "2.3.0 | 3.2.0 | 3.4.2",
        link: "./knockout/",
      },
      {
        name: "koa",
        versions: "1.7.1 | 2.15.3 | 2.15.4",
        link: "./koa/",
      },
      {
        name: "koa-cors",
        versions: "3.4.3",
        link: "./javascript-libraries/",
      },
      {
        name: "kysely",
        versions: "0.27.6",
        link: "./javascript-libraries/",
      },
      {
        name: "langchain",
        versions: "0.1.37",
        link: "./javascript-libraries/",
      },
      {
        name: "langchain-community",
        versions: "0.0.57",
        link: "./javascript-libraries/",
      },
      {
        name: "langchain-core",
        versions: "0.1.63",
        link: "./javascript-libraries/",
      },
      {
        name: "launch-editor",
        versions: "2.2.1 | 2.6.0 | 2.6.1 | 2.9.1 | 2.12.0 | 2.13.1 | 2.13.2",
        link: "./vite/",
      },
      {
        name: "langchain-openai",
        versions: "0.0.34",
        link: "./javascript-libraries/",
      },
      {
        name: "langsmith",
        versions: "0.1.68 | 0.3.87 | 0.5.10 | 0.5.20",
        link: "./javascript-libraries/",
      },
      {
        name: "libxmljs2",
        versions: "0.35.0",
        link: "./javascript-libraries/",
      },
      {
        name: "lightbox2",
        versions: "2.6.0",
        link: "./javascript-libraries/",
      },
      {
        name: "locutus",
        versions: "2.0.39",
        link: "./javascript-libraries/",
      },
      {
        name: "Lodash",
        versions: "0.9.2 | 1.0.2 | 1.3.1 | 2.3.0 | 2.4.2 | 3.2.0 | 3.10.1 | 4.5.0 | 4.11.1 | 4.12.0 | 4.15.0 | 4.16.2 | 4.17.2 | 4.17.4 | 4.17.5 | 4.17.11 | 4.17.15 | 4.17.19 | 4.17.20 | 4.17.21 | 4.17.23 | 4.18.1",
        link: "./lodash/",
      },
      {
        name: "lodash-es",
        versions: "4.17.11 | 4.17.15 | 4.17.21",
        link: "./javascript-libraries/",
      },
      {
        name: "lodash.merge",
        versions: "3.3.2",
        link: "./javascript-libraries/",
      },
      {
        name: "lodash.template",
        versions: "3.6.2 | 4.2.4 | 4.4.0 | 4.5.0",
        link: "./javascript-libraries/",
      },
      {
        name: "log4js",
        versions: "0.6.38 | 3.0.3 | 3.0.6 | 4.5.1",
        link: "./javascript-libraries/",
      },
      {
        name: "LoopBack",
        versions: "1.10.0 | 2.42.0",
        link: "./loopback/",
      },
      {
        name: "linkify-it",
        versions: "1.0.1 | 1.2.4 | 2.2.0 | 3.0.3 | 4.0.1 | 5.0.0 | 5.0.1",
        link: "./javascript-libraries/",
      },
      {
        name: "linkifyjs",
        versions: "4.1.3",
        link: "./javascript-libraries/",
      },
      {
        name: "loader-utils",
        versions: "0.2.17 | 1.1.0 | 1.2.3 | 1.4.0 | 2.0.0 | 2.0.2",
        link: "./webpack/",
      },
      {
        name: "luxon",
        versions: "1.2.1 | 1.21.3 | 1.27.0 | 2.3.0",
        link: "./javascript-libraries/",
      },
      {
        name: "maplibre-gl",
        versions: "4.5.2 | 4.7.1",
        link: "./javascript-libraries/",
      },
      {
        name: "MariaDB",
        versions: "3.3.5 | 3.4.5 | 3.4.8",
        link: "./javascript-libraries/",
      },
      {
        name: "markdown-it",
        versions: "4.0.3 | 4.3.0 | 4.4.0 | 6.0.1 | 6.0.4 | 7.0.0 | 7.0.1 | 8.0.0 | 8.1.0 | 8.4.2 | 9.1.0 | 10.0.0 | 11.0.1 | 12.3.0 | 12.3.2 | 13.0.2 | 14.1.0 | 14.1.1 | 14.2.0 | 14.3.0 | 14.3.1 | 14.3.2",
        link: "./javascript-libraries/",
      },
      {
        name: "mailcomposer",
        versions: "0.2.12",
        link: "./javascript-libraries/",
      },
      {
        name: "markdown-to-jsx",
        versions: "7.3.2",
        link: "./javascript-libraries/",
      },
      {
        name: "marked",
        versions: "0.2.10 | 0.3.19 | 0.7.0 | 0.8.2 | 1.2.7 | 1.2.9 | 2.0.1 | 2.1.3 | 3.0.8 | 4.0.6 | 4.0.7 | 4.0.8 | 4.0.9 | 14.0.0",
        link: "./javascript-libraries/",
      },
      {
        name: "mdast-util-to-hast",
        versions: "10.2.0 | 11.3.0",
        link: "./javascript-libraries/",
      },
      {
        name: "medplum",
        versions: "3.3.1",
        link: "./javascript-libraries/",
      },
      {
        name: "mem",
        versions: "1.1.0",
        link: "./javascript-libraries/",
      },
      {
        name: "merge-deep",
        versions: "3.0.2",
        link: "./javascript-libraries/",
      },
      {
        name: "micromatch",
        versions: "2.3.11 | 3.1.10 | 4.0.2 | 4.0.4 | 4.0.5 | 4.0.7",
        link: "./javascript-libraries/",
      },
      {
        name: "mime",
        versions: "1.2.4 | 1.2.5 | 1.2.6 | 1.2.11 | 1.3.0 | 1.3.4 | 1.3.6",
        link: "./javascript-libraries/",
      },
      {
        name: "min-document",
        versions: "2.19.0 | 2.19.2",
        link: "./javascript-libraries/",
      },
      {
        name: "minimatch",
        versions: "0.0.4 | 0.0.5 | 0.2.5 | 0.2.14 | 0.3.0 | 0.4.0 | 1.0.0 | 2.0.10 | 3.0.3 | 3.0.4 | 3.0.5 | 3.0.8 | 3.1.2 | 3.1.5 | 4.2.1 | 4.2.3 | 5.1.0 | 5.1.1 | 5.1.2 | 5.1.6 | 5.1.9 | 7.4.6 | 8.0.2 | 8.0.4 | 8.0.7 | 9.0.3 | 9.0.4 | 9.0.5 | 9.0.9 | 10.1.1 | 10.1.2 | 10.2.2 | 10.2.3 | 10.2.4 | 10.2.5 | 10.2.6 | 11.0.8 | 11.0.9",
        link: "./javascript-libraries/",
      },
      {
        name: "minimist",
        versions: "0.0.8 | 0.0.9 | 0.0.10 | 0.1.0 | 1.1.3 | 1.2.0 | 1.2.1 | 1.2.5 | 1.2.8",
        link: "./javascript-libraries/",
      },
      {
        name: "modelcontextprotocol-client",
        versions: "2.0.0 | 2.1.0",
        link: "./javascript-libraries/",
      },
      {
        name: "modelcontextprotocol-codemod",
        versions: "2.1.0",
        link: "./javascript-libraries/",
      },
      {
        name: "modelcontextprotocol-core",
        versions: "2.0.0 | 2.1.0",
        link: "./javascript-libraries/",
      },
      {
        name: "modelcontextprotocol-sdk",
        versions: "0.5.0 | 1.6.1 | 1.7.0 | 1.10.2 | 1.13.3 | 1.17.3 | 1.20.1 | 1.24.0 | 1.25.2 | 1.26.0 | 1.27.1 | 1.28.0 | 1.29.0 | 1.30.0 | 1.30.1 | 1.31.0",
        link: "./javascript-libraries/",
      },
      {
        name: "modelcontextprotocol-server",
        versions: "2.0.0 | 2.1.0",
        link: "./javascript-libraries/",
      },
      {
        name: "modelcontextprotocol-server-legacy",
        versions: "2.0.0 | 2.1.0",
        link: "./javascript-libraries/",
      },
      {
        name: "moment",
        versions: "1.7.0 | 2.0.0 | 2.10.6 | 2.11.2 | 2.17.1 | 2.18.1 | 2.22.2 | 2.24.0 | 2.27.0 | 2.29.1 | 2.29.2 | 2.29.3 | 2.29.4 | 2.30.1",
        link: "./javascript-libraries/",
      },
      {
        name: "moment-timezone",
        versions: "0.4.1",
        link: "./javascript-libraries/",
      },
      {
        name: "mongodb",
        versions: "3.7.4 | 4.17.1 | 4.17.2 | 5.9.2 | 6.3.0 | 6.9.0 | 6.15.0 | 6.20.0 | 6.22.0 | 7.0.0 | 7.1.0 | 7.1.1 | 7.2.0 | 7.3.0 | 7.4.0 | 7.5.0 | 7.6.0 | 7.7.0",
        link: "./javascript-libraries/",
      },
      {
        name: "MongoDB Driver",
        versions: "2.2.36 | 6.21.0",
        link: "./mongodb-driver/",
      },
      {
        name: "mongodb-core",
        versions: "2.1.20",
        link: "./javascript-libraries/",
      },
      {
        name: "Mongoose",
        versions: "5.9.3 | 5.9.29 | 5.13.9 | 5.13.23 | 6.12.2 | 6.12.3 | 7.8.8 | 8.2.0 | 8.7.2 | 9.4.1 | 9.5.0 | 9.6.0 | 9.6.1 | 9.6.2 | 9.6.3 | 9.7.0 | 9.7.1 | 9.7.2 | 9.7.3 | 9.7.4 | 9.9.4 | 9.9.5 | 9.10.1 | 9.10.3 | 9.10.4 | 9.11.4",
        link: "./mongoose/",
      },
      {
        name: "morgan",
        versions: "1.5.3 | 1.6.1 | 1.10.1 | 1.11.0",
        link: "./javascript-libraries/",
      },
      {
        name: "morris.js",
        versions: "0.5.0",
        link: "./javascript-libraries/",
      },
      {
        name: "mousetrap",
        versions: "1.5.3",
        link: "./javascript-libraries/",
      },
      {
        name: "mout",
        versions: "0.9.1 | 0.11.0 | 0.11.1 | 1.0.0",
        link: "./javascript-libraries/",
      },
      {
        name: "mquery",
        versions: "3.2.2 | 3.2.5",
        link: "./javascript-libraries/",
      },
      {
        name: "ms",
        versions: "0.3.0 | 0.6.2 | 0.7.1 | 0.7.2 | 0.7.3 | 1.0.0 | 2.0.0 | 2.1.3",
        link: "./javascript-libraries/",
      },
      {
        name: "msgpack5",
        versions: "3.6.1 | 4.5.1 | 6.0.2",
        link: "./javascript-libraries/",
      },
      {
        name: "multer",
        versions: "1.4.4 | 1.4.5-lts.1 | 1.4.5-lts.2 | 2.0.2 | 2.2.0 | 2.4.0",
        link: "./javascript-libraries/",
      },
      {
        name: "multiparty",
        versions: "2.2.0 | 3.3.2",
        link: "./javascript-libraries/",
      },
      {
        name: "music-metadata",
        versions: "11.12.3",
        link: "./javascript-libraries/",
      },
      {
        name: "mysql",
        versions: "2.18.1",
        link: "./javascript-libraries/",
      },
      {
        name: "MySQL2",
        versions: "2.3.3 | 3.15.3 | 3.19.1 | 3.20.0 | 3.22.0 | 3.22.1 | 3.22.2 | 3.22.3 | 3.22.4 | 3.22.5 | 3.22.6",
        link: "./mysql2/",
      },
      {
        name: "nanoid",
        versions: "2.1.11 | 3.1.20 | 3.1.22 | 3.1.29 | 3.2.0 | 3.3.1 | 3.3.4 | 3.3.6 | 3.3.7 | 3.3.8 | 3.3.11 | 3.3.12 | 3.3.14 | 3.3.15 | 3.3.16 | 5.0.9 | 5.1.5 | 5.1.6 | 5.1.11 | 5.1.15",
        link: "./javascript-libraries/",
      },
      {
        name: "negotiator",
        versions: "0.3.0 | 0.4.7 | 0.4.9 | 0.5.3",
        link: "./javascript-libraries/",
      },
      {
        name: "nestjs-common",
        versions: "9.3.2 | 10.3.2 | 10.4.22 | 11.0.1 | 11.2.2 | 11.2.3 | 11.2.4",
        link: "./javascript-libraries/",
      },
      {
        name: "nestjs-core",
        versions: "10.4.22 | 11.0.1 | 11.2.2 | 11.2.3 | 11.2.4",
        link: "./javascript-libraries/",
      },
      {
        name: "nestjs-microservices",
        versions: "10.4.22 | 11.0.1 | 11.2.2 | 11.2.3 | 11.2.4",
        link: "./javascript-libraries/",
      },
      {
        name: "nestjs-platform-express",
        versions: "10.4.22 | 11.0.1 | 11.2.2 | 11.2.3 | 11.2.4",
        link: "./javascript-libraries/",
      },
      {
        name: "nestjs-platform-fastify",
        versions: "10.4.22 | 11.0.1 | 11.2.2 | 11.2.3 | 11.2.4",
        link: "./javascript-libraries/",
      },
      {
        name: "nestjs-platform-socket.io",
        versions: "10.4.22 | 11.0.1 | 11.2.2 | 11.2.3 | 11.2.4",
        link: "./javascript-libraries/",
      },
      {
        name: "nestjs-platform-ws",
        versions: "10.4.22 | 11.0.1 | 11.2.2 | 11.2.3",
        link: "./javascript-libraries/",
      },
      {
        name: "nestjs-testing",
        versions: "10.4.22 | 11.2.2 | 11.2.3 | 11.2.4",
        link: "./javascript-libraries/",
      },
      {
        name: "nestjs-websockets",
        versions: "10.4.22 | 11.0.1 | 11.2.2 | 11.2.3 | 11.2.4",
        link: "./javascript-libraries/",
      },
      {
        name: "netmask",
        versions: "1.0.6",
        link: "./javascript-libraries/",
      },
      {
        name: "Next.js",
        versions: "12.3.7 | 13.5.11 | 14.2.24 | 14.2.35 | 15.1.2 | 15.5.23 | 15.5.24 | 15.5.25 | 15.5.26 | 16.0.6",
        link: "./next/",
      },
      {
        name: "ng2-img-fallback",
        versions: "0.2.3",
        link: "./javascript-libraries/",
      },
      {
        name: "ng-packagr",
        versions: "3.0.6 | 5.7.0",
        link: "./javascript-libraries/",
      },
      {
        name: "nguniversal-express-engine",
        versions: "10.1.0",
        link: "./javascript-libraries/",
      },
      {
        name: "node-fetch",
        versions: "1.0.0 | 1.6.3 | 1.7.3 | 2.1.2 | 2.6.0 | 2.6.1 | 2.6.2 | 2.6.5 | 2.6.7 | 2.6.8 | 2.6.9 | 2.6.11 | 2.6.12 | 2.6.13 | 2.7.0 | 3.0.0 | 3.3.0 | 3.3.1 | 3.3.2",
        link: "./node-fetch/",
      },
      {
        name: "node-forge",
        versions: "0.7.1 | 0.7.6 | 0.9.0 | 0.9.1 | 0.10.0 | 1.3.1 | 1.3.2 | 1.3.3 | 1.4.0 | 1.4.1 | 1.4.2 | 1.4.3 | 1.4.4 | 1.4.5 | 1.4.6",
        link: "./javascript-libraries/",
      },
      {
        name: "node-notifier",
        versions: "5.4.5 | 7.0.2",
        link: "./javascript-libraries/",
      },
      {
        name: "node-tesseract-ocr",
        versions: "2.2.1",
        link: "./javascript-libraries/",
      },
      {
        name: "nodemailer",
        versions: "0.7.1 | 2.7.2 | 3.1.8 | 6.10.1 | 7.0.13 | 8.0.2 | 8.0.3 | 8.0.4 | 8.0.5 | 8.0.6 | 8.0.7 | 8.0.8 | 8.0.9 | 8.0.10 | 8.0.11 | 9.0.0 | 9.0.1 | 9.0.2 | 9.0.3 | 9.0.4 | 9.0.5 | 9.0.6 | 9.1.0 | 9.1.1 | 10.0.4 | 10.0.5 | 10.0.6 | 10.0.7 | 10.0.8 | 10.0.9 | 10.0.10 | 10.0.11 | 10.0.12 | 10.0.13 | 10.0.14 | 10.0.15 | 10.0.16",
        link: "./javascript-libraries/",
      },
      {
        name: "node-sass",
        versions: "4.5.3 | 4.13.0 | 4.14.1 | 6.0.1",
        link: "./javascript-libraries/",
      },
      {
        name: "node-server",
        versions: "1.12.0 | 1.13.7 | 1.13.8",
        link: "./javascript-libraries/",
      },
      {
        name: "normalize-url",
        versions: "4.5.0",
        link: "./javascript-libraries/",
      },
      {
        name: "npm",
        versions: "5.10.0 | 6.13.4",
        link: "./javascript-libraries/",
      },
      {
        name: "npm-registry-fetch",
        versions: "1.1.1",
        link: "./javascript-libraries/",
      },
      {
        name: "npm-user-validate",
        versions: "0.1.2 | 0.1.5",
        link: "./javascript-libraries/",
      },
      {
        name: "nth-check",
        versions: "1.0.2",
        link: "./javascript-libraries/",
      },
      {
        name: "Nuxt",
        versions: "0.10.7 | 1.4.5 | 2.18.1 | 3.2.0 | 3.12.3 | 3.12.4 | 3.19.3 | 3.21.11 | 4.0.3 | 4.4.8 | 4.5.2",
        link: "./nuxt/",
      },
      {
        name: "nuxt-devtools",
        versions: "1.7.1 | 2.7.0",
        link: "./javascript-libraries/",
      },
      {
        name: "nuxt-schema",
        versions: "3.21.11",
        link: "./javascript-libraries/",
      },
      {
        name: "nvd3",
        versions: "1.8.6",
        link: "./javascript-libraries/",
      },
      {
        name: "object-path",
        versions: "0.9.2 | 0.11.4",
        link: "./javascript-libraries/",
      },
      {
        name: "octokit-plugin-paginate-rest",
        versions: "1.1.2 | 2.21.3 | 3.1.0 | 6.1.2",
        link: "./javascript-libraries/",
      },
      {
        name: "octokit-request",
        versions: "5.6.3 | 6.2.8",
        link: "./javascript-libraries/",
      },
      {
        name: "octokit-request-error",
        versions: "1.2.1 | 2.1.0 | 3.0.3",
        link: "./javascript-libraries/",
      },
      {
        name: "on-headers",
        versions: "1.0.1",
        link: "./javascript-libraries/",
      },
      {
        name: "opentelemetry-core",
        versions: "0.10.2 | 0.24.0 | 1.10.1 | 1.14.0 | 1.17.0 | 1.17.1 | 1.19.0 | 1.22.0 | 1.23.0 | 1.24.1 | 1.25.1 | 1.26.0 | 1.27.0 | 1.30.1 | 2.0.0 | 2.0.1 | 2.1.0 | 2.2.0 | 2.5.0 | 2.5.1 | 2.6.0 | 2.6.1 | 2.7.0 | 2.7.1",
        link: "./javascript-libraries/",
      },
      {
        name: "opentelemetry-exporter-prometheus",
        versions: "0.43.0 | 0.44.0 | 0.49.1 | 0.52.1 | 0.54.2 | 0.201.1 | 0.203.0 | 0.205.0 | 0.207.0 | 0.208.0 | 0.213.0 | 0.215.0 | 0.216.0",
        link: "./javascript-libraries/",
      },
      {
        name: "opentelemetry-instrumentation",
        versions: "0.40.0",
        link: "./javascript-libraries/",
      },
      {
        name: "opentelemetry-instrumentation-cassandra-driver",
        versions: "0.33.2 | 0.35.0 | 0.39.0 | 0.40.0 | 0.44.0 | 0.45.1 | 0.49.0 | 0.54.1 | 0.57.0 | 0.58.0 | 0.60.0 | 0.61.0 | 0.62.0 | 0.64.0 | 0.65.0",
        link: "./javascript-libraries/",
      },
      {
        name: "opentelemetry-instrumentation-http",
        versions: "0.205.0 | 0.207.0 | 0.208.0 | 0.211.0 | 0.212.0 | 0.213.0 | 0.214.0 | 0.215.0 | 0.216.0 | 0.217.0",
        link: "./javascript-libraries/",
      },
      {
        name: "opentelemetry-instrumentation-knex",
        versions: "0.32.4 | 0.33.0 | 0.37.0 | 0.39.0 | 0.43.0 | 0.44.1 | 0.48.0 | 0.53.1 | 0.55.0 | 0.56.0 | 0.57.0 | 0.58.0 | 0.59.0 | 0.60.0 | 0.61.0 | 0.63.0 | 0.64.0",
        link: "./javascript-libraries/",
      },
      {
        name: "opentelemetry-instrumentation-mongoose",
        versions: "0.33.4 | 0.35.0 | 0.39.0 | 0.40.0 | 0.41.0 | 0.45.0 | 0.46.1 | 0.50.0 | 0.55.1 | 0.57.0 | 0.58.0 | 0.59.0 | 0.60.0 | 0.61.0 | 0.62.0 | 0.63.0 | 0.65.0 | 0.66.0",
        link: "./javascript-libraries/",
      },
      {
        name: "opentelemetry-instrumentation-mysql",
        versions: "0.34.5 | 0.35.0 | 0.39.0 | 0.40.0 | 0.44.0 | 0.45.1 | 0.49.0 | 0.54.0 | 0.55.0 | 0.57.0 | 0.58.0 | 0.59.0 | 0.60.0 | 0.61.0 | 0.62.0 | 0.63.0 | 0.65.0 | 0.66.0",
        link: "./javascript-libraries/",
      },
      {
        name: "opentelemetry-instrumentation-mysql2",
        versions: "0.34.5 | 0.35.0 | 0.39.0 | 0.40.0 | 0.44.0 | 0.45.2 | 0.49.0 | 0.50.0 | 0.55.1 | 0.57.0 | 0.58.0 | 0.59.0 | 0.60.0 | 0.61.0 | 0.62.0 | 0.63.0 | 0.65.0 | 0.66.0",
        link: "./javascript-libraries/",
      },
      {
        name: "opentelemetry-instrumentation-oracledb",
        versions: "0.29.0 | 0.34.1 | 0.37.0 | 0.38.0 | 0.40.0 | 0.41.0 | 0.42.0 | 0.43.0 | 0.44.0 | 0.45.0",
        link: "./javascript-libraries/",
      },
      {
        name: "opentelemetry-instrumentation-pg",
        versions: "0.36.2 | 0.38.0 | 0.42.0 | 0.43.0 | 0.49.0 | 0.50.0 | 0.51.1 | 0.55.0 | 0.56.1 | 0.61.2 | 0.63.0 | 0.64.0 | 0.65.0 | 0.66.0 | 0.67.0 | 0.68.0 | 0.69.0 | 0.71.0 | 0.72.0",
        link: "./javascript-libraries/",
      },
      {
        name: "opentelemetry-instrumentation-tedious",
        versions: "0.6.5 | 0.7.0 | 0.11.0 | 0.12.0 | 0.13.0 | 0.17.0 | 0.18.1 | 0.22.0 | 0.27.0 | 0.28.0 | 0.30.0 | 0.31.0 | 0.32.0 | 0.33.0 | 0.34.0 | 0.35.0 | 0.36.0 | 0.38.0 | 0.39.0",
        link: "./javascript-libraries/",
      },
      {
        name: "opentelemetry-propagator-jaeger",
        versions: "1.22.0 | 1.27.0 | 1.30.1 | 2.8.0",
        link: "./javascript-libraries/",
      },
      {
        name: "opentelemetry-resources",
        versions: "1.17.0 | 1.17.1 | 1.19.0 | 1.22.0 | 1.25.1 | 1.27.0 | 2.0.1 | 2.1.0 | 2.2.0 | 2.6.0 | 2.7.0 | 2.7.1",
        link: "./javascript-libraries/",
      },
      {
        name: "opentelemetry-sdk-metrics",
        versions: "1.17.0 | 1.17.1 | 1.19.0 | 1.22.0 | 1.25.1 | 1.27.0 | 2.0.1 | 2.1.0 | 2.2.0 | 2.6.0 | 2.7.0 | 2.7.1",
        link: "./javascript-libraries/",
      },
      {
        name: "optimist",
        versions: "0.6.1",
        link: "./javascript-libraries/",
      },
      {
        name: "oxfmt",
        versions: "0.48.0 | 0.57.0 | 0.60.0 | 0.61.0 | 0.62.0 | 0.64.0 | 0.66.0",
        link: "./javascript-libraries/",
      },
      {
        name: "pac-resolver",
        versions: "4.2.0",
        link: "./javascript-libraries/",
      },
      {
        name: "pacote",
        versions: "7.6.1 | 8.1.6 | 11.3.5 | 12.0.2 | 12.0.3 | 13.6.1 | 13.6.2 | 15.2.0 | 17.0.6 | 17.0.7 | 18.0.6 | 19.0.2 | 20.0.0 | 20.0.1 | 20.0.2 | 21.0.1 | 21.0.3 | 21.0.4 | 21.3.1 | 21.4.0 | 21.5.0",
        link: "./javascript-libraries/",
      },
      {
        name: "papaparse",
        versions: "4.1.2 | 4.6.0 | 4.6.3",
        link: "./javascript-libraries/",
      },
      {
        name: "parcel-reporter-dev-server",
        versions: "2.8.3",
        link: "./javascript-libraries/",
      },
      {
        name: "parse-git-config",
        versions: "1.1.1 | 3.0.0",
        link: "./javascript-libraries/",
      },
      {
        name: "parse-path",
        versions: "4.0.1 | 4.0.4",
        link: "./javascript-libraries/",
      },
      {
        name: "parse-url",
        versions: "6.0.0 | 6.0.5",
        link: "./javascript-libraries/",
      },
      {
        name: "parsejson",
        versions: "0.0.1 | 0.0.3",
        link: "./javascript-libraries/",
      },
      {
        name: "parseuri",
        versions: "0.0.2 | 0.0.4",
        link: "./javascript-libraries/",
      },
      {
        name: "Passport",
        versions: "0.5.3",
        link: "./passport/",
      },
      {
        name: "path-parse",
        versions: "1.0.5",
        link: "./javascript-libraries/",
      },
      {
        name: "path-to-regexp",
        versions: "0.1.3 | 0.1.7 | 0.1.10 | 0.1.12 | 0.1.13 | 1.7.0 | 1.8.0 | 2.2.1 | 3.2.0 | 6.1.0 | 6.2.1 | 6.2.2 | 8.1.0 | 8.2.0 | 8.3.0",
        link: "./javascript-libraries/",
      },
      {
        name: "pbkdf2",
        versions: "3.0.17 | 3.1.1 | 3.1.2 | 3.1.6",
        link: "./javascript-libraries/",
      },
      {
        name: "pdfjs-dist",
        versions: "2.14.305 | 2.16.105 | 3.11.174",
        link: "./javascript-libraries/",
      },
      {
        name: "pg",
        versions: "2.7.0",
        link: "./javascript-libraries/",
      },
      {
        name: "phin",
        versions: "2.9.3",
        link: "./javascript-libraries/",
      },
      {
        name: "picocolors",
        versions: "0.2.1",
        link: "./javascript-libraries/",
      },
      {
        name: "picomatch",
        versions: "2.0.7 | 2.2.1 | 2.2.2 | 2.3.0 | 2.3.1 | 2.3.2 | 3.0.1 | 3.0.2 | 4.0.1 | 4.0.2 | 4.0.3 | 4.0.4 | 4.0.5 | 4.0.6 | 4.0.7",
        link: "./javascript-libraries/",
      },
      {
        name: "piscina",
        versions: "3.2.0 | 4.4.0 | 4.6.1 | 4.8.0 | 5.2.0",
        link: "./javascript-libraries/",
      },
      {
        name: "plist",
        versions: "1.2.0",
        link: "./javascript-libraries/",
      },
      {
        name: "PostCSS",
        versions: "4.1.16 | 5.2.18 | 6.0.1 | 6.0.23 | 7.0.14 | 7.0.17 | 7.0.21 | 7.0.32 | 7.0.35 | 7.0.36 | 7.0.39 | 8.2.9 | 8.2.13 | 8.2.15 | 8.3.6 | 8.3.9 | 8.4.5 | 8.4.14 | 8.4.16 | 8.4.17 | 8.4.21 | 8.4.29 | 8.4.31 | 8.4.32 | 8.4.33 | 8.4.35 | 8.4.38 | 8.4.39 | 8.4.41 | 8.4.47 | 8.4.49 | 8.5.1 | 8.5.2 | 8.5.3 | 8.5.5 | 8.5.6 | 8.5.8 | 8.5.9 | 8.5.12 | 8.5.14 | 8.5.15 | 8.5.16 | 8.5.17 | 8.5.18 | 8.5.19 | 8.5.20 | 8.5.21 | 8.5.22",
        link: "./postcss/",
      },
      {
        name: "postcss-selector-parser",
        versions: "2.2.3 | 3.1.1 | 3.1.2 | 5.0.0 | 6.0.2 | 6.0.4 | 6.0.6 | 6.0.10 | 6.0.11 | 6.0.14 | 6.0.16 | 6.1.0 | 6.1.1 | 6.1.2 | 6.1.4 | 7.1.0 | 7.1.1 | 7.1.4 | 7.1.5 | 7.1.6",
        link: "./javascript-libraries/",
      },
      {
        name: "prismjs",
        versions: "1.17.1 | 1.27.0 | 1.29.0",
        link: "./javascript-libraries/",
      },
      {
        name: "private-ip",
        versions: "2.3.4",
        link: "./javascript-libraries/",
      },
      {
        name: "probe-image-size",
        versions: "6.0.0 | 7.3.0",
        link: "./javascript-libraries/",
      },
      {
        name: "promzard",
        versions: "0.2.2 | 0.3.0 | 1.0.2 | 4.0.0",
        link: "./javascript-libraries/",
      },
      {
        name: "property-expr",
        versions: "1.5.1",
        link: "./javascript-libraries/",
      },
      {
        name: "protobufjs",
        versions: "0.12.13 | 1.5.1 | 2.2.1 | 3.8.2 | 4.1.3 | 5.0.0 | 5.0.3 | 6.8.8 | 6.10.2 | 6.10.3 | 6.11.2 | 6.11.3 | 6.11.6 | 7.2.1 | 7.2.4 | 7.2.5 | 7.3.2 | 7.4.0 | 7.5.4 | 7.5.6 | 7.5.8 | 7.5.9 | 8.0.0 | 8.0.1 | 8.3.0",
        link: "./javascript-libraries/",
      },
      {
        name: "protobufjs-cli",
        versions: "1.1.1 | 1.1.2 | 1.2.1 | 2.4.2",
        link: "./protobuf/",
      },
      {
        name: "protobufjs-utf8",
        versions: "1.1.0",
        link: "./javascript-libraries/",
      },
      {
        name: "prototypejs",
        versions: "1.6.1",
        link: "./javascript-libraries/",
      },
      {
        name: "protractor",
        versions: "1.8.0 | 2.5.1 | 3.3.0 | 4.0.14 | 5.4.4 | 6.0.0 | 7.0.0",
        link: "./javascript-libraries/",
      },
      {
        name: "pug",
        versions: "2.0.4",
        link: "./javascript-libraries/",
      },
      {
        name: "qs",
        versions: "0.4.2 | 0.5.1 | 0.5.2 | 0.5.6 | 0.6.5 | 0.6.6 | 1.0.2 | 1.2.2 | 2.2.4 | 2.2.5 | 2.3.3 | 2.4.2 | 3.1.0 | 4.0.0 | 5.1.0 | 5.2.0 | 5.2.1 | 6.0.2 | 6.0.6 | 6.1.0 | 6.1.4 | 6.2.1 | 6.2.3 | 6.2.6 | 6.2.7 | 6.3.5 | 6.4.0 | 6.4.3 | 6.4.4 | 6.5.1 | 6.5.2 | 6.5.3 | 6.5.5 | 6.5.6 | 6.6.4 | 6.7.0 | 6.7.6 | 6.8.6 | 6.9.1 | 6.9.6 | 6.9.10 | 6.10.3 | 6.10.4 | 6.10.7 | 6.11.0 | 6.11.2 | 6.12.6 | 6.13.0 | 6.13.4 | 6.14.0 | 6.14.1 | 6.14.2 | 6.15.0 | 6.15.1 | 6.15.2 | 6.15.3 | 6.15.4",
        link: "./javascript-libraries/",
      },
      {
        name: "Quill",
        versions: "1.3.7",
        link: "./javascript-libraries/",
      },
      {
        name: "React",
        versions: "15.6.2 | 16.4.1 | 19.0.8 | 19.2.0 | 19.2.8",
        link: "./react/",
      },
      {
        name: "react-dev-utils",
        versions: "4.2.3",
        link: "./javascript-libraries/",
      },
      {
        name: "react-native-community-cli",
        versions: "2.0.2 | 5.0.1 | 11.4.1 | 12.3.0 | 12.3.2 | 12.3.6 | 12.3.7 | 13.5.1 | 13.6.8 | 13.6.9 | 15.1.3",
        link: "./javascript-libraries/",
      },
      {
        name: "react-pdf",
        versions: "7.7.1",
        link: "./react-pdf/",
      },
      {
        name: "react-router",
        versions: "1.0.5 | 1.1.0 | 1.2.1 | 1.3.0 | 1.3.1 | 1.3.3 | 1.4.0 | 1.8.0 | 1.9.0 | 1.10.0 | 1.14.2 | 1.15.0 | 1.15.1 | 1.16.1 | 1.17.1 | 1.21.1 | 1.22.0 | 1.23.2 | 1.23.4 | 6.0.2 | 6.1.1 | 6.2.2 | 6.3.0 | 6.4.0 | 6.4.1 | 6.4.2 | 6.4.3 | 6.4.4 | 6.4.5 | 6.5.0 | 6.6.0 | 6.6.1 | 6.6.2 | 6.8.0 | 6.8.1 | 6.8.2 | 6.9.0 | 6.14.2 | 6.15.0 | 6.16.0 | 6.17.0 | 6.21.0 | 6.21.1 | 6.21.2 | 6.21.3 | 6.23.0 | 6.23.1 | 6.24.0 | 6.24.1 | 6.28.0 | 6.28.1 | 6.28.2 | 6.29.0 | 6.30.0 | 6.30.2 | 6.30.3 | 6.30.4 | 6.30.6 | 7.5.1 | 7.6.0 | 7.12.0 | 7.13.1 | 7.14.1 | 7.14.2 | 7.15.0 | 7.15.1 | 7.16.0 | 7.17.0 | 7.18.1 | 7.18.4 | 8.0.1 | 8.1.0 | 8.2.0 | 8.3.1 | 8.4.0",
        link: "./react-router/",
      },
      {
        name: "react-router-architect",
        versions: "7.6.0 | 8.0.1 | 8.1.0 | 8.2.0 | 8.4.0",
        link: "./react-router/",
      },
      {
        name: "react-router-cloudflare",
        versions: "7.6.0 | 8.0.1 | 8.1.0 | 8.2.0 | 8.4.0",
        link: "./react-router/",
      },
      {
        name: "react-router-dev",
        versions: "7.5.1 | 7.6.0 | 7.17.0 | 8.0.1 | 8.1.0 | 8.2.0 | 8.4.0",
        link: "./react-router/",
      },
      {
        name: "react-router-dom",
        versions: "6.3.0 | 6.6.0 | 6.6.1 | 6.8.0 | 6.14.2 | 6.21.0 | 6.21.1 | 6.21.2 | 6.23.0 | 6.24.0 | 6.28.0 | 6.28.1 | 6.30.3 | 6.30.4 | 6.30.6 | 7.5.1 | 7.6.0 | 7.13.1 | 7.14.1 | 7.14.2 | 7.15.0 | 7.15.1 | 7.17.0 | 7.18.1 | 7.18.4",
        link: "./react-router/",
      },
      {
        name: "react-router-dom-v5-compat",
        versions: "6.3.0 | 6.14.2 | 6.21.0 | 6.21.1 | 6.21.2 | 6.28.0 | 6.28.1 | 6.30.4 | 6.30.6",
        link: "./react-router/",
      },
      {
        name: "react-router-express",
        versions: "7.6.0 | 7.17.0 | 8.0.1 | 8.1.0 | 8.2.0 | 8.4.0",
        link: "./react-router/",
      },
      {
        name: "react-router-fs-routes",
        versions: "7.6.0 | 7.17.0 | 8.0.1 | 8.1.0 | 8.2.0 | 8.4.0",
        link: "./react-router/",
      },
      {
        name: "react-router-native",
        versions: "6.3.0 | 6.6.1 | 6.8.0 | 6.14.2 | 6.21.0 | 6.21.1 | 6.21.2 | 6.23.0 | 6.24.0 | 6.30.3 | 6.30.6",
        link: "./react-router/",
      },
      {
        name: "react-router-node",
        versions: "7.6.0 | 7.17.0 | 8.0.1 | 8.1.0 | 8.2.0 | 8.4.0",
        link: "./react-router/",
      },
      {
        name: "react-router-remix-routes-option-adapter",
        versions: "7.6.0 | 8.0.1 | 8.1.0 | 8.2.0 | 8.4.0",
        link: "./react-router/",
      },
      {
        name: "react-router-serve",
        versions: "7.6.0 | 7.17.0 | 8.0.1 | 8.1.0 | 8.2.0 | 8.4.0",
        link: "./react-router/",
      },
      {
        name: "react-server-dom-parcel",
        versions: "19.2.0 | 19.2.8",
        link: "./javascript-libraries/",
      },
      {
        name: "react-server-dom-turbopack",
        versions: "19.0.0 | 19.0.8 | 19.2.0 | 19.2.8",
        link: "./javascript-libraries/",
      },
      {
        name: "react-server-dom-webpack",
        versions: "19.0.0 | 19.0.8 | 19.2.0 | 19.2.8",
        link: "./javascript-libraries/",
      },
      {
        name: "redis",
        versions: "2.8.0",
        link: "./javascript-libraries/",
      },
      {
        name: "remix",
        versions: "2.7.2 | 2.17.4 | 2.17.5",
        link: "./javascript-libraries/",
      },
      {
        name: "remix-run-react",
        versions: "2.17.4 | 2.17.5",
        link: "./javascript-libraries/",
      },
      {
        name: "remix-run-router",
        versions: "1.0.5 | 1.1.0 | 1.2.1 | 1.3.0 | 1.3.1 | 1.3.3 | 1.4.0 | 1.6.2 | 1.7.2 | 1.8.0 | 1.9.0 | 1.10.0 | 1.14.2 | 1.15.0 | 1.15.1 | 1.15.3 | 1.16.1 | 1.17.1 | 1.21.1 | 1.22.0 | 1.23.0 | 1.23.2 | 1.23.3 | 1.23.4",
        link: "./react-router/",
      },
      {
        name: "remix-run-server-runtime",
        versions: "2.17.4 | 2.17.5",
        link: "./javascript-libraries/",
      },
      {
        name: "remodal",
        versions: "1.0.6",
        link: "./javascript-libraries/",
      },
      {
        name: "RequireJS",
        versions: "2.1.22 | 2.3.6",
        link: "./requirejs/",
      },
      {
        name: "request",
        versions: "2.36.0 | 2.37.0 | 2.40.0 | 2.57.0 | 2.65.0 | 2.67.0 | 2.73.0 | 2.75.0 | 2.81.0 | 2.87.0 | 2.88.0 | 2.88.2",
        link: "./javascript-libraries/",
      },
      {
        name: "requestretry",
        versions: "1.13.0",
        link: "./javascript-libraries/",
      },
      {
        name: "Rollup",
        versions: "0.36.3 | 0.41.6 | 0.56.4 | 0.57.1 | 0.59.4 | 0.63.5 | 1.32.1 | 2.1.0 | 2.26.5 | 2.38.4 | 2.77.3 | 2.79.1 | 2.79.2 | 3.9.1 | 3.14.0 | 3.15.0 | 3.28.0 | 3.29.4 | 3.29.5 | 4.22.4",
        link: "./javascript-libraries/",
      },
      {
        name: "sanitize-html",
        versions: "1.20.1 | 1.27.5 | 2.17.4 | 2.17.7",
        link: "./javascript-libraries/",
      },
      {
        name: "satori",
        versions: "0.16.0",
        link: "./javascript-libraries/",
      },
      {
        name: "saucelabs",
        versions: "1.0.1 | 1.3.0",
        link: "./javascript-libraries/",
      },
      {
        name: "schema-inspector",
        versions: "1.7.0",
        link: "./javascript-libraries/",
      },
      {
        name: "scriptaculous",
        versions: "1.8.3",
        link: "./javascript-libraries/",
      },
      {
        name: "select2",
        versions: "3.5.4",
        link: "./javascript-libraries/",
      },
      {
        name: "selenium-webdriver",
        versions: "2.44.0 | 2.47.0 | 2.52.0 | 2.53.3 | 3.6.0",
        link: "./javascript-libraries/",
      },
      {
        name: "semver",
        versions: "2.3.2 | 4.3.2 | 4.3.6 | 5.0.3 | 5.1.0 | 5.1.1 | 5.3.0 | 5.4.1 | 5.5.0 | 5.5.1 | 5.6.0 | 6.1.1 | 6.3.0 | 7.0.0 | 7.1.3 | 7.2.3 | 7.3.2 | 7.3.4 | 7.3.5 | 7.3.7 | 7.3.8 | 7.7.1",
        link: "./javascript-libraries/",
      },
      {
        name: "semver-regex",
        versions: "2.0.0",
        link: "./javascript-libraries/",
      },
      {
        name: "send",
        versions: "0.0.4 | 0.1.0 | 0.1.1 | 0.1.4 | 0.7.4 | 0.13.0 | 0.13.2 | 0.16.1 | 0.16.2 | 0.17.1 | 0.17.2 | 0.18.0",
        link: "./javascript-libraries/",
      },
      {
        name: "sentry-browser",
        versions: "5.7.1",
        link: "./javascript-libraries/",
      },
      {
        name: "serialize-javascript",
        versions: "1.9.1 | 2.1.2 | 3.0.0 | 3.1.0 | 4.0.0 | 5.0.1 | 6.0.0 | 6.0.1 | 6.0.2 | 7.0.2 | 7.0.4 | 7.0.7 | 7.1.1 | 7.1.2",
        link: "./javascript-libraries/",
      },
      {
        name: "seroval",
        versions: "1.5.6",
        link: "./javascript-libraries/",
      },
      {
        name: "serve-static",
        versions: "1.10.3 | 1.13.2 | 1.14.1 | 1.14.2 | 1.15.0",
        link: "./javascript-libraries/",
      },
      {
        name: "ses",
        versions: "1.0.0",
        link: "./javascript-libraries/",
      },
      {
        name: "set-value",
        versions: "0.2.0 | 0.3.3 | 0.4.3 | 2.0.0",
        link: "./javascript-libraries/",
      },
      {
        name: "sha.js",
        versions: "2.4.11",
        link: "./javascript-libraries/",
      },
      {
        name: "sharp",
        versions: "0.27.2 | 0.32.6",
        link: "./javascript-libraries/",
      },
      {
        name: "shell-quote",
        versions: "1.4.3 | 1.6.1 | 1.7.2 | 1.7.3 | 1.8.1 | 1.8.2 | 1.8.3 | 1.8.4 | 1.9.0 | 1.10.0",
        link: "./javascript-libraries/",
      },
      {
        name: "shelljs",
        versions: "0.1.4 | 0.3.0 | 0.7.8 | 0.8.2 | 0.8.4",
        link: "./javascript-libraries/",
      },
      {
        name: "sigstore",
        versions: "1.9.0 | 2.3.1 | 3.1.0",
        link: "./javascript-libraries/",
      },
      {
        name: "sigstore-bundle",
        versions: "3.1.0",
        link: "./javascript-libraries/",
      },
      {
        name: "sigstore-core",
        versions: "1.1.0 | 2.0.0 | 3.2.0",
        link: "./javascript-libraries/",
      },
      {
        name: "sigstore-sign",
        versions: "2.3.2 | 3.1.0",
        link: "./javascript-libraries/",
      },
      {
        name: "simple-data-grid",
        versions: "0.1.3",
        link: "./javascript-libraries/",
      },
      {
        name: "simple-git",
        versions: "1.1.1 | 3.36.0",
        link: "./javascript-libraries/",
      },
      {
        name: "simple-markdown",
        versions: "0.1.1",
        link: "./javascript-libraries/",
      },
      {
        name: "simple-plist",
        versions: "0.1.4",
        link: "./javascript-libraries/",
      },
      {
        name: "smol-toml",
        versions: "1.5.2 | 1.7.0",
        link: "./javascript-libraries/",
      },
      {
        name: "sntp",
        versions: "0.2.4 | 1.0.9",
        link: "./javascript-libraries/",
      },
      {
        name: "socket.io",
        versions: "1.4.7 | 1.7.3 | 1.7.4 | 2.0.4 | 2.1.1 | 2.4.1 | 3.1.1 | 4.5.4",
        link: "./javascript-libraries/",
      },
      {
        name: "socket.io-parser",
        versions: "2.2.2 | 2.2.4 | 2.2.6 | 2.3.1 | 3.1.3 | 3.2.0 | 3.3.4 | 3.4.3 | 4.0.5 | 4.2.4 | 4.2.6",
        link: "./javascript-libraries/",
      },
      {
        name: "sockjs",
        versions: "0.3.18 | 0.3.19 | 0.3.20 | 0.3.21 | 0.3.24",
        link: "./javascript-libraries/",
      },
      {
        name: "source-map-js",
        versions: "1.2.0",
        link: "./javascript-libraries/",
      },
      {
        name: "spin.js",
        versions: "2.3.2 | 4.1.2",
        link: "./javascript-libraries/",
      },
      {
        name: "sprintf-js",
        versions: "1.0.3 | 1.1.2 | 1.1.3",
        link: "./javascript-libraries/",
      },
      {
        name: "ssr-window",
        versions: "4.0.2",
        link: "./javascript-libraries/",
      },
      {
        name: "ssri",
        versions: "5.3.0 | 6.0.1 | 7.1.0",
        link: "./javascript-libraries/",
      },
      {
        name: "standard-version",
        versions: "4.4.0",
        link: "./javascript-libraries/",
      },
      {
        name: "store2",
        versions: "2.14.3",
        link: "./javascript-libraries/",
      },
      {
        name: "Storybook",
        versions: "7.0.7 | 7.6.17 | 8.5.3 | 8.5.8 | 8.6.14 | 8.6.15 | 9.1.16 | 10.1.9",
        link: "./javascript-libraries/",
      },
      {
        name: "storybook-core",
        versions: "8.6.15",
        link: "./javascript-libraries/",
      },
      {
        name: "storybook-core-common",
        versions: "7.6.17",
        link: "./javascript-libraries/",
      },
      {
        name: "storybook-core-server",
        versions: "8.6.15",
        link: "./javascript-libraries/",
      },
      {
        name: "storybook-csf-tools",
        versions: "8.6.15",
        link: "./javascript-libraries/",
      },
      {
        name: "storybook-experimental-addon-test",
        versions: "8.6.15",
        link: "./javascript-libraries/",
      },
      {
        name: "stream-json",
        versions: "1.9.1",
        link: "./javascript-libraries/",
      },
      {
        name: "stringstream",
        versions: "0.0.4 | 0.0.5",
        link: "./javascript-libraries/",
      },
      {
        name: "superagent",
        versions: "1.8.5",
        link: "./javascript-libraries/",
      },
      {
        name: "Svelte",
        versions: "0.3.0 | 1.64.1 | 2.16.1 | 3.59.2 | 4.2.20 | 5.2.2",
        link: "./svelte/",
      },
      {
        name: "sveltejs-kit",
        versions: "2.7.5 | 2.61.1 | 2.70.4 | 3.0.0 | 3.0.1",
        link: "./javascript-libraries/",
      },
      {
        name: "svgo",
        versions: "0.7.2 | 1.3.2 | 2.3.0 | 2.4.0 | 2.8.0 | 2.8.2 | 2.8.3 | 3.0.2 | 3.2.0 | 4.0.1 | 4.0.2",
        link: "./javascript-libraries/",
      },
      {
        name: "swagger-ui",
        versions: "2.2.10",
        link: "./javascript-libraries/",
      },
      {
        name: "swagger-ui-dist",
        versions: "3.52.5",
        link: "./javascript-libraries/",
      },
      {
        name: "swiper",
        versions: "4.5.1 | 6.8.4 | 8.4.7 | 11.2.10",
        link: "./javascript-libraries/",
      },
      {
        name: "systeminformation",
        versions: "5.22.9 | 5.23.8 | 5.27.11 | 5.31.5 | 5.31.6",
        link: "./javascript-libraries/",
      },
      {
        name: "Tailwind CSS",
        versions: "2.1.1",
        link: "./tailwindcss/",
      },
      {
        name: "tar",
        versions: "1.0.3 | 2.1.1 | 2.2.1 | 2.2.2 | 4.4.6 | 4.4.13 | 4.4.18 | 4.4.19 | 5.0.11 | 6.0.2 | 6.1.0 | 6.1.6 | 6.1.11 | 6.1.15 | 6.2.0 | 6.2.1 | 7.4.0 | 7.4.3 | 7.5.4 | 7.5.7 | 7.5.8 | 7.5.11 | 7.5.13 | 7.5.15 | 7.5.16 | 7.5.17 | 7.5.18 | 7.5.19 | 7.5.20 | 7.5.21 | 7.5.22 | 7.5.24",
        link: "./javascript-libraries/",
      },
      {
        name: "tar-fs",
        versions: "1.5.1 | 2.0.1 | 2.1.1 | 2.1.3 | 2.1.4 | 2.1.5 | 3.0.4 | 3.1.2 | 3.1.3",
        link: "./javascript-libraries/",
      },
      {
        name: "terser",
        versions: "3.8.2 | 3.16.1 | 3.17.0 | 4.6.3 | 4.6.10 | 4.8.0 | 4.8.1 | 5.3.0 | 5.5.1 | 5.7.1 | 5.10.0 | 5.12.1 | 5.13.1 | 5.15.1 | 5.16.9 | 5.17.3 | 5.19.2 | 5.26.0 | 5.27.2 | 5.28.1 | 5.29.1 | 5.29.2 | 5.30.3 | 5.31.6 | 5.36.0 | 5.39.0 | 5.42.0 | 5.43.1 | 5.44.0 | 5.46.2 | 5.48.0 | 5.49.0",
        link: "./javascript-libraries/",
      },
      {
        name: "three",
        versions: "0.186.1",
        link: "./javascript-libraries/",
      },
      {
        name: "thrift",
        versions: "0.19.0 | 0.21.0 | 0.22.0",
        link: "./javascript-libraries/",
      },
      {
        name: "tinymce",
        versions: "4.5.12 | 4.9.11 | 5.10.9 | 6.8.6",
        link: "./javascript-libraries/",
      },
      {
        name: "tmp",
        versions: "0.0.24 | 0.0.28 | 0.0.29 | 0.0.30 | 0.0.31 | 0.0.33 | 0.1.0 | 0.2.1 | 0.2.3 | 0.2.4 | 0.2.5 | 0.2.6",
        link: "./javascript-libraries/",
      },
      {
        name: "tmpl",
        versions: "1.0.4",
        link: "./javascript-libraries/",
      },
      {
        name: "toml",
        versions: "2.3.6 | 3.0.0 | 4.1.1 | 4.3.0",
        link: "./javascript-libraries/",
      },
      {
        name: "tootallnate-once",
        versions: "1.1.2 | 2.0.0",
        link: "./javascript-libraries/",
      },
      {
        name: "tough-cookie",
        versions: "0.12.1 | 1.1.0 | 1.2.0 | 2.2.0 | 2.2.1 | 2.2.2 | 2.3.2 | 2.3.4 | 2.4.3 | 2.5.0 | 3.0.1 | 4.0.0 | 4.1.2",
        link: "./javascript-libraries/",
      },
      {
        name: "ts-deepmerge",
        versions: "2.0.7 | 6.2.1 | 7.0.3",
        link: "./javascript-libraries/",
      },
      {
        name: "tsx",
        versions: "4.22.4",
        link: "./javascript-libraries/",
      },
      {
        name: "tunnel-agent",
        versions: "0.3.0 | 0.4.0 | 0.4.3",
        link: "./javascript-libraries/",
      },
      {
        name: "turbo-stream",
        versions: "2.4.0 | 2.4.1",
        link: "./javascript-libraries/",
      },
      {
        name: "UAParser.js",
        versions: "0.7.21 | 0.7.22 | 0.7.31",
        link: "./javascript-libraries/",
      },
      {
        name: "uglify-js",
        versions: "1.1.1 | 1.2.6 | 1.3.5 | 2.3.6 | 2.8.29 | 3.4.10",
        link: "./javascript-libraries/",
      },
      {
        name: "underscore",
        versions: "1.1.7 | 1.4.4 | 1.6.0 | 1.7.0 | 1.9.1 | 1.12.1 | 1.13.3 | 1.13.4 | 1.13.6 | 1.13.7",
        link: "./javascript-libraries/",
      },
      {
        name: "underscore.string",
        versions: "2.2.1 | 2.3.3",
        link: "./javascript-libraries/",
      },
      {
        name: "undici",
        versions: "4.16.0 | 5.5.1 | 5.23.0 | 5.25.3 | 5.26.5 | 5.28.4 | 5.28.5 | 5.29.0 | 6.11.1 | 6.19.5 | 6.19.7 | 6.20.0 | 6.21.3 | 6.23.0 | 6.24.1 | 6.25.0 | 6.26.0 | 6.27.0 | 6.28.0 | 6.28.1 | 7.10.0 | 7.14.0 | 7.18.2 | 7.19.2 | 7.21.0 | 7.22.0 | 7.24.4 | 7.24.8 | 7.25.0 | 7.27.2 | 7.28.0 | 7.29.0 | 7.29.1 | 7.30.0 | 8.3.0 | 8.4.1 | 8.5.0 | 8.6.0 | 8.7.0 | 8.8.0 | 8.9.0 | 8.10.1 | 8.10.2 | 8.11.1 | 8.11.2",
        link: "./undici/",
      },
      {
        name: "unhead",
        versions: "1.11.20",
        link: "./javascript-libraries/",
      },
      {
        name: "unhead-schema",
        versions: "1.11.20",
        link: "./javascript-libraries/",
      },
      {
        name: "unhead-vue",
        versions: "1.11.20",
        link: "./javascript-libraries/",
      },
      {
        name: "unzipper",
        versions: "0.8.14 | 0.10.14",
        link: "./javascript-libraries/",
      },
      {
        name: "URIjs",
        versions: "1.10.1 | 1.13.2",
        link: "./javascript-libraries/",
      },
      {
        name: "url-parse",
        versions: "1.4.4 | 1.4.7",
        link: "./javascript-libraries/",
      },
      {
        name: "url-regex",
        versions: "3.2.0",
        link: "./javascript-libraries/",
      },
      {
        name: "useragent",
        versions: "2.2.1 | 2.3.0",
        link: "./javascript-libraries/",
      },
      {
        name: "uuid",
        versions: "2.0.3 | 3.2.1 | 3.3.2 | 3.3.3 | 3.4.0 | 7.0.3 | 8.0.0 | 8.3.2 | 9.0.0 | 9.0.1 | 10.0.0 | 11.0.3 | 11.0.5 | 11.1.0",
        link: "./javascript-libraries/",
      },
      {
        name: "valibot",
        versions: "0.31.1 | 0.41.0 | 0.42.1 | 1.2.0",
        link: "./javascript-libraries/",
      },
      {
        name: "validate.js",
        versions: "0.9.0 | 0.13.1",
        link: "./javascript-libraries/",
      },
      {
        name: "validator",
        versions: "3.43.0 | 4.4.0 | 7.2.0 | 8.2.0 | 10.5.0 | 10.11.0 | 11.0.0 | 13.6.0 | 13.12.0",
        link: "./javascript-libraries/",
      },
      {
        name: "virtual-keyboard",
        versions: "1.30.1",
        link: "./javascript-libraries/",
      },
      {
        name: "visualcaptcha.jquery",
        versions: "0.0.8",
        link: "./javascript-libraries/",
      },
      {
        name: "Vite",
        versions: "2.9.18 | 3.2.11 | 4.0.4 | 4.1.5 | 4.2.1 | 4.3.9 | 4.4.6 | 4.4.9 | 4.5.0 | 4.5.3 | 4.5.5 | 4.5.14 | 5.0.0-beta.7 | 5.0.5 | 5.0.12 | 5.0.13 | 5.1.1 | 5.1.6 | 5.2.11 | 5.4.7 | 5.4.8 | 5.4.10 | 5.4.11 | 5.4.12 | 5.4.14 | 5.4.19 | 5.4.20 | 5.4.21 | 6.3.5 | 6.4.2 | 6.4.3 | 6.4.4 | 6.4.5 | 7.2.6 | 7.3.1 | 7.3.2 | 7.3.3 | 7.3.6 | 8.0.8 | 8.0.9 | 8.0.10 | 8.0.12 | 8.0.13 | 8.0.14 | 8.0.15 | 8.0.16 | 8.1.3 | 8.1.4 | 8.1.5 | 8.1.6",
        link: "./vite/",
      },
      {
        name: "vite-node",
        versions: "0.28.5 | 1.6.1 | 2.0.5 | 2.1.9 | 3.2.4",
        link: "./vite/",
      },
      {
        name: "vite-plus",
        versions: "0.1.22 | 0.2.2 | 0.2.6 | 0.2.8 | 0.2.9 | 0.3.0 | 0.3.1 | 0.3.2",
        link: "./vite/",
      },
      {
        name: "vitejs-plugin-legacy",
        versions: "4.1.1 | 5.3.2",
        link: "./javascript-libraries/",
      },
      {
        name: "vitest",
        versions: "1.3.1 | 2.0.5 | 2.1.9 | 3.2.4 | 3.2.7 | 4.0.18 | 4.1.7 | 4.1.9 | 4.1.10 | 4.1.11 | 4.1.12",
        link: "./javascript-libraries/",
      },
      {
        name: "vitest-browser",
        versions: "4.1.7 | 4.1.9 | 4.1.10 | 4.1.11 | 4.1.12",
        link: "./javascript-libraries/",
      },
      {
        name: "vitest-browser-playwright",
        versions: "4.1.7 | 4.1.9 | 4.1.10 | 4.1.11 | 4.1.12",
        link: "./javascript-libraries/",
      },
      {
        name: "vitest-browser-preview",
        versions: "4.1.7 | 4.1.9 | 4.1.10 | 4.1.11 | 4.1.12",
        link: "./javascript-libraries/",
      },
      {
        name: "vitest-coverage-istanbul",
        versions: "4.1.7 | 4.1.9 | 4.1.10 | 4.1.11 | 4.1.12",
        link: "./javascript-libraries/",
      },
      {
        name: "vitest-coverage-v8",
        versions: "4.1.7 | 4.1.9 | 4.1.10 | 4.1.11 | 4.1.12",
        link: "./javascript-libraries/",
      },
      {
        name: "vitest-expect",
        versions: "4.1.7 | 4.1.9 | 4.1.10 | 4.1.11 | 4.1.12",
        link: "./javascript-libraries/",
      },
      {
        name: "vitest-mocker",
        versions: "2.1.9 | 3.0.9 | 3.2.4 | 3.2.7 | 4.0.18 | 4.1.7 | 4.1.9 | 4.1.10 | 4.1.11 | 4.1.12",
        link: "./javascript-libraries/",
      },
      {
        name: "vitest-pretty-format",
        versions: "4.1.7 | 4.1.9 | 4.1.10 | 4.1.11 | 4.1.12",
        link: "./javascript-libraries/",
      },
      {
        name: "vitest-runner",
        versions: "4.1.7 | 4.1.9 | 4.1.10 | 4.1.11 | 4.1.12",
        link: "./javascript-libraries/",
      },
      {
        name: "vitest-snapshot",
        versions: "4.1.7 | 4.1.9 | 4.1.10 | 4.1.11 | 4.1.12",
        link: "./javascript-libraries/",
      },
      {
        name: "vitest-spy",
        versions: "4.1.7 | 4.1.9 | 4.1.10 | 4.1.11 | 4.1.12",
        link: "./javascript-libraries/",
      },
      {
        name: "vitest-ui",
        versions: "4.1.7 | 4.1.9 | 4.1.10 | 4.1.11 | 4.1.12",
        link: "./javascript-libraries/",
      },
      {
        name: "vitest-utils",
        versions: "4.1.7 | 4.1.9 | 4.1.10 | 4.1.11 | 4.1.12",
        link: "./javascript-libraries/",
      },
      {
        name: "vitest-web-worker",
        versions: "4.1.7 | 4.1.9 | 4.1.10 | 4.1.11 | 4.1.12",
        link: "./javascript-libraries/",
      },
      {
        name: "vitest-ws-client",
        versions: "4.1.7 | 4.1.9 | 4.1.10 | 4.1.11 | 4.1.12",
        link: "./javascript-libraries/",
      },
      {
        name: "vm2",
        versions: "3.10.0 | 3.11.5 | 3.11.7",
        link: "./javascript-libraries/",
      },
      {
        name: "voidzero-dev-vite-plus-core",
        versions: "0.2.2 | 0.2.6 | 0.2.8 | 0.2.9 | 0.3.0 | 0.3.1 | 0.3.2",
        link: "./javascript-libraries/",
      },
      {
        name: "Vue",
        versions: "2.2.6 | 2.6.11 | 2.6.12 | 2.6.14 | 2.7.16",
        link: "./vue/",
      },
      {
        name: "Vuetify",
        versions: "2.5.5 | 2.6.13",
        link: "./vuetify/",
      },
      {
        name: "vue-server-renderer",
        versions: "2.2.6 | 2.6.11 | 2.6.12 | 2.6.14 | 2.7.16",
        link: "./vue/",
      },
      {
        name: "vue-template-compiler",
        versions: "2.2.6 | 2.6.11 | 2.6.12 | 2.6.14 | 2.7.16",
        link: "./vue/",
      },
      {
        name: "web3",
        versions: "1.10.4",
        link: "./javascript-libraries/",
      },
      {
        name: "web3-bzz",
        versions: "1.10.4",
        link: "./javascript-libraries/",
      },
      {
        name: "web3-core",
        versions: "1.10.4",
        link: "./javascript-libraries/",
      },
      {
        name: "web3-core-helpers",
        versions: "1.10.4",
        link: "./javascript-libraries/",
      },
      {
        name: "web3-core-method",
        versions: "1.10.4",
        link: "./javascript-libraries/",
      },
      {
        name: "web3-core-promievent",
        versions: "1.10.4",
        link: "./javascript-libraries/",
      },
      {
        name: "web3-core-requestmanager",
        versions: "1.10.4",
        link: "./javascript-libraries/",
      },
      {
        name: "web3-core-subscriptions",
        versions: "1.10.4",
        link: "./javascript-libraries/",
      },
      {
        name: "web3-eth",
        versions: "1.10.4",
        link: "./javascript-libraries/",
      },
      {
        name: "web3-eth-abi",
        versions: "1.10.4",
        link: "./javascript-libraries/",
      },
      {
        name: "web3-eth-accounts",
        versions: "1.10.4",
        link: "./javascript-libraries/",
      },
      {
        name: "web3-eth-contract",
        versions: "1.10.4",
        link: "./javascript-libraries/",
      },
      {
        name: "web3-eth-ens",
        versions: "1.10.4",
        link: "./javascript-libraries/",
      },
      {
        name: "web3-eth-iban",
        versions: "1.10.4",
        link: "./javascript-libraries/",
      },
      {
        name: "web3-eth-personal",
        versions: "1.10.4",
        link: "./javascript-libraries/",
      },
      {
        name: "web3-eth2-beaconchain",
        versions: "1.10.4",
        link: "./javascript-libraries/",
      },
      {
        name: "web3-eth2-core",
        versions: "1.10.4",
        link: "./javascript-libraries/",
      },
      {
        name: "web3-net",
        versions: "1.10.4",
        link: "./javascript-libraries/",
      },
      {
        name: "web3-providers-http",
        versions: "1.10.4",
        link: "./javascript-libraries/",
      },
      {
        name: "web3-providers-ipc",
        versions: "1.10.4",
        link: "./javascript-libraries/",
      },
      {
        name: "web3-providers-ws",
        versions: "1.10.4",
        link: "./javascript-libraries/",
      },
      {
        name: "web3-shh",
        versions: "1.10.4",
        link: "./javascript-libraries/",
      },
      {
        name: "web3-utils",
        versions: "1.10.4",
        link: "./javascript-libraries/",
      },
      {
        name: "webdriver-js-extender",
        versions: "2.1.0",
        link: "./javascript-libraries/",
      },
      {
        name: "webdriver-manager",
        versions: "10.3.0 | 12.1.9 | 13.0.0",
        link: "./javascript-libraries/",
      },
      {
        name: "webpack",
        versions: "5.1.0 | 5.3.0 | 5.10.0 | 5.11.0 | 5.12.1 | 5.12.3 | 5.19.0 | 5.31.2 | 5.37.1 | 5.38.1 | 5.40.0 | 5.50.0 | 5.52.0 | 5.55.0 | 5.64.1 | 5.64.4 | 5.65.0 | 5.67.0 | 5.68.0 | 5.71.0 | 5.72.0 | 5.72.1 | 5.74.0 | 5.75.0 | 5.76.0 | 5.76.1 | 5.82.1 | 5.88.1 | 5.88.2 | 5.89.0 | 5.90.3 | 5.91.0 | 5.92.1 | 5.93.0 | 5.94.0 | 5.95.0 | 5.97.1 | 5.98.0 | 5.99.8 | 5.99.9 | 5.100.2 | 5.102.1 | 5.103.0",
        link: "./webpack/",
      },
      {
        name: "webpack-bundle-analyzer",
        versions: "2.13.1 | 3.1.0",
        link: "./webpack/",
      },
      {
        name: "webpack-dev-middleware",
        versions: "1.10.2 | 1.11.0 | 1.12.0 | 1.12.2 | 2.0.6 | 3.0.1 | 3.4.0 | 3.5.1 | 3.7.2 | 3.7.3 | 4.3.0 | 5.0.0 | 5.3.0 | 5.3.1 | 5.3.3 | 5.3.4 | 6.0.1 | 6.1.2 | 6.1.3 | 7.4.2 | 7.4.5 | 8.0.3 | 8.1.1 | 8.2.0",
        link: "./webpack/",
      },
      {
        name: "webpack-dev-server",
        versions: "1.16.3 | 2.7.1 | 2.11.5 | 3.1.1 | 3.1.14 | 3.10.3 | 3.11.0 | 3.11.2 | 3.11.3 | 4.7.3 | 4.8.1 | 4.9.3 | 4.11.0 | 4.11.1 | 4.15.1 | 4.15.2 | 5.2.0 | 5.2.2 | 5.2.5 | 5.2.6 | 6.0.0",
        link: "./webpack-dev-server/",
      },
      {
        name: "webpack-subresource-integrity",
        versions: "1.4.0 | 1.4.1",
        link: "./webpack/",
      },
      {
        name: "websocket-driver",
        versions: "0.6.5 | 0.7.4 | 0.7.5",
        link: "./javascript-libraries/",
      },
      {
        name: "websocket-extensions",
        versions: "0.1.1",
        link: "./javascript-libraries/",
      },
      {
        name: "word-wrap",
        versions: "1.2.3",
        link: "./javascript-libraries/",
      },
      {
        name: "ws",
        versions: "0.8.1 | 1.0.1 | 1.1.1 | 1.1.2 | 1.1.5 | 2.3.1 | 3.3.3 | 4.1.0 | 6.0.0 | 6.1.4 | 6.2.1 | 6.2.2 | 6.2.3 | 6.2.4 | 6.2.6 | 7.1.2 | 7.2.1 | 7.2.3 | 7.2.5 | 7.3.0 | 7.3.1 | 7.4.0 | 7.4.2 | 7.4.3 | 7.4.5 | 7.4.6 | 7.5.3 | 7.5.8 | 7.5.9 | 7.5.10 | 7.5.13 | 8.2.3 | 8.3.0 | 8.4.2 | 8.5.0 | 8.8.0 | 8.11.0 | 8.12.0 | 8.12.1 | 8.13.0 | 8.14.2 | 8.16.0 | 8.17.0 | 8.17.1 | 8.18.0 | 8.18.1 | 8.18.2 | 8.18.3 | 8.19.0 | 8.20.0 | 8.20.1 | 8.21.0 | 8.21.2 | 8.21.3 | 8.22.0 | 8.22.1 | 8.22.2",
        link: "./javascript-libraries/",
      },
      {
        name: "xlsx",
        versions: "0.12.13 | 0.13.0 | 0.13.5 | 0.15.1 | 0.15.6 | 0.16.7 | 0.16.8 | 0.16.9 | 0.17.0 | 0.17.5 | 0.18.5 | 0.19.3",
        link: "./javascript-libraries/",
      },
      {
        name: "xml2js",
        versions: "0.2.6 | 0.2.8 | 0.4.4 | 0.4.17 | 0.4.23 | 0.5.0 | 0.6.0 | 0.6.2",
        link: "./javascript-libraries/",
      },
      {
        name: "xmldom",
        versions: "0.1.19 | 0.1.27 | 0.1.31 | 0.5.0 | 0.6.0",
        link: "./javascript-libraries/",
      },
      {
        name: "@xmldom/xmldom",
        versions: "0.7.13 | 0.9.8 | 0.9.10",
        link: "./javascript-libraries/",
      },
      {
        name: "xmlhttprequest-ssl",
        versions: "1.5.1 | 1.5.3 | 1.5.5",
        link: "./javascript-libraries/",
      },
      {
        name: "y18n",
        versions: "4.0.0",
        link: "./javascript-libraries/",
      },
      {
        name: "yaml",
        versions: "1.10.0 | 1.10.2 | 2.2.2 | 2.3.4 | 2.4.1 | 2.4.2 | 2.4.5 | 2.5.0 | 2.5.1 | 2.6.1 | 2.7.1 | 2.8.0 | 2.8.1 | 2.8.2",
        link: "./javascript-libraries/",
      },
      {
        name: "yargs",
        versions: "12.0.5",
        link: "./javascript-libraries/",
      },
      {
        name: "yargs-parser",
        versions: "4.2.1 | 7.0.0 | 8.1.0 | 9.0.2 | 10.0.0 | 10.1.0 | 11.1.1 | 13.1.2",
        link: "./javascript-libraries/",
      },
      {
        name: "yarn",
        versions: "1.1.0 | 1.15.2 | 1.21.0 | 1.22.1",
        link: "./javascript-libraries/",
      },
      {
        name: "yeoman-environment",
        versions: "3.19.3",
        link: "./javascript-libraries/",
      },
      {
        name: "YUI",
        versions: "2.9.0",
        link: "./yui/",
      },
      {
        name: "zod",
        versions: "3.21.4 | 3.22.4 | 3.23.8 | 3.24.4 | 3.25.48 | 3.25.67 | 3.25.75 | 3.25.76 | 4.0.5 | 4.1.11 | 4.1.13 | 4.2.1 | 4.3.6 | 4.4.3 | 4.5.4 | 4.6.5",
        link: "./javascript-libraries/",
      },
    ],
  },
    {
    ecosystem: "Python",
    ecosystemIcon: "/images/python.webp",
    projects: [
      {
        name: "aiohttp",
        versions: "3.8.1 | 3.8.4 | 3.8.5 | 3.8.6 | 3.10.11",
        link: "./python-libraries/",
      },
      {
        name: "anyio",
        versions: "3.7.1",
        link: "./python-libraries/",
      },
      {
        name: "apache-airflow-providers-http",
        versions: "4.13.3",
        link: "./python-libraries/",
      },
      {
        name: "Celery",
        versions: "4.4.7 | 5.1.2",
        link: "./celery/",
      },
      {
        name: "certifi",
        versions: "2021.10.8 | 2022.12.7 | 2023.7.22",
        link: "./python-libraries/",
      },
      {
        name: "cryptography",
        versions: "3.4.8 | 41.0.7 | 42.0.0 | 42.0.8 | 43.0.1 | 43.0.3 | 44.0.3 | 45.0.7 | 46.0.7",
        link: "./python-libraries/",
      },
      {
        name: "deepdiff",
        versions: "6.2.3",
        link: "./python-libraries/",
      },
      {
        name: "Django",
        versions: "3.2.25 | 4.0 | 4.2 | 5.0 | 5.0.1 | 5.0.2 | 5.1 | 5.1.4 | 5.1.9 | 5.1.10",
        link: "./django/",
      },
      {
        name: "dulwich",
        versions: "0.21.7 | 0.25.2",
        link: "./python-libraries/",
      },
      {
        name: "dnspython",
        versions: "2.3.0",
        link: "./python-libraries/",
      },
      {
        name: "FastAPI",
        versions: "0.63.0 | 0.104.1",
        link: "./fastapi/",
      },
      {
        name: "fastmcp",
        versions: "2.14.5 | 2.14.7",
        link: "./python-libraries/",
      },
      {
        name: "Flask",
        versions: "0.12.5 | 1.1.2 | 1.1.4 | 2.2.1 | 2.2.5",
        link: "./flask/",
      },
      {
        name: "flask-cors",
        versions: "3.0.10 | 4.0.2 | 5.0.1",
        link: "./python-libraries/",
      },
      {
        name: "future",
        versions: "1.0.0",
        link: "./python-libraries/",
      },
      {
        name: "GitPython",
        versions: "3.1.31",
        link: "./python-libraries/",
      },
      {
        name: "gunicorn",
        versions: "20.0.4 | 20.1.0 | 21.2.0 | 22.0.0 | 23.0.0",
        link: "./python-libraries/",
      },
      {
        name: "h11",
        versions: "0.9.0 | 0.12.0",
        link: "./python-libraries/",
      },
      {
        name: "httpx",
        versions: "0.22.0",
        link: "./python-libraries/",
      },
      {
        name: "idna",
        versions: "2.1 | 2.8 | 2.10 | 3.6",
        link: "./python-libraries/",
      },
      {
        name: "jaraco.context",
        versions: "5.3.0",
        link: "./python-libraries/",
      },
      {
        name: "Jinja2",
        versions: "2.11.3 | 3.0.3",
        link: "./python-libraries/",
      },
      {
        name: "keras",
        versions: "2.15.0",
        link: "./python-libraries/",
      },
      {
        name: "langchain-core",
        versions: "0.3.83",
        link: "./python-libraries/",
      },
      {
        name: "langchain-text-splitters",
        versions: "0.3.11",
        link: "./python-libraries/",
      },
      {
        name: "langgraph-checkpoint",
        versions: "2.1.2",
        link: "./python-libraries/",
      },
      {
        name: "LightGBM",
        versions: "3.3.5",
        link: "./python-libraries/",
      },
      {
        name: "lxml",
        versions: "4.6.5 | 4.9.4 | 5.4.0",
        link: "./python-libraries/",
      },
      {
        name: "MLflow",
        versions: "2.9.1 | 2.22.4",
        link: "./python-libraries/",
      },
      {
        name: "MySQL Connector/Python",
        versions: "8.4.0",
        link: "./python-libraries/",
      },
      {
        name: "NumPy",
        versions: "1.15.4 | 1.16.0 | 1.21.0 | 1.21.6 | 1.26.4 | 2.0.2 | 2.1.3 | 2.2.6",
        link: "./numpy/",
      },
      {
        name: "orjson",
        versions: "3.8.5",
        link: "./python-libraries/",
      },
      {
        name: "pandas",
        versions: "2.2.0 | 2.2.2",
        link: "./python-libraries/",
      },
      {
        name: "paramiko",
        versions: "2.12.0 | 3.0.0",
        link: "./python-libraries/",
      },
      {
        name: "pdfkit",
        versions: "0.6.1",
        link: "./python-libraries/",
      },
      {
        name: "pip",
        versions: "9.0.0",
        link: "./python-libraries/",
      },
      {
        name: "Pillow",
        versions: "8.4.0 | 9.4.0 | 9.5.0 | 10.4.0 | 11.2.1 | 11.3.0",
        link: "./python-libraries/",
      },
      {
        name: "Protocol Buffers",
        versions: "3.17.0 | 3.20.3 | 4.24.3 | 4.25.8 | 4.25.9",
        link: "./python-libraries/",
      },
      {
        name: "py",
        versions: "1.11.0",
        link: "./python-libraries/",
      },
      {
        name: "pyarrow",
        versions: "12.0.1",
        link: "./python-libraries/",
      },
      {
        name: "Pydantic",
        versions: "1.10.0 | 1.10.5",
        link: "./python-libraries/",
      },
      {
        name: "PyJWT",
        versions: "1.7.1 | 2.3.0 | 2.8.0 | 2.10.1",
        link: "./python-libraries/",
      },
      {
        name: "pymongo",
        versions: "3.13.0",
        link: "./python-libraries/",
      },
      {
        name: "PyMySQL",
        versions: "0.10.1",
        link: "./python-libraries/",
      },
      {
        name: "pyOpenSSL",
        versions: "23.3.0 | 24.3.0 | 25.3.0",
        link: "./python-libraries/",
      },
      {
        name: "pypdf",
        versions: "5.9.0",
        link: "./python-libraries/",
      },
      {
        name: "pytest",
        versions: "7.4.4 | 8.4.2",
        link: "./python-libraries/",
      },
      {
        name: "python-jose",
        versions: "3.3.0",
        link: "./python-libraries/",
      },
      {
        name: "python-multipart",
        versions: "0.0.6",
        link: "./python-libraries/",
      },
      {
        name: "PyTorch",
        versions: "1.13.1",
        link: "./python-libraries/",
      },
      {
        name: "PyYAML",
        versions: "3.13 | 5.3.1",
        link: "./python-libraries/",
      },
      {
        name: "redis-py",
        versions: "4.5.1",
        link: "./python-libraries/",
      },
      {
        name: "Requests",
        versions: "2.25.1 | 2.30.0 | 2.31.0 | 2.32.3",
        link: "./python-libraries/",
      },
      {
        name: "scikit-learn",
        versions: "1.0.2",
        link: "./python-libraries/",
      },
      {
        name: "sentence-transformers",
        versions: "2.7.0",
        link: "./python-libraries/",
      },
      {
        name: "setuptools",
        versions: "59.8.0 | 60.0.0 | 65.5.1 | 68.0.0 | 70.3.0 | 75.0.0 | 75.3.2 | 75.8.0",
        link: "./python-libraries/",
      },
      {
        name: "Starlette",
        versions: "0.13.6 | 0.25.0 | 0.27.0",
        link: "./starlette/",
      },
      {
        name: "tornado",
        versions: "5.1.1 | 6.1.0",
        link: "./python-libraries/",
      },
      {
        name: "tqdm",
        versions: "4.66.1",
        link: "./python-libraries/",
      },
      {
        name: "transformers",
        versions: "4.57.6",
        link: "./python-libraries/",
      },
      {
        name: "Twisted",
        versions: "20.3.0",
        link: "./python-libraries/",
      },
      {
        name: "urllib3",
        versions: "1.25.11 | 1.26.4 | 1.26.20 | 2.0.7 | 2.5.0",
        link: "./python-libraries/",
      },
      {
        name: "uvicorn",
        versions: "0.11.6",
        link: "./python-libraries/",
      },
      {
        name: "virtualenv",
        versions: "20.39.1",
        link: "./python-libraries/",
      },
      {
        name: "waitress",
        versions: "2.1.2",
        link: "./python-libraries/",
      },
      {
        name: "websockets",
        versions: "8.1",
        link: "./python-libraries/",
      },
      {
        name: "Werkzeug",
        versions: "0.16.1 | 1.0.1 | 2.2.3 | 2.3.8",
        link: "./werkzeug/",
      },
    ],
  },
  {
    ecosystem: "PHP",
    ecosystemIcon: "/images/php-logo.webp",
    projects: [
      {
        name: "Apigility",
        versions: "1.2.1",
        link: "./zf-apigility/",
      },
      {
        name: "Assetic",
        versions: "1.4.0",
        link: "./assetic/",
      },
      {
        name: "AssetManager",
        versions: "1.8.1",
        link: "./assetmanager/",
      },
      {
        name: "AWS SDK for PHP",
        versions: "3.263.4",
        link: "./aws-sdk-php/",
      },
      {
        name: "Browsershot",
        versions: "3.61.0 | 4.4.0",
        link: "./browsershot/",
      },
      {
        name: "CakePHP",
        versions: "2.10.24 | 4.4.18 | 4.5.12 | 4.6.3 | 4.6.4 | 4.6.5 | 5.0.11 | 5.1.10 | 5.2.13 | 5.2.14 | 5.2.15 | 5.3.5 | 5.3.6 | 5.3.7",
        link: "./cakephp/",
      },
      {
        name: "Carbon",
        versions: "1.26.6 | 1.39.1",
        link: "./carbon/",
      },
      {
        name: "Craft CMS",
        versions: "3.5.19.1 | 3.9.15 | 4.18.7 | 4.18.9",
        link: "./craftcms/",
      },
      {
        name: "Craft CMS Feed Me",
        versions: "3.1.17",
        link: "./craftcms-feed-me/",
      },
      {
        name: "creocoder/yii2-nested-sets",
        versions: "0.9.0",
        link: "./yii2-dev/",
      },
      {
        name: "Doctrine ORM",
        versions: "2.8.3",
        link: "./doctrine-orm/",
      },
      {
        name: "Dompdf",
        versions: "0.8.6 | 1.2.2 | 3.1.0",
        link: "./dompdf/",
      },
      {
        name: "Drupal",
        versions: "8.9.20 | 9.5.11 | 10.5.12 | 10.6.17",
        link: "./drupal/",
      },
      {
        name: "Drupal Access Code",
        versions: "7.1.1",
        link: "./drupal/",
      },
      {
        name: "Drupal Bootstrap Site Alert",
        versions: "7.1.6",
        link: "./drupal/",
      },
      {
        name: "Drupal Coffee",
        versions: "7.2.3",
        link: "./drupal/",
      },
      {
        name: "Drupal Colorbox",
        versions: "2.1.2 | 7.2.19",
        link: "./drupal/",
      },
      {
        name: "Drupal Commerce Paybox",
        versions: "7.1.5",
        link: "./drupal/",
      },
      {
        name: "Drupal Facebook Pixel",
        versions: "7.1.1",
        link: "./drupal/",
      },
      {
        name: "Drupal File (Field) Paths",
        versions: "7.1.2",
        link: "./drupal/",
      },
      {
        name: "Drupal Flag",
        versions: "7.3.9",
        link: "./drupal/",
      },
      {
        name: "Drupal Form Builder",
        versions: "7.1.22",
        link: "./drupal/",
      },
      {
        name: "Drupal GDPR",
        versions: "3.0.0 | 3.1.0 | 7.1.0",
        link: "./drupal/",
      },
      {
        name: "Drupal Internationalization",
        versions: "7.1.35",
        link: "./drupal/",
      },
      {
        name: "Drupal Link",
        versions: "7.1.13",
        link: "./drupal/",
      },
      {
        name: "Drupal OpenID Connect",
        versions: "7.1.3",
        link: "./drupal/",
      },
      {
        name: "Drupal Protected Pages",
        versions: "7.2.4",
        link: "./drupal/",
      },
      {
        name: "Drupal Simple Hierarchical Select",
        versions: "7.1.10",
        link: "./drupal/",
      },
      {
        name: "Drupal SpamSpan",
        versions: "3.2.0 | 7.1.4",
        link: "./drupal/",
      },
      {
        name: "Drupal Taxonomy Term Reference Tree",
        versions: "7.1.11",
        link: "./drupal/",
      },
      {
        name: "Drupal TFA Basic",
        versions: "7.1.2",
        link: "./drupal/",
      },
      {
        name: "Drupal Webform Multiple File Upload",
        versions: "7.1.6",
        link: "./drupal/",
      },
      {
        name: "EmailValidator",
        versions: "2.1.25",
        link: "./email-validator/",
      },
      {
        name: "Firebase PHP-JWT",
        versions: "5.5.1 | 6.11.1",
        link: "./firebase-php-jwt/",
      },
      {
        name: "graphql-php",
        versions: "14.11.10",
        link: "./graphql-php/",
      },
      {
        name: "Guzzle",
        versions: "6.0.2 | 6.3.3 | 6.5.8 | 7.9.3 | 7.10.0",
        link: "./guzzle/",
      },
      {
        name: "Guzzle PSR-7",
        versions: "1.1.0 | 1.4.2 | 1.9.1",
        link: "./guzzle/",
      },
      {
        name: "PHP-HTTP Guzzle6 Adapter",
        versions: "1.1.1",
        link: "./php-http-guzzle6-adapter/",
      },
      {
        name: "Httpful",
        versions: "0.3.2",
        link: "./httpful/",
      },
      {
        name: "Illuminate Database",
        versions: "5.4.36",
        link: "./laravel/",
      },
      {
        name: "Illuminate Http",
        versions: "5.8.36",
        link: "./laravel/",
      },
      {
        name: "Illuminate Session",
        versions: "5.8.36",
        link: "./laravel/",
      },
      {
        name: "Illuminate View",
        versions: "5.4.36",
        link: "./laravel/",
      },
      {
        name: "Intervention Image",
        versions: "2.7.2",
        link: "./intervention-image/",
      },
      {
        name: "JMESPath.php",
        versions: "2.6.1 | 2.9.0",
        link: "./jmespath-php/",
      },
      {
        name: "laminas-diactoros",
        versions: "1.8.7p2 | 2.22.0",
        link: "./laminas/",
      },
      {
        name: "laminas-http",
        versions: "2.5.6",
        link: "./laminas/",
      },
      {
        name: "laminas-session",
        versions: "2.1.6",
        link: "./laminas/",
      },
      {
        name: "Laravel",
        versions: "5.4.36 | 5.5.50 | 5.6.40 | 5.7.29 | 5.8.38 | 6.20.45 | 7.30.7 | 8.12.0 | 8.12.1 | 8.12.2 | 8.12.3 | 8.83.29 | 9.52.21 | 10.48.28 | 10.48.29 | 10.50.2 | 11.44.0 | 11.51.0 | 12.58.0",
        link: "./laravel/",
      },
      {
        name: "Laravel DataTables",
        versions: "9.21.2 | 10.11.4",
        link: "./laravel-datatables/",
      },
      {
        name: "Laravel Media Library",
        versions: "9.12.4 | 10.15.0",
        link: "./laravel-media-library/",
      },
      {
        name: "Laravel Nexmo Notification Channel",
        versions: "1.0.1",
        link: "./laravel/",
      },
      {
        name: "Laravel Slack Notification Channel",
        versions: "1.0.3",
        link: "./laravel/",
      },
      {
        name: "League CommonMark",
        versions: "1.6.7 | 2.7.1 | 2.8.2",
        link: "./league-commonmark/",
      },
      {
        name: "League Flysystem",
        versions: "1.0.70 | 1.1.10 | 3.33.0",
        link: "./league-flysystem/",
      },
      {
        name: "League Glide",
        versions: "1.7.2",
        link: "./league-glide/",
      },
      {
        name: "League OAuth2 Client",
        versions: "1.4.2",
        link: "./league-oauth2-client/",
      },
      {
        name: "Livewire",
        versions: "3.6.3 | 3.6.4",
        link: "./livewire/",
      },
      {
        name: "masterminds/html5",
        versions: "2.11.0",
        link: "./masterminds-html5/",
      },
      {
        name: "Mobile Detect",
        versions: "2.8.12",
        link: "./mobile-detect/",
      },
      {
        name: "MongoDB PHP Library",
        versions: "1.9.0",
        link: "./mongodb-php-library/",
      },
      {
        name: "Monolog",
        versions: "1.11.0",
        link: "./monolog/",
      },
      {
        name: "Nexmo Client",
        versions: "1.9.1",
        link: "./nexmo/",
      },
      {
        name: "Nexmo Client Core",
        versions: "1.8.1",
        link: "./nexmo/",
      },
      {
        name: "Parsedown",
        versions: "1.6.4",
        link: "./parsedown/",
      },
      {
        name: "php-svg-lib",
        versions: "0.3.4 | 0.4.1",
        link: "./php-svg-lib/",
      },
      {
        name: "PHPMailer",
        versions: "5.2.28",
        link: "./phpmailer/",
      },
      {
        name: "phpseclib",
        versions: "0.3.10",
        link: "./phpseclib/",
      },
      {
        name: "PhpSpreadsheet",
        versions: "4.5.0",
        link: "./phpspreadsheet/",
      },
      {
        name: "PHPUnit",
        versions: "4.8.10 | 4.8.36 | 5.7.27 | 6.5.14 | 7.5.20 | 8.4.3 | 10.4.2 | 11.4.4 | 12.4.5",
        link: "./phpunit/",
      },
      {
        name: "Protocol Buffers",
        versions: "3.24.4 | 3.25.9",
        link: "./google-protobuf/",
      },
      {
        name: "Ratchet",
        versions: "0.3.6",
        link: "./ratchet/",
      },
      {
        name: "Ratchet Pawl",
        versions: "0.1.2",
        link: "./ratchet/",
      },
      {
        name: "ReactPHP HttpClient",
        versions: "0.4.14",
        link: "./reactphp-http-client/",
      },
      {
        name: "Saloon",
        versions: "3.15.0",
        link: "./saloon/",
      },
      {
        name: "Spatie Image",
        versions: "1.10.6",
        link: "./spatie-image/",
      },
      {
        name: "Spatie Image Optimizer",
        versions: "1.5.0",
        link: "./spatie-image-optimizer/",
      },
      {
        name: "Stack Builder",
        versions: "1.0.6",
        link: "./stack-builder/",
      },
      {
        name: "Stack CORS",
        versions: "1.3.0",
        link: "./stack-cors/",
      },
      {
        name: "svg-sanitize",
        versions: "0.16.0",
        link: "./svg-sanitize/",
      },
      {
        name: "Swift Mailer",
        versions: "5.4.12 | 6.0.2",
        link: "./swiftmailer/",
      },
      {
        name: "Symfony CMF Routing",
        versions: "1.4.1",
        link: "./symfony-cmf-routing/",
      },
      {
        name: "Symfony HttpClient",
        versions: "5.4.49 | 5.4.54 | 6.0.20",
        link: "./symfony/",
      },
      {
        name: "Symfony HttpFoundation",
        versions: "2.8.52 | 3.4.47 | 4.4.49 | 5.4.50 | 5.4.54 | 6.4.35 | 7.4.8",
        link: "./symfony/",
      },
      {
        name: "Symfony HttpKernel",
        versions: "3.4.49 | 4.4.51 | 5.4.51 | 5.4.53 | 6.4.38 | 7.4.10",
        link: "./symfony/",
      },
      {
        name: "Symfony Mailer",
        versions: "6.4.34 | 7.4.8",
        link: "./symfony/",
      },
      {
        name: "Symfony Mime",
        versions: "5.4.45 | 6.4.37 | 7.4.9",
        link: "./symfony/",
      },
      {
        name: "Symfony Polyfill Intl IDN",
        versions: "1.30.0",
        link: "./symfony/",
      },
      {
        name: "Symfony PSR HTTP Message Bridge",
        versions: "1.1.2 | 1.2.0",
        link: "./symfony/",
      },
      {
        name: "Symfony Process",
        versions: "3.4.47 | 4.4.44 | 5.4.45 | 5.4.47 | 6.4.13",
        link: "./symfony/",
      },
      {
        name: "Symfony Routing",
        versions: "3.4.47 | 4.4.44 | 5.4.48 | 5.4.54 | 6.4.37 | 7.4.9",
        link: "./symfony/",
      },
      {
        name: "Symfony Validator",
        versions: "3.4.47 | 4.4.48 | 5.4.54",
        link: "./symfony/",
      },
      {
        name: "Symfony Yaml",
        versions: "2.8.52 | 3.4.47 | 4.4.45",
        link: "./symfony/",
      },
      {
        name: "Thruway",
        versions: "0.4.2",
        link: "./thruway/",
      },
      {
        name: "Twig",
        versions: "1.44.8 | 2.15.6 | 2.16.1 | 3.19.0",
        link: "./twig/",
      },
      {
        name: "yii2tech/ar-softdelete",
        versions: "1.0.4",
        link: "./yii2-dev/",
      },
      {
        name: "yiisoft/yii2",
        versions: "2.0.38 | 2.0.48.1 | 2.0.55",
        link: "./yii2-dev/",
      },
      {
        name: "yiisoft/yii2-debug",
        versions: "2.1.27",
        link: "./yii2-dev/",
      },
      {
        name: "yiisoft/yii2-dev",
        versions: "2.0.54",
        link: "./yii2-dev/",
      },
      {
        name: "yiisoft/yii2-swiftmailer",
        versions: "2.1.3",
        link: "./yii2-dev/",
      },
      {
        name: "yiisoft/yii2-symfonymailer",
        versions: "2.0.4",
        link: "./yii2-dev/",
      },
      {
        name: "Zend Form",
        versions: "2.1.6",
        link: "./zendframework/",
      },
      {
        name: "Zend Framework",
        versions: "2.4.13 | 2.5.3",
        link: "./zendframework/",
      },
      {
        name: "Zend Framework 1",
        versions: "1.10.6 | 1.11.0 | 1.12.10",
        link: "./zendframework/",
      },
      {
        name: "Zend HTTP",
        versions: "2.5.6",
        link: "./zendframework/",
      },
      {
        name: "Zend Session",
        versions: "2.1.6",
        link: "./zendframework/",
      },
      {
        name: "Zend Test",
        versions: "2.6.1",
        link: "./zendframework/",
      },
      {
        name: "Zend View",
        versions: "2.1.6",
        link: "./zendframework/",
      },
    ],
  },
  {
    ecosystem: ".NET",
    ecosystemIcon: "/images/dotnet-logo.webp",
    projects: [
      {
        name: ".NET",
        versions: "6 | 8 | 10",
        link: "./dotnet/",
      },
      {
        name: "AspNetKatana",
        versions: "3.1.0",
        link: "./dotnet/",
      },
      {
        name: "AutoMapper",
        versions: "2.2.1 | 3.3.1 | 4.2.1 | 5.2.0 | 6.2.2 | 7.0.1 | 8.1.1 | 9.0.0 | 10.1.1 | 11.0.1 | 12.0.1 | 13.0.1 | 14.0.0",
        link: "./dotnet/",
      },
      {
        name: "jose-jwt",
        versions: "2.6.1",
        link: "./dotnet/",
      },
      {
        name: "log4net",
        versions: "2.0.5",
        link: "./dotnet/",
      },
      {
        name: "Microsoft.Azure.Storage.DataMovement",
        versions: "1.2.0",
        link: "./dotnet/",
      },
      {
        name: "Microsoft.Data.SqlClient",
        versions: "1.1.4",
        link: "./dotnet/",
      },
      {
        name: "MimeKit",
        versions: "3.6.1",
        link: "./dotnet/",
      },
      {
        name: "MSBuild",
        versions: "17.3.2 | 17.3.4",
        link: "./dotnet/",
      },
      {
        name: "Newtonsoft.Json",
        versions: "4.5.11 | 6.0.8 | 8.0.3 | 9.0.1 | 10.0.3 | 11.0.2 | 12.0.3",
        link: "./dotnet/",
      },
      {
        name: "NHibernate",
        versions: "4.1.2.4000",
        link: "./dotnet/",
      },
      {
        name: "NuGet.Client",
        versions: "6.3.4",
        link: "./dotnet/",
      },
      {
        name: "Refit",
        versions: "6.3.2",
        link: "./dotnet/",
      },
      {
        name: "RestSharp",
        versions: "108.0.3 | 110.2.0 | 111.4.1",
        link: "./dotnet/",
      },
      {
        name: "SharpZipLib",
        versions: "0.86.0",
        link: "./dotnet/",
      },
      {
        name: "SixLabors.ImageSharp",
        versions: "1.0.4",
        link: "./dotnet/",
      },
      {
        name: "Snappier",
        versions: "1.0.0",
        link: "./dotnet/",
      },
      {
        name: "System.Formats.Asn1",
        versions: "5.0.0 | 7.0.0",
        link: "./dotnet/",
      },
      {
        name: "System.Text.Json",
        versions: "7.0.4",
        link: "./dotnet/",
      },
    ],
  },
];

const filteredData = computed(() => {
  const term = search.value.toLowerCase();
  return techData
    .map((item) => {
      const matchEcosystem = item.ecosystem.toLowerCase().includes(term);
      const filteredProjects = item.projects.filter((p) =>
        p.name.toLowerCase().includes(term)
      );
      if (term && !matchEcosystem && filteredProjects.length === 0) return null;
      return {
        ...item,
        projects:
          filteredProjects.length > 0 || matchEcosystem
            ? filteredProjects.length > 0
              ? filteredProjects
              : item.projects
            : [],
      };
    })
    .filter(Boolean);
});

// Reset the active tab when the filtered list changes and the current
// selection falls out of range. Handled as a side effect in response to
// dependency changes, keeping the computed getter above pure.
watch(filteredData, (result) => {
  if (activeTab.value >= result.length) activeTab.value = 0;
});

// Roving-tabindex keyboard support for the ecosystem tablist (WAI-ARIA
// tabs pattern). Both arrow axes work, since the list stacks vertically
// on desktop and wraps horizontally on narrow screens.
function onTabKey(event, index) {
  const count = filteredData.value.length;
  let next = null;
  switch (event.key) {
    case "ArrowDown":
    case "ArrowRight":
      next = (index + 1) % count;
      break;
    case "ArrowUp":
    case "ArrowLeft":
      next = (index - 1 + count) % count;
      break;
    case "Home":
      next = 0;
      break;
    case "End":
      next = count - 1;
      break;
    default:
      return;
  }
  event.preventDefault();
  activeTab.value = next;
  nextTick(() => tabRefs[next]?.focus());
}

// Announce the result count politely, debounced so screen readers are not
// interrupted on every keystroke.
const resultsMessage = ref("");
let resultsTimer;
watch(search, () => {
  clearTimeout(resultsTimer);
  resultsTimer = setTimeout(() => {
    if (!search.value) {
      resultsMessage.value = "";
      return;
    }
    const total = filteredData.value.reduce(
      (sum, item) => sum + item.projects.length,
      0
    );
    resultsMessage.value =
      total === 0
        ? "No matching technologies"
        : `${total} ${total === 1 ? "technology" : "technologies"} found`;
  }, 400);
});

function getFilteredProjects(item) {
  return item.projects;
}

function getProjectHref(project) {
  if (project.detailsHash) {
    return `${project.link}#${project.detailsHash}`;
  }
  return project.link;
}
</script>

<style scoped>
.supported-product-sorting {
  border-radius: 23px;
  border: 3px solid #D9EDFF;
  box-shadow: 0px 4px 58px 0px rgba(53, 156, 243, 0.15);
  padding: 30px;
  padding: 1rem;
  background-color: #fff;
}

.heading.text-center {
  text-align: center;
  margin-bottom: 1rem;
}

.search-box {
  width: 50%;
  padding: 0.4rem 1rem;
  font-size: 1rem;
  margin: 0 auto 1rem auto;
  border-radius: 20px;
  border: 1px solid #767676;
  display: block;
}


.heading p a,
.no-results a {
  text-decoration: underline;
  text-underline-offset: 2px;
}

.no-results {
  text-align: center;
  margin: 1rem 0;
  color: #5c6370;
}

.sp-sort-head ul {
  display: flex;
  list-style: none;
  padding: 0.3rem;
  margin: 0 0 0.5rem 0;
  font-weight: bold;
  font-size: 1rem;
  border-bottom: 1px solid #eee;
}

.sp-sort-head li {
  text-align: left;
  padding-left: 0.5rem;
}

.sp-sort-head .head-ecosystem {
  flex: 0 0 33.333%;
}

.sp-sort-head .head-product {
  flex: 0 0 29.7%;
}

.sp-sort-head .head-versions {
  flex: 1;
}

.sp-sort-body {
  display: flex;
  gap: 0;
  border-radius: 8px;
  overflow: hidden;
}

.ecosystem-tabs {
  width: 33.333%;
  border-right: none;
}

.ecosystem-tabs ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.ecosystem-tabs li {
  margin-bottom: 0.4rem;
}

.ecosystem-tabs button {
  width: 100%;
  border: 0;
  font: inherit;
  color: inherit;
  text-align: left;
  display: flex;
  align-items: center;
  cursor: pointer;
  background-color: #fff;
  min-height: 2.5rem;
  border-bottom: none;
  padding: 0.25rem 0.5rem;
  border-radius: 6px;
  transition: background-color 0.15s ease;
}

.ecosystem-tabs button:focus-visible {
  outline: 2px solid #0B5CAD;
  outline-offset: -2px;
}

.ecosystem-tabs button:hover {
  background-color: #f5f7fa;
}

.ecosystem-tabs button.active {
  background-color: #FEF6F2;
  color: #000;
  font-weight: bold;
}

.ecosystem-icon {
  height: auto;
  width: 20px;
  margin-right: 0.5rem;
}

.sp-sort-row {
  width: 66%;
}

.scroll-container {
  max-height: 300px;
  overflow-y: auto;
  width: auto;
}

.project-list {
  list-style: none;
  margin: 0;
  background-color: #FEF6F2;
  padding: 0.25rem 0.5rem;
}

.project-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.5rem 0.5rem;
  border-bottom: 1px solid #f0d4c2;
  transition: all 0.2s ease;
  text-decoration: none;
  color: inherit;
  border-radius: 6px;
}

.project-row.clickable {
  cursor: pointer;
}

a.project-row.clickable:hover,
a.project-row.clickable:focus-visible {
  background: #FEF6F2;
  box-shadow: 0 2px 8px rgba(244, 130, 67, 0.1);
}

a.project-row.clickable:hover .project-arrow,
a.project-row.clickable:focus-visible .project-arrow {
  opacity: 1;
  transform: translateX(0);
  color: #B34F12;
}

a.project-row.clickable:hover .project-name,
a.project-row.clickable:hover .project-versions,
a.project-row.clickable:focus-visible .project-name,
a.project-row.clickable:focus-visible .project-versions {
  color: #B34F12;
}

.project-list > li:last-child .project-row {
  border-bottom: none;
}

.project-name {
  flex: 0 0 45%;
  min-width: 0;
  word-wrap: break-word;
  font-size: 0.9rem;
  font-weight: 500;
  color: #1b1f27;
  transition: color 0.2s ease;
}

.project-versions {
  flex: 1;
  font-size: 0.85rem;
  line-height: 1.4;
  word-wrap: break-word;
  color: #5c6370;
}

.project-arrow {
  font-size: 1.1rem;
  opacity: 0;
  transform: translateX(-4px);
  transition: all 0.2s ease;
  color: #5c6370;
  flex-shrink: 0;
}

.sp-sort-row:focus-visible {
  outline: 2px solid #0B5CAD;
  outline-offset: 2px;
}

@media (max-width: 600px) {
  .search-box {
    width: 100%;
  }

  .sp-sort-head {
    display: none;
  }

  .sp-sort-body {
    flex-direction: column;
  }

  .ecosystem-tabs,
  .sp-sort-row {
    width: 100%;
  }

  .ecosystem-tabs ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0.25rem;
    margin-bottom: 0.5rem;
  }

  .ecosystem-tabs li {
    margin-bottom: 0;
  }

  .ecosystem-tabs button {
    width: auto;
  }

  .project-row {
    flex-wrap: wrap;
    gap: 0.25rem 1rem;
  }

  .project-name {
    flex: 1 1 100%;
    overflow-wrap: break-word;
    word-break: normal;
  }
}
</style>



