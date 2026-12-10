import { reactive } from 'vue'

// Shared across every TableTabs instance on the page: blocks that ask the same
// question (RPM/DEB/APK, the ecosystem, …) answer it once instead of asking
// again at every section. CodeTabs keeps its own choice and is not part of it.
// Written only from client-side interaction, so SSR never touches it.
const choices = reactive({})

const storageKey = (group) => `tuxcare-docs:table-tabs:${group}`

// The same question is rarely worded the same way twice: one block offers
// "RPM-based (YUM) / DEB-based (APT)" and the next "RPM-based / DEB-based".
// Grouping on the full list of names splits those into separate questions and
// the reader has to answer each one.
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
  const choice = { index, name: String(label), label: normalize(label) }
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
//
// Two options of one block can share a name once brackets are removed:
// "Manual (via PowerShell script)" and "Manual" are both "Manual". So the
// option at the remembered position is kept when its name still fits, the
// exact name decides between several fits, and the first fit is the last
// resort. Without this, picking "Manual" snapped back to the PowerShell tab.
export function resolveChoice(choice, labels) {
  if (!choice) return -1
  const atIndex = Number.isInteger(choice.index) && choice.index < labels.length ? choice.index : -1
  if (choice.label) {
    if (atIndex > -1 && normalize(labels[atIndex]) === choice.label) return atIndex
    const exact = choice.name ? labels.indexOf(choice.name) : -1
    if (exact > -1) return exact
    const byName = labels.findIndex((label) => normalize(label) === choice.label)
    if (byName > -1) return byName
  }
  return atIndex
}
