//selecting popupoverlay popupbox addbutton

var popupoverlay=document.querySelector(".popup-overlay")
var popupbox=document.querySelector(".popup-box")
var addbutton=document.getElementById("add-popup-btn")

addbutton.addEventListener("click" ,function(){
    popupoverlay.style.display="block"
    popupbox.style.display="block"
})

//selecting cancel btn
var cancelpopup=document.getElementById("cancel-popup")

cancelpopup.addEventListener("click",function(event){
    event.preventDefault()
    popupoverlay.style.display="none"
    popupbox.style.display="none"
})

//selecting container,add-book,book-title-input,book-authour-input,book-description-input
var container=document.querySelector(".container")
var addbook=document.getElementById("add-book")
var booktitle=document.getElementById("book-title-input")
var bookauthour=document.getElementById("book-authour-input")
var bookdescription=document.getElementById("book-description-input")

addbook.addEventListener("click",function(event){
    event.preventDefault()
    var div=document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML=`<h2>${booktitle.value}</h2>
            <h5>${bookauthour.value}</h5>
            <p>${bookdescription.value}</p>
            <button onclick="dltbook(event)">Delete</button>`
            
        
    
    
    container.append(div)
    popupoverlay.style.display="none"
    popupbox.style.display="none"
})
function dltbook(event)
{
    event.target.parentElement.remove()
}    
