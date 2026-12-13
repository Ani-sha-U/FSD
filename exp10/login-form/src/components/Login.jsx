function Login({onSwitch}){
    return(
        <div className="login-form">
            <h2>Login</h2>
            <form onSubmit={e=>{e.preventDefault(); alert("Login Successful");}}>
                <input type="email" placeholder="Enter your email"/>
                <input type="password" placeholder="Enter your password"/>
                <button>Login</button>
            </form>
            <p>New User? <button onClick={onSwitch}>Sign Up</button></p>
        </div>
    );
}
export default Login;