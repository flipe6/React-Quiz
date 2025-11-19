"use client"
import { quizData } from "@/types/quiz"
import { useState } from "react"

type Props = {
    question: quizData
}

export const Question = ({ question }: Props) => {
    const [n, setN] = useState(0)
    
    const [selected, setSelected] = useState<number | null>(null)
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
    const [correctCount, setCorrectCount] = useState(0)

    // <-- novo estado: quiz finalizado
    const [isFinished, setIsFinished] = useState(false)

    const current = question[n]

    const hanldleNextQuestion = () => {
        if (selected === null) return

        // última pergunta → finaliza quiz
        if (n + 1 >= question.length) {
            setIsFinished(true)
            return
        }

        setN(prev => prev + 1)
        setSelected(null)
        setIsCorrect(null)
    }

    const handleClickOption = (index: number) => {
        if (selected !== null) return

        setSelected(index)

        const correct = current.options[index].correct
        setIsCorrect(correct)

        if (correct) {
            setCorrectCount(prev => prev + 1)
        }
    }

    // =====================
    //     TELA FINAL
    // =====================
    if (isFinished) {
        return (
            <div className="max-w-lg mx-auto bg-white rounded-xl shadow-md p-6 text-center">
                <h1 className="text-2xl font-bold mb-4">Quiz Finalizado!</h1>

                <p className="text-xl mb-6">
                    Você acertou <span className="font-bold">{correctCount}</span> de{" "}
                    {question.length} perguntas.
                </p>

                <button
                    onClick={() => {
                        setN(0)
                        setSelected(null)
                        setIsCorrect(null)
                        setCorrectCount(0)
                        setIsFinished(false)
                    }}
                    className="mt-4 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
                >
                    Reiniciar Quiz
                </button>
            </div>
        )
    }

    // =====================
    //   TELA DE PERGUNTAS
    // =====================
    return (
        <div className="max-w-lg mx-auto bg-white rounded-xl shadow-md p-6">
            <div className="text-xl font-semibold border-b pb-4 mb-4">
                Quiz de Conhecimento Gerais
            </div>

            <div className="space-y-3">
                <div className="text-2xl font-bold mb-4">
                    {n + 1} - {current.question}
                </div>

                {current.options.map((item, index) => {
                    const isSelected = selected === index

                    let color = ""
                    if (isSelected && isCorrect) color = "bg-green-300"
                    if (isSelected && !isCorrect) color = "bg-red-300"

                    return (
                        <button
                            key={index}
                            onClick={() => handleClickOption(index)}
                            className={`p-2 border rounded-lg my-2 w-full text-left transition ${color}`}
                        >
                            {item.answer}
                        </button>
                    )
                })}

                <div className="text-center text-gray-600 mt-6 text-sm">
                    {n + 1} de {question.length} perguntas
                </div>

                <button
                    className={`mt-4 w-full py-2 rounded-lg transition 
                        ${selected === null
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-black text-white hover:bg-gray-800"
                        }`}
                    disabled={selected === null}
                    onClick={hanldleNextQuestion}
                >
                    {n + 1 === question.length ? "Finalizar" : "Próxima"}
                </button>
            </div>
        </div>
    )
}