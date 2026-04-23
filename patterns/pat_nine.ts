const patNineErect = () => {
  // For rows
  for (let i = 0; i < 5; i++) {
    let row = "";

    // For white space
    for (let j = 0; j <= 5 - i - 1; j++) {
      row += " ";
    }

    for (let l = 0; l <= i * 2 - 1; l++) {
      row += "*";
    }

    console.log(row);
  }
};

const patNineInverted = () => {
  // For rows
  for (let i = 5; i > 0; i--) {
    let row = "";

    // For white space
    for (let j = 0; j < 5 - i; j++) {
      row += " ";
    }

    for (let l = 0; l < i * 2 - 1; l++) {
      row += "*";
    }

    console.log(row);
  }
};

patNineErect();
patNineInverted();
