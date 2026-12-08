<!--
  Related pages: other pages of this documentation to read next.

  Deliberately a thin wrapper around WhatsNext so the two blocks at the bottom
  of a page render identically — one card list, one set of styles. The split is
  editorial, not visual:

    What's next   — live data and artifacts for this product (CVE Tracker,
                    available fixes, VEX, SBOM, source archives). Mostly links
                    off the docs.
    Related pages — pages of docs.tuxcare.com. Internal links only, two or
                    three of them, and never a link that is already in
                    What's next.

  The heading stays in markdown (## Related Pages), as it does for What's Next,
  so it lands in the page outline and in the on-page table of contents. Title
  Case, as TuxCare.Headings in styles/ requires of every heading.

  Card labels repeat the target page's own title, so the label a reader clicks
  is the title they land on.
-->
<template>
  <WhatsNext hide-title>
    <slot />
  </WhatsNext>
</template>

<script setup>
import WhatsNext from "./WhatsNext.vue";
</script>
