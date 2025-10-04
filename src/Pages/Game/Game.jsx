import React, { useEffect, useState } from 'react'
import Btn from '../../UI/Btn/Btn.jsx'
import API_URL from '../../API/API_URL.js' 
import './Game.css'
import { useNavigate } from 'react-router-dom'

export default function Game() {
  const URL = `${API_URL}/questions`
  const [riddle, setRiddle] = useState([])
  const [count, setCount] = useState(0) 
  const [answer, setUnswer] = useState('')
  const navigate = useNavigate()

  useEffect(()=>{
    const fetchData = async() => {
      try{
        const response = await fetch(URL)
        if(!response.ok)throw new Error(response.status);
        const data = await response.json()
        setRiddle(data)
      }
      catch(e){
        console.error(`Error: ${e.message}`)
      }
    }
    fetchData()
  },[URL])

  return (
   <div className='game' style={{padding:'50px'}}>
  {riddle.length > 0 && (
    <div className="game__progress">
      Загадка {count + 1} из {riddle.length}
    </div>
  )}
  
  {riddle.length > 0 && riddle[count] ? ( 
    <div className="game__content">
      <h1>Загадка {count + 1}</h1>
      <div className="game__question">
        {riddle[count].question}
      </div>
      <input 
        className="game__input"
        type='text'
        value={answer}
        onChange={(e) => {
          setUnswer(e.target.value)
        }}
        placeholder='Введите ваш ответ...'
      />
      <Btn 
        btnText = 'Ответить'
        onClick = {() => {
          if(answer === riddle[count].answer){
            setCount(count + 1)
          }
          else{
            alert('Неправильный ответ')
          }
          setUnswer('')
        }}
      />
    </div>
  ) : (
    <div className="game__content">
      <p>Вопросы закончились</p>
    </div>
  )}
  <div style={{marginTop: "30px"}}>
    <Btn btnText = 'Назад' onClick = {() => {navigate('/')}} ></Btn>
  </div>
</div>
  )
}