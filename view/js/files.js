axios.defaults.baseURL = SERVER

const logout = ()=>{
  localStorage.clear()
  location.href= "/login"
}

const toggleDrawer = () => {
  const drawer = document.getElementById("drawer");
    //  const rightValue =  drawer.style.right = drawer.style.right === '-33.33%' ? '0' : '-33.33%';
  const rightValue = drawer.style.right;

  if(rightValue === "0px")
  {
    drawer.style.right = "-33.33%";
  }
  else{
    drawer.style.right = "0";
  }
}


const uploadFile = async(e)=>{
  try{
    e.preventDefault()
    const form = e.target
    const formdata = new FormData(form)
    const {data} = await axios.post('/api/file', formdata)
    console.log(data)
  }
  catch(err)
  {
    console.log(err)
  } 
}
