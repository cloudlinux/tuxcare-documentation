# Jackson

TuxCare's Endless Lifecycle Support (ELS) for Jackson provides security patches and selected bug fixes that are integral to the stable operation of applications running on Jackson.

## Supported Modules and Versions

<TableTabs label="Choose group: " :labels="{
  Jackson_3: 'Jackson 3',
  Core: 'Jackson 2 Core',
  Data_Formats: 'Data Formats',
  Data_Types: 'Data Types',
  JAX_RS: 'JAX-RS Providers',
  Modules: 'Modules',
  Jackson_jr: 'Jackson jr',
  Jackson_1: 'Jackson 1.x'
}">

<template #Jackson_3>

| Module | Version |
|---|---|
| jackson-core | 3.0.3 |
| jackson-databind | 3.1.2 |
| jackson-dataformat-csv | 3.1.2 |
| jackson-dataformat-properties | 3.1.2 |
| jackson-dataformat-toml | 3.1.2 |
| jackson-dataformat-yaml | 3.1.2 |
</template>

<template #Core>

| Module | Version |
|---|---|
| jackson-core | 2.1.3, 2.1.4, 2.2.0, 2.2.1, 2.2.3, 2.3.0, 2.3.1, 2.3.2, 2.3.3, 2.4.0, 2.4.1, 2.4.2, 2.4.3, 2.4.4, 2.4.5, 2.4.6, 2.5.1, 2.5.3, 2.5.4, 2.6.0, 2.6.1, 2.6.3, 2.6.4, 2.6.5, 2.6.7, 2.7.0, 2.7.1, 2.7.3, 2.7.4, 2.7.5, 2.7.7, 2.7.8, 2.7.9, 2.8.1, 2.8.4, 2.8.5, 2.8.6, 2.8.7, 2.8.8, 2.8.10, 2.8.11, 2.9.1, 2.9.2, 2.9.3, 2.9.4, 2.9.5, 2.9.6, 2.9.7, 2.9.8, 2.9.9, 2.9.10, 2.10.0, 2.10.1, 2.10.2, 2.10.3, 2.10.4, 2.10.5, 2.11.0, 2.11.1, 2.11.2, 2.11.3, 2.11.4, 2.12.1, 2.12.2, 2.12.3, 2.12.4, 2.12.5, 2.12.6, 2.12.7, 2.13.0, 2.13.1, 2.13.2, 2.13.3, 2.13.4, 2.13.5, 2.14.0-rc2, 2.14.0, 2.14.1, 2.14.2, 2.14.3, 2.15.0, 2.15.1, 2.15.2, 2.15.3, 2.15.4, 2.16.0, 2.16.1, 2.16.2, 2.17.0, 2.17.1, 2.17.2, 2.17.3, 2.18.0, 2.18.1, 2.18.2, 2.18.3, 2.18.4, 2.18.4.1, 2.18.5, 2.18.8, 2.19.0, 2.19.1, 2.19.2, 2.19.4, 2.20.1, 2.21.2, 2.21.3, 2.21.4 |
| jackson-databind | 2.1.1, 2.1.2, 2.1.3, 2.1.4, 2.2.0, 2.2.1, 2.2.2, 2.2.3, 2.3.0, 2.3.1, 2.3.2, 2.3.3, 2.4.0, 2.4.1, 2.4.1.1, 2.4.2, 2.4.3, 2.4.4, 2.4.5, 2.4.6, 2.5.1, 2.5.3, 2.5.4, 2.6.1, 2.6.3, 2.6.4, 2.6.5, 2.6.6, 2.6.7, 2.6.7.1, 2.6.7.2, 2.6.7.3, 2.6.7.4, 2.7.0, 2.7.1, 2.7.3, 2.7.4, 2.7.5, 2.7.7, 2.7.8, 2.7.9, 2.7.9.3, 2.7.9.7, 2.8.4, 2.8.5, 2.8.7, 2.8.8.1, 2.8.10, 2.8.11, 2.8.11.1, 2.8.11.2, 2.8.11.3, 2.8.11.4, 2.9.1, 2.9.2, 2.9.3, 2.9.4, 2.9.5, 2.9.6, 2.9.7, 2.9.8, 2.9.9, 2.9.9.1, 2.9.9.3, 2.9.10, 2.9.10.1, 2.9.10.3, 2.9.10.4, 2.9.10.5, 2.9.10.6, 2.9.10.7, 2.9.10.8, 2.10.0, 2.10.0.pr1, 2.10.1, 2.10.2, 2.10.3, 2.10.4, 2.10.5, 2.10.5.1, 2.11.0, 2.11.1, 2.11.2, 2.11.3, 2.11.4, 2.12.1, 2.12.2, 2.12.3, 2.12.4, 2.12.5, 2.12.6, 2.12.6.1, 2.12.7, 2.12.7.1, 2.12.7.2, 2.13.0, 2.13.1, 2.13.2, 2.13.2.1, 2.13.2.2, 2.13.3, 2.13.4, 2.13.4.2, 2.13.5, 2.14.0-rc2, 2.14.1, 2.14.2, 2.14.3, 2.15.0, 2.15.1, 2.15.2, 2.15.3, 2.15.4, 2.16.0, 2.16.1, 2.16.2, 2.17.0, 2.17.1, 2.17.2, 2.17.3, 2.18.0, 2.18.1, 2.18.2, 2.18.3, 2.18.4, 2.18.5, 2.18.8, 2.19.0, 2.19.1, 2.19.2, 2.19.4, 2.20.1, 2.21.2, 2.21.3, 2.21.4 |
</template>

