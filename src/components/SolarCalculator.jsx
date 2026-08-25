import { useState } from "react";
import "./SolarCalculator.css";

function SolarCalculator() {
  const [monthlyBill, setMonthlyBill] = useState("");
  const [propertyType, setPropertyType] = useState("Residential");
  const [location, setLocation] = useState("");
  const [roofArea, setRoofArea] = useState("");

  const calculateEstimate = () => {
    const bill = Number(monthlyBill);
    const area = Number(roofArea);

    if (!bill || bill <= 0) {
      return {
        capacity: "—",
        generation: "—",
        savings: "—",
        impact: "—",
      };
    }

    /*
      These are simplified indicative calculations
      for website estimation only.

      They are NOT a quotation or guaranteed savings.
    */

    const estimatedCapacityByBill = bill / 1200;
    const estimatedCapacityByArea = area
      ? area / 100
      : estimatedCapacityByBill;

    const capacity = Math.max(
      1,
      Math.min(
        estimatedCapacityByBill,
        estimatedCapacityByArea
      )
    );

    const generation = capacity * 120;

    const savings = bill * 0.65;

    const environmentalImpact = capacity * 1.2;

    return {
      capacity: `${capacity.toFixed(1)} kW`,
      generation: `${Math.round(generation)} kWh/month`,
      savings: `₹${Math.round(savings).toLocaleString("en-IN")}/month`,
      impact: `${environmentalImpact.toFixed(1)} tons/year`,
    };
  };

  const estimate = calculateEstimate();

  return (
    <section className="calculator-section">

      <div className="calculator-container">

        <div className="calculator-heading">

          <span className="section-eyebrow">
            SOLAR SAVINGS
          </span>

          <h2>
            Understand Your
            <span>Solar Potential</span>
          </h2>

          <p>
            Get an indicative estimate based on your electricity
            usage and property details.
          </p>

        </div>

        <div className="calculator-card">

          <div className="calculator-form">

            <div className="form-group">
              <label htmlFor="monthlyBill">
                Monthly Electricity Bill
              </label>

              <div className="input-with-prefix">
                <span>₹</span>

                <input
                  id="monthlyBill"
                  type="number"
                  min="0"
                  placeholder="Example: 5000"
                  value={monthlyBill}
                  onChange={(event) =>
                    setMonthlyBill(event.target.value)
                  }
                />
              </div>
            </div>


            <div className="form-group">
              <label htmlFor="propertyType">
                Property Type
              </label>

              <select
                id="propertyType"
                value={propertyType}
                onChange={(event) =>
                  setPropertyType(event.target.value)
                }
              >
                <option>Residential</option>
                <option>Commercial</option>
                <option>Industrial</option>
                <option>Agricultural</option>
              </select>
            </div>


            <div className="form-group">
              <label htmlFor="location">
                Location
              </label>

              <input
                id="location"
                type="text"
                placeholder="Enter your location"
                value={location}
                onChange={(event) =>
                  setLocation(event.target.value)
                }
              />
            </div>


            <div className="form-group">
              <label htmlFor="roofArea">
                Approximate Roof Area
              </label>

              <div className="input-with-suffix">
                <input
                  id="roofArea"
                  type="number"
                  min="0"
                  placeholder="Example: 1000"
                  value={roofArea}
                  onChange={(event) =>
                    setRoofArea(event.target.value)
                  }
                />

                <span>sq.ft</span>
              </div>
            </div>

          </div>


          <div className="calculator-results">

            <div className="results-header">
              <span>ESTIMATED RESULTS</span>

              <small>
                Indicative only
              </small>
            </div>


            <div className="result-grid">

              <div className="result-item">
                <span>Estimated Solar Capacity</span>
                <strong>{estimate.capacity}</strong>
              </div>

              <div className="result-item">
                <span>Estimated Generation</span>
                <strong>{estimate.generation}</strong>
              </div>

              <div className="result-item">
                <span>Potential Savings</span>
                <strong>{estimate.savings}</strong>
              </div>

              <div className="result-item">
                <span>Environmental Impact</span>
                <strong>{estimate.impact}</strong>
              </div>

            </div>


            <p className="calculator-disclaimer">
              Estimates are indicative and may vary depending on
              location, electricity usage, roof conditions,
              system configuration and other site-specific factors.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default SolarCalculator;