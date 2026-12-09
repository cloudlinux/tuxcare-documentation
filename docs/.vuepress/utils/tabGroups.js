import { reactive } from 'vue'

// Shared across every TableTabs and CodeTabs instance on the page: blocks that
// ask the same question (RPM/DEB/APK, Maven/Gradle, Composer CLI or the file)
// answer it once instead of asking again at every section.
// Written only from client-side interaction, so SSR never touches it.
const choices = reactive({})

const storageKey = (group) => `tuxcare-docs:table-tabs:${group}`

// The same question is rarely worded the same way twice: a page offers
// "Maven (pom.xml) / Gradle (build.gradle)" in one step and "Maven / Gradle"
// in the next, or "Composer CLI / composer.json" here and
// "Composer CLI / auth.json" there. Grouping on the full list of names splits
// those into separate questions and the reader has to answer each one.
//
// So the group is keyed on the first option with any qualifier in brackets
// removed, plus how many options there are, and what is stored is the option's
// position rather than its name. Sets of a different length stay separate
// (picking APK in an RPM/DEB/APK row leaves an RPM/DEB row alone), and a block
// whose wording this guesses wrong can name its own group with `group`.
const normalize = (label) => String(label).replace(/\s*\([^)]*\)/g, '').trim()

export function groupKeyFor(labels) {
  if (!labels.length) return ''
  return `${normalize(labels[0])}#${labels.length}`
}

export function groupChoice(group) {
  return choices[group]
}

export function setGroupChoice(group, index) {
  choices[group] = index
  try {
    window.localStorage.setItem(storageKey(group), String(index))
  } catch {
    /* private mode or blocked storage: syncing within the page still works */
  }
}

export function storedGroupChoice(group) {
  try {
    const raw = window.localStorage.getItem(storageKey(group))
    if (raw === null) return null
    const index = Number(raw)
    return Number.isInteger(index) ? index : null
  } catch {
    return null
  }
}
