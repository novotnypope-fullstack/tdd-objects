export function getCohort(student) {
  return student.cohort;
}

export function sortStudents(studentA, studentB) {
  if (studentA.name < studentB.name) {
    return studentA;
  } else if (studentA.name > studentB.name) {
    return studentB;
  }
  return studentA;
}

export function makeFlag(color, icon) {
  return { color, icon };
}

export function increment(obj) {
  return { value: obj.value + 1 };
}

export function getTaxicabDistance(from, to) {
  return Math.abs(from.x - to.x) + Math.abs(from.y - to.y);
}

export function getHerbivores(animals) {
  return animals.filter(animal => animal.isHerbivore);
}

export function getCarnivoreNames(animals) {
  return animals
    .filter(animal => animal.isCarnivore)
    .map(animal => animal.name);
}

export function getTotalCost(cart) {
  return cart.reduce((total, item) => {
    return total + (item.quantity * item.price);
  }, 0);
}

export function zip(keys, values) {
  const result = {};
  for (let i = 0; i < keys.length; i++) {
    result[keys[i]] = values[i];
  }
  return result;
}

export function countCharacters(str) {
  const counts = {};
  for (let char of str) {
    counts[char] = (counts[char] || 0) + 1;
  }
  return counts;
}
