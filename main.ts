let left = 0
let right = 0
input.onGesture(Gesture.Shake, function () {
    basic.showNumber(3)
    basic.showNumber(2)
    basic.showNumber(1)
    basic.showString("go")
})
input.onButtonPressed(Button.A, function () {
    left += randint(1, 3)
    if (left == 1) {
        basic.showLeds(`
            . . # . .
            . # # # .
            # # # # #
            . # # # .
            . . # . .
            `)
    }
})
input.onButtonPressed(Button.B, function () {
    right += randint(1, 3)
    if (right == 2) {
        basic.showLeds(`
            # . . . #
            . # . # .
            . . # . .
            # # # # #
            # # . # #
            `)
    }
})
