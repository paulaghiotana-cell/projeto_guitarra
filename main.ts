music.setVolume(180)
basic.showIcon(IconNames.EighthNote)
basic.forever(function () {
    // Riff estilo rock
    // E
    music.playTone(165, music.beat(BeatFraction.Eighth))
    music.playTone(165, music.beat(BeatFraction.Eighth))
    // G
    music.playTone(196, music.beat(BeatFraction.Eighth))
    // A
    music.playTone(220, music.beat(BeatFraction.Quarter))
    music.playTone(165, music.beat(BeatFraction.Eighth))
    music.playTone(165, music.beat(BeatFraction.Eighth))
    // D
    music.playTone(294, music.beat(BeatFraction.Eighth))
    // B
    music.playTone(247, music.beat(BeatFraction.Quarter))
    music.playTone(165, music.beat(BeatFraction.Eighth))
    music.playTone(196, music.beat(BeatFraction.Eighth))
    music.playTone(220, music.beat(BeatFraction.Eighth))
    music.playTone(247, music.beat(BeatFraction.Quarter))
    music.playTone(220, music.beat(BeatFraction.Eighth))
    music.playTone(196, music.beat(BeatFraction.Eighth))
    music.playTone(165, music.beat(BeatFraction.Half))
    basic.pause(300)
})
