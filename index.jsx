import { createRoot } from "react-dom/client";
import { createElement } from "react";

let root = createRoot(document.getElementById("root"));

function MiContenido() {

    return (
        <p>Este es el main content de mi página</p>
    )

}


root.render(
    <div>
        <img src="assets/react-logo.png" />
        <h1>gol</h1>
    </div>
);
