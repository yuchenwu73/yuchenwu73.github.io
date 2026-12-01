(() => {
  const image = document.querySelector("#case-image");
  const note = document.querySelector("#case-note");
  const buttons = [...document.querySelectorAll("button[data-view]")];
  const views = {
    full: {
      alt: "Full airport image from DIOR-RSVG with the selected crop window outlined in dashed blue.",
      note: "The dashed blue outline marks the window selected by the SFT checkpoint."
    },
    crop: {
      alt: "Enlarged crop of the same scene, as seen by the grounding model.",
      note: "The selected 200 × 200 pixel region is enlarged to 512 × 512 for the second observation."
    },
    prediction: {
      alt: "Selected crop of the airplanes with dashed teal ground truth and solid orange prediction boxes.",
      note: "Dashed teal marks the ground truth. Solid orange marks the prediction. For the same SFT checkpoint, IoU rises from 0.000 without cropping to 0.923 with adaptive cropping."
    }
  };
  function select(button) {
    const key = button.dataset.view;
    image.src = `assets/case-${key}.png`;
    image.alt = views[key].alt;
    note.textContent = views[key].note;
    for (const other of buttons) other.setAttribute("aria-pressed", String(other === button));
  }
  buttons.forEach((button, index) => {
    button.addEventListener("click", () => select(button));
    button.addEventListener("keydown", (event) => {
      let next;
      if (event.key === "ArrowLeft") next = (index + buttons.length - 1) % buttons.length;
      else if (event.key === "ArrowRight") next = (index + 1) % buttons.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = buttons.length - 1;
      else return;
      event.preventDefault();
      buttons[next].focus();
      select(buttons[next]);
    });
  });
})();