<template #Data_Formats>

| Module | Version |
|---|---|
| jackson-dataformat-avro | 2.8.1, 2.8.6, 2.8.10, 2.8.11, 2.9.5, 2.9.8, 2.10.4, 2.11.3, 2.11.4, 2.13.1, 2.13.2, 2.14.3, 2.15.3, 2.15.4, 2.16.2, 2.17.3, 2.18.5, 2.19.0, 2.21.4 |
| jackson-dataformat-cbor | 2.6.6, 2.6.7, 2.8.1, 2.8.6, 2.8.10, 2.8.11, 2.9.5, 2.9.8, 2.10.4, 2.11.3, 2.11.4, 2.13.1, 2.13.2, 2.14.3, 2.15.3, 2.15.4, 2.16.2, 2.17.3, 2.18.5, 2.19.0, 2.21.4 |
| jackson-dataformat-csv | 2.9.5, 2.9.6, 2.9.7, 2.9.9, 2.9.10, 2.10.0, 2.10.1, 2.10.4, 2.10.5, 2.11.1, 2.11.2, 2.11.3, 2.11.4, 2.12.1, 2.12.3, 2.13.1, 2.15.2, 2.16.2, 2.17.0 |
| jackson-dataformat-ion | 2.9.5, 2.9.8, 2.10.4, 2.11.3, 2.11.4, 2.13.1, 2.13.2, 2.14.3, 2.15.3, 2.15.4, 2.16.2, 2.17.3, 2.18.5, 2.19.0, 2.21.4 |
| jackson-dataformat-properties | 2.9.5, 2.9.6, 2.9.7, 2.9.9, 2.9.10, 2.10.0, 2.10.1, 2.10.4, 2.10.5, 2.11.1, 2.11.2, 2.11.3, 2.11.4, 2.12.1, 2.12.3, 2.13.1, 2.15.2, 2.16.2, 2.17.0 |
| jackson-dataformat-protobuf | 2.8.1, 2.8.6, 2.8.10, 2.8.11, 2.9.5, 2.9.8, 2.10.4, 2.11.3, 2.11.4, 2.13.1, 2.13.2, 2.14.3, 2.15.3, 2.15.4, 2.16.2, 2.17.3, 2.18.5, 2.19.0, 2.21.4 |
| jackson-dataformat-smile | 2.4.6, 2.5.4, 2.6.3, 2.8.1, 2.8.6, 2.8.10, 2.8.11, 2.9.5, 2.9.8, 2.10.4, 2.11.3, 2.11.4, 2.13.1, 2.13.2, 2.14.3, 2.15.3, 2.15.4, 2.16.2, 2.17.3, 2.18.5, 2.19.0, 2.21.4 |
| jackson-dataformat-toml | 2.12.3, 2.13.1, 2.15.2, 2.16.2, 2.17.0 |
| jackson-dataformat-xml | 2.9.4, 2.9.6, 2.9.10, 2.10.0, 2.10.1, 2.10.5, 2.11.1, 2.13.2, 2.13.3, 2.15.4, 2.16.2, 2.17.1 |
| jackson-dataformat-yaml | 2.4.5, 2.6.7, 2.7.3, 2.7.7, 2.8.4, 2.8.6, 2.8.10, 2.9.5, 2.9.6, 2.9.7, 2.9.9, 2.9.10, 2.10.0, 2.10.1, 2.10.4, 2.10.5, 2.11.1, 2.11.2, 2.11.3, 2.11.4, 2.12.1, 2.12.3, 2.13.1, 2.15.2, 2.16.2, 2.17.0 |
</template>

