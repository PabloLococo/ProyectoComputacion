const baseUrl = "http://localhost:1112/api/"

const getAllDiscos = async () => {
    try {
        const res = await fetch(`${baseUrl}Disco`, {
      method: "GET"
    })
        const data = await res.json()
        return data
    } catch (error) {
        console.error(error.message)
    }
}

const getAllMemorias = async () => {
    try {
        const res = await fetch(`${baseUrl}Memoria`, {
      method: "GET"
    })
        const data = await res.json()
        return data
    } catch (error) {
        console.error(error.message)
    }
}

const getAllMotherboards = async () => {
    try {
        const res = await fetch(`${baseUrl}Motherboard`, {
      method: "GET"
    })
        const data = await res.json()
        return data
    } catch (error) {
        console.error(error.message)
    }
}

const getAllPC = async () => {
    try {
        const res = await fetch(`${baseUrl}PC`, {
      method: "GET"
    })
        const data = await res.json()
        return data
    } catch (error) {
        console.error(error.message)
    }
}

const addPC = async (PC) => {
    try {
        const res = await fetch(`${baseUrl}PC`, {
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
const addDisco = async (PC) => {
    try {
        const res = await fetch(`${baseUrl}Disco`, {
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
const addMemoria = async (PC) => {
    try {
        const res = await fetch(`${baseUrl}Memoria`, {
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
const addMotherboard = async (PC) => {
    try {
        const res = await fetch(`${baseUrl}Motherboard`, {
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

const updateMotherboard = async (id,updates) => {
    try {
        const res = await fetch(`${baseUrl}Motherboard/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updates)
        })
        const data = await res.json()
        return data
    } catch (error) {
        console.error(error.message)
    }
}

const updateMemoria = async (id,updates) => {
    try {
        const res = await fetch(`${baseUrl}Memoria/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updates)
        })
        const data = await res.json()
        return data
    } catch (error) {
        console.error(error.message)
    }
}
const updateDisco = async (id,updates) => {
    try {
        const res = await fetch(`${baseUrl}Disco/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updates)
        })
        const data = await res.json()
        return data
    } catch (error) {
        console.error(error.message)
    }
}
const updatePC = async (id,updates) => {
    try {
        const res = await fetch(`${baseUrl}PC/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updates)
        })
        const data = await res.json()
        return data
    } catch (error) {
        console.error(error.message)
    }
}




export { getAllDiscos, getAllMemorias, getAllMotherboards, getAllPC ,addPC, updatePC,updateDisco,updateMemoria,updateMotherboard,addDisco,addMemoria,addMotherboard}