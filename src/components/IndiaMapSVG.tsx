import React, { useState, useEffect } from "react";

interface IndiaMapSVGProps {
  onStateHover: (e: React.MouseEvent<SVGPathElement>, state: string) => void;
  onStateLeave: () => void;
  onStateClick: (state: string) => void;
  availableStates?: string[];
}

// GeoJSON interfaces matching your working code
interface Feature {
  type: "Feature";
  properties: {
    ST_NM: string; // The GeoJSON property name for state names
    NAME_1: string; // Alternative property name in some GeoJSON files
  };
  geometry: {
    type: "Polygon" | "MultiPolygon";
    coordinates: any;
  };
}

interface FeatureCollection {
  type: "FeatureCollection";
  features: Feature[];
}

const INDIA_GEOJSON_URL =
  "https://raw.githubusercontent.com/geohacker/india/master/state/india_telengana.geojson";

const IndiaMapSVG: React.FC<IndiaMapSVGProps> = ({
  onStateHover,
  onStateLeave,
  onStateClick,
  availableStates = [],
}) => {
  const [geoData, setGeoData] = useState<FeatureCollection | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ✅ CORRECT state mapping from GeoJSON properties to your historicalData.ts format
  // This is the CRITICAL part for data connection!
  const stateMapping: { [key: string]: string } = {
    "Andaman and Nicobar": "AndamanAndNicobar",
    "Andhra Pradesh": "AndhraPradesh",
    "Arunachal Pradesh": "ArunachalPradesh",
    Assam: "Assam",
    Bihar: "Bihar",
    Chandigarh: "Chandigarh",
    Chhattisgarh: "Chhattisgarh",
    "Dadra and Nagar Haveli": "DadraAndNagarHaveli",
    "Daman and Diu": "DamanAndDiu",
    Delhi: "Delhi",
    "NCT of Delhi": "Delhi", // Alternative name
    Goa: "Goa",
    Gujarat: "Gujarat",
    Haryana: "Haryana",
    "Himachal Pradesh": "HimachalPradesh",
    "Jammu and Kashmir": "JammuAndKashmir",
    Jharkhand: "Jharkhand",
    Karnataka: "Karnataka",
    Kerala: "Kerala",
    Lakshadweep: "Lakshadweep",
    "Madhya Pradesh": "MadhyaPradesh",
    Maharashtra: "Maharashtra",
    Manipur: "Manipur",
    Meghalaya: "Meghalaya",
    Mizoram: "Mizoram",
    Nagaland: "Nagaland",
    Odisha: "Odisha",
    Orissa: "Odisha", // Alternative name
    Puducherry: "Puducherry",
    Punjab: "Punjab",
    Rajasthan: "Rajasthan",
    Sikkim: "Sikkim",
    "Tamil Nadu": "TamilNadu",
    Telangana: "Telangana",
    Tripura: "Tripura",
    "Uttar Pradesh": "UttarPradesh",
    Uttarakhand: "Uttarakhand",
    Uttaranchal: "Uttarakhand", // Alternative name
    "West Bengal": "WestBengal",
    Ladakh: "Ladakh",
  };

  // Fetch GeoJSON data with proper error handling
  useEffect(() => {
    const fetchGeoData = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(INDIA_GEOJSON_URL);
        if (!response.ok) {
          throw new Error("Failed to fetch map data: " + response.status);
        }

        const data: FeatureCollection = await response.json();
        console.log(
          "✅ Fetched GeoJSON successfully:",
          data.features.length,
          "features"
        );

        // ✅ LOG ALL STATE NAMES for debugging
        console.log(
          "🗺️ All state names in GeoJSON:",
          data.features
            .map((f) => f.properties.ST_NM || f.properties.NAME_1)
            .sort()
        );

        setGeoData(data);
        setLoading(false);
      } catch (err) {
        console.error("❌ Error fetching GeoJSON:", err);
        setError(
          err instanceof Error ? err.message : "Failed to load map data"
        );
        setLoading(false);
      }
    };

    fetchGeoData();
  }, []);

  // Debug available states whenever they change
  useEffect(() => {
    console.log("📊 Available states from props:", availableStates);
  }, [availableStates]);

  // ✅ IMPROVED D3-style projection - no clipping, perfect fit
  const createPath = (feature: Feature): string => {
    // Simple coordinate-to-SVG transformation (no D3 dependency needed)
    const project = (coord: [number, number]): [number, number] => {
      const [lng, lat] = coord;

      // India bounds: longitude 68-97, latitude 8-37
      // Map to SVG viewBox with padding to prevent clipping
      const padding = 50;
      const x = ((lng - 68) / (97 - 68)) * (1000 - 2 * padding) + padding;
      const y = 1000 - padding - ((lat - 8) / (37 - 8)) * (1000 - 2 * padding);

      return [Math.max(0, Math.min(1000, x)), Math.max(0, Math.min(1000, y))];
    };

    const processCoordinates = (
      coords: any,
      isMultiPolygon: boolean = false
    ): string => {
      try {
        if (isMultiPolygon) {
          // MultiPolygon: array of polygons
          return coords
            .map((polygon: any) =>
              polygon.map((ring: any) => processRing(ring)).join(" ")
            )
            .join(" ");
        } else {
          // Polygon: array of rings
          return coords.map((ring: any) => processRing(ring)).join(" ");
        }
      } catch (error) {
        console.warn("Error processing coordinates:", error);
        return "";
      }
    };

    const processRing = (ring: [number, number][]): string => {
      if (ring.length < 3) return "";

      return (
        ring
          .map((coord, i) => {
            const [x, y] = project(coord);
            return i === 0
              ? "M" + x.toFixed(1) + "," + y.toFixed(1)
              : "L" + x.toFixed(1) + "," + y.toFixed(1);
          })
          .join(" ") + "Z"
      );
    };

    const isMultiPolygon = feature.geometry.type === "MultiPolygon";
    return processCoordinates(feature.geometry.coordinates, isMultiPolygon);
  };

  // Event handlers
  const getStateName = (feature: Feature): string => {
    return feature.properties.ST_NM || feature.properties.NAME_1 || "Unknown";
  };

  const handleStateClick = (feature: Feature) => {
    const stateName = getStateName(feature);
    const mappedStateName = stateMapping[stateName];

    console.log("🖱️ Clicked:", stateName, "->", mappedStateName);
    console.log("📊 Available states:", availableStates);
    console.log(
      "✅ Has data:",
      mappedStateName && availableStates.includes(mappedStateName)
    );

    if (mappedStateName) {
      onStateClick(mappedStateName);
    } else {
      // Fallback for unmapped states
      onStateClick(stateName);
    }
  };

  const handleStateHover = (
    e: React.MouseEvent<SVGPathElement>,
    feature: Feature
  ) => {
    const stateName = getStateName(feature);
    const mappedStateName = stateMapping[stateName];

    console.log("🖱️ Hovered:", stateName, "->", mappedStateName);

    if (mappedStateName && availableStates.includes(mappedStateName)) {
      onStateHover(e, mappedStateName);
    } else {
      onStateHover(e, stateName + ": No data for this period");
    }
  };

  // ✅ CORRECTED Styling - ALL states look the same by default, only hover changes
  const getPathStyle = (feature: Feature) => {
    return {
      // ✅ ALL STATES SAME NEUTRAL STYLE - no permanent highlighting
      fill: "rgba(75, 85, 99, 0.2)", // Neutral gray, slightly transparent
      stroke: "#9ca3af", // Neutral gray border
      strokeWidth: 0.8,
      cursor: "pointer",
      opacity: 1,
      transition: "all 0.3s ease",
    };
  };

  const getHoverStyle = (feature: Feature) => {
    const stateName = getStateName(feature);
    const mappedStateName = stateMapping[stateName];
    const hasData = availableStates.includes(mappedStateName || "");

    return {
      // ✅ DIFFERENT hover colors based on data availability
      fill: hasData ? "rgba(251, 191, 36, 0.7)" : "rgba(107, 114, 128, 0.5)", // Golden if has data, gray if not
      stroke: hasData ? "#fbbf24" : "#9ca3af",
      strokeWidth: hasData ? 2 : 1.5,
      opacity: 1,
    };
  };

  // Loading state
  if (loading) {
    return (
      <div className="w-full h-full flex items-center justify-center min-h-[500px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-yellow-500 mx-auto mb-4"></div>
          <p className="text-gray-300 text-lg">Loading India map...</p>
          <p className="text-gray-500 text-sm mt-2">
            Fetching geographical data...
          </p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="w-full h-full flex items-center justify-center min-h-[500px]">
        <div className="text-center text-red-400 max-w-md">
          <div className="text-6xl mb-4">⚠️</div>
          <p className="text-lg font-semibold mb-2">Map Loading Failed</p>
          <p className="text-sm mb-4">{error}</p>
          <div className="bg-red-900/20 p-4 rounded-lg border border-red-700/30">
            <p className="text-xs">
              Please check your internet connection and try refreshing the page
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!geoData) {
    return (
      <div className="w-full h-full flex items-center justify-center min-h-[500px]">
        <p className="text-gray-300">No map data available</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg
        viewBox="0 0 1000 1000"
        className="w-full h-full max-w-4xl max-h-[600px]"
        preserveAspectRatio="xMidYMid meet"
        style={{
          minHeight: "400px",
          background:
            "radial-gradient(ellipse at center, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.9) 100%)",
        }}
      >
        {/* ✅ NO GLOW FILTER - removed completely */}

        <g className="states">
          {geoData.features.map((feature, index) => {
            const stateName = getStateName(feature);
            const pathData = createPath(feature);

            if (!pathData) {
              console.warn("⚠️ No path data for", stateName);
              return null;
            }

            return (
              <path
                key={stateName + "-" + index}
                d={pathData}
                style={getPathStyle(feature)}
                onClick={() => handleStateClick(feature)}
                onMouseEnter={(e) => handleStateHover(e, feature)}
                onMouseLeave={onStateLeave}
                onMouseOver={(e) => {
                  const target = e.target as SVGPathElement;
                  Object.assign(target.style, getHoverStyle(feature));
                }}
                onMouseOut={(e) => {
                  const target = e.target as SVGPathElement;
                  Object.assign(target.style, getPathStyle(feature));
                }}
                // ✅ NO FILTER - removed glow effect
              />
            );
          })}
        </g>
      </svg>
    </div>
  );
};

export default IndiaMapSVG;
