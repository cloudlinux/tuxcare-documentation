# Node.js

Endless Lifecycle Support (ELS) for Node.js from TuxCare provides security fixes for Node.js versions that have reached their end-of-life. With ELS, you can continue running your server vulnerability-free.

## About ALT-Node.js

alt-nodejs is a component provided by TuxCare designed for managing Node.js versions on servers and enabling users to run multiple Node.js versions simultaneously.

Here are the key features and characteristics of alt-nodejs:

* **Multiple Node.js Versions** - alt-nodejs allows the installation and usage of various Node.js versions on a single server. This enables users to select the Node.js version that best suits their applications.

* **User Segmentation** - alt-nodejs allows administrators to provide different Node.js versions for different users or applications. Each user can choose the Node.js version that suits their project.

* **Enhanced Compatibility** - alt-nodejs ensures maximum compatibility with various Node.js applications and frameworks. This includes optimizations and changes to make it compatible with a wide range of Node.js applications.

* **Updates and Support** - TuxCare provides regular updates for alt-nodejs, including bug fixes, performance improvements, and updates for new Node.js versions. This helps ensure the security and currency of Node.js usage.

* **Bundled Components** - each alt-nodejs build carries its own copies of V8, libuv, npm and other third-party components, and ELS security fixes cover them as well as Node.js itself. See [Bundled Components](#bundled-components) for the full list.

* **Easy Version Switching** - alt-nodejs allows switching between versions; users can manage which Node.js version is active in their environment.

alt-nodejs provides a more flexible and convenient environment for working with different Node.js versions on a single server, which is particularly useful in development and production environments where multiple applications have varying requirements for Node.js versions.

## Supported OS and Node.js versions

<TableTabs>

  <template #Active_Support>

| Operating Systems                                                       | Package Type | OS Version | Node.js versions                           |
| :---------------------------------------------------------------------: | :----------: | :--------: | :----------------------------------------: |
| EL 6 (CentOS, CloudLinux, Oracle Linux, etc.)                           | RPM          | 6.x        | 12, 14                                     |
| EL 7 (CentOS, CloudLinux, Oracle Linux, etc.)                           | RPM          | 7.x        | 10, 12, 14, 16, 18, 19, 20                 |
| EL 8 (AlmaLinux, CentOS, CentOS Stream, CloudLinux, Oracle Linux, etc.) | RPM          | 8.x        | 10, 12, 14, 16, 17, 18, 19, 20, 22, 24, 26 |
| EL 9 (AlmaLinux, CentOS Stream, CloudLinux, Oracle Linux, etc.)         | RPM          | 9.x        | 10, 12, 14, 16, 18, 19, 20, 22, 24, 26     |
| EL 10 (AlmaLinux, CloudLinux, Oracle Linux, etc.)                       | RPM          | 10.x       | 10, 12, 14, 16, 18, 19, 20, 22, 24, 26     |
| Ubuntu                                                                  | DEB          | 18.04      | 12, 14, 16, 18, 20                         |
| Ubuntu                                                                  | DEB          | 20.04      | 12, 14, 16, 18, 20, 22                     |
| Ubuntu                                                                  | DEB          | 22.04      | 12, 14, 16, 18, 20, 22, 24                 |
| Ubuntu                                                                  | DEB          | 24.04      | 12, 14, 16, 18, 20, 22, 24, 26             |
| Ubuntu                                                                  | DEB          | 26.04      | 22, 24, 26                                 |
| Debian                                                                  | DEB          | 10         | 12, 14, 16, 18, 20                         |
| Debian                                                                  | DEB          | 11         | 12, 14, 16, 18, 20, 22                     |
| Debian                                                                  | DEB          | 12         | 12, 14, 16, 18, 20, 22, 23, 24             |
| Debian                                                                  | DEB          | 13         | 12, 14, 16, 18, 20, 22, 23, 24, 26         |
| Alpine Linux                                                            | APK          | 3.23       | 14, 16, 18, 20, 23                         |
| Alpine Linux                                                            | APK          | 3.24       | 14, 16, 18, 23                             |

**Supported architectures:**

* x86_64 — all supported OSes
* aarch64/arm64 — Debian 12 and 13, Alpine Linux 3.23 and later

<ContactSales text="Other versions and architectures available upon request. Contact sales@tuxcare.com for more information." />

  </template>

  <template #End_Of_Life>

TuxCare provides additional security support for Node.js versions after the end of support from the vendor.

*EOL — end of life, SST — security support time*

| Version |  Released  | EOL by vendor | SST by vendor (years) | EOL by TuxCare | SST by TuxCare after vendor's EOL (years) |
|:-------:|:----------:|:-------------:|:---------------------:|:--------------:|:----------------------------------------:|
|   12    | 23.04.2019 |  30.04.2022   |          3.0          |                |                                          |
|   14    | 21.04.2020 |  30.04.2023   |          3.0          |                |                                          |
|   16    | 20.04.2021 |  11.09.2023   |          2.3          |                |                                          |
|   18    | 19.04.2022 |  30.04.2025   |          3.0          |                |                                          |
|   20    | 18.04.2023 |  30.04.2026   |          3.0          |                |                                          |

  </template>

</TableTabs>

## Bundled Components

A dash in the Version column means the source tree records no upstream version for that component.

<TableTabs>

  <template #Node.js_10>

| Component | Version | Path in the source tree |
| --- | --- | --- |
| acorn | 5.7.2 | `deps/acorn` |
| brotli | 1.0.7 | `deps/brotli` |
| c-ares | 1.15.0 | `deps/cares` |
| http_parser | 2.9.4 | `deps/http_parser` |
| libuv | 1.34.2 | `deps/uv` |
| nghttp2 | 1.41.0 | `deps/nghttp2` |
| node-inspect | 1.11.5 | `deps/node-inspect` |
| npm | 6.14.12 | `deps/npm` |
| v8 | 6.8.275.32 | `deps/v8` |
| v8-inspector_protocol | — | `deps/v8/third_party/inspector_protocol` |
| zlib<sup>1</sup> | 1.2.11 | `deps/zlib` |

<sup>1</sup> Only on EL 7.

  </template>

  <template #Node.js_12>

| Component | Version | Path in the source tree |
| --- | --- | --- |
| acorn | 7.1.1 | `deps/acorn/acorn` |
| acorn-class-fields | 0.3.1 | `deps/acorn-plugins/acorn-class-fields` |
| acorn-numeric-separator | 0.3.0 | `deps/acorn-plugins/acorn-numeric-separator` |
| acorn-private-class-elements | 0.2.0 | `deps/acorn-plugins/acorn-private-class-elements` |
| acorn-private-methods | 0.3.0 | `deps/acorn-plugins/acorn-private-methods` |
| acorn-static-class-features | 0.2.0 | `deps/acorn-plugins/acorn-static-class-features` |
| acorn-walk | 7.1.1 | `deps/acorn/acorn-walk` |
| brotli | 1.0.9 | `deps/brotli` |
| c-ares | 1.18.1 | `deps/cares` |
| cjs-module-lexer | 1.2.2 | `deps/cjs-module-lexer` |
| HdrHistogram_c | — | `deps/histogram` |
| http_parser | 2.9.4 | `deps/http_parser` |
| libuv | 1.40.0 | `deps/uv` |
| llhttp | 2.1.6 | `deps/llhttp` |
| nghttp2 | 1.41.0 | `deps/nghttp2` |
| node-gyp<sup>1</sup> | 5.1.0 | `deps/npm/node_modules/node-gyp` |
| node-inspect | 2.0.0 | `deps/node-inspect` |
| npm | 6.14.16 | `deps/npm` |
| siphash | — | `deps/v8/src/third_party/siphash` |
| uvwasi | 0.0.11 | `deps/uvwasi` |
| v8 | 7.8.279.23 | `deps/v8` |
| v8-inspector_protocol | — | `deps/v8/third_party/inspector_protocol` |
| zlib<sup>2</sup> | 1.2.11 | `deps/zlib` |

<sup>1</sup> Only on Debian and Ubuntu.

<sup>2</sup> Only on EL 6 and 7.

  </template>

  <template #Node.js_14>

| Component | Version | Path in the source tree |
| --- | --- | --- |
| acorn | 8.4.1 | `deps/acorn/acorn` |
| acorn-walk | 8.1.0 | `deps/acorn/acorn-walk` |
| brotli | 1.0.9 | `deps/brotli` |
| c-ares | 1.18.1 | `deps/cares` |
| cjs-module-lexer | 1.2.2 | `deps/cjs-module-lexer` |
| corepack | 0.15.1 | `deps/corepack` |
| HdrHistogram_c | — | `deps/histogram` |
| libuv | 1.42.0 | `deps/uv` |
| llhttp | 2.1.6 | `deps/llhttp` |
| nghttp2 | 1.42.0 | `deps/nghttp2` |
| node-gyp<sup>1</sup> | 5.1.1 | `deps/npm/node_modules/node-gyp` |
| npm | 6.14.18 | `deps/npm` |
| siphash | — | `deps/v8/src/third_party/siphash` |
| uvwasi | 0.0.11 | `deps/uvwasi` |
| v8 | 8.4.371.23 | `deps/v8` |
| v8-inspector_protocol | — | `deps/v8/third_party/inspector_protocol` |
| v8-zlib | 1.2.11 | `deps/v8/third_party/zlib` |
| zlib<sup>2</sup> | 1.2.11 | `deps/zlib` |

<sup>1</sup> Only on Debian and Ubuntu.

<sup>2</sup> Only on EL 6 and 7.

  </template>

  <template #Node.js_16>

| Component | Version | Path in the source tree |
| --- | --- | --- |
| acorn | 8.8.0 | `deps/acorn/acorn` |
| acorn-walk | 8.2.0 | `deps/acorn/acorn-walk` |
| base64 | 0.4.0 | `deps/base64` |
| brotli | 1.0.9 | `deps/brotli` |
| c-ares | 1.19.1 | `deps/cares` |
| cjs-module-lexer | 1.2.2 | `deps/cjs-module-lexer` |
| corepack | 0.17.0 | `deps/corepack` |
| HdrHistogram_c | — | `deps/histogram` |
| icu<sup>1</sup> | 71.1 | `deps/icu-small` |
| libuv | 1.43.0 | `deps/uv` |
| llhttp | 6.1.1 | `deps/llhttp` |
| nghttp2 | 1.47.0 | `deps/nghttp2` |
| node-gyp<sup>2</sup> | 9.1.0 | `deps/npm/node_modules/node-gyp` |
| npm | 8.19.4 | `deps/npm` |
| siphash | — | `deps/v8/src/third_party/siphash` |
| undici | 5.20.0 | `deps/undici` |
| uvwasi | 0.0.13 | `deps/uvwasi` |
| v8 | 9.4.146.26 | `deps/v8` |
| v8-inspector_protocol | — | `deps/v8/third_party/inspector_protocol` |
| v8-zlib | 1.2.11 | `deps/v8/third_party/zlib` |
| zlib<sup>3</sup> | 1.2.11 | `deps/zlib` |

<sup>1</sup> Only on EL and Alpine Linux.

<sup>2</sup> Only on Debian and Ubuntu.

<sup>3</sup> Only on EL 7.

  </template>

  <template #Node.js_17>

| Component | Version | Path in the source tree |
| --- | --- | --- |
| acorn | 8.6.0 | `deps/acorn/acorn` |
| acorn-walk | 8.2.0 | `deps/acorn/acorn-walk` |
| brotli | 1.0.9 | `deps/brotli` |
| c-ares | 1.18.1 | `deps/cares` |
| cjs-module-lexer | 1.2.2 | `deps/cjs-module-lexer` |
| corepack | 0.10.0 | `deps/corepack` |
| HdrHistogram_c | — | `deps/histogram` |
| icu | 70.1 | `deps/icu-small` |
| libuv | 1.43.0 | `deps/uv` |
| llhttp | 6.1.1 | `deps/llhttp` |
| nghttp2 | 1.47.0 | `deps/nghttp2` |
| npm | 8.11.0 | `deps/npm` |
| siphash | — | `deps/v8/src/third_party/siphash` |
| undici | 4.16.0 | `deps/undici` |
| uvwasi | 0.0.12 | `deps/uvwasi` |
| v8 | 9.6.180.15 | `deps/v8` |
| v8-inspector_protocol | — | `deps/v8/third_party/inspector_protocol` |
| v8-zlib | 1.2.11 | `deps/v8/third_party/zlib` |

  </template>

  <template #Node.js_18>

| Component | Version | Path in the source tree |
| --- | --- | --- |
| acorn | 8.14.0 | `deps/acorn/acorn` |
| acorn-walk | 8.3.4 | `deps/acorn/acorn-walk` |
| ada | 2.8.0 | `deps/ada` |
| base64 | 0.5.2 | `deps/base64` |
| brotli | 1.1.0 | `deps/brotli` |
| c-ares | 1.29.0 | `deps/cares` |
| cjs-module-lexer | 1.2.2 | `deps/cjs-module-lexer` |
| corepack | 0.32.0 | `deps/corepack` |
| HdrHistogram_c | 0.11.8 | `deps/histogram` |
| icu<sup>1</sup> | 74.2 | `deps/icu-small` |
| libuv | 1.44.2 | `deps/uv` |
| llhttp | 6.1.1 | `deps/llhttp` |
| minimatch | 9.0.3 | `deps/minimatch` |
| nghttp2 | 1.61.0 | `deps/nghttp2` |
| node-gyp<sup>2</sup> | 10.1.0 | `deps/npm/node_modules/node-gyp` |
| npm | 10.8.2 | `deps/npm` |
| postject | — | `deps/postject` |
| simdutf | 5.6.4 | `deps/simdutf` |
| siphash | — | `deps/v8/src/third_party/siphash` |
| undici | 5.29.0 | `deps/undici` |
| uvwasi | 0.0.19 | `deps/uvwasi` |
| v8 | 10.2.154.26 | `deps/v8` |
| v8-inspector_protocol | — | `deps/v8/third_party/inspector_protocol` |
| v8-zlib | 1.2.11 | `deps/v8/third_party/zlib` |
| zlib<sup>3</sup> | 1.3.0.1-motley | `deps/zlib` |

<sup>1</sup> Only on EL and Alpine Linux.

<sup>2</sup> Only on Debian and Ubuntu.

<sup>3</sup> Only on EL 7.

  </template>

  <template #Node.js_19>

| Component | Version | Path in the source tree |
| --- | --- | --- |
| acorn | 8.8.2 | `deps/acorn/acorn` |
| acorn-walk | 8.2.0 | `deps/acorn/acorn-walk` |
| ada | 1.0.4 | `deps/ada` |
| base64 | 0.5.0 | `deps/base64` |
| brotli | 1.0.9 | `deps/brotli` |
| c-ares | 1.19.0 | `deps/cares` |
| cjs-module-lexer | 1.2.2 | `deps/cjs-module-lexer` |
| corepack | 0.17.1 | `deps/corepack` |
| HdrHistogram_c | — | `deps/histogram` |
| icu | 72.1 | `deps/icu-small` |
| libuv | 1.44.2 | `deps/uv` |
| llhttp | 8.1.2 | `deps/llhttp` |
| nghttp2 | 1.52.0 | `deps/nghttp2` |
| npm | 9.6.3 | `deps/npm` |
| postject | — | `deps/postject` |
| simdutf | 3.2.3 | `deps/simdutf` |
| siphash | — | `deps/v8/src/third_party/siphash` |
| undici | 5.21.0 | `deps/undici` |
| uvwasi | 0.0.16 | `deps/uvwasi` |
| v8 | 10.8.168.25 | `deps/v8` |
| v8-inspector_protocol | — | `deps/v8/third_party/inspector_protocol` |
| v8-zlib | 1.2.12.1-motley | `deps/v8/third_party/zlib` |
| zlib<sup>1</sup> | 1.2.13 | `deps/zlib` |

<sup>1</sup> Only on EL 7.

  </template>

  <template #Node.js_20>

| Component | Version | Path in the source tree |
| --- | --- | --- |
| acorn | 8.16.0 | `deps/acorn/acorn` |
| acorn-walk | 8.3.5 | `deps/acorn/acorn-walk` |
| ada | 2.9.2 | `deps/ada` |
| brotli | 1.1.0 | `deps/brotli` |
| c-ares | 1.34.6 | `deps/cares` |
| cjs-module-lexer | 2.2.0 | `deps/cjs-module-lexer` |
| corepack | 0.34.6 | `deps/corepack` |
| HdrHistogram_c | 0.11.9 | `deps/histogram` |
| icu<sup>1</sup> | 78.2 | `deps/icu-small` |
| libuv | 1.46.0 | `deps/uv` |
| llhttp | 9.3.1 | `deps/llhttp` |
| minimatch | 10.2.2 | `deps/minimatch` |
| nghttp2 | 1.61.0 | `deps/nghttp2` |
| node-gyp<sup>2</sup> | 10.1.0 | `deps/npm/node_modules/node-gyp` |
| npm | 10.8.2 | `deps/npm` |
| postject | — | `deps/postject` |
| simdutf | 6.4.2 | `deps/simdutf` |
| siphash | — | `deps/v8/src/third_party/siphash` |
| undici | 6.24.1 | `deps/undici` |
| uvwasi | 0.0.23 | `deps/uvwasi` |
| v8 | 11.3.244.8 | `deps/v8` |
| v8-inspector_protocol | — | `deps/v8/third_party/inspector_protocol` |
| v8-rapidhash | — | `deps/v8/third_party/rapidhash-v8` |
| v8-zlib | 1.2.13 | `deps/v8/third_party/zlib` |
| zlib<sup>3</sup> | 1.3.1 | `deps/zlib` |

<sup>1</sup> Only on EL and Alpine Linux.

<sup>2</sup> Only on Debian and Ubuntu.

<sup>3</sup> Only on EL 7.

  </template>

  <template #Node.js_22>

| Component | Version | Path in the source tree |
| --- | --- | --- |
| acorn | 8.16.0 | `deps/acorn/acorn` |
| acorn-walk | 8.3.5 | `deps/acorn/acorn-walk` |
| ada | 2.9.2 | `deps/ada` |
| amaro | 1.1.8 | `deps/amaro` |
| brotli | 1.1.0 | `deps/brotli` |
| c-ares | 1.34.9 | `deps/cares` |
| cjs-module-lexer | 2.2.0 | `deps/cjs-module-lexer` |
| corepack | 0.36.0 | `deps/corepack` |
| HdrHistogram_c | 0.11.9 | `deps/histogram` |
| icu<sup>1</sup> | 78.3 | `deps/icu-small` |
| inspector_protocol | — | `deps/inspector_protocol` |
| libuv | 1.51.0 | `deps/uv` |
| llhttp | 9.4.4 | `deps/llhttp` |
| minimatch | 10.2.4 | `deps/minimatch` |
| nbytes | 0.1.3 | `deps/nbytes` |
| ncrypto | 0.0.1 | `deps/ncrypto` |
| nghttp2 | 1.69.0 | `deps/nghttp2` |
| node-gyp<sup>2</sup> | 11.5.0 | `deps/npm/node_modules/node-gyp` |
| npm | 10.9.9 | `deps/npm` |
| postject | — | `deps/postject` |
| simdjson | 4.5.0 | `deps/simdjson` |
| simdutf | 6.4.2 | `deps/simdutf` |
| siphash | — | `deps/v8/src/third_party/siphash` |
| sqlite | 3.54.1 | `deps/sqlite` |
| undici | 6.29.1 | `deps/undici` |
| utf8-decoder | — | `deps/v8/src/third_party/utf8-decoder` |
| uvwasi | 0.0.23 | `deps/uvwasi` |
| v8 | 12.4.254.21 | `deps/v8` |
| v8-abseil-cpp | — | `deps/v8/third_party/abseil-cpp` |
| v8-fp16 | — | `deps/v8/third_party/fp16` |
| v8-inspector_protocol | — | `deps/v8/third_party/inspector_protocol` |
| v8-rapidhash | — | `deps/v8/third_party/rapidhash-v8` |
| v8-zlib | 1.3.0.1 | `deps/v8/third_party/zlib` |
| zstd | 1.5.7 | `deps/zstd` |

<sup>1</sup> Only on EL.

<sup>2</sup> Only on Debian and Ubuntu.

  </template>

  <template #Node.js_23>

| Component | Version | Path in the source tree |
| --- | --- | --- |
| acorn | 8.14.1 | `deps/acorn/acorn` |
| acorn-walk | 8.3.4 | `deps/acorn/acorn-walk` |
| ada | 3.2.1 | `deps/ada` |
| amaro | 0.4.1 | `deps/amaro` |
| brotli | 1.1.0 | `deps/brotli` |
| c-ares | 1.34.5 | `deps/cares` |
| cjs-module-lexer | 2.1.0 | `deps/cjs-module-lexer` |
| corepack | 0.32.0 | `deps/corepack` |
| HdrHistogram_c | 0.11.8 | `deps/histogram` |
| icu<sup>1</sup> | 76.1 | `deps/icu-small` |
| inspector_protocol | — | `deps/inspector_protocol` |
| libuv | 1.50.0 | `deps/uv` |
| llhttp | 9.2.1 | `deps/llhttp` |
| minimatch | 10.0.1 | `deps/minimatch` |
| nbytes | 0.1.1 | `deps/nbytes` |
| ncrypto | 0.0.1 | `deps/ncrypto` |
| nghttp2 | 1.64.0 | `deps/nghttp2` |
| node-gyp<sup>2</sup> | 11.0.0 | `deps/npm/node_modules/node-gyp` |
| npm | 10.9.2 | `deps/npm` |
| postject | — | `deps/postject` |
| simdjson | 3.12.2 | `deps/simdjson` |
| simdutf | 6.0.3 | `deps/simdutf` |
| siphash | — | `deps/v8/src/third_party/siphash` |
| sqlite | 3.49.1 | `deps/sqlite` |
| undici | 6.21.2 | `deps/undici` |
| utf8-decoder | — | `deps/v8/src/third_party/utf8-decoder` |
| uvwasi | 0.0.21 | `deps/uvwasi` |
| v8 | 12.9.202.28 | `deps/v8` |
| v8-abseil-cpp | — | `deps/v8/third_party/abseil-cpp` |
| v8-fp16 | — | `deps/v8/third_party/fp16` |
| v8-inspector_protocol | — | `deps/v8/third_party/inspector_protocol` |
| v8-zlib | 1.3.0.1 | `deps/v8/third_party/zlib` |
| zstd | 1.5.6 | `deps/zstd` |

<sup>1</sup> Only on Debian 13 and Alpine Linux.

<sup>2</sup> Only on Debian.

  </template>

  <template #Node.js_24>

| Component | Version | Path in the source tree |
| --- | --- | --- |
| acorn | 8.19.0 | `deps/acorn/acorn` |
| acorn-walk | 8.3.5 | `deps/acorn/acorn-walk` |
| ada | 4.0.0 | `deps/ada` |
| amaro | 1.1.11 | `deps/amaro` |
| brotli | 1.2.1 | `deps/brotli` |
| c-ares | 1.34.9 | `deps/cares` |
| corepack | 0.36.0 | `deps/corepack` |
| HdrHistogram_c | 0.12.0 | `deps/histogram` |
| icu<sup>1</sup> | 78.3 | `deps/icu-small` |
| inspector_protocol | — | `deps/inspector_protocol` |
| libuv | 1.52.1 | `deps/uv` |
| llhttp | 9.4.4 | `deps/llhttp` |
| merve | 1.2.2 | `deps/merve` |
| minimatch | 10.2.6 | `deps/minimatch` |
| nbytes | 0.1.4 | `deps/nbytes` |
| ncrypto | 0.0.1 | `deps/ncrypto` |
| nghttp2 | 1.71.0 | `deps/nghttp2` |
| node-gyp<sup>2</sup> | 12.4.0 | `deps/npm/node_modules/node-gyp` |
| npm | 11.21.3 | `deps/npm` |
| postject | — | `deps/postject` |
| simdjson | 5.1.1 | `deps/simdjson` |
| simdutf | 6.4.0 | `deps/v8/third_party/simdutf` |
| siphash | — | `deps/v8/third_party/siphash` |
| sqlite | 3.54.1 | `deps/sqlite` |
| undici | 7.30.2 | `deps/undici` |
| utf8-decoder | — | `deps/v8/third_party/utf8-decoder` |
| uvwasi | 0.0.23 | `deps/uvwasi` |
| v8 | 13.6.233.17 | `deps/v8` |
| v8-abseil-cpp | — | `deps/v8/third_party/abseil-cpp` |
| v8-fast_float | 7.0.0 | `deps/v8/third_party/fast_float` |
| v8-fp16 | — | `deps/v8/third_party/fp16` |
| v8-highway | — | `deps/v8/third_party/highway` |
| v8-inspector_protocol | — | `deps/v8/third_party/inspector_protocol` |
| v8-rapidhash | — | `deps/v8/third_party/rapidhash-v8` |
| v8-zlib | 1.3.0.1 | `deps/v8/third_party/zlib` |
| zstd | 1.5.7 | `deps/zstd` |

<sup>1</sup> Only on EL.

<sup>2</sup> Only on Debian and Ubuntu.

  </template>

  <template #Node.js_26>

| Component | Version | Path in the source tree |
| --- | --- | --- |
| acorn | 8.19.0 | `deps/acorn/acorn` |
| acorn-walk | 8.3.5 | `deps/acorn/acorn-walk` |
| ada | 4.0.0 | `deps/ada` |
| amaro | 1.3.0 | `deps/amaro` |
| brotli | 1.2.1 | `deps/brotli` |
| c-ares | 1.34.9 | `deps/cares` |
| HdrHistogram_c | 0.12.0 | `deps/histogram` |
| icu<sup>1</sup> | 78.3 | `deps/icu-small` |
| inspector_protocol | — | `deps/inspector_protocol` |
| libffi | 3.8.0 | `deps/libffi` |
| libuv | 1.52.1 | `deps/uv` |
| LIEF | 1.0.0 | `deps/LIEF` |
| llhttp | 9.4.4 | `deps/llhttp` |
| merve | 1.2.2 | `deps/merve` |
| minimatch | 10.2.6 | `deps/minimatch` |
| nbytes | 0.1.4 | `deps/nbytes` |
| ncrypto | — | `deps/ncrypto` |
| nghttp2 | 1.71.0 | `deps/nghttp2` |
| node-gyp<sup>2</sup> | 12.4.0 | `deps/npm/node_modules/node-gyp` |
| npm | 11.21.3 | `deps/npm` |
| postject | — | `deps/postject` |
| simdjson | 5.1.1 | `deps/simdjson` |
| simdutf | 7.7.0 | `deps/v8/third_party/simdutf` |
| siphash | — | `deps/v8/third_party/siphash` |
| sqlite | 3.54.1 | `deps/sqlite` |
| undici | 8.12.4 | `deps/undici` |
| utf8-decoder | — | `deps/v8/third_party/utf8-decoder` |
| uvwasi | 0.0.23 | `deps/uvwasi` |
| v8 | 14.6.202.34 | `deps/v8` |
| v8-abseil-cpp | — | `deps/v8/third_party/abseil-cpp` |
| v8-dragonbox | 1.1.3 | `deps/v8/third_party/dragonbox` |
| v8-fast_float | 7.0.0 | `deps/v8/third_party/fast_float` |
| v8-fp16 | — | `deps/v8/third_party/fp16` |
| v8-highway | — | `deps/v8/third_party/highway` |
| v8-inspector_protocol | — | `deps/v8/third_party/inspector_protocol` |
| v8-rapidhash | — | `deps/v8/third_party/rapidhash-v8` |
| v8-zlib | 1.3.1 | `deps/v8/third_party/zlib` |
| zstd | 1.5.7 | `deps/zstd` |

<sup>1</sup> Only on EL.

<sup>2</sup> Only on Debian and Ubuntu.

  </template>

</TableTabs>

## Installation

<ELSPrerequisites>

* A valid TuxCare ELS license key — contact [sales@tuxcare.com](mailto:sales@tuxcare.com) to obtain one
* Root or `sudo` access to the server
* TCP port 443 open to `cln.cloudlinux.com`, `repo.alt.tuxcare.com`, and `repo.alt.tuxcare.bunny.cl-mirror.net` (CDN)

</ELSPrerequisites>

<ELSSteps>

1. Download the installer script

   <CodeTabs :tabs="[
     { title: 'RPM', content: `wget https://repo.alt.tuxcare.com/alt-nodejs-els/install-els-alt-nodejs-rpm-repo.sh` },
     { title: 'DEB', content: `wget https://repo.alt.tuxcare.com/alt-nodejs-els/install-els-alt-nodejs-deb-repo.sh` },
     { title: 'APK', content: `wget https://repo.alt.tuxcare.com/alt-nodejs-els/install-els-alt-nodejs-apk-repo.sh` }
   ]" />

