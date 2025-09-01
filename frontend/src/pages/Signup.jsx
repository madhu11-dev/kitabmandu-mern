import { GoogleLogin } from "@react-oauth/google";
import { useState } from "react";
import { toast } from "react-toastify";
import { registerUserApi } from "../apis/Api";

const Signup = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");

  const [firstNameError, setFirstnameError] = useState("");
  const [lastNameError, setLastnameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  const [phoneError, setPhoneError] = useState("");

  const handleFirstname = (e) => {
    setFirstName(e.target.value);
  };
  const handleLastname = (e) => {
    setLastName(e.target.value);
  };
  const handleEmail = (e) => {
    setEmail(e.target.value);
  };
  const handlePassword = (e) => {
    setPassword(e.target.value);
  };
  const handleConfirmPassword = (e) => {
    setConfirmPassword(e.target.value);
  };
  const handlePhone = (e) => {
    setPhone(e.target.value);
  };

  var validate = () => {
    var isValid = true;

    if (firstName.trim() === "") {
      setFirstnameError("First name is required");
      isValid = false;
    }

    if (lastName.trim() === "") {
      setLastnameError("Last name is required");
      isValid = false;
    }
    if (email.trim() === "" || !email.includes("@")) {
      setEmailError("Email is required");
      isValid = false;
    }
    if (phone.trim() === "") {
      setPhoneError("Phone number is required");
      isValid = false;
    }
    if (password.trim() === "") {
      setPasswordError("Password is required");
      isValid = false;
    }
    if (confirmPassword.trim() === "") {
      setConfirmPasswordError("Confirm Password is required");
      isValid = false;
    }

    if (confirmPassword.trim() !== password.trim()) {
      setConfirmPasswordError("Password and Confirm Password do not match");
      isValid = false;
    }
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    var isvalidated = validate();
    if (!isvalidated) {
      return;
    }

    const data = {
      firstName: firstName,
      lastName: lastName,
      email: email,
      phone: phone,
      password: password,
    };
    registerUserApi(data).then((res) => {
      if (res.data.success === false) {
        toast.error(res.data.message);
      } else {
        toast.success(res.data.message);
      }
    });
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center px-4"
      style={{ backgroundImage: "url('/bg.jpg')" }}
    >
      <div className="flex items-center justify-center  p-10">
        <div className="text-center">
          <img src="/logo1.png" alt="Kitaab Sansar" className="mx-auto h-52" />
          <h1 className="text-4xl font-bold mt-4 text-gray-800">
            Kitaab <span className="text-purple-600">Sansar</span>
          </h1>
          <p className="text-gray-600 mt-2">
            Explore the world of knowledge with us!
          </p>
        </div>
      </div>
      <div className="">
        <div className="min-h-screen  flex items-center justify-end px-4">
          <div className="bg-white shadow-xl rounded-lg w-200 max-w-lg p-10">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800">
                Create an Account
              </h2>
              <p className="text-sm text-gray-500 mt-2">
                Join us and unlock exclusive deals and seamless shopping!
              </p>
            </div>

            <form className="space-y-5 w-full max-w-md mx-auto  ">
              <div className="grid grid-cols-1 gap-4">
                <input
                  onChange={handleFirstname}
                  type="text"
                  placeholder="First Name"
                  className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600"
                />
                {firstNameError && (
                  <p className="text-danger">{firstNameError}</p>
                )}
                <input
                  onChange={handleLastname}
                  type="text"
                  placeholder="Last Name"
                  className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600"
                />
                {lastNameError && (
                  <p className="text-danger">{lastNameError}</p>
                )}

                <input
                  onChange={handleEmail}
                  type="email"
                  placeholder="Email"
                  className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600"
                />
                {emailError && <p className="text-danger">{emailError}</p>}

                <input
                  onChange={handlePhone}
                  type="number"
                  placeholder="Phone Number"
                  className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600"
                />
                {phoneError && <p className="text-danger">{phoneError}</p>}

                <input
                  onChange={handlePassword}
                  type="password"
                  placeholder="Password"
                  className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600"
                />
                {passwordError && (
                  <p className="text-danger">{passwordError}</p>
                )}

                <input
                  onChange={handleConfirmPassword}
                  type="password"
                  placeholder="Confirm Password"
                  className="w-full border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600"
                />
                {confirmPasswordError && (
                  <p className="text-danger">{confirmPasswordError}</p>
                )}
              </div>

              <button
                onClick={handleSubmit}
                type="submit"
                className="w-full bg-purple-700 text-white py-3 rounded-md hover:bg-purple-800 transition"
              >
                Register
              </button>

              <p className="text-sm text-center text-gray-600">
                Already have an account?{" "}
                <a
                  href="/login"
                  className="text-purple-600 font-medium hover:underline"
                >
                  Login
                </a>
              </p>

              <div className="flex items-center justify-between my-4">
                <hr className="w-full border-gray-300" />
                <span className="px-2 text-gray-500 text-sm">Or</span>
                <hr className="w-full border-gray-300" />
              </div>

              <button
                type="button"
                className="w-full flex items-center justify-center border border-gray-300 py-3 rounded-md hover:bg-gray-100 transition"
              >
                <GoogleLogin
                  onSuccess={(credentialResponse) => {
                    console.log(credentialResponse);
                  }}
                  onError={() => {
                    console.log("Login Failed");
                  }}
                />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