<template #Data_Types>

| Module | Version |
|---|---|
| jackson-datatype-eclipse-collections | 2.9.8, 2.10.0, 2.13.1, 2.15.4, 2.16.2 |
| jackson-datatype-guava | 2.4.6, 2.9.8, 2.10.0, 2.13.1, 2.15.4, 2.16.2 |
| jackson-datatype-hibernate4 | 2.16.2 |
| jackson-datatype-hibernate5 | 2.16.2 |
| jackson-datatype-hibernate5-jakarta | 2.16.2 |
| jackson-datatype-hibernate6 | 2.16.2 |
| jackson-datatype-hppc | 2.9.8, 2.10.0, 2.13.1, 2.15.4, 2.16.2 |
| jackson-datatype-jakarta-jsonp | 2.15.4, 2.16.2 |
| jackson-datatype-jakarta-mail | 2.15.4, 2.16.2 |
| jackson-datatype-jaxrs | 2.8.4, 2.9.4, 2.9.8, 2.9.9, 2.9.10, 2.10.3, 2.10.5, 2.11.1, 2.11.3, 2.11.4, 2.12.3, 2.12.6, 2.12.7, 2.13.0, 2.13.1, 2.13.2, 2.13.4, 2.13.5, 2.14.1, 2.14.3, 2.15.2, 2.15.4, 2.17.0, 2.17.1, 2.19.0 |
| jackson-datatype-jdk8 | 2.9.4, 2.9.5, 2.9.6, 2.9.7, 2.9.8, 2.9.9, 2.9.10, 2.10.2, 2.10.5, 2.11.0, 2.11.1, 2.11.2, 2.11.3, 2.11.4, 2.12.1, 2.12.5, 2.12.6, 2.13.1, 2.13.2, 2.13.4, 2.14.3, 2.15.3, 2.15.4, 2.16.2, 2.17.2, 2.17.3, 2.18.5, 2.19.0, 2.19.2, 2.19.4 |
| jackson-datatype-joda | 2.4.5, 2.4.6, 2.9.10, 2.10.1, 2.13.1, 2.15.4, 2.16.2 |
| jackson-datatype-joda-money | 2.15.4, 2.16.2 |
| jackson-datatype-json-org | 2.15.4, 2.16.2 |
| jackson-datatype-jsr310 | 2.9.4, 2.9.5, 2.9.6, 2.9.7, 2.9.8, 2.9.9, 2.9.10, 2.10.2, 2.10.5, 2.11.0, 2.11.1, 2.11.2, 2.11.3, 2.11.4, 2.12.1, 2.12.5, 2.12.6, 2.13.1, 2.13.2, 2.13.4, 2.14.3, 2.15.3, 2.15.4, 2.16.2, 2.17.2, 2.17.3, 2.18.5, 2.19.0, 2.19.2, 2.19.4 |
| jackson-datatype-jsr353 | 2.15.4, 2.16.2 |
| jackson-datatype-pcollections | 2.9.8, 2.10.0, 2.13.1, 2.15.4, 2.16.2 |
</template>

