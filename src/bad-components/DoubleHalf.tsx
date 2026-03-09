import React, { useState } from "react";
import { Button } from "react-bootstrap";

function Doubler({ onDouble }: { onDouble: () => void }): React.JSX.Element {
    return <Button onClick={onDouble}>Double</Button>;
}

function Halver({ onHalver }: { onHalver: () => void }): React.JSX.Element {
    return <Button onClick={onHalver}>Halve</Button>;
}

export function DoubleHalf(): React.JSX.Element {
    const [dhValue, setDhValue] = useState<number>(10);

    return (
        <div>
            <h3>Double Half</h3>

            <div>
                The current value is: <span>{dhValue}</span>
            </div>

            <Doubler
                onDouble={() => {
                    setDhValue((v) => v * 2);
                }}
            />

            <Halver
                onHalver={() => {
                    setDhValue((v) => v / 2);
                }}
            />
        </div>
    );
}
