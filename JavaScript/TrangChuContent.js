class Content extends HTMLElement {
  connectedCallback() {
    const side = this.getAttribute("side");
    if (side == "left") {
      this.innerHTML = `
      <div>
        <div style="display: flex; width: 100%;padding-top:10px;padding-bottom:10px; justify-content: space-between">
           <img src="./Images/logo.jpg"
            alt=""
            style="
              padding: 0px;
              margin: 0px;
              width: 40%;
              height: 10vh;
              border: 1px solid black;
              border-radius: 4px;
            "
          />
          <div
            style="
              padding: 0px;
              margin: 0px;
              width: 58%;
              height: 10vh;
              border: 1px solid black;
              border-radius: 4px;
            "
          >
            abcef
          </div>
        </div>
      </div>`;
    }
    if (side == "right") {
      this.innerHTML = `
      <div>
        <div style="display: flex; width: 100%;padding-top:10px;padding-bottom:10px; justify-content: space-between">
        <div
            style="
              padding: 0px;
              margin: 0px;
              width: 58%;
              height: 10vh;
              border: 1px solid black;
              border-radius: 4px;
            "
          >
            abcef
          </div>
           <img
            alt=""
            style="
              padding: 0px;
              margin: 0px;
              width: 40%;
              height: 10vh;
              border: 1px solid black;
              border-radius: 4px;
            "
          />
          
        </div>
      </div>`;
    }
  }
}

customElements.define("chu-de", Content);
