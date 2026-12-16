import Title from "../../components/Title";
import { WORD_TYPES } from "../../constants/lessonView"
import type { Word } from "../../types/lesson";

interface VocabularySectionProps {
    wordsFilter: string;
    setWordsFilter: (filter: string) => void;
    filteredWords: Word[];
}

export default function VocabularySection({ wordsFilter, setWordsFilter, filteredWords }: VocabularySectionProps) {

    return (
        <div id="vocabulary" className="flex flex-col w-full gap-5 mt-8">
            <Title title="Vocabulary You will Learn" number="01" />
            <div className="flex flex-wrap w-full gap-5 py-2 font-bold rounded-lg text-light-violet place-content-center place-items-center">
                {WORD_TYPES.map(({ key, label }) => (
                    <button
                        key={key}
                        onClick={() => setWordsFilter(key)}
                        className={`px-4 py-1 rounded-full ${wordsFilter === key ? "bg-dark-red text-white" : "bg-white text-black"
                            }`}
                    >
                        {label}
                    </button>
                ))}
            </div>
            <div className="flex flex-wrap gap-3 p-5 place-content-center place-items-center">
                {filteredWords.length > 0 ? (
                    filteredWords.map((item, idx) => (
                        <div
                            key={idx}
                            className="flex gap-5 px-2 py-1 text-white rounded-md shadow-lg dark:bg-dark-violet bg-light-blue"
                        >
                            <span className="font-bold dark:text-light-red text-dark-red">{item.de}</span>
                            <span>{item.en}</span>
                        </div>
                    ))
                ) : (
                    <div className="text-gray-400">No words for this filter.</div>
                )}
            </div>
        </div>
    )
}
