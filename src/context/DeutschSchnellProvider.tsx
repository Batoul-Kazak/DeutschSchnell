import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type AnswerValue = string;

interface LessonData {
    answers: Record<string, AnswerValue>;
    isCompleted: boolean;
}

interface DeutschSchnellContextType {
    userLessons: Record<string, LessonData>;
    setAnswer: (lessonId: string, questionId: string, value: AnswerValue) => void;
    getLessonProgress: (lessonId: string) => LessonData | undefined;
}

const DeutschSchnellContext = createContext<DeutschSchnellContextType | undefined>(undefined);

function loadSavedProgress(): Record<string, LessonData> {
    try {
        const saved = localStorage.getItem("deutschSchnell_progress");
        const parsed: unknown = saved ? JSON.parse(saved) : {};
        return parsed && typeof parsed === "object" && !Array.isArray(parsed)
            ? (parsed as Record<string, LessonData>)
            : {};
    } catch {
        return {};
    }
}

export function DeutschSchnellProvider({ children }: { children: ReactNode }) {
    const [userLessons, setUserLessons] = useState<Record<string, LessonData>>(loadSavedProgress);
    // const [userAnswers, setUserAnswers] = useState(userDataExample);

    const setAnswer = (lessonId: string, questionId: string, value: AnswerValue) => {
        setUserLessons((prev) => {
            const currentLesson = prev[lessonId] || { answers: {}, isCompleted: false };

            return {
                ...prev,
                [lessonId]: {
                    ...currentLesson,
                    answers: {
                        ...currentLesson.answers,
                        [questionId]: value,
                    },
                },
            };
        });
    };

    const getLessonProgress = (lessonId: string) => {
        return userLessons[lessonId];
    };

    useEffect(() => {
        localStorage.setItem("deutschSchnell_progress", JSON.stringify(userLessons));
    }, [userLessons]);

    return (
        <DeutschSchnellContext.Provider value={{ userLessons, 
            setAnswer,
            getLessonProgress
         }}>
            {children}
        </DeutschSchnellContext.Provider>
    );
}

export function useDeutschSchnell() {
    const context = useContext(DeutschSchnellContext);

    if (context === undefined) {
        throw new Error("useDeutschSchnell must be used inside DeutschSchenllProvider");
    }
    return context;
}