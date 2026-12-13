function Signup({onSwitch}){
    return(
        <div className="form-card">
            <h2>Sign Up</h2>
            <form onSubmit={e=>{e.preventDefault(); alert("Signup Successful");}}>
                <input type="text" placeholder="Enter your name"/>
                <input type="email" placeholder="Enter your email"/>
                <input type="password" placeholder="Enter your password"/>
                <button>Sign Up</button>
            </form>
            <p>Already have an account? <button onClick={onSwitch}>Login</button></p>
        </div>
    )
}
export default Signup;