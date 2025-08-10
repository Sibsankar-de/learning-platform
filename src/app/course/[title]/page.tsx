import React from 'react'
import CourseDetailPage from '../page';

function page({params}: {params: {title: string}}) {
    const { title } = params;
     const decodedTitle = decodeURIComponent(title)
  return (
    <div> 
      <CourseDetailPage title={decodedTitle} />
    </div>
  )
}

export default page