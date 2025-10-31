import type { Question } from "../models/questions";

interface CardProps {
    question: Question;
    ids: number;
    onAnswerSelect: (answer: string) => void;
    selectedAnswer?: string;
}

export const Card = ({ question, ids, onAnswerSelect, selectedAnswer }: CardProps) => {

    const handleOptionClick = (option: string) => {
        onAnswerSelect(option);
    };

    return (
        <div className="card mb-2 p-4 rounded-xl shadow-xl bg-[#f3f0f0]">
            <h2 className="mb-4 text-lg font-semibold">{decodeHtmlEntities(question.question)}</h2>

            {question.options?.map((option, i) => (
                <div className={`mb-2 p-2 hover:bg-[#c3e1bf] rounded-xl ${selectedAnswer === option ? 'bg-[#c3e1bf]' : ''} cursor-pointer`} key={i}>
                    <label className="flex items-center cursor-pointer ">
                        <input
                            type="radio"
                            name={`question-${ids}`}
                            value={option}
                            checked={selectedAnswer === option}
                            onChange={() => handleOptionClick(option)}
                            className="mr-2 cursor-pointer"
                        />
                        <span>{decodeHtmlEntities(option)}</span>
                    </label>
                </div>
            ))}
        </div>
    );
};

function decodeHtmlEntities(text: string) {
    const txt = document.createElement("textarea");
    txt.innerHTML = text;
    return txt.value;
}