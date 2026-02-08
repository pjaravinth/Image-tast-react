import React from "react"
import ReactDom from "react-dom/client"
import "./style.css"

import one from "./assests/images/download.jpg"
import two from "./assests/images/download1.jpg"
import three from "./assests/images/download2.jpg"
import four from "./assests/images/download3.jpg"
import five from "./assests/images/download4.jpg"
import six from "./assests/images/download5.jpg"
import seven from "./assests/images/download6.jpg"
import eight from "./assests/images/download7.jpg"

const root = ReactDom.createRoot(document.getElementById("root"))

// creating component
function Image()
{
  return(
    <div class="Images">
      <div class="picture">
        <img src={one} alt="Dog" />
        <p>Julies Rabit Paws</p>
      </div>
      <div class="picture"> 
        <img src={two} alt="Dog" />
        <p>The Innocent Look</p>
      </div>
      <div class="picture">
        <img src={three} alt="Dog" />
        <p>Big Eyed Buggy</p>
      </div>
      <div class="picture">
        <img src={four} alt="Dog" />
        <p>The Saint Doggo</p>
      </div>
      <div class="picture">
        <img src={five} alt="Dog" />
        <p>Big Eyed Buggy</p>
      </div>
      <div class="picture">
        <img src={six} alt="Dog" />
        <p>Julies Rabit Ears</p>
      </div>
      <div class="picture">
        <img src={seven} alt="Dog" />
        <p>The Saint Doggo</p>
      </div>
      <div class="picture">
        <img src={eight} alt="Dog" />
        <p>The Innocent Look</p>
      </div>
    </div>
  )
}


root.render(<Image></Image>)