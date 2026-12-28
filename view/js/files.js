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
    const options = {
      onUploadProgress: (e)=>{
        const loaded = e.loaded
        const total = e.total
        const percentageValue = Math.floor((loaded*100)/total)
        const progress = document.getElementById("progress")
        progress.style.width = percentageValue + '%'
        progress.innerHTML = percentageValue + '%'
      }
    }
    const {data} = await axios.post('/api/file', formdata, options)
    console.log(data)
  }
  catch(err)
  {
    console.log(err)
  } 
}
