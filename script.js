function generateDrawingBoard(sideLength){
    const frame = document.querySelector('#frame');

    while (frame.lastChild){
        frame.removeChild(frame.lastChild);
    }

    for (let i = 0; i < sideLength; i++){
        const container = document.createElement('div');
        container.classList.add('gridRow');
        for (let j = 0; j < sideLength; j++){
            let gridCell = document.createElement('div');
            gridCell.classList.add('gridCell');
            gridCell.addEventListener('mouseenter', ()=>{gridCell.classList.add('colored');})
            container.appendChild(gridCell);
        }
        frame.appendChild(container);
    }
}

const newDrawingButton = document.querySelector('button');
newDrawingButton.addEventListener('click', function(){
    let size = Number.parseInt(prompt('Please enter the resolution (for one side) of the square.'));
    if (size === NaN) {alert("Couldn't parse as integer. No new board is generated."); return;}
    if (size < 1) size = 1;
    if (size > 100) size = 100;
    generateDrawingBoard(size);
});

generateDrawingBoard(16);