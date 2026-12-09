const fetchDashboard = (req,res) =>{
    try{
        res.send("successs")
    }
    catch(err)
    {
        res.status(500).json({message: err.message})
    }
}

module.exports = {
    fetchDashboard
}