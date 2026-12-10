<script setup>
import { ref, computed, useSlots, onMounted, watch, nextTick, useId } from 'vue'
import { groupChoice, groupKeyFor, resolveChoice, setGroupChoice, storedGroupChoice } from '../utils/tabGroups'

const slots = useSlots()
const tabKeys = Object.keys(slots)
const activeTab = ref(tabKeys[0] ?? '')
const currentTab = computed(() => activeTab.value)
const wrapperRef = ref(null)
// Unique per instance (SSR-safe) so the <label for> pairing works and several
// TableTabs on one page never share an id.
const selectId = `tabletabs-${useId()}`

function formatKey(key) {
  return key.replace(/[__]/g, ' ')
}

const props = defineProps({
  label: {
    type: String,
    default: ''
  },
  // Accessible name used when there is no visible label.
  ariaLabel: {
    type: String,
    default: ''
  },
  labels: {
    type: Object,
    default: () => ({})
  },
  // Answer the same question as other blocks under this name, where the
  // wording differs too much for the grouping to spot it on its own.
  group: {
    type: String,
    default: ''
  },
  // Force the segmented button row. Short tab sets get it automatically;
  // this only matters for a set the heuristic would put in a select.
  buttons: {
    type: Boolean,
    default: false
  },
  // Force the select. Escape hatch for a short tab set that should still
  // collapse into a dropdown.
  dropdown: {
    type: Boolean,
    default: false
  }
})

function tabLabel(key) {
  return props.labels[key] || formatKey(key)
}

// Showing every option beats hiding them behind a dropdown, as long as the row
// stays on one line in the content column (~847 px). Longer or more numerous
// sets (PHP versions, command lists) keep the select.
const autoButtons = computed(() => {
  if (tabKeys.length < 2 || tabKeys.length > 4) return false
  const labels = tabKeys.map(tabLabel)
  const total = labels.reduce((sum, l) => sum + l.length, 0)
  const longest = labels.reduce((max, l) => Math.max(max, l.length), 0)
  return total <= 80 && longest <= 34
})

const useButtons = computed(() => !props.dropdown && (props.buttons || autoButtons.value))

// Same choice, asked once per page: blocks asking the same question share one
// answer, and it is remembered across pages. Keyed on the displayed names, not
// the slot keys, so a tab set lines up with the CodeTabs blocks around it.
const tabLabels = tabKeys.map(tabLabel)
const groupKey = props.group || groupKeyFor(tabLabels)

const tabRefs = ref([])

function onTabKeydown(event, index) {
  let next = null
  if (event.key === 'ArrowRight') next = (index + 1) % tabKeys.length
  else if (event.key === 'ArrowLeft') next = (index - 1 + tabKeys.length) % tabKeys.length
  else if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = tabKeys.length - 1
  if (next === null) return
  event.preventDefault()
  activeTab.value = tabKeys[next]
  nextTick(() => tabRefs.value[next]?.focus())
}

// Without a visible label, name the control after the section it sits in
// (the nearest preceding heading), falling back to a generic name.
const fallbackName = ref('Select table view')
const selectName = computed(() => props.label ? undefined : (props.ariaLabel || fallbackName.value))
const groupName = computed(() => props.label || props.ariaLabel || fallbackName.value)

