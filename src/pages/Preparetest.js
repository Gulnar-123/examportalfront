import React, { useEffect, useState } from 'react'
import API_URL from '../config';
import axios from 'axios';
export default function Preparetest() {
  var [testno, setTestno] = useState()
  var [numque, setNumque] = useState()
  var [marks, setMarks] = useState()
  var [category, setCategory] = useState()
  var [categories, setCategories] = useState([])
  var [tests, setTests] = useState([])
  var [op, setOp] = useState('submit')
  function fetchcategories() {
    axios.get(API_URL + "/category").then(response => {
      setCategories(response.data)
    })
  }
  function fetchtests() {
    axios.get(API_URL + "/test").then(response => {
      setTests(response.data)
    })
  }
  useEffect(() => {
    fetchcategories()
    fetchtests()
  }, [])
  function handleSubmit(e) {
    e.preventDefault()
    if (op == 'submit') {
      axios.post(API_URL + "/test", { testno, numque, marks, category }).then(res => {
        alert(res.data.message)
        fetchtests()
      })
    }
    else if (op == 'update') {
      axios.put(API_URL + "/test/" + testno, { numque, marks, category }).then(res => {
        alert(res.data.message)
        fetchtests()
        setOp('submit')
      })
    }
  }
  function deletetest(tn) {
    axios.delete(API_URL + "/test/" + tn).then(res => {
      alert(res.data.message)
      fetchtests()
    })
  }
  function updatetest(tn) {
    setOp('update')
    axios.get(API_URL + "/test/" + tn).then(res => {
      if (res.data.length > 0) {
        setTestno(res.data[0].testno)
        setNumque(res.data[0].numque)
        setMarks(res.data[0].marks)
        setCategory(res.data[0].category)
      }
    })
  }
  function addque(tn) {
    window.location = "/testque/" + tn
  }
  return (
    <div className='container'>
      <h1 className='text-center display-5'>Prepare Test Here</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="exampleInputEmail1" className="form-label">Test No</label>
          <input name='testno' value={testno} onChange={(e) => setTestno(e.target.value)} type="number" placeholder='Category Number' className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
        </div>
        <div className="mb-3">
          <label htmlFor="exampleInputPassword1" className="form-label">Number Questions</label>
          <input type="text" name='numque' value={numque} onChange={(e) => setNumque(e.target.value)} className="form-control" id="exampleInputPassword1" placeholder='Number Questions' />
        </div>
        <div className="mb-3">
          <label htmlFor="exampleInputPassword1" className="form-label">Marks</label>
          <input type="text" name='marks' value={marks} onChange={(e) => setMarks(e.target.value)} className="form-control" id="exampleInputPassword1" placeholder='Marks' />
        </div>
        <div className="mb-3">
          <label htmlFor="exampleInputPassword1" className="form-label">Category</label>
          <select name='category' value={category} onChange={(e) => setCategory(e.target.value)} className="form-control" id="exampleInputPassword1" placeholder='Category'>
            <option>--select Category--</option>
            {
              categories.map(cat => {
                return <option>{cat.catname}</option>
              })
            }
          </select>
        </div>
        <button type="submit" className="btn btn-primary">Submit</button>
      </form>
      <h1 className='text-center display-5'>Available Tests</h1>
      <table className='table table-bordered'>
        <thead>
          <tr>
            <th>Test No</th>
            <th>Number of Questions</th>
            <th>Marks</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {
            tests.map(t => {
              return <tr key={t.testno}>
                <td>{t.testno}</td>
                <td>{t.numque}</td>
                <td>{t.marks}</td>
                <td>{t.category}</td>
                <td>
                  <a className='btn btn-danger me-3' onClick={() => deletetest(t.testno)}>Delete</a>
                  <a className='btn btn-primary me-3' onClick={() => updatetest(t.testno)}>Edit</a>
                  <a className='btn btn-secondary' onClick={() => addque(t.testno)}>Add Questions</a>
                </td>
              </tr>
            })
          }
        </tbody>
      </table>
    </div>
  )
}
