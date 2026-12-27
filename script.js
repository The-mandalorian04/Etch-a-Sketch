const container = document.querySelector(".container");

for(let i=0; i<256; i++) {
    let square = document.createElement("div");
    square.className = "square";
    container.appendChild(square);
    square.addEventListener("mouseover", 
    () => square.classList.add("color"));
}

let input;
const button = document.querySelector("button");
button.addEventListener("click", 
    () => {
        input = prompt("Please provide the grid's dimensions(]1;100[]): ");
        while(input>100 || input<1) input = prompt("Please provide the grid's dimensions: ");
        function changeGrid(input) {
            let value = Number(input);
            container.replaceChildren();
            for(let i = 0; i < value*value; i++) {
                let square = document.createElement("div");
                square.style.cssText = `width: ${100/value}%;aspect-ratio:1;border:1px solid #ccc;`
                container.appendChild(square);
                square.addEventListener("mouseover", 
                () => square.classList.add("color"));
            }

        }
        changeGrid(input);
    });
