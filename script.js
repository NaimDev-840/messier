const random = document.getElementById("random");
const main = document.querySelector("main");

const objectName = document.getElementById("name");
const objectType = document.getElementById("type");
const objectConstellation = document.getElementById("constellation");
const objectMagnitude = document.getElementById("magnitude");

let messierObjects = [];

async function loadMessierObjects() {
  const response = await fetch("messier.json");

  if (!response.ok) {
    throw new Error(`Could not load JSON: ${response.status}`);
  }

  messierObjects = await response.json();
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

    objectName.textContent = object.name
    ? `ID: ${object.id} - Name: ${object.name}`
    : `ID: ${object.id}`;
    
    objectType.textContent =
    `Object type: ${object.type || "Unknown"}`;

    objectConstellation.textContent =
    `Located in the: ${object.constellation || "Unknown"} constellation`;
    
    objectMagnitude.textContent =
    `Magnitude: ${object.magnitude ?? "Unknown"}`;

    main.hidden = false;
  } catch (error) {
    alert("Could not load messier.json. Run the page from a local web server.");
  }
});