import { useState, useEffect } from 'react';
import axios from 'axios';
import './styles.scss';

const FeedbackSlider = () => {
    const [feedbacks, setFeedbacks] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        axios.get('https://dummyjson.com/quotes')
            .then(response => setFeedbacks(response.data.quotes.slice(3, 8)));
    }, [])

    const handleNext = () => {
        setCurrentIndex((currentIndex + 1) % feedbacks.length);
    };

    const handlePrev = () => {
        setCurrentIndex((currentIndex - 1 + feedbacks.length) % feedbacks.length);
    };

    if (feedbacks.length === 0) {
        return <div>Loading...</div>;
    }

    return (
        <>
            <div className="feedback-slider">
                <div className="feedback-slide">
                    <p className="quote">"{feedbacks[currentIndex].quote}"</p>
                    <h3 className="author">- {feedbacks[currentIndex].author}</h3>
                </div>
                <div className="feedback-controls">
                    <button className="control-btn prev" onClick={handlePrev}>
                        <i class="fa-solid fa-arrow-left"></i>
                    </button>
                    <button className="control-btn next" onClick={handleNext}>
                        <i class="fa-solid fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        </>

    );
};

export default FeedbackSlider;
