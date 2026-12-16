const toast = new Notyf({
position: {x:'right', y:'top'}
})

const checkSession = async()=>{
    const session = await  getSession()
    
    if(session)
        location.href= "app/dashboard.html"
}

checkSession()

const signup = async (e) =>{
    try{
         e.preventDefault()
    const form = e.target 
    const elements = form.elements
    const payload = {
        fullname: elements.fullname.value,
        mobile: elements.mobile.value,
        email: elements.email.value,
        password: elements.password.value
    }
    
   const {data} = await axios.post('http://127.0.0.1:8080/signup',payload)
   form.reset()
   toast.success(data.message)
   setTimeout(()=>{
    location.href = "index.html"
   },2000)
    }
    catch(err)
    {
        toast.error(err.response ? err.response.data.message : err.message);
    }
   
}