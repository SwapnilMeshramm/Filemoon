const toggleSidebar = () =>{
    const sidebar = document.getElementById('sidebar');
    const section = document.getElementById('section');
    //1 sidebar.style.width= "250px"
    //2 sidebar.style.width = sidebar.style.width === "250px" ? "0px" : "250px";

    const defaultWidth = sidebar.style.width
    if(defaultWidth === "0px")
    {
        sidebar.style.width = "250px"
        section.style.marginLeft="250px"
    } 
    else{
        sidebar.style.width = "0px"
        section.style.marginLeft="0px"
    }
        
}