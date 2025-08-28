class Landing {
    // property

    dataBase = {
        "Manu": { username: "Manu", password: "Manu123" },
        "Anu": { username: "Anu", password: "Anu123" },
        "Sijo": { username: "Sijo", password: "Sijo123" },
        "Karthy": { username: "Karthy", password: "Karthy123" },
    }

    // method

    saveData() {
        if (this.dataBase) {
            localStorage.setItem("dataBase", JSON.stringify(this.dataBase))
        }
    }

    getData() {
        this.dataBase = JSON.parse(localStorage.getItem("dataBase"))
        // console.log(dataBase);

    }
    register() {
        // console.log(regUser.value);
        // console.log(regPswd.value);

        if (regUser.value == "" || regPswd.value == "") {
            alert("Fill the username and password")
        }
        else {
            if (regUser.value in this.dataBase) {
                alert("User already exists")
            } else {
                this.dataBase[regUser.value] = { username: regUser.value, password: regPswd.value }
                console.log(this.dataBase);
                this.saveData()
                alert("Registered Successfully")
            }
        }

    }

    login() {
        this.getData()
        if (logUser.value == "" || logPswd.value == "") {
            alert("Fill the username and password")
        }
        else {
            if (logUser.value in this.dataBase) {
                if (this.dataBase[logUser.value].password == logPswd.value){
                    localStorage.setItem("userName",logUser.value)
                     window.location =('Home.html')
                    alert('login Sucessful')
                   
                }else{
                    alert('invalid Username or Password')
                }
            }
            else {
                
                alert("User does not exits!! please Register")
            }
        }

    }

}

const obj = new Landing()
obj.saveData()
obj.getData()
