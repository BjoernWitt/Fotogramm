let titles = [
      "Gefühlszonen"
    , "Garten" 
    , "Autoscooter" 
    , "Synthesizer"
    , "PlexyDrum" 
    , "Hamburg" 
    , "Venedig" 
    , "Tannebaum" 
    , "Bude" 
    , "JoghurtBecherBurg" 
    , "Keller" 
    , "Feedback" 
    , "LampeGarten"

];

let imagePath =  [
      "Gefühlszonen.png"
    , "Garten.jpg" 
    , "Autoscooter.jpg" 
    , "Synthesizer.jpg"
    , "PlexyDrum.jpg" 
    , "Hamburg.jpg" 
    , "Venedig.jpg" 
    , "Tannebaum.jpg" 
    , "Bude.jpg" 
    , "JoghurtBecherBurg.jpg" 
    , "Keller.jpg" 
    , "Feedback.jpg" 
    , "LampeGarten.jpg"
];

function render() {
    let contentRef = document.getElementById("thumbnails");
    for (let index=0; index < titles.length; index++) {
        contentRef.innerHTML += getSingleElementHTML(index); 
    }
}

function getSingleElementHTML(index) {
    return `<img class="single-element" 
                 src="./assets/images/${imagePath[index]}" 
                 title="${titles[index]}" 
                 alt="${titles[index]}"
                 onClick="javascript:show(${index});"
                 />`;
}

function show(index) {
    alert(index);
}