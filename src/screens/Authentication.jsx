import { Link } from "react-router-dom";

export const AuthenticationMode = Object.freeze({
    SignIn: 'Login',
    SignUp: 'SignUp'

})

export default function Authentication({authenticationMode}) {
    return (
        <div>
            <h3>{authenticationMode === AuthenticationMode.SignIn ?
            'Sign in' : 'Sign up'} </h3>
            <form>
                <label>Email</label>
                <input placeholder='Password' type='password' />
                <button type='Submit'>{authenticationMode === AuthenticationMode.SignIn ? 'Login' : 'Submit'}</button>
                <Link to={authenticationMode === AuthenticationMode.SignIn ? "/signup" : "/signin"}>
          {authenticationMode === AuthenticationMode.SignIn
            ? "No account? Sign up"
            : "Already signed up? Sign in"}
                </Link>
            </form>
        </div>
    )
}