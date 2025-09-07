import React from "react";
import { Link } from "react-router-dom";
import "../styles/Page.css";

type Region = {
  name: string;
  className: string;
  countries: string[];
};

const regions: Region[] = [
  { name: "North America", className: "north", countries: ["Bermuda","Canada","Mexico","United States"] },
  { name: "South America", className: "south", countries: ["Argentina","Bolivia","Brazil","Chile","Colombia","Ecuador","French Guiana","Guyana","Paraguay","Peru","Uruguay","Venezuela"] },
  { name: "Europe", className: "europe", countries: ["Albania","Andorra","Austria","Azerbaijan","Belarus","Belgium","Bosnia and Herzegovina","Bulgaria","Croatia","Cyprus","Czech Republic","Denmark","Estonia","Finland","France","Germany","Gibraltar","Greece","Guernsey","Hungary","Iceland","Ireland","Italy","Kosovo","Latvia","Liechtenstein","Lithuania","Luxembourg","Macedonia","Malta","Moldova","Monaco","Montenegro","Netherlands","Norway","Poland","Portugal","Romania","Russia","San Marino","Serbia","Slovakia","Slovenia","Spain","Sweden","Switzerland","Turkey","Ukraine","United Kingdom","Vatican City"] },
  { name: "Asia", className: "asia", countries: ["Hong Kong","India","Indonesia","Japan","Lebanon","Malaysia","Pakistan","Philippines","Singapore","South Korea","Taiwan","Thailand"] },
  { name: "Central America", className: "central", countries: ["Belize","Costa Rica","El Salvador","Guatemala","Honduras","Nicaragua","Panama"] },
  { name: "Africa", className: "africa", countries: ["Algeria","Angola","Burkina Faso","Cameroon","Cape Verde","Chad","Equatorial Guinea","Ghana","Ivory Coast","Kenya","Libya","Madagascar","Malawi","Mali","Mauritius","Morocco","Mozambique","Niger","Nigeria","Senegal","Seychelles","South Africa","Tanzania","Tunisia","Uganda","Zambia"] },
  { name: "Pacific", className: "pacific", countries: ["Australia","Fiji","French Polynesia","New Zealand","Papua New Guinea"] },
  { name: "Middle East", className: "middle", countries: ["Bahrain","Egypt","Iraq","Israel","Jordan","Kuwait","Oman","Palestine","Qatar","Saudi Arabia","United Arab Emirates","Yemen"] },
];

const Page: React.FC = () => {
  return (
    <div className="page-container">
      {regions.map((region, index) => (
        <div key={index} className={`region ${region.className}`}>
          <h4>{region.name}</h4>
          <ul>
            {region.countries.map((country, i) => (
              <li key={i} style={{ cursor: "pointer" }}>
                <Link to={`/country/${encodeURIComponent(country)}`}>
                  {country}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Page;
