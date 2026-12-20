import assert from 'node:assert/strict'
import { test } from 'node:test'
import { SKILLS } from '#constants/skills.js'
import { complete, describeGame, runCommand } from '#terminal/shell.js'
import { skillCommand } from '#terminal/skillCommand.js'

const getError = (line) => runCommand(line).blocks.find(({ tone }) => tone === 'error')?.value.en

test('chaque compétence a sa page', () => {
    SKILLS.forEach((skill) => {
        assert.deepEqual(runCommand(skillCommand(skill.id)).blocks, [{ type: 'skill', skill }])
    })
})

test('chaque commande proposée à l’écran fonctionne', () => {
    const lines = ['help', 'whoami', 'docker', 'docker ps', 'docker images', 'joke', 'inconnu']
    const proposed = lines.flatMap((line) => runCommand(line).blocks).flatMap(({ type, commands, items }) => {
        if (type === 'commands') return commands
        return type === 'list' ? items.map(({ command }) => command).filter(Boolean) : []
    })
    assert.ok(proposed.length > 10)
    proposed.forEach((line) => assert.equal(getError(line), undefined, line))
})

test('majuscules et espaces en trop sont acceptés', () => {
    assert.deepEqual(runCommand('  DOCKER   ps  -a '), runCommand('docker ps -a'))
})

test('une commande inconnue donne une erreur, même avec un nom réservé de JavaScript', () => {
    assert.equal(getError('blabla'), 'zsh: command not found: blabla')
    assert.equal(getError('constructor'), 'zsh: command not found: constructor')
    assert.equal(getError('cat rien'), 'cat: rien: no such file')
    assert.equal(getError('docker logs rien'), 'Error: No such container: rien')
})

test('docker run ne lance le jeu que pour johan', () => {
    assert.equal(runCommand('docker run johan').action, 'game')
    assert.equal(runCommand('docker run -it johan:alternance').action, 'game')
    assert.equal(runCommand('docker run nginx').action, undefined)
    assert.equal(runCommand('docker run').action, undefined)
})

test('joke ne répète jamais la même blague deux fois de suite', () => {
    const jokes = Array.from({ length: 100 }, () => runCommand('joke').blocks[0].value)
    jokes.slice(1).forEach((joke, index) => assert.notEqual(joke, jokes[index]))
})

test('Tab complète jusqu’à la partie commune', () => {
    assert.equal(complete('who'), 'whoami')
    assert.equal(complete('docker l'), 'docker logs ')
    assert.equal(complete('zzz'), 'zzz')
    assert.equal(complete(''), '')
})

test('le bilan du jeu donne le temps et le score', () => {
    assert.equal(describeGame({ time: 12.9, restarts: 7 })[0].value.en, 'johan stopped after 12 s. Containers restarted: 7.')
})
