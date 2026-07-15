function countSheeps(list) {
  const sheepCount = list.filter((sheep) => sheep === true).length;
  if (sheepCount === 0) {
    return "UPS!!! Wolfs eaten Sheeps";
  }
  return "There are " + sheepCount + " sheeps in total";
}

const list1 = [
  true,
  true,
  true,
  false,
  true,
  true,
  true,
  true,
  true,
  false,
  true,
  false,
  true,
  false,
  false,
  true,
  true,
  true,
  true,
  true,
  false,
  false,
  true,
  true,
];

const list2 = [false, false, false];

document.getElementById("resultado").innerText = countSheeps(list1);
document.getElementById("resultado2").innerText = countSheeps(list2);