<template #JAX_RS>

| Module | Version |
|---|---|
| jackson-jakarta-rs-base | 2.13.4, 2.15.4, 2.16.2 |
| jackson-jakarta-rs-cbor-provider | 2.13.4, 2.15.4, 2.16.2 |
| jackson-jakarta-rs-json-provider | 2.13.4, 2.15.4, 2.16.2 |
| jackson-jakarta-rs-providers | 2.13.4, 2.15.4, 2.16.2 |
| jackson-jakarta-rs-smile-provider | 2.13.4, 2.15.4, 2.16.2 |
| jackson-jakarta-rs-xml-provider | 2.13.4, 2.15.4, 2.16.2 |
| jackson-jakarta-rs-yaml-provider | 2.13.4, 2.15.4, 2.16.2 |
| jackson-jaxrs-base | 2.2.1, 2.4.1, 2.4.5, 2.4.6, 2.5.1, 2.5.4, 2.6.4, 2.7.8, 2.8.4, 2.9.4, 2.9.8, 2.9.9, 2.9.10, 2.10.3, 2.10.5, 2.11.1, 2.11.3, 2.11.4, 2.12.3, 2.12.6, 2.12.7, 2.13.0, 2.13.1, 2.13.2, 2.13.4, 2.13.5, 2.14.1, 2.14.3, 2.15.2, 2.15.4, 2.16.2, 2.17.0, 2.17.1, 2.19.0 |
| jackson-jaxrs-cbor-provider | 2.4.1, 2.4.5, 2.4.6, 2.5.1, 2.5.4, 2.6.4, 2.7.8, 2.8.4, 2.9.4, 2.9.8, 2.9.9, 2.9.10, 2.10.3, 2.10.5, 2.11.1, 2.11.3, 2.11.4, 2.12.3, 2.12.6, 2.12.7, 2.13.0, 2.13.1, 2.13.2, 2.13.4, 2.13.5, 2.14.1, 2.14.3, 2.15.2, 2.15.4, 2.16.2, 2.17.0, 2.17.1, 2.19.0 |
| jackson-jaxrs-json-provider | 2.2.1, 2.4.1, 2.4.5, 2.4.6, 2.5.1, 2.5.4, 2.6.4, 2.7.8, 2.8.4, 2.9.4, 2.9.8, 2.9.9, 2.9.10, 2.10.3, 2.10.5, 2.11.1, 2.11.3, 2.11.4, 2.12.3, 2.12.6, 2.12.7, 2.13.0, 2.13.1, 2.13.2, 2.13.4, 2.13.5, 2.14.1, 2.14.3, 2.15.2, 2.15.4, 2.16.2, 2.17.0, 2.17.1, 2.19.0 |
| jackson-jaxrs-providers | 2.2.1, 2.4.1, 2.4.5, 2.4.6, 2.5.1, 2.5.4, 2.6.4, 2.7.8, 2.8.4, 2.9.4, 2.9.8, 2.9.9, 2.9.10, 2.10.3, 2.10.5, 2.11.1, 2.11.3, 2.11.4, 2.12.3, 2.12.6, 2.12.7, 2.13.0, 2.13.1, 2.13.2, 2.13.4, 2.13.5, 2.14.1, 2.14.3, 2.15.2, 2.15.4, 2.16.2, 2.17.1, 2.19.0 |
| jackson-jaxrs-smile-provider | 2.2.1, 2.4.1, 2.4.5, 2.4.6, 2.5.1, 2.5.4, 2.6.4, 2.7.8, 2.8.4, 2.9.4, 2.9.8, 2.9.9, 2.9.10, 2.10.3, 2.10.5, 2.11.1, 2.11.3, 2.11.4, 2.12.3, 2.12.6, 2.12.7, 2.13.0, 2.13.1, 2.13.2, 2.13.4, 2.13.5, 2.14.1, 2.14.3, 2.15.2, 2.15.4, 2.16.2, 2.17.0, 2.17.1, 2.19.0 |
| jackson-jaxrs-xml-provider | 2.2.1, 2.4.1, 2.4.5, 2.4.6, 2.5.1, 2.5.4, 2.6.4, 2.7.8, 2.8.4, 2.9.4, 2.9.8, 2.9.9, 2.9.10, 2.10.3, 2.10.5, 2.11.1, 2.11.3, 2.11.4, 2.12.3, 2.12.6, 2.12.7, 2.13.0, 2.13.1, 2.13.2, 2.13.4, 2.13.5, 2.14.1, 2.14.3, 2.15.2, 2.15.4, 2.16.2, 2.17.0, 2.17.1, 2.19.0 |
| jackson-jaxrs-yaml-provider | 2.6.4, 2.7.8, 2.8.4, 2.9.4, 2.9.8, 2.9.9, 2.9.10, 2.10.3, 2.10.5, 2.11.1, 2.11.3, 2.11.4, 2.12.3, 2.12.6, 2.12.7, 2.13.0, 2.13.1, 2.13.2, 2.13.4, 2.13.5, 2.14.1, 2.14.3, 2.15.2, 2.15.4, 2.16.2, 2.17.0, 2.17.1, 2.19.0 |
</template>

