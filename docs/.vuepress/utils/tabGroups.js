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
// removed, plus how many options there are. Sets of a different length stay
// separate (picking APK in an RPM/DEB/APK row leaves an RPM/DEB row alone),
// and a block the key puts in the wrong company can name its own group.
const normalize = (label) => String(label).replace(/\s*\([^)]*\)/g, '').trim()

export function groupKeyFor(labels) {
  if (!labels.length) return ''
  return `${normalize(labels[0])}#${labels.length}`
}

export function groupChoice(group) {
  return choices[group]
}

// Both the name and the position are kept. The name is what makes the choice
// right when a set lists the same options in another order; the position is
// what carries it across sets that word the same option differently.
export function setGroupChoice(group, index, label) {
  const choice = { index, label: normalize(label) }
  choices[group] = choice
  try {
    window.localStorage.setItem(storageKey(group), JSON.stringify(choice))
  } catch {
    /* private mode or blocked storage: syncing within the page still works */
  }
}

export function storedGroupChoice(group) {
  try {
    const raw = window.localStorage.getItem(storageKey(group))
    if (raw === null) return null
    // A value saved before the name was stored alongside the position.
    if (/^\d+$/.test(raw)) return { index: Number(raw), label: '' }
    const choice = JSON.parse(raw)
    return choice && Number.isInteger(choice.index) ? choice : null
  } catch {
    return null
  }
}

// Which option of this block the remembered choice points at, or -1 when it
// points at nothing this block offers. The name wins: a page that lists
// Java / JavaScript / Python / PHP / .NET must not hand a reader who chose PHP
// the option that happens to sit in PHP's old position.
export function resolveChoice(choice, labels) {
  if (!choice) return -1
  if (choice.label) {
    const byName = labels.findIndex((label) => normalize(label) === choice.label)
    if (byName > -1) return byName
  }
  return Number.isInteger(choice.index) && choice.index < labels.length ? choice.index : -1
}
