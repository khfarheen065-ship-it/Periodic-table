
const rows=[
  //row 1
  [
     { name: "Hydrogen", symbol: "H", number: 1, color: "pink"},
     null,null,null,null,null,null,null,null,,null,null,null,null,null,null,null,
     { name: "Helium", symbol: "He", number: 2, color: "skyblue" },
  ],
   //row 2
     [
    { name: "Lithium", symbol: "Li", number: 3, color: "lightgreen" },
    { name: "Beryllium", symbol: "Be", number: 4, color: "silver" },
    null,null,null,null,null,,null,null,null,null,
    { name: "Boron", symbol: "B", number: 5, color: "teal" },
    { name: "Carbon", symbol: "C", number: 6, color: "aqua" },
    { name: "Nitrogen", symbol: "N", number: 7, color: "aqua" },
    { name: "Oxygen", symbol: "O", number: 8, color: "aqua" },
    { name: "Fluorine", symbol: "F", number: 9, color: "green" },
    { name: "Neon", symbol: "Ne", number: 10, color: "skyblue" },
  ],
  //row3
  [
    { name: "Sodium", symbol: "Na", number: 11, color: "lightgreen" },
    { name: "Magnesium", symbol: "Mg", number: 12, color: "silver" },
    null,null,null,null,null,null,null,null,null,null,
    { name: "Aluminium", symbol: "Al", number: 13, color: "yellow" },
    { name: "Silicon", symbol: "Si", number: 14, color: "teal" },
    { name: "Phosphorus", symbol: "P", number: 15, color: "aqua" },
    { name: "Sulphur", symbol: "S", number: 16, color: "aqua" },
    { name: "Chlorine", symbol: "Cl", number: 17, color: "green" },
    { name: "Argon", symbol: "Ar", number: 18, color: "skyblue" },
  ],
  //row 4
[
  { name: "Potassium", symbol: "K", number: 19, color: "lightgreen" },
  { name: "Calcium", symbol: "Ca", number: 20, color: "silver" },
  { name: "Scandium", symbol: "Sc", number: 21, color: "orange" },
  { name: "Titanium", symbol: "Ti", number: 22, color: "orange" },
  { name: "Vanadium", symbol: "V", number: 23, color: "orange" },
  { name: "Chromium", symbol: "Cr", number: 24, color: "orange" },
  { name: "Manganese", symbol: "Mn", number: 25, color: "orange" },
  { name: "Iron", symbol: "Fe", number: 26, color: "orange" },
  { name: "Cobalt", symbol: "Co", number: 27, color: "orange" },
  { name: "Nickel", symbol: "Ni", number: 28, color: "orange" },
  { name: "Copper", symbol: "Cu", number: 29, color: "orange" },
  { name: "Zinc", symbol: "Zn", number: 30, color: "orange" },
  { name: "Gallium", symbol: "Ga", number: 31, color: "yellow" },
  { name: "Germanium", symbol: "Ge", number: 32, color: "teal" },
  { name: "Arsenic", symbol: "As", number: 33, color: "teal" },
  { name: "Selenium", symbol: "Se", number: 34, color: "aqua" },
  { name: "Bromine", symbol: "Br", number: 35, color: "green" },
  { name: "Krypton", symbol: "Kr", number: 36, color: "skyblue" },
],

// row 5
[
  { name: "Rubidium", symbol: "Rb", number: 37, color: "lightgreen" },
  { name: "Strontium", symbol: "Sr", number: 38, color: "silver" },
  { name: "Yttrium", symbol: "Y", number: 39, color: "orange" },
  { name: "Zirconium", symbol: "Zr", number: 40, color: "orange" },
  { name: "Niobium", symbol: "Nb", number: 41, color: "orange" },
  { name: "Molybdenum", symbol: "Mo", number: 42, color: "orange" },
  { name: "Technetium", symbol: "Tc", number: 43, color: "orange" },
  { name: "Ruthenium", symbol: "Ru", number: 44, color: "orange" },
  { name: "Rhodium", symbol: "Rh", number: 45, color: "orange" },
  { name: "Palladium", symbol: "Pd", number: 46, color: "orange" },
  { name: "Silver", symbol: "Ag", number: 47, color: "orange" },
  { name: "Cadmium", symbol: "Cd", number: 48, color: "orange" },
  { name: "Indium", symbol: "In", number: 49, color: "yellow" },
  { name: "Tin", symbol: "Sn", number: 50, color: "yellow" },
  { name: "Antimony", symbol: "Sb", number: 51, color: "teal" },
  { name: "Tellurium", symbol: "Te", number: 52, color: "aqua" },
  { name: "Iodine", symbol: "I", number: 53, color: "green" },
  { name: "Xenon", symbol: "Xe", number: 54, color: "skyblue" },
],
  //row 6
[
  { name: "Cesium", symbol: "Cs", number: 55, color: "lightgreen" },
  { name: "Barium", symbol: "Ba", number: 56, color: "silver" },
  { name: "Lanthanides", symbol: "La-Lu", number: "57-71", color: "silver", },
  { name: "Hafnium", symbol: "Hf", number: 72, color: "orange" },
  { name: "Tantalum", symbol: "Ta", number: 73, color: "orange" },
  { name: "Tungsten", symbol: "W", number: 74, color: "orange" },
  { name: "Rhenium", symbol: "Re", number: 75, color: "orange" },
  { name: "Osmium", symbol: "Os", number: 76, color: "orange" },
  { name: "Iridium", symbol: "Ir", number: 77, color: "orange" },
  { name: "Platinum", symbol: "Pt", number: 78, color: "orange" },
  { name: "Gold", symbol: "Au", number: 79, color: "orange" },
  { name: "Mercury", symbol: "Hg", number: 80, color: "orange" },
  { name: "Thallium", symbol: "Tl", number: 81, color: "yellow" },
  { name: "Lead", symbol: "Pb", number: 82, color: "yellow" },
  { name: "Bismuth", symbol: "Bi", number: 83, color: "yellow" },
  { name: "Polonium", symbol: "Po", number: 84, color: "teal" },
  { name: "Astatine", symbol: "At", number: 85, color: "green" },
  { name: "Radon", symbol: "Rn", number: 86, color: "skyblue" }
],


  //row 7
[
  { name: "Francium", symbol: "Fr", number: 87, color: "lightgreen" },
  { name: "Radium", symbol: "Ra", number: 88, color: "silver" },
  { name: "Actinides", symbol: "Ac–Lr", number: "89–103", color: "skyblue", },
  { name: "Rutherfordium", symbol: "Rf", number: 104, color: "orange" },
  { name: "Dubnium", symbol: "Db", number: 105, color: "orange" },
  { name: "Seaborgium", symbol: "Sg", number: 106, color: "orange" },
  { name: "Bohrium", symbol: "Bh", number: 107, color: "orange" },
  { name: "Hassium", symbol: "Hs", number: 108, color: "orange" },
  { name: "Meitnerium", symbol: "Mt", number: 109, color: "orange" },
  { name: "Darmstadtium", symbol: "Ds", number: 110, color: "orange" },
  { name: "Roentgenium", symbol: "Rg", number: 111, color: "orange" },
  { name: "Copernicium", symbol: "Cn", number: 112, color: "orange" },
  { name: "Nihonium", symbol: "Nh", number: 113, color: "yellow" },
  { name: "Flerovium", symbol: "Fl", number: 114, color: "yellow" },
  { name: "Moscovium", symbol: "Mc", number: 115, color: "yellow" },
  { name: "Livermorium", symbol: "Lv", number: 116, color: "teal" },
  { name: "Tennessine", symbol: "Ts", number: 117, color: "green" },
  { name: "Oganesson", symbol: "Og", number: 118, color: "skyblue" }
],

  [
  null,
  null,
  { name: "Lanthanum", symbol: "La", number: 57, color: "silver" },
  { name: "Cerium", symbol: "Ce", number: 58, color: "silver" },
  { name: "Praseodymium", symbol: "Pr", number: 59, color: "silver" },
  { name: "Neodymium", symbol: "Nd", number: 60, color: "silver" },
  { name: "Promethium", symbol: "Pm", number: 61, color: "silver" },
  { name: "Samarium", symbol: "Sm", number: 62, color: "silver" },
  { name: "Europium", symbol: "Eu", number: 63, color: "silver" },
  { name: "Gadolinium", symbol: "Gd", number: 64, color: "silver" },
  { name: "Terbium", symbol: "Tb", number: 65, color: "silver" },
  { name: "Dysprosium", symbol: "Dy", number: 66, color: "silver" },
  { name: "Holmium", symbol: "Ho", number: 67, color: "silver" },
  { name: "Erbium", symbol: "Er", number: 68, color: "silver" },
  { name: "Thulium", symbol: "Tm", number: 69, color: "silver" },
  { name: "Ytterbium", symbol: "Yb", number: 70, color: "silver" },
  { name: "Lutetium", symbol: "Lu", number: 71, color: "silver" },
],
[
  null,
  null,
  { name: "Actinium", symbol: "Ac", number: 89, color: "skyblue" },
  { name: "Thorium", symbol: "Th", number: 90, color: "skyblue" },
  { name: "Protactinium", symbol: "Pa", number: 91, color: "skyblue" },
  { name: "Uranium", symbol: "U", number: 92, color: "skyblue" },
  { name: "Neptunium", symbol: "Np", number: 93, color: "skyblue" },
  { name: "Plutonium", symbol: "Pu", number: 94, color: "skyblue" },
  { name: "Americium", symbol: "Am", number: 95, color: "skyblue" },
  { name: "Curium", symbol: "Cm", number: 96, color: "skyblue" },
  { name: "Berkelium", symbol: "Bk", number: 97, color: "skyblue" },
  { name: "Californium", symbol: "Cf", number: 98, color: "skyblue" },
  { name: "Einsteinium", symbol: "Es", number: 99, color: "skyblue" },
    { name: "Fermium", symbol: "Fm", number: 100, color: "skyblue" },
  { name: "Mendelevium", symbol: "Md", number: 101, color: "skyblue" },
  { name: "Nobelium", symbol: "No", number: 102, color: "skyblue" },
  { name: "Lawrencium", symbol: "Lr", number: 103, color: "skyblue" },
],

] ;

const table = document.getElementById("periodicTable");

    for (let i = 0; i < rows.length; i++) {
  const tr = document.createElement("tr");
  
  for (let j = 0; j < rows[i].length; j++) {
    const element = rows[i][j];
    const td = document.createElement("td");
   if (element) {
      td.style.backgroundColor = element.color;
      td.innerHTML = 
        "<small>" + element.number + "</small><br>" + 
        "<strong>" + element.symbol + "</strong><br>" + 
        "<small>" + element.name + "</small>" ;

      
      td.onclick = function () {
        showDetails(element.name, element.symbol, element.number);
      };
    } else {
      
      td.style.border = "none";
    }

    tr.appendChild(td); 
  };

  table.appendChild(tr); 
};
  
  function showDetails(name, symbol, number) {
    document.getElementById('modalName').textContent = name;
    document.getElementById('modalSymbol').textContent = symbol;
    document.getElementById('modalNumber').textContent = number;
    document.getElementById('elementModal').style.display = 'block';
   
  }

  function closeModal() {
    document.getElementById('elementModal').style.display = 'none';
  }
