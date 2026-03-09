import React, { useState } from "react";
import { Button } from "react-bootstrap";

export function StartAttempt(): React.JSX.Element {
    const [attempt, numOfAttempts] = useState<number>(4);
    const [quiz, progressOfQuiz] = useState<boolean>(false);

    return (
        <div>
            <Button
                disabled={quiz || attempt === 0}
                onClick={() => {
                    progressOfQuiz(!quiz);
                    {
                        numOfAttempts(attempt - 1);
                    }
                }}
            >
                Start Quiz
            </Button>
            <Button
                disabled={!quiz}
                onClick={() => {
                    progressOfQuiz(!quiz);
                }}
            >
                Stop Quiz
            </Button>
            <Button
                disabled={quiz}
                onClick={() => {
                    numOfAttempts(attempt + 1);
                }}
            >
                Mulligan
            </Button>
            <div> Attempts: {attempt} </div>
        </div>
    );
}
