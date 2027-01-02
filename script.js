const random = document.getElementById("random");
const main = document.querySelector("main");

const objectName = document.getElementById("name");
const objectImage = document.getElementById("image")
const objectType = document.getElementById("type");
const objectConstellation = document.getElementById("constellation");

const info = document.getElementById("info")
const details = [
  document.getElementById("magnitude"),
  document.getElementById("size"),
  document.getElementById("distance"),
  document.getElementById("view")
]

let messierObjects = [];
let selectedObject = null;

async function loadMessierObjects() {
  const response = await fetch("messier.json");

  if (!response.ok) {
    throw new Error(`Could not load JSON: ${response.status}`);
  }

  const catalogue = await response.json();
  messierObjects = Object.values(catalogue.data);
}

const objectsLoaded = loadMessierObjects().catch((error) => {
  console.error(error);
  throw error;
});

random.addEventListener("click", async () => {
  try {
    await objectsLoaded;

    if (messierObjects.length === 0) return;

    const object = messierObjects[
      Math.floor(Math.random() * messierObjects.length)
    ];

    selectedObject = object;

    const id = object.messierNumber
    ? `M${object.messierNumber}`
    : "Unknown";

    objectName.textContent = object.name
    ? `ID: ${id} - Name: ${object.name}`
    : `ID: ${id}`;

    objectImage.src = object.image || "";
    objectImage.alt = object.name
    ? `${object.name} image`
    : `${id} image`

    objectType.textContent = `Object type: ${object.type || "Unknown"}`;

    objectConstellation.textContent = `Located in the: ${object.constellation || "Unknown"} constellation`;

    main.hidden = false;
  } catch (error) {
    alert("Could not load messier.json. Run the page from a local web server.");
  }
});

info.addEventListener("click", () => {
  const detailsAreHidden = details[0].hidden;

  details.forEach((detail) => {
    detail.hidden = !detailsAreHidden;
  });
  
  details[0].textContent =
    `Magnitude: ${selectedObject.magnitude ?? "Unknown"}`;
  details[1].textContent =
    `Size: ${selectedObject.size || "Unknown"} light-years`;
  details[2].textContent =
    `Distance: ${selectedObject.distance ?? "Unknown"} light-years`;
  details[3].textContent =
    `It is ${selectedObject.viewingDifficulty || "Unknown"} to see in ${selectedObject.viewingSeason || "Unknown"}`;

  info.textContent = detailsAreHidden ? "Less Info" : "More Info"
})