import React, { useState, useEffect } from 'react'
import "./image.css";

import one from './assets/1.jpeg'
import two from './assets/2.jpeg'
import three from './assets/3.jpeg'
import four from './assets/4.jpeg'
import five from './assets/5.jpeg'
import six from './assets/6.jpeg'
import seven from './assets/7.jpeg'
import eight from './assets/8.png'
import nine from './assets/9.jpeg'
import ten from './assets/10.jpeg'

export default function Images() {
    const myPhotos = [one, two, three, eight, four, five, six, seven, nine, ten]

    const [index, setIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) =>
                prev === myPhotos.length - 1 ? 0 : prev + 1
            )
        }, 7000)

        return () => clearInterval(interval) // cleanup
    }, [])

    return (
        <div className='image-container'>
            <img
                src={myPhotos[index]}
                alt='My luv to you'
                className='image-itself'
            />
        </div>
    )
}