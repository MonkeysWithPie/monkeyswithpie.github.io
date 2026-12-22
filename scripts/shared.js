function addPopoverListeners(tooltip, source) {
    const open = () => {
        tooltip.showPopover({ source })
    }

    const close = () => {
        tooltip.hidePopover()
    }

    source.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            open()
        }
    })
    source.addEventListener("mouseover", open)
    source.addEventListener("mouseout", close)
    source.addEventListener("focus", open)
    source.addEventListener("blur", close)
}

const headers = document.getElementsByTagName("h1")
const barSvg = `<svg width="27.5" height="32" viewBox="0 0 27.5 32" xmlns="http://www.w3.org/2000/svg" class="bar-svg">
<path style="fill:#000000;fill-opacity:1;stroke:var(--c);stroke-width:8;stroke-dasharray:none;stroke-opacity:1"
d="M 26.760878,-7.6962025 0.97184841,38.413502"/>
</svg>`

const timePerBar = 2500;
let exOffset = 1;
for (const header of headers) {
    const headerContainer = document.createElement("div")
    headerContainer.classList.add("for-header");
    headerContainer.style.setProperty("--c", header.style.getPropertyValue("--c"));

    const headerBar = document.createElement("div");
    headerBar.classList.add("header-bars");
    
    header.parentNode.insertBefore(headerContainer, header);
    headerContainer.appendChild(header.cloneNode(true));
    headerContainer.appendChild(headerBar)
    header.remove()

    for (let i = 0; i < 4; i++) {
        const barSvgContainer = document.createElement("div")
        barSvgContainer.innerHTML = barSvg
        headerBar.appendChild(barSvgContainer)
        const svg = barSvgContainer.getElementsByClassName("bar-svg")[0]

        svg.getAnimations().forEach((animation) => {
            animation.currentTime = i * timePerBar + exOffset
        })
        svg.style.setProperty("--offset", `-${svg.clientWidth * i}px`)
        barSvgContainer.getElementsByTagName("path")[0].getAnimations().forEach((animation) => {
            animation.currentTime = i * timePerBar + exOffset
        })
    }
    exOffset += (Math.random() * timePerBar * 0.4) + 300
}