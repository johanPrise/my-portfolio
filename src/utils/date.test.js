import assert from 'node:assert/strict'
import { test } from 'node:test'
import { fromIso, getMonthCells, getWeekdays, isBookable, toIso } from '#utils/date.js'

const FRIDAY = new Date(2027, 0, 8)

test('une date garde son jour après un aller-retour', () => {
    assert.equal(toIso(FRIDAY), '2027-01-08')
    assert.equal(toIso(fromIso('2027-01-08')), '2027-01-08')
})

test('la semaine commence lundi en français, dimanche en anglais', () => {
    assert.equal(getWeekdays('fr')[0].getDay(), 1)
    assert.equal(getWeekdays('en-US')[0].getDay(), 0)
})

test('le 1er du mois tombe sous le bon jour', () => {
    // Le 1er janvier 2027 est un vendredi
    assert.equal(getMonthCells(FRIDAY, 'fr').findIndex(Boolean), 4)
    assert.equal(getMonthCells(FRIDAY, 'en').findIndex(Boolean), 5)
    assert.equal(getMonthCells(new Date(2028, 1, 1), 'fr').filter(Boolean).length, 29)
})

test('on propose à partir de demain, hors week-end', () => {
    assert.equal(isBookable(new Date(2027, 0, 7), FRIDAY), false)
    assert.equal(isBookable(FRIDAY, FRIDAY), false)
    assert.equal(isBookable(new Date(2027, 0, 9), FRIDAY), false)
    assert.equal(isBookable(new Date(2027, 0, 10), FRIDAY), false)
    assert.equal(isBookable(new Date(2027, 0, 11), FRIDAY), true)
})
