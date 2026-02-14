+ function searchfood(){
        let input=document.getElementById("searchinput").value.toLowerCase();
        let restaurants=document.querySelectorAll(".restaurant");
        restaurants.forEach(res=>{
            let name=res.querySelector("h3").innerText.toLowerCase();
            if(name.includes(input)){
                res.style.display="block";
            }
            else
            {
                
                res.style.display="none";
            }
            
        })
        function gomenupage(){
            window.location.href="menupage.html";
        }
    }
