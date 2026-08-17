import React from 'react'
export default function JobCard({job}){
  return (
    <article style={{border:'1px solid #e5e7eb',padding:12,borderRadius:8}}>
      <h3>{job?.title||'Job Title'}</h3>
      <p>{job?.company||'Company'}</p>
    </article>
  )
}
