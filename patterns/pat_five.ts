const pat5 = () => {
  for (let i = 5; i > 0; i--) {
    let row = "";
    for (let j = i; j > 0; j--) {
      row += "*";
    }
    console.log(row);
  }
};

pat5();