2. Run the installer script with your license key (see [Prerequisites](#prerequisites) above)

   The script registers the server with CLN, adds the PGP key and repository.

   <CodeTabs :tabs="[
     { title: 'RPM', content: `sh install-els-alt-nodejs-rpm-repo.sh --license-key XXX-XXXXXXXXXXXX` },
     { title: 'DEB', content: `bash install-els-alt-nodejs-deb-repo.sh --license-key XXX-XXXXXXXXXXXX` },
     { title: 'APK', content: `sh install-els-alt-nodejs-apk-repo.sh --license-key XXX-XXXXXXXXXXXX` }
   ]" />

3. Install a Node.js version

   You can install each version individually or all versions at once.

   <CodeTabs :tabs="[
     { title: 'RPM', content: `yum install alt-nodejs18*` },
     { title: 'DEB', content: `apt-get install alt-nodejs18*` },
     { title: 'APK', content: `apk add alt-nodejs18` }
   ]" />

   To install all versions at the same time (not available on Alpine Linux, which has no `alt-nodejs` meta-package):

   <CodeTabs :tabs="[
     { title: 'RPM', content: `yum groupinstall alt-nodejs` },
     { title: 'DEB', content: `apt-get install alt-nodejs` }
   ]" />

   To list available groups/meta-packages:

   <CodeTabs :tabs="[
     { title: 'RPM', content: `sudo yum group list` },
     { title: 'DEB', content: `apt list -a | grep alt-nodejs` },
     { title: 'APK', content: `apk search alt-nodejs` }
   ]" />

