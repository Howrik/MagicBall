import { useState } from "react";
import { predictions } from '../../data/predictions'
import styles from './MagicBall.module.css'



function MagicBall() {
    const [screen, setScreen] = useState('input')
    const [question, setQuestion] = useState('')
    const [predicion, setPredicion] = useState(null)
    const [isThinking, setIsThinking] = useState(true)
    const [error, setError] = useState('')

    function handleAsk() {
        if (!question.trim()) {
            setError('Сначала задайте вопрос')
            return
        }
        setError('')
        setScreen('result')
        setIsThinking(true)
        setTimeout(() => {
            const randomIndex = Math.floor(Math.random() * predictions.length)
            setPredicion(predictions[randomIndex])
            setIsThinking(false)
        }, 2000)
        
    }

    function handleBack () {
        setScreen('input')
        setQuestion('')
        setPredicion(null)
        setIsThinking(false)
        setError('')
    }
    


    return (
        <div className={styles.container}>
            <h1>Магический шар</h1>
            {predictions.length === 0 && (
                <div className={styles.inputScreen}>
                    {console.log('ddddd')}
                    «Предсказания недоступны»
                </div>
            )}
            

            {(screen === 'input' && predictions.length !== 0) && (
                
                <div className={styles.inputScreen}>
                
                    <input type="text" 
                    placeholder="Задайте вопрос..."
                    value={question}
                    onChange={(e) => {setQuestion(e.target.value); if (error) setError('')}}
                    className={styles.input}/>
                    <button onClick = {handleAsk} className={styles.askBtn}>Получить предсказание</button>
                    {error && <p className={styles.error}>{error}</p>}
                </div>
               

            )}
            
            {screen === 'result' && (
                <div className={styles.inputScreen}>
                    <div className={styles.ball}>
                        {isThinking ? (
                            <span className={styles.ballText}>Алё! Ты опять на связь выходишь</span>
                        ): (
                            predicion && <p className={styles.prediction}>{predicion}</p> 
                        )}
                    </div>
                    {!isThinking && (
                        <button onClick={handleBack} className={styles.backBtn}>
                            Переспросить
                        </button>
                    )}
                </div>
            )}
            
            
        </div>
        
    )
    
}


export default MagicBall