import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Swatch } from "@/components/Swatch";
import { Title } from "@/components/Title";
import { Button } from "@/components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { calculateZodiac } from "@/lib/calculateZodiac";
import { randomColor } from "@/lib/randomColor";
import { repeat } from "@/lib/repeat";

export const Route = createFileRoute("/2")({
  component: Part2,
});

function Part2() {
  const [answers, setAnswers] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [zodiac, setZodiac] = useState<string | null>(null);
  const currentColor = colors.at(answers.length);
  const isFinished =
    answers.length > 0 && answers.length === colors.length && zodiac !== null;

  function handleStart() {
    setColors(repeat(5, () => randomColor()));
    setAnswers([]);
    setZodiac(null);
  }
  function handleNext(answer: string) {
    setAnswers([...answers, answer]);
    if (answers.length === colors.length - 1) {
      setZodiac(calculateZodiac(answers));
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <Title>I bet I can guess your zodiac sign</Title>
      {currentColor ? (
        <QuizItem color={currentColor} onNext={handleNext} />
      ) : isFinished ? (
        <div className="flex flex-col gap-2 items-start">
          <p>
            According to your answers, you're a
            {zodiac.startsWith("A") ? "n " : " "}
            <strong>{zodiac}</strong>!
          </p>
          <Button onClick={handleStart}>Start again</Button>
        </div>
      ) : (
        <div>
          <Button onClick={handleStart}>Start</Button>
        </div>
      )}
    </div>
  );
}

function QuizItem(props: { color: string; onNext: (answer: string) => void }) {
  const [answer, setAnswer] = useState<string | null>(null);
  return (
    <Item variant="outline">
      <ItemMedia>
        <Swatch color={props.color} />
      </ItemMedia>
      <ItemContent className="flex flex-col gap-2">
        <ItemTitle>How does this color make you feel?</ItemTitle>
        <RadioGroup value={answer} onValueChange={setAnswer} name="color-quiz">
          <div className="flex items-center gap-3">
            <RadioGroupItem value="angry" id="r1" />
            <Label htmlFor="r1">Angry</Label>
          </div>
          <div className="flex items-center gap-3">
            <RadioGroupItem value="deep-sadness" id="r2" />
            <Label htmlFor="r2">Deep sadness</Label>
          </div>
          <div className="flex items-center gap-3">
            <RadioGroupItem value="longing" id="r3" />
            <Label htmlFor="r3">Longing</Label>
          </div>
          <div className="flex items-center gap-3">
            <RadioGroupItem value="peaceful" id="r4" />
            <Label htmlFor="r4">Peaceful</Label>
          </div>
        </RadioGroup>
      </ItemContent>
      <ItemActions>
        <Button
          onClick={() => props.onNext(answer!)}
          disabled={answer === null}
        >
          Next
        </Button>
      </ItemActions>
    </Item>
  );
}
