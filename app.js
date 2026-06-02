function postAnnouncement() {
   
    let userInput = document.getElementById("messageInput").value;
    
    let outputBox = document.getElementById("outputBox");
    
    
    outputBox.innerText = userInput;
    
    
    document.getElementById("messageInput").value = "";
}