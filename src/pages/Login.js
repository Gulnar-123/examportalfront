import React, { useState } from 'react'
import './Login.css'
import API_URL from '../config';
import axios from 'axios';
export default function Login() {
  var [email, setEmail] = useState("");
  var [password, setPassword] = useState("");
  function handleSubmit(e) {
    e.preventDefault()
    axios.get(API_URL + "/register/" + email + "/" + password).then(response => {
      if (response.data.length > 0) {
        alert("Login Successful")
        localStorage.setItem("emailid", email)
        window.location = "/"
      }
      else
        alert("Invalid email or password")
    })
  }
  return (
    <div>
      <div>

        <section className="vh-100 gradient-custom">
          <form onSubmit={handleSubmit}>
            <div className="container py-5 h-100">
              <div className="row d-flex justify-content-center align-items-center h-100">
                <div className="col-12 col-md-8 col-lg-6 col-xl-5">
                  <div className="card bg-dark text-white" style={{ borderRadius: '1rem' }}>
                    <div className="card-body p-5 text-center">
                      <div className="mb-md-5 mt-md-4 pb-5">
                        <h2 className="fw-bold mb-2 text-uppercase">Login</h2>
                        <p className="text-white-50 mb-5">Please enter your login and password!</p>
                        <div data-mdb-input-init className="form-outline form-white mb-4">
                          <input name="email" value={email} onChange={(e) => setEmail(e.target.value)} type="email" id="typeEmailX" className="form-control form-control-lg" />
                          <label className="form-label" htmlFor="typeEmailX">Email</label>
                        </div>
                        <div data-mdb-input-init className="form-outline form-white mb-4">
                          <input value={password} onChange={(e) => setPassword(e.target.value)} name="password" type="password" id="typePasswordX" className="form-control form-control-lg" />
                          <label className="form-label" htmlFor="typePasswordX">Password</label>
                        </div>
                        <p className="small mb-5 pb-lg-2"><a className="text-white-50" href="#!">Forgot password?</a></p>
                        <button data-mdb-button-init data-mdb-ripple-init className="btn btn-outline-light btn-lg px-5" type="submit">Login</button>
                        <div className="d-flex justify-content-center text-center mt-4 pt-1">
                          <a href="#!" className="text-white"><i className="fab fa-facebook-f fa-lg" /></a>
                          <a href="#!" className="text-white"><i className="fab fa-twitter fa-lg mx-4 px-2" /></a>
                          <a href="#!" className="text-white"><i className="fab fa-google fa-lg" /></a>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          </form>
        </section>
      </div>

    </div>
  )
}
