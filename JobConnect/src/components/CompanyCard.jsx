import React from 'react'
export default function CompanyCard({company}){
  return <div>{company?.name||'Company Name'}</div>
}