<template #Modules>

| Module | Version |
|---|---|
| jackson-databind-nullable | 0.2.6 |
| jackson-jq | 0.0.8 |
| jackson-module-afterburner | 2.7.9, 2.8.11, 2.9.5, 2.9.6, 2.9.8, 2.9.9, 2.9.10, 2.10.1, 2.10.5, 2.11.1, 2.11.2, 2.11.3, 2.13.1, 2.13.2, 2.13.4, 2.14.3, 2.15.3, 2.15.4, 2.16.2, 2.17.0, 2.17.1, 2.19.0, 2.19.2 |
| jackson-module-blackbird | 2.13.1, 2.13.2, 2.13.4, 2.14.3, 2.15.3, 2.15.4, 2.16.2, 2.17.0, 2.17.1, 2.19.0, 2.19.2 |
| jackson-module-guice | 2.7.9, 2.8.11, 2.9.5, 2.9.6, 2.9.8, 2.9.9, 2.9.10, 2.10.1, 2.10.5, 2.11.1, 2.11.2, 2.11.3, 2.13.1, 2.13.2, 2.13.4, 2.14.3, 2.15.3, 2.15.4, 2.16.2, 2.17.0, 2.17.1, 2.19.0, 2.19.2 |
| jackson-module-jakarta-xmlbind-annotations | 2.13.1, 2.13.2, 2.13.4, 2.14.3, 2.15.3, 2.15.4, 2.16.2, 2.17.0, 2.17.1, 2.19.0, 2.19.2 |
| jackson-module-jaxb-annotations | 2.2.1, 2.4.1, 2.4.5, 2.4.6, 2.5.1, 2.5.4, 2.6.3, 2.6.4, 2.7.8, 2.8.4, 2.8.10, 2.9.5, 2.9.6, 2.9.8, 2.9.9, 2.9.10, 2.10.1, 2.10.5, 2.11.1, 2.11.2, 2.11.3, 2.13.1, 2.13.2, 2.13.4, 2.14.3, 2.15.3, 2.15.4, 2.16.2, 2.17.0, 2.17.1, 2.19.0, 2.19.2 |
| jackson-module-jsonSchema | 2.4.1, 2.8.4, 2.9.10, 2.12.3 |
| jackson-module-kotlin | 2.15.4, 2.16.2, 2.18.2, 2.19.2 |
| jackson-module-mrbean | 2.7.9, 2.8.11, 2.9.5, 2.9.6, 2.9.8, 2.9.9, 2.9.10, 2.10.1, 2.10.5, 2.11.1, 2.11.2, 2.11.3, 2.13.1, 2.13.2, 2.13.4, 2.14.3, 2.15.3, 2.15.4, 2.16.2, 2.17.0, 2.17.1, 2.19.0, 2.19.2 |
| jackson-module-no-ctor-deser | 2.13.1, 2.13.2, 2.13.4, 2.14.3, 2.15.3, 2.15.4, 2.16.2, 2.17.0, 2.17.1, 2.19.0, 2.19.2 |
| jackson-module-osgi | 2.7.9, 2.8.11, 2.9.5, 2.9.6, 2.9.8, 2.9.9, 2.9.10, 2.10.1, 2.10.5, 2.11.1, 2.11.2, 2.11.3, 2.13.1, 2.13.2, 2.13.4, 2.14.3, 2.15.3, 2.15.4, 2.16.2, 2.17.0, 2.17.1, 2.19.0, 2.19.2 |
| jackson-module-parameter-names | 2.9.4, 2.9.5, 2.9.6, 2.9.7, 2.9.8, 2.9.9, 2.9.10, 2.10.2, 2.10.5, 2.11.0, 2.11.1, 2.11.2, 2.11.3, 2.11.4, 2.12.1, 2.12.5, 2.12.6, 2.13.1, 2.13.2, 2.13.4, 2.14.3, 2.15.3, 2.15.4, 2.16.2, 2.17.2, 2.17.3, 2.18.5, 2.19.0, 2.19.2, 2.19.4 |
| jackson-module-paranamer | 2.6.5, 2.7.9, 2.8.11, 2.9.5, 2.9.6, 2.9.8, 2.9.9, 2.9.10, 2.10.1, 2.10.5, 2.11.1, 2.11.2, 2.11.3, 2.13.1, 2.13.2, 2.13.4, 2.14.3, 2.15.3, 2.15.4, 2.16.2, 2.17.0, 2.17.1, 2.19.0, 2.19.2 |
| jackson-module-android-record | 2.16.2, 2.17.0, 2.19.0, 2.19.2 |
| jackson-module-guice7 | 2.16.2, 2.17.0, 2.19.0, 2.19.2 |
</template>

