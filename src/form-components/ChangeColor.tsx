import React, { useState } from "react";

export function ChangeColor(): React.JSX.Element {
    const colors: string[] = [
        "red",
        "orange",
        "yellow",
        "green",
        "blue",
        "purple",
        "pink",
        "black",
    ];

    const [selectedColor, setSelectedColor] = useState<string>(colors[0]);

    return (
        <div>
            <h3>Change Color</h3>

            {colors.map((color) => (
                <label key={color} style={{ marginRight: "10px" }}>
                    <input
                        type="radio"
                        name="color"
                        value={color}
                        checked={selectedColor === color}
                        onChange={(e) => {
                            setSelectedColor(e.target.value);
                        }}
                    />
                    <span
                        style={{ backgroundColor: color, padding: "2px 6px" }}
                    >
                        {color}
                    </span>
                </label>
            ))}

            <div
                data-testid="colored-box"
                style={{
                    marginTop: "10px",
                    padding: "10px",
                    backgroundColor: selectedColor,
                    color: "white",
                    fontWeight: "bold",
                }}
            >
                {selectedColor}
            </div>

            <p style={{ marginTop: "10px" }}>
                You have chosen{" "}
                <span
                    style={{
                        backgroundColor: selectedColor,
                        padding: "2px 6px",
                        fontWeight: "bold",
                    }}
                >
                    {selectedColor}
                </span>
            </p>
        </div>
    );
}