4. Verify the installation

   Check that the installed version runs. On RPM and DEB systems, activate it first; on Alpine Linux the binaries are in `/opt/alt/nodejs<version>/bin` and there is no `enable` script:

   <CodeTabs :tabs="[
     { title: 'RPM', content: `source /opt/alt/alt-nodejs18/enable && node -v` },
     { title: 'DEB', content: `source /opt/alt/alt-nodejs18/enable && node -v` },
     { title: 'APK', content: `/opt/alt/nodejs18/bin/node -v` }
   ]" />

5. Update packages

   <CodeTabs :tabs="[
     { title: 'RPM', content: `yum update 'alt-nodejs*'` },
     { title: 'DEB', content: `apt-get update && apt-get --only-upgrade install 'alt-nodejs*'` },
     { title: 'APK', content: `apk update && apk upgrade 'alt-nodejs*'` }
   ]" />

</ELSSteps>

## What's Next?

<WhatsNext hide-title>

* ![](/images/eye.webp) [CVE Tracker](https://tuxcare.com/cve-tracker/?product=Node.js) — Track vulnerability fixes and updates
* ![](/images/shield.webp) [Available fixes](https://tuxcare.com/cve-tracker/fixes?product=Node.js) — Patched versions and changelogs
* ![](/images/clipboard-notes.webp) [Supported components](https://tuxcare.com/cve-tracker/products?product=Node.js) — Full list of product parts covered by ELS

</WhatsNext>

## Related Pages

<RelatedPages>

* ![](/images/wrench.webp) [Local Mirror for ELS Node.js](/local-mirror-for-els-nodejs/) — Serve ELS updates from inside your network
* ![](/images/shield.webp) [Machine-Readable Security Data](/els-for-runtimes/machine-readable-security-data/#nodejs) — Errata, OVAL, CSAF and GPG signature verification
* ![](/images/book-alt.webp) [ELS for Runtimes](/els-for-runtimes/) — Every runtime and version covered by ELS

</RelatedPages>