<template #Jackson_jr>

| Module | Version |
|---|---|
| jackson-jr-all | 2.7.5, 2.9.5, 2.10.0, 2.11.2, 2.12.6, 2.13.2, 2.16.2, 2.17.0, 2.17.3, 2.19.2 |
| jackson-jr-objects | 2.7.5, 2.9.5, 2.10.0, 2.11.2, 2.12.6, 2.13.2, 2.16.2, 2.17.0, 2.17.3, 2.19.2 |
| jackson-jr-retrofit2 | 2.7.5, 2.9.5, 2.10.0, 2.11.2, 2.12.6, 2.13.2, 2.16.2, 2.17.0, 2.17.3, 2.19.2 |
| jackson-jr-stree | 2.7.5, 2.9.5, 2.10.0, 2.11.2, 2.12.6, 2.13.2, 2.16.2, 2.17.0, 2.17.3, 2.19.2 |
| jackson-jr-annotation-support | 2.12.6, 2.13.2, 2.16.2, 2.17.0, 2.17.3, 2.19.2 |
| jackson-jr-extension-javatime | 2.17.0, 2.17.3, 2.19.2 |
</template>

<template #Jackson_1>

| Module | Version |
|---|---|
| jackson-core-asl | 1.4.0, 1.5.5, 1.7.1, 1.7.3, 1.7.4, 1.7.5, 1.8.3, 1.8.8, 1.9.2, 1.9.3, 1.9.5, 1.9.7, 1.9.11, 1.9.12, 1.9.13 |
| jackson-core-lgpl | 1.4.0, 1.5.5, 1.7.1, 1.7.3, 1.7.4, 1.7.5, 1.8.3, 1.8.8, 1.9.2, 1.9.3, 1.9.5, 1.9.7, 1.9.11, 1.9.12, 1.9.13 |
| jackson-jaxrs | 1.4.0, 1.5.5, 1.7.1, 1.7.3, 1.7.4, 1.7.5, 1.8.3, 1.8.8, 1.9.2, 1.9.3, 1.9.5, 1.9.7, 1.9.11, 1.9.12, 1.9.13 |
| jackson-mapper-asl | 1.4.0, 1.5.5, 1.7.1, 1.7.3, 1.7.4, 1.7.5, 1.8.3, 1.8.8, 1.9.2, 1.9.3, 1.9.5, 1.9.7, 1.9.11, 1.9.12, 1.9.13 |
| jackson-mapper-lgpl | 1.4.0, 1.5.5, 1.7.1, 1.7.3, 1.7.4, 1.7.5, 1.8.3, 1.8.8, 1.9.2, 1.9.3, 1.9.5, 1.9.7, 1.9.11, 1.9.12, 1.9.13 |
| jackson-mrbean | 1.7.1, 1.7.3, 1.7.4, 1.7.5, 1.8.3, 1.8.8, 1.9.2, 1.9.3, 1.9.5, 1.9.7, 1.9.11, 1.9.12, 1.9.13 |
| jackson-smile | 1.7.1, 1.7.3, 1.7.4, 1.7.5, 1.8.3, 1.8.8, 1.9.2, 1.9.3, 1.9.5, 1.9.7, 1.9.11, 1.9.12, 1.9.13 |
| jackson-xc | 1.4.0, 1.5.5, 1.7.1, 1.7.3, 1.7.4, 1.7.5, 1.8.3, 1.8.8, 1.9.2, 1.9.3, 1.9.5, 1.9.7, 1.9.11, 1.9.12, 1.9.13 |
</template>

