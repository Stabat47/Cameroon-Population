// Population by Region (2025 estimates)
const populationData = {
  "Adamaoua": 1541800,
  "Centre": 5487600,
  "Est": 1283800,
  "Extrême-Nord": 5499100,
  "Littoral": 4498900,
  "Nord": 3485900,
  "Nord-Ouest": 2428200,
  "Ouest": 2232800,
  "Sud": 835700,
  "Sud-Ouest": 2098500
};

const width = 900;
const height = 600;

const svg = d3.select("#map")
  .attr("width", width)
  .attr("height", height);

const tooltip = d3.select("#tooltip");

// Load GeoJSON (cm.json)
d3.json("cm.json").then(geoData => {
  // Projection & Path
  const projection = d3.geoMercator()
    .fitSize([width, height], geoData);

  const path = d3.geoPath().projection(projection);

  // Color Scale
  const populations = Object.values(populationData);
  const colorScale = d3.scaleSequential()
    .domain([d3.min(populations), d3.max(populations)])
    .interpolator(d3.interpolateYlGnBu);

  // Draw Regions
  svg.selectAll("path")
    .data(geoData.features)
    .enter()
    .append("path")
    .attr("d", path)
    .attr("class", "region")
    .attr("fill", d => {
      const regionName = d.properties.name || d.properties.NAME_1 || "";
      return colorScale(populationData[regionName] || 0);
    })
    .on("mouseover", (event, d) => {
      const regionName = d.properties.name || d.properties.NAME_1;
      const pop = populationData[regionName] || 0;
      tooltip.style("opacity", 1)
        .html(`<strong>${regionName}</strong><br>Population: ${pop.toLocaleString()}`)
        .style("left", (event.pageX + 10) + "px")
        .style("top", (event.pageY - 30) + "px");
    })
    .on("mousemove", event => {
      tooltip.style("left", (event.pageX + 10) + "px")
             .style("top", (event.pageY - 30) + "px");
    })
    .on("mouseout", () => tooltip.style("opacity", 0));

  // Legend
  const legendWidth = 300;
  const legendHeight = 12;

  const legendSvg = svg.append("g")
    .attr("class", "legend")
    .attr("transform", `translate(${width - legendWidth - 550}, ${height - 550})`);

  const defs = legendSvg.append("defs");

  const linearGradient = defs.append("linearGradient")
    .attr("id", "legend-gradient");

  linearGradient.selectAll("stop")
    .data(d3.range(0, 1.01, 0.1))
    .enter()
    .append("stop")
    .attr("offset", d => d * 100 + "%")
    .attr("stop-color", d => colorScale(d3.min(populations) + d * (d3.max(populations) - d3.min(populations))));

  legendSvg.append("rect")
    .attr("width", legendWidth)
    .attr("height", legendHeight)
    .style("fill", "url(#legend-gradient)")
    .attr("stroke", "#333")
    .attr("stroke-width", 0.5);

  const legendScale = d3.scaleLinear()
    .domain([d3.min(populations), d3.max(populations)])
    .range([0, legendWidth]);

  const legendAxis = d3.axisBottom(legendScale)
    .ticks(5)
    .tickFormat(d3.format(".2s"));

  legendSvg.append("g")
    .attr("transform", `translate(0, ${legendHeight})`)
    .call(legendAxis);
});
