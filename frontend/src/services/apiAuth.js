const baseUrl = "http://localhost:1112/api/"

const login = async (email, password) => {
  try {
    console.log({ email, password })
    const response = await fetch(`${baseUrl}auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    })

    const data = await response.json()
    return data
  } catch (error) {
    console.error(error.message)
  }
}

const Register = async (PC) => {
    try {
        const res = await fetch(`${baseUrl}auth/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(PC)
        })
        const data = await res.json()
        return data
    } catch (error) {
        console.error(error.message)
    }
}

export { login,Register }