</TableTabs>

## Installation

<ELSPrerequisites>

* **Maven** or **Gradle** build tool installed
* Nexus repository access credentials (username and password) — contact [sales@tuxcare.com](mailto:sales@tuxcare.com) 
* To browse available artifacts, visit TuxCare [Nexus](https://nexus.repo.tuxcare.com/#browse/browse:els_java) and click Sign in in the top right corner. You may need to refresh the page after logging in.

</ELSPrerequisites>

:::tip
Optionally, you can consume ELS through your own repository manager instead of connecting to TuxCare directly. See [Consuming ELS through your own repository manager](/els-for-libraries/managing-els-repository/#consuming-els-through-your-own-repository-manager).
:::

<ELSSteps>

1. **Navigate to the build tool directory**
   * Windows
   ```text
   Maven: C:\Users\{username}\.m2
   Gradle: C:\Users\{username}\.gradle
   ```
   * macOS
   ```text
   Maven: /Users/{username}/.m2
   Gradle: /Users/{username}/.gradle
   ```
   * Linux
   ```text
   Maven: /home/{username}/.m2
   Gradle: /home/{username}/.gradle
   ```

2. **Configure credentials**

   :::tip
   For Maven, you may choose any valid `<id>` value instead of `tuxcare-registry`, but use the same value in both `settings.xml` and `pom.xml`.
   :::

   <CodeTabs :tabs="[
     { title: 'Maven (~/.m2/settings.xml)', content: mavencreds },
     { title: 'Gradle (~/.gradle/gradle.properties)', content: gradlecreds }
   ]" />

   Replace `USERNAME` and `PASSWORD` with your TuxCare credentials (see [Prerequisites](#prerequisites) above).

3. **Add the TuxCare repository**

   Add the TuxCare Jackson repository and plugins to your build configuration.

   <CodeTabs :tabs="[
     { title: 'Maven (pom.xml)', content: mavenrepo },
     { title: 'Gradle (build.gradle)', content: gradlerepo }
   ]" />

   * To fully switch from the official Jackson repository, replace it with the TuxCare repository.
   * To keep both, add TuxCare after the official one.

   :::tip
   Example **[Maven](https://github.com/cloudlinux/securechain-java/tree/main/examples/maven)** and **[Gradle](https://github.com/cloudlinux/securechain-java/tree/main/examples/gradle)** projects are available on GitHub. Before running the examples, set the required environment variables.
   :::

4. **Update dependencies**

   Replace Jackson dependencies with TuxCare-maintained versions. You can find artifact versions on [Nexus](https://nexus.repo.tuxcare.com/#browse/browse:els_java) — sign in with your TuxCare credentials.

   <CodeTabs :tabs="[
     { title: 'Maven (pom.xml)', content: mavendeps },
     { title: 'Gradle (build.gradle)', content: gradledeps }
   ]" />

5. **Verify and build**

   Verify the setup:

   <CodeTabs :tabs="[
     { title: 'Maven', content: `mvn dependency:tree -Dverbose` },
     { title: 'Gradle', content: `./gradlew dependencies --configuration runtimeClasspath` }
   ]" />

   Build the project:

   <CodeTabs :tabs="[
     { title: 'Maven', content: `mvn clean install` },
     { title: 'Gradle', content: `./gradlew build` }
   ]" />

   The build tool identifies and resolves dependencies from the TuxCare ELS for Jackson repository.

</ELSSteps>


## What's Next?

<WhatsNext hide-title>

* ![](/images/eye.webp) [CVE Tracker](https://tuxcare.com/cve-tracker/?product=Jackson) — Track vulnerability fixes and updates
* ![](/images/shield.webp) [Available fixes](https://tuxcare.com/cve-tracker/fixes?product=Jackson) — Patched versions and changelogs
* ![](/images/clipboard-notes.webp) [Supported components](https://tuxcare.com/cve-tracker/technologies/?q=Jackson&ecosystem=java) — Full list of product parts covered by ELS
* ![](/images/shield-alert.webp) [VEX feed](https://security.tuxcare.com/vex/cyclonedx/els_lang_java/org.codehaus.jackson/) — Vulnerability Exploitability eXchange feed

</WhatsNext>

## Related Pages

<RelatedPages>

* ![](/images/wrench.webp) [Managing the ELS Repository](/els-for-libraries/managing-els-repository/#java) — Update a Maven or Gradle version, and get source JARs
* ![](/images/shield.webp) [Machine-Readable Security Data](/els-for-libraries/machine-readable-security-data/) — SBOM, VEX and GPG signature verification
* ![](/images/book-alt.webp) [ELS for Language Ecosystems](/els-for-libraries/) — Every ecosystem, package and version covered by ELS

</RelatedPages>

<script setup>
const mavencreds =
`<?xml version="1.0" encoding="UTF-8"?>
<settings xmlns="http://maven.apache.org/SETTINGS/1.1.0">
  <servers>
    <server>
      <id>tuxcare-registry</id>
      <username>USERNAME</username>
      <password>PASSWORD</password>
    </server>
  </servers>
</settings>`

const gradlecreds =
`tuxcare_registry_url=https://nexus.repo.tuxcare.com/repository/els_java/
tuxcare_registry_user=USERNAME
tuxcare_registry_password=PASSWORD`

const mavenrepo =
`<repositories>
  <repository>
    <id>tuxcare-registry</id>
    <url>https://nexus.repo.tuxcare.com/repository/els_java/</url>
  </repository>
</repositories>`

const gradlerepo =
`repositories {
  maven {
    url = uri(providers.gradleProperty("tuxcare_registry_url").get())
    credentials {
      username = providers.gradleProperty("tuxcare_registry_user").get()
      password = providers.gradleProperty("tuxcare_registry_password").get()
    }
    authentication { basic(BasicAuthentication) }
  }
  mavenCentral()
}`

const mavendeps =
`<dependencies>
    <dependency>
        <groupId>org.codehaus.jackson</groupId>
        <artifactId>jackson-mapper-asl</artifactId>
        <version>1.9.13-tuxcare.1</version>
    </dependency>
</dependencies>`

const gradledeps =
`dependencies {
  implementation("org.codehaus.jackson:jackson-mapper-asl:1.9.13-tuxcare.1")
}`
</script>
