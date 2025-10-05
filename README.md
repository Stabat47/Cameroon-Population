# 🗺️ Cameroon Regional Population Map

This project visualizes **Cameroon’s regional population distribution** using an **interactive choropleth map** built with **D3.js**.  
Users can hover over each region to see its name and population, and the legend helps interpret the color scale.

---

## 🚀 Features

- **Choropleth Map:** Each of Cameroon’s 10 regions is colored according to its population size.  
- **Interactive Tooltips:** Hover over a region to display its name and population.  
- **Responsive SVG Map:** The map scales with the browser window.  
- **Dynamic Legend:** A color gradient legend shows the population range.  

---

## 📂 Project Structure
```bash 
├── index.html # Main HTML page with the SVG container
├── style.css # Basic styling for page and tooltip
├── script.js # D3.js logic for map rendering and interactivity
├── cm.json # GeoJSON data for Cameroon’s 10 regions
└── README.md # Project documentation
```

---

## 📊 Data Sources

- **GeoJSON:** [SimpleMaps – Cameroon Regions](https://simplemaps.com/data/country-cm)  
- **Population Data (2023 Estimates):**
  - Adamawa: 1,541,800  
  - Centre: 5,487,600  
  - East: 1,283,800  
  - Far North: 5,499,100  
  - Littoral: 4,498,900  
  - North: 3,485,900  
  - Northwest: 2,428,200  
  - West: 2,232,800  
  - South: 835,700  
  - Southwest: 2,098,500  

---

## ⚙️ How to Run

1. Clone or download this repository.  
2. Make sure `index.html`, `style.css`, `script.js`, and `cm.json` are in the same folder.  
3. Start a local server (for example, using VS Code’s **Live Server** extension).  
4. Open `index.html` in your browser.  

> ⚠️ The map will not load if opened directly with `file://` because D3 fetches the GeoJSON via HTTP. A local server is required.

---

## 🛠️ Built With

- [D3.js v7](https://d3js.org/) – For data-driven map rendering and scales  
- **GeoJSON** – For regional boundaries  
- **HTML5/CSS3/JavaScript (ES6)** – For layout, styling, and interactivity

---

## 📷 Screenshot

![screenshot](./image.png)

---

## 💡 Future Improvements

- Add **literacy rate choropleth**.  
- Overlay **city population bubbles**.   
- Make the map **zoomable and pannable**.  

---

## 👨‍💻 Author

Developed by **Landoh Clansy** as part of a data visualization exercise.

---

## 📜 License

This project is licensed under the **MIT License** – you are free to use and modify it.
