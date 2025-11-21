import {useState} from "react";
import SingIn from ".//SignIn.tsx";
import SignUp from "./SignUp.tsx";

const Guest = () => {
  const [isSignIn, setIsSignedIn] = useState(true);


  return (
    <div>
      {isSignIn ? <SingIn /> : <SignUp />}
      <button onClick={() => setIsSignedIn(!isSignIn)}>
        Switch to {isSignIn ? "Sign Up" : "Sign In"}
      </button>
    </div>
  );
};

export default Guest;