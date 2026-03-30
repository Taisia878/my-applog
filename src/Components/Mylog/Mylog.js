import './Mylog.css';
import React from "react";

export function Mylog ()
{
      const [state, setState] = React.useState( {name: '', age:  0,email:'',tell: '', nameValid: false, ageValid: false, emailValid: false, tellValid: false});
       
      function validateAge(age){
          return (age>16 && age<90);
      }
      function validateName(name){
          return name.length>2;
      }
      function validateEmail(email){
        return email.length>5;
    }
    function validateTell(tell){
        return tell.length>10;
    }
      function onAgeChange(e) {
          var val = e.target.value;
          var valid = validateAge(val);
          setState({...state, age: val, ageValid: valid});
      }
      function onNameChange(e) {
          var val = e.target.value;
          var valid = validateName(val);
          setState({...state, name: val, nameValid: valid});
      } 
      function onEmailChange(e) {
        var val = e.target.value;
        var valid = validateEmail(val);
        setState({...state, email: val, emailValid: valid});
    }
    function onTellChange(e) {
        var val = e.target.value;
        var valid = validateTell(val);
        setState({...state, tell: val, tellValid: valid});
    } 
      function handleSubmit(e) 
      {         
          if(state.nameValid === true && state.ageValid===true && state.emailValid===true && state.tellValid===true)
          {
              alert(`Имя: ${state.name} Возраст: ${state.age} Email: ${state.email} Телефон: ${state.tell}`);
          }
          else
          {
            e.preventDefault();
          }
      } 
      
      var agevalid = state.ageValid===true? "valid":"invalid";
      var namevalid =  state.nameValid===true? "valid":"invalid";
      var emailvalid =  state.emailValid===true? "valid":"invalid";
      var tellvalid =  state.tellValid===true? "valid":"invalid";
        return (      <div id='card'>       
              <form onSubmit={handleSubmit}>
                <img src= "https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="user" />
                  <p>
                      <label>Имя:</label><br />
                      <input type="text" value={state.name} onChange={onNameChange} />
                      <span className={namevalid}></span>
                  </p>
                  <p>
                      <label>Возраст:</label><br />
                      <input type="number" value={state.age} onChange={onAgeChange}  />
                     <span className={agevalid}></span>
                  </p>
                  <p>
                      <label>Email:</label><br />
                      <input type="text" value={state.email} onChange={onEmailChange} />
                      <span className={emailvalid}></span>
                  </p>
                  <p>
                      <label>Телефон:</label><br />
                      <input type="number" value={state.tell} onChange={onTellChange}  />
                     <span className={tellvalid}></span>
                  </p>
                  <input id='but' type="submit" value="Войти" />
                
              </form>
              </div>
          );
}
