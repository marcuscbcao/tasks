import React, { useState } from "react";
import { Button } from "react-bootstrap";

/*
Alphabet:
christmas
halloween
new years
thanksgiving
valentines
*/

/* Time in Year:
new years
valentines
halloween
thanksgiving
christmas
*/
type Holiday =
    | "Christmas"
    | "Halloween"
    | "Valentines"
    | "Thanksgiving"
    | "New Years";

const holidayEmojis: Record<Holiday, string> = {
    Christmas: "🎄",
    Halloween: "🎃",
    Valentines: "❤️",
    Thanksgiving: "🦃",
    "New Years": "🎉",
};

export function CycleHoliday(): React.JSX.Element {
    const [holiday, setHoliday] = useState<Holiday>("Christmas");

    function alphabetTransition(): void {
        setHoliday(
            holiday === "Christmas" ? "Halloween"
            : holiday === "Halloween" ? "New Years"
            : holiday === "New Years" ? "Thanksgiving"
            : holiday === "Thanksgiving" ? "Valentines"
            : "Christmas",
        );
    }

    function calendarTransition(): void {
        setHoliday(
            holiday === "New Years" ? "Valentines"
            : holiday === "Valentines" ? "Halloween"
            : holiday === "Halloween" ? "Thanksgiving"
            : holiday === "Thanksgiving" ? "Christmas"
            : "New Years",
        );
    }

    return (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
            <h2>
                Holiday: {holidayEmojis[holiday]} {holiday}
            </h2>
            <Button
                onClick={alphabetTransition}
                style={{ marginRight: "10px" }}
            >
                Advance by Alphabet
            </Button>
            <Button onClick={calendarTransition}>Advance by Year</Button>
        </div>
    );
}
