import React from 'react'
import MainBanner from '../components/MainBanner'
import Categories from '../components/Categories'
import BottomBaner from '../components/BottomBaner'
import NewsLatter from '../components/NewsLatter'

function Home() {
  return (
    <div className='mt-10'>
        <MainBanner/>
        <Categories/>
        <BottomBaner/>
        <NewsLatter/>
    </div>
  )
}

export default Home