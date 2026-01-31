import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
    // This is the way to get data from github api when the page loads
    // const [data, setData] = useState([])

    // useEffect(()=>{
    // fetch('https://api.github.com/users/AchintKumar01')
    // .then(response => response.json())
    // .then(data =>{
    //     setData(data)
    // })
    // },[])

    const data = useLoaderData()

  return (
    <div className='text-center m-4 bg-gray-600 text-white p-4 text-3xl'>
      Github followers: {data.followers}
      <img src={data.avatar_url} alt="Git picture" width={300} />
    </div>
  )
}

export default Github

export const githubInfoLoader = async() =>{
    const response = await fetch('https://api.github.com/users/AchintKumar01')
    return response.json()
}