const params = new URLSearchParams(window.location.search)
const user = params.get("user")
let fams = ["mum", "dad", "luke", "adam"]


console.log(user)
window.addEventListener("load", (e)=>{


    if (!fams.includes(user)) {
        document.querySelector(".message").remove()
        document.querySelector(".title").innerHTML = "user not found"
    }         

        picLink = `https://github.com/dev-j0e1/family-Christmas-card-/blob/main/images/${user}.jpg?raw=true`
        document.querySelector(".fam-member").src=picLink
        document.querySelector("#chrissy-heading").innerText = `Merry Christmas ${user}!!` 

})