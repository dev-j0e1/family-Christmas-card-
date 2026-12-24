const params = new URLSearchParams(window.location.search)
const user = params.get("user")
let fams = ["mum", "dad", "luke", "adam"]
let scrollFrame = 0
let borderFrame = 0
let currentBorderAngle = 0
let targetBorderAngle = 0

const updatePhotoBorder = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight
    const progress = maxScroll > 0 ? Math.max(0, Math.min(1, window.scrollY / maxScroll)) : 0
    targetBorderAngle = progress * 360

    if (!borderFrame) {
        borderFrame = window.requestAnimationFrame(animatePhotoBorder)
    }
}

const animatePhotoBorder = () => {
    const difference = ((targetBorderAngle - currentBorderAngle + 540) % 360) - 180

    if (Math.abs(difference) < 0.1) {
        currentBorderAngle = targetBorderAngle
        borderFrame = 0
    } else {
        currentBorderAngle = (currentBorderAngle + difference * 0.08 + 360) % 360
        borderFrame = window.requestAnimationFrame(animatePhotoBorder)
    }

    document.documentElement.style.setProperty("--photo-border-angle", `${currentBorderAngle}deg`)
}

const typeTribute = (tribute, text) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        tribute.textContent = text
        return
    }

    const characters = Array.from(text)
    let position = 0
    tribute.textContent = ""
    tribute.classList.add("is-typing")

    const typeNextCharacter = () => {
        if (position >= characters.length) {
            tribute.classList.remove("is-typing")
            return
        }

        const character = characters[position]
        tribute.textContent += character
        position += 1

        const delay = /[.!?]/.test(character) ? 180 : /[,;:]/.test(character) ? 100 : 22
        window.setTimeout(typeNextCharacter, delay)
    }

    typeNextCharacter()
}

window.addEventListener("scroll", () => {
    if (scrollFrame) return
    scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = 0
        updatePhotoBorder()
    })
}, { passive: true })

console.log(user)
window.addEventListener("load", (e)=>{


    if (!fams.includes(user)) {
        document.querySelector(".message").remove()
        document.querySelector(".title").innerHTML = "user not found"
    }         

        picLink = `https://github.com/dev-j0e1/family-Christmas-card-/blob/main/images/${user}.jpg?raw=true`
        const photo = document.querySelector(".fam-member")
        const tribute = document.querySelector(".tribute")
        let message = ""
        const revealPhoto = () => {
            photo.classList.add("is-visible")
            tribute.classList.add("is-visible")
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                typeTribute(tribute, message)
            } else {
                window.setTimeout(() => typeTribute(tribute, message), 720)
            }
        }
        photo.addEventListener("load", revealPhoto, { once: true })
        photo.addEventListener("error", revealPhoto, { once: true })
        photo.src=picLink
        document.querySelector("#chrissy-heading").innerText = `Merry Christmas ${user}!!❤️🎅` 
        if (user === "dad") {
            message = `Dad I just wanted to say merry Christmas. I know this isn't much but I want you to know that you mean the world to me and I love you very much! 
            I hope you have a great Christmas and that we can all have a great time together.
            It has been said and I will say it again. You are the best dad anyone could ask for becuase you always spring to help when ever one of us are in need and you always have some lame dad joke for every situation to make us laugh.
            Keep being you dad because we wouldn't have it any other way.
            I have nothing but high hopes and support for your Youtube career. It will be really cool seeing the Spencer Bevis Reality channel come to life and flourish.
            Also I can't wait for our gym session! 💪
            Love From Joel.❤️`
        } else if (user === "mum") {
            message = `Mum you are genuinely a ray of sunshine! I love and appreciate you more than can be put into words. 
            I want to wish you a merry Christmas. I hope you are happy with your gifts and with the awesome company that we all are haha.
            You're awesome mum! I will take you to spotlight and go fabric shopping next time you're free 🙂.
            I promise I'll be on my best behaviour on the road just for you.
            I am also genuinely very proud of you for how you handled things with the language wire. You stuck to your guns and
            you knew what you were worth.
            There's a reason why they tolerate paying you more than the other translators and that's because you are amazing at what you do.
            Keep it up mum you are awesome!
            Love from Joel. ❤️`
        } else if (user === "luke") {
            message = `Luke I want to wish you a merry Christmas! I know I give you a hard time sometimes but I love and care about you very much.
            I love going to the gym with you because it gives me an opportunity to spend quality time with my brother and see him grow stronger and better himself. 
            I hope we can get a routine again in the new year!
            As you know I'm always happy to give you a lift whenever you need one even if you have to wake me up to ask.
            You're the best older brother Luke! Merry Christmas!
            Love from Joel. ❤️`
        } else if (user === "adam") {
            message = `Adam I wish you the Merriest of Christmases lad.
            I really wish we could see eachother more as I feel I haven't had a lot of quality time with you lately.
            I'm really proud of you for persuing the mines. It shows you have the hard working attitude and determination that I truely admire. 
            I see big things in your future with the mindset that you have and I am happy to help wherever I can because you're my baby brother.
            I love you very much and I wish you a Merry Christmas.
            Love from Joel. ❤️`

        }
        updatePhotoBorder()

})