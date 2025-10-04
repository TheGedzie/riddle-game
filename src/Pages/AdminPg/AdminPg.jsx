import './AdminPg.css'
import Title from '../../UI/Title/Title.jsx'
import Btn from '../../UI/Btn/Btn.jsx'
import React, { useEffect, useState } from 'react'
import API_URL from '../../API/API_URL.js'
import { useNavigate } from 'react-router-dom'

export default function AdminPg() {
  const URL = `${API_URL}/questions`
  const [riddle, setRiddle] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [newRiddle,SetNewRiddle] = useState('')
  const [newAnswer, SetNewUnswer] = useState('')
  const navigate = useNavigate()

  const addNewRiddle = async() => {
    try{
      const response = await fetch(URL , {
        method: 'POST',
        headers: {
          'Content-Type':'application/json',
        },
        body: JSON.stringify({
          question: newRiddle,
          answer: newAnswer,
        })
      })
      if(!response.ok){
        throw new Error(`Error server: ${response.status}`)
      }
      SetNewRiddle('')
      SetNewUnswer('')
    }
    catch{
      console.log("Erorr")
    }
  }


  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const response = await fetch(URL)
        if(!response.ok){
          throw new Error(`Ошибка сервера: ${response.status}`)
        }
        
        const data = await response.json()
        setRiddle(data)
      }
      catch(err){
        console.error(`Ошибка: ${err.message}`)
        setError(err.message)
      }
      finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [URL])

  if (loading) {
    return <div className='admin loading'>Загрузка...</div>
  }

  if (error) {
    return <div className='admin error'>Ошибка: {error}</div>
  }

  return (
    <div className='admin' style={{display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center'}}>
      <div className="admin__create-riddle">
        <Title titleText='Создать загадку'/>
        <br />
        <br />
        <p>Название загадки</p>
        <input 
          type="text"
          value = {newRiddle}
          onChange={(e) => SetNewRiddle(e.target.value)} />
        <p>Ответ на неё</p>
        <input 
          type="text"
          value={newAnswer}
          onChange={(e) => SetNewUnswer(e.target.value)} />
        <div className="btn" style={{margin:'0', textAlign: 'center'}}>
          <Btn 
            btnText='Добавить' 
            onClick={() => {
              addNewRiddle()
            }}
          />
        </div>
      </div>
      <br />
      <div style={{marginBottom:'30px'}}>
      <Btn btnText='Назад' onClick = {() => {navigate('/')}}/>
      </div>
      <div className="admin__riddle-list">
        <Title titleText = 'Список загадок'/>
        <br />
        
        {riddle.length > 0 ? (
          <div className="riddles-container">
            {riddle.map(item => (
              <div key={item.id} className="riddle-card">
                <h3>{item.question || 'Без названия'}</h3>
                <p><strong>Ответ:</strong> {item.answer}</p>
              </div>
            ))}
          </div>
        ) : (
          <p>Загадок пока нет</p>
        )}
      </div>
    </div>
  )
}