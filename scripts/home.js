function startAni(element, progress) {
    const animations = element.getAnimations();
    const times = {
        "text-wave": 3000,
        "text-shift": 2000,
    }
    
    for (const ani of animations) {
        const time = times[ani.animationName];
        ani.currentTime = time * progress;
    }
}

const headerText = document.querySelector("#under-construction");
headerText.classList.add("container")

if (headerText) {
    const letters = (headerText.textContent || "").split("")
    headerText.textContent = "";

    for (let i = 0; i < letters.length; i++) {
        let newElement = document.createElement("div")
        newElement.textContent = letters[i];
        newElement.setAttribute("class", "item")

        headerText.appendChild(newElement);
        startAni(newElement, i * 1.4 / letters.length)
    };
}