let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

let input = "";

for(let i = 0; i < buttons.length; i++){

    buttons[i].addEventListener("click", function(){

        let value = this.innerText;

        if(value === "AC"){
            input = "";
            display.value = "";
        }

        else if(value === "DEL"){
            input = input.slice(0, -1);
            display.value = input;
        }

        else if(value === "="){
            try{
                input = eval(input);
                display.value = input;
            }
            catch{
                display.value = "Error";
                input = "";
            }
        }

        else{
            input += value;
            display.value = input;
        }

    });
}