function nearestHeadingText(el) {
  let node = el
  while (node && node !== document.body) {
    let sib = node.previousElementSibling
    while (sib) {
      if (/^H[1-6]$/.test(sib.tagName)) {
        return sib.textContent.replace(/^#\s*/, '').trim()
      }
      sib = sib.previousElementSibling
    }
    node = node.parentElement
  }
  return ''
}

onMounted(() => {
  if (!props.label && !props.ariaLabel && wrapperRef.value) {
    const heading = nearestHeadingText(wrapperRef.value)
    if (heading) fallbackName.value = `${heading}: select table view`
  }

  // A deep link wins over the remembered choice.
  const hash = decodeURIComponent(window.location.hash.slice(1))
  if (tabKeys.includes(hash)) {
    activeTab.value = hash
    nextTick(() => {
      const el = wrapperRef.value
      if (el) {
        const offset = 80
        const top = el.getBoundingClientRect().top + window.scrollY - offset
        window.scrollTo({ top, behavior: 'smooth' })
      }
    })
    return
  }

  const remembered = resolveChoice(groupChoice(groupKey) ?? storedGroupChoice(groupKey), tabLabels)
  if (remembered > -1) activeTab.value = tabKeys[remembered]
})

// Follow the other blocks of this group when one of them changes.
watch(() => groupChoice(groupKey), (choice) => {
  const index = resolveChoice(choice, tabLabels)
  if (index > -1) activeTab.value = tabKeys[index]
})

watch(activeTab, (newVal) => {
  if (!newVal) return
  const index = tabKeys.indexOf(newVal)
  setGroupChoice(groupKey, index, tabLabels[index])
  // Only the long sets still own the URL hash: the short ones are now button
  // rows, and having a dozen of them rewrite the hash broke heading anchors.
  if (!useButtons.value) {
    history.replaceState(null, '', `#${encodeURIComponent(newVal)}`)
  }
})
</script>

<template>
  <div ref="wrapperRef" class="table-tabs">
    <div class="tab-header">
      <label v-if="label && !useButtons" :for="selectId" class="label-text">
        {{ label }}
      </label>
      <span v-else-if="label" class="label-text">
        {{ label }}
      </span>

      <div v-if="useButtons" class="tab-buttons" role="tablist" :aria-label="groupName">
        <button
          v-for="(key, index) in tabKeys"
          :key="key"
          :ref="(el) => { if (el) tabRefs[index] = el }"
          :id="`${selectId}-tab-${index}`"
          type="button"
          role="tab"
          :aria-selected="activeTab === key ? 'true' : 'false'"
          :aria-controls="`${selectId}-panel`"
          :tabindex="activeTab === key ? 0 : -1"
          :class="{ active: activeTab === key }"
          @click="activeTab = key"
          @keydown="onTabKeydown($event, index)"
        >
          {{ tabLabel(key) }}
        </button>
      </div>

      <select
        v-else
        :id="selectId"
        v-model="activeTab"
        class="tab-select"
        :aria-label="selectName"
        :aria-controls="`${selectId}-panel`"
      >
        <option v-for="key in tabKeys" :key="key" :value="key">
          {{ tabLabel(key) }}
        </option>
      </select>
    </div>

    <div
      class="tab-content"
      :id="`${selectId}-panel`"
      :role="useButtons ? 'tabpanel' : undefined"
      :aria-labelledby="useButtons ? `${selectId}-tab-${tabKeys.indexOf(activeTab)}` : undefined"
    >
      <slot :name="currentTab" />
    </div>
  </div>
</template>


<style scoped>
/* No frame around the region: the switched content sits in the page like any
   other content, and the only thing that marks it is the band that holds the
   control. One surface instead of three (card, tint, rule), which is what the
   docs sites we look at converged on. */
.table-tabs {
  margin: 1.25rem 0;
  scroll-margin-top: 4rem;
}

/* The band is the whole chrome: tinted so it is spotted while scanning, with
   its own rounded ends so it reads as a control strip and not as a callout
   running the width of the column. Its lower edge separates it from the
   content, so no rule is drawn. */
.tab-header {
  display: flex; align-items: center; gap: .55rem; flex-wrap: wrap;
  background: #d7e0ee;
  border-radius: 8px;
  padding: .5rem .7rem;
}

.label-text {
  color: #314659;
  font-size: .8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: .04em;
}

/* The band sets the width of the region: everything switched sits under it and
   is inset to the control's own left edge, so nothing inside ever runs wider
   than the band above it. The closing rule is drawn to the same width — the
   region is bracketed top and bottom, with no sides. */
.tab-content {
  position: relative;
  padding: .8rem 0 1rem;
}

.table-tabs > .tab-content::after {
  content: '';
  position: absolute;
  left: 0; right: 0; bottom: 0;
  border-bottom: 1px solid #e1e4e8;
}

.tab-content :deep(p:first-child),
.tab-content :deep(ul:first-child),
.tab-content :deep(ol:first-child),
.tab-content :deep(h4:first-child),
.tab-content :deep(h5:first-child) {
  margin-top: 0;
}

/* A nested block does not repeat the band: one tinted strip per region, and
   the inner control sits plainly under it. */
.tab-content :deep(.table-tabs) {
  margin: 0;
}

.tab-content :deep(.table-tabs > .tab-header) {
  background: transparent;
  border-radius: 0;
  padding: 0 0 .15rem;
}

.tab-content :deep(.table-tabs > .tab-content) {
  padding: 0;
}

.tab-content :deep(.table-tabs > .tab-content::after) {
  content: none;
}

.tab-select {
  appearance: none; -webkit-appearance: none; cursor: pointer;
  font-size: .875rem; font-weight: 600; color: #163055;
  background: #fff url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8"><path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="%23163055" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>')
    no-repeat right .7rem center;
  padding: .4rem 2.1rem .4rem .7rem;
  border: 1px solid #c3cad3; border-radius: 6px;
  transition: border-color .15s ease, box-shadow .15s ease;
}

.tab-select:hover { border-color: #0b5cad; box-shadow: 0 1px 3px rgba(22, 48, 85, .14); }

/* Outline (not box-shadow only) so the ring survives forced-colors mode and
   reaches 3:1 against the light header (WCAG 2.4.7, 1.4.11). */
.tab-select:focus-visible {
  outline: 2px solid #0b5cad; outline-offset: 2px;
  border-color: #0b5cad;
}

@media (forced-colors: active) {
  .tab-select:focus-visible { outline-color: Highlight; }
}

/* Segmented toggle, same language as the WhatsNext version switcher and the
   CodeTabs row (light pill, active tab white with a dark underline bar). */
/* No track of its own: the band is the only background, and the selected tab
   is the only thing that gets a surface. */
.tab-buttons {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 2px;
}

.tab-buttons button {
  padding: 0.35rem 0.75rem;
  border: none;
  border-radius: 5px;
  background: transparent;
  font-size: 0.875rem;
  font-weight: 600;
  color: #55606e;
  cursor: pointer;
  transition: all 0.15s ease;
  white-space: nowrap;
}

.tab-buttons button:hover {
  color: #1b1f27;
}

/* Selected state needs a non-colour cue with >= 3:1 contrast (WCAG 1.4.11). */
.tab-buttons button.active {
  background: #fff;
  color: #12243d;
  box-shadow: inset 0 -2px 0 #163055, 0 1px 2px rgba(0, 0, 0, 0.1);
}

.tab-buttons button:focus-visible {
  outline: 2px solid #0b5cad;
  outline-offset: 1px;
}

/* box-shadow is dropped in forced-colors mode; keep a visible selected cue. */
@media (forced-colors: active) {
  .tab-buttons button.active {
    text-decoration: underline;
    text-decoration-thickness: 2px;
    text-underline-offset: 3px;
  }
}

/* With the frame gone the rail is the only line left, so it goes back to the
   weight it has everywhere else on the site — nothing to compete with. */
.tab-content :deep(.els-steps) {
  margin-top: 0.5rem;
  padding-top: 0;
}

.tab-content :deep(table) {
  margin-top: 0;
}
</style>
