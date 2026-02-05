controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    info.changeScoreBy(1)
})
info.onCountdownEnd(function () {
    game.setGameOverEffect(true, effects.confetti)
    game.gameOver(true)
})
controller.A.onEvent(ControllerButtonEvent.Released, function () {
    audience.setImage(assets.image`dancing cat`)
})
let audience: Sprite = null
scene.setBackgroundImage(assets.image`stage`)
let talent = sprites.create(assets.image`towering turtles`, SpriteKind.Player)
game.splash("Press (A) to play!")
info.startCountdown(400000)
audience = sprites.create(assets.image`clap1`, SpriteKind.Player)
talent.bottom = 115
audience = sprites.create(assets.image`star`, SpriteKind.Player)
let star = randint(-80, 80)
star = randint(-50, -100)
star = sprites.createProjectileFromSprite(simplified.chooseRandomImage(assets.image`star`, assets.image`rose`), audience, 50, 50)
music.play(music.createSong(hex`00780004080200`), music.PlaybackMode.InBackground)
