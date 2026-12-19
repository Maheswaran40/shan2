// DOM = Documnet obh=ject model
// document.title = "js"

// function getData(e){
//     e.preventDefault()
//     console.log(document.getElementById("input").value);
// }


// style , innerHTML , innerText , value 
// id , class , tagname 


// document.getElementById("h1tag").style.color = "red"
// document.getElementById("h1tag").style.backgroundColor = "yellow"

// console.log(document.getElementById("h1tag").innerText);
// document.getElementById("h1tag").innerText = "<span>mahes</span>"

// function showData(){
//     document.getElementById("h1tag").innerHTML = "<span>mahes</span>"
// }



function signupFun(e) {
    e.preventDefault()

    let username = document.getElementById("username").value
    let useremail = document.getElementById("useremail").value
    let userpass = document.getElementById("userpass").value

    console.log(username, useremail, userpass);

    localStorage.setItem("user", username)
    localStorage.setItem("useremail", useremail)
    localStorage.setItem("userpassword", userpass)


    window.location.href = "../../index.html"

}

function loginFun(e) {
    e.preventDefault()
    let useremail = document.getElementById("loginemail").value
    let userpass = document.getElementById("loginpass").value


    let registerdEmail = localStorage.getItem("useremail")
    let registerdPass = localStorage.getItem("userpassword")


    if(useremail == registerdEmail && userpass==registerdPass ){
         window.location.href = "./assets/pages/home.html"
         alert("login successful")
    }
    else{
        alert("email or password is invalid")
    }

}




// JSON =  Javascript object notation 

let products = [
    {id:1,name:"samsung",price:90000,image:"../images/samsung.png"},
    {id:2,name:"oppo",price:190000,image:"../images/oppo.png"},
    {id:3,name:"vivo",price:920000,image:"../images/vivo.png"},
    {id:3,name:"vivo pro",price:920000,image:"../images/vivo.png"},
]


function showData(){
    let data = ""

    products.map((value)=>(
        data += `
         <div class="col-lg-4">
            <div class="card">
                <img src="${value.image}"  height="150px" width="150px" alt="">
                <div class="card-body">
                    <span>name:${value.name}</span>
                    <span>price:${value.price}</span>
                </div>
            </div>
        </div>
        `
    ))


    document.getElementById("Showproduct").innerHTML = data
}
showData()





function searchFun(e){
    e.preventDefault()
    let searchData = document.getElementById("input").value
    alert(searchData)

    let searchOutput = products.filter((value)=>value.name.toLowerCase().trim().includes(searchData.toLowerCase().trim()))
    console.log(searchOutput);
    

     let data = ""

    searchOutput.map((value)=>(
        data += `
         <div class="col-lg-4">
            <div class="card">
                <img src="${value.image}"  height="150px" width="150px" alt="">
                <div class="card-body">
                    <span>name:${value.name}</span>
                    <span>price:${value.price}</span>
                </div>
            </div>
        </div>
        `
    ))

    document.getElementById("searchoutputData").innerHTML = data
